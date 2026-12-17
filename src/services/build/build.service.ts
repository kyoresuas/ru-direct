import {
  subtract,
  CidrIndex,
  parseCidr,
  bigIntToIp,
  nodePrefix,
  BOGON_CIDRS,
  splitByFamily,
  countIntersecting,
} from "@/helpers/cidr";
import {
  IZone,
  ITierData,
  IBuildDeps,
  IBuildResult,
  IServiceRoutes,
} from "@/types/build";
import { pLimit } from "@/utils/limit";
import { DnsService } from "@/services/dns";
import { appLogger } from "@/config/logger";
import appConfig from "@/constants/appConfig";
import { RipeService } from "@/services/ripe";
import { GuardService } from "@/services/guard";
import { ZonesService } from "@/services/zones";
import { TimeContract } from "@/contracts/time";
import { Tier, IpFamily } from "@/types/shared";
import { formatNumber } from "@/utils/primitive";
import { BuildContract } from "@/contracts/build";
import { TiersContract } from "@/contracts/tiers";
import { SourcesContract } from "@/contracts/sources";
import { IService, IExcludeEntry, IServiceCategory } from "@/types/config";

/**
 * Сборка уровней: сервисы, зона страны, guard, исключения, лимиты
 */
export class BuildService {
  private readonly dns: DnsService;
  private readonly ripe: RipeService;
  private readonly guard: GuardService;
  private readonly zones: ZonesService;
  private readonly cdnAsns: number[];
  private readonly exclude: IExcludeEntry[];
  private readonly categories: IServiceCategory[];

  /**
   * Принять зависимости объектом, чтобы порядок полей не имел значения
   */
  constructor(deps: IBuildDeps) {
    this.dns = deps.dns;
    this.ripe = deps.ripe;
    this.guard = deps.guard;
    this.zones = deps.zones;
    this.cdnAsns = deps.cdnAsns;
    this.exclude = deps.exclude;
    this.categories = deps.categories;
  }

  /**
   * Подсеть целиком внутри зоны страны
   */
  private insideZone(index: CidrIndex, cidr: string): boolean {
    const parsed = parseCidr(cidr);

    if (!parsed) return false;

    const start = index.find(bigIntToIp(parsed.start, parsed.family));
    const end = index.find(bigIntToIp(parsed.end, parsed.family));

    return start !== null && start === end;
  }

  /**
   * Подсеть российская: внутри зоны страны или страна RU в whois
   */
  private async isRussian(
    zoneIndex: CidrIndex,
    cidr: string,
  ): Promise<boolean> {
    if (this.insideZone(zoneIndex, cidr)) return true;

    const countries = await this.ripe.getPrefixCountries(cidr);

    return countries.includes(SourcesContract.COUNTRY);
  }

  /**
   * Проверить страну и действующий анонс дополнений к полной зоне
   */
  private async loadFullSupplements(zoneIndex: CidrIndex): Promise<string[]> {
    const confirmed: string[] = [];

    for (const { cidr, asn } of SourcesContract.FULL_ZONE_SUPPLEMENTS) {
      if (this.insideZone(zoneIndex, cidr)) continue;

      try {
        const ip = cidr.split("/")[0]!;
        const [countries, info] = await Promise.all([
          this.ripe.getPrefixCountries(cidr, TimeContract.DAY),
          this.ripe.getNetworkInfo(ip, TimeContract.DAY),
        ]);

        if (
          countries.length === 1 &&
          countries[0] === SourcesContract.COUNTRY &&
          info.prefix === cidr &&
          info.asns.length === 1 &&
          info.asns[0] === asn
        ) {
          confirmed.push(cidr);
        } else {
          appLogger.warn(`Full: RIPE не подтвердил ${cidr} для AS${asn}`);
        }
      } catch (err) {
        appLogger.warn(`Full: пропущен ${cidr}, ${(err as Error).message}`);
      }
    }

    return confirmed;
  }

  /**
   * Префиксы собственных ASN сервиса, отфильтрованные по стране
   */
  private async loadAsnPrefixes(
    service: IService,
    zoneIndex: CidrIndex,
  ): Promise<string[]> {
    const kept: string[] = [];
    const dropped: string[] = [];

    for (const entry of service.asns ?? []) {
      const announced = await this.ripe.getAnnouncedPrefixes(entry.asn);

      for (const cidr of [...announced.ipv4, ...announced.ipv6]) {
        if (await this.isRussian(zoneIndex, cidr)) kept.push(cidr);
        else dropped.push(cidr);
      }
    }

    if (dropped.length > 0) {
      appLogger.verbose(
        `${service.name}: вне страны ${dropped.length} префиксов ASN: ${dropped.slice(0, 5).join(", ")}${dropped.length > 5 ? "…" : ""}`,
      );
    }

    return kept;
  }

  /**
   * Анонсируемые префиксы российских CDN, которые ротируют адреса
   */
  private async loadCdnPrefixes(): Promise<string[]> {
    const prefixes: string[] = [];

    for (const asn of this.cdnAsns) {
      const announced = await this.ripe.getAnnouncedPrefixes(asn);

      prefixes.push(...announced.ipv4, ...announced.ipv6);
    }

    return prefixes;
  }

  /**
   * Собрать подсети одного сервиса
   */
  private async resolveService(
    category: IServiceCategory,
    service: IService,
    zoneIndex: CidrIndex,
    blocked: CidrIndex,
    cdnPrefixes: readonly string[],
  ): Promise<IServiceRoutes> {
    const asnPrefixes = await this.loadAsnPrefixes(service, zoneIndex);
    const ownIndex = new CidrIndex(asnPrefixes);
    const resolved = await this.dns.resolveMany(service.domains);
    const cidrs = new Set<string>(asnPrefixes);
    const domainIps = new Map<string, string[]>();
    const foreign: string[] = [];
    let exact = 0;
    let nodes = 0;
    let silent = 0;

    for (const item of resolved) {
      const ips = [...item.ipv4, ...item.ipv6];

      if (ips.length === 0) {
        silent++;
        continue;
      }

      const allowed = ips.filter((ip) => !blocked.has(ip));

      domainIps.set(item.domain, allowed);

      for (const ip of allowed) {
        if (ownIndex.has(ip)) continue;

        const parsed = parseCidr(ip)!;
        const node = nodePrefix(
          ip,
          cdnPrefixes,
          BuildContract.CDN_NODE_PREFIX,
        );
        const cidr =
          node ?? `${ip}/${parsed.family === IpFamily.V4 ? 32 : 128}`;

        if (!(await this.isRussian(zoneIndex, cidr))) {
          foreign.push(`${item.domain} ${ip}`);
          continue;
        }

        cidrs.add(cidr);

        if (node) nodes++;
        else exact++;
      }
    }

    if (foreign.length > 0) {
      appLogger.verbose(
        `${service.name}: за рубежом ${foreign.length} адресов: ${foreign.slice(0, 5).join(", ")}${foreign.length > 5 ? "…" : ""}`,
      );
    }

    for (const { cidr } of service.cidrs ?? []) {
      if (await this.isRussian(zoneIndex, cidr)) cidrs.add(cidr);
      else appLogger.warn(`${service.name}: не подтверждена страна для ${cidr}`);
    }

    if (silent > 0) {
      const names = resolved
        .filter((r) => r.ipv4.length + r.ipv6.length === 0)
        .map((r) => r.domain);

      appLogger.warn(
        `${service.name}: не резолвятся ${silent}: ${names.slice(0, 8).join(", ")}${names.length > 8 ? "…" : ""}`,
      );
    }

    const { ipv4, ipv6 } = splitByFamily([...cidrs]);

    appLogger.info(
      `${service.name}: ${service.domains.length} доменов, ${asnPrefixes.length} префиксов ASN, ${exact} точных адресов, ${nodes} подсетей CDN, итого ${ipv4.length} IPv4 и ${ipv6.length} IPv6`,
    );

    return {
      name: service.name,
      category: category.id,
      tier: service.tier,
      ipv4,
      ipv6,
      domains: [...service.domains].sort(),
      domainIps,
    };
  }

  /**
   * Очистить, агрегировать и проверить лимит уровня
   */
  private finalizeTier(
    tier: Tier,
    ipv4: string[],
    ipv6: string[],
    removals: string[],
  ): {
    ipv4: string[];
    ipv6: string[];
    subtracted4: number;
    subtracted6: number;
  } {
    const clean4 = subtract(ipv4, BOGON_CIDRS);
    const clean6 = subtract(ipv6, BOGON_CIDRS);
    const result4 = subtract(clean4, removals);
    const result6 = subtract(clean6, removals);
    const limit = TiersContract[tier].limit;

    if (limit !== null && result4.length > limit) {
      throw new Error(
        `${TiersContract[tier].id}: ${result4.length} подсетей IPv4 при лимите ${limit}`,
      );
    }

    return {
      ipv4: result4,
      ipv6: result6,
      subtracted4: countIntersecting(clean4, removals),
      subtracted6: countIntersecting(clean6, removals),
    };
  }

  /**
   * Собрать все уровни
   */
  async build(): Promise<IBuildResult> {
    appLogger.step("Зона страны");

    const zone: IZone = await this.zones.loadCountryZone();
    const zoneIndex = new CidrIndex([...zone.ipv4, ...zone.ipv6]);

    appLogger.step("Guard");

    const guardCidrs = await this.guard.loadCidrs();
    const removals = [...guardCidrs, ...this.exclude.map((e) => e.cidr)];
    const blocked = new CidrIndex([...removals, ...BOGON_CIDRS]);
    const cdnPrefixes = await this.loadCdnPrefixes();

    appLogger.info(
      `Guard: ${formatNumber(guardCidrs.length)} подсетей, исключений: ${this.exclude.length}, префиксов CDN: ${formatNumber(cdnPrefixes.length)}`,
    );

    appLogger.step("Сервисы");

    const tasks: Array<() => Promise<IServiceRoutes>> = [];

    for (const category of this.categories) {
      for (const service of category.services) {
        tasks.push(() =>
          this.resolveService(category, service, zoneIndex, blocked, cdnPrefixes),
        );
      }
    }

    const routes = await pLimit(tasks, appConfig.HTTP_CONCURRENCY);
    const tiers = {} as Record<Tier, ITierData>;
    let subtracted4 = 0;
    let subtracted6 = 0;

    for (const tier of [Tier.LITE, Tier.STANDARD, Tier.FULL]) {
      const selected = routes.filter(
        (r) => tier !== Tier.LITE || r.tier === Tier.LITE,
      );
      const ipv4 = selected.flatMap((r) => r.ipv4);
      const ipv6 = selected.flatMap((r) => r.ipv6);

      if (tier === Tier.FULL) {
        const additions = splitByFamily(
          await this.loadFullSupplements(zoneIndex),
        );

        ipv4.push(...zone.ipv4, ...additions.ipv4);
        ipv6.push(...zone.ipv6, ...additions.ipv6);
      }

      const finalized = this.finalizeTier(tier, ipv4, ipv6, removals);
      const domains = [...new Set(selected.flatMap((r) => r.domains))].sort();
      const domainIps = new Map<string, string[]>();

      for (const route of selected) {
        for (const [domain, ips] of route.domainIps) domainIps.set(domain, ips);
      }

      tiers[tier] = {
        tier,
        id: TiersContract[tier].id,
        ipv4: finalized.ipv4,
        ipv6: finalized.ipv6,
        domains,
        domainIps,
        services: selected.length,
        categories: new Set(selected.map((r) => r.category)).size,
      };
      subtracted4 += finalized.subtracted4;
      subtracted6 += finalized.subtracted6;

      appLogger.ok(
        `${TiersContract[tier].id}: ${formatNumber(finalized.ipv4.length)} IPv4, ${formatNumber(finalized.ipv6.length)} IPv6, ${domains.length} доменов, ${selected.length} сервисов`,
      );
    }

    const services = routes.map((route) => {
      const { ipv4, ipv6 } = this.finalizeTier(
        Tier.FULL,
        route.ipv4,
        route.ipv6,
        removals,
      );

      return { ...route, ipv4, ipv6 };
    });

    return { tiers, services, guard: { subtracted4, subtracted6 } };
  }
}
