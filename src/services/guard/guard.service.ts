import { pLimit } from "@/utils/limit";
import { parseLines } from "@/utils/files";
import { appLogger } from "@/config/logger";
import appConfig from "@/constants/appConfig";
import { RipeService } from "@/services/ripe";
import { CacheService } from "@/services/cache";
import { TimeContract } from "@/contracts/time";
import { fetchJson, fetchText } from "@/helpers/http";
import { aggregate, isValidCidr } from "@/helpers/cidr";
import { IGuardConfig, IGuardSource, IServiceCategory } from "@/types/config";
import { IAwsResponse, IFastlyResponse, IGoogleResponse } from "@/types/guard";

/**
 * Guard: чужие CDN, anycast и хостинги, которым не место в списках
 */
export class GuardService {
  constructor(
    private readonly guard: IGuardConfig,
    private readonly ripe: RipeService,
    private readonly cache: CacheService,
  ) {}

  /**
   * Скачать и разобрать один внешний список
   */
  private async fetchSource(source: IGuardSource): Promise<string[]> {
    switch (source.format) {
      case "text":
      case "cloudflare":
        return parseLines(await fetchText(source.url));

      case "fastly": {
        const json = await fetchJson<IFastlyResponse>(source.url);

        if (!json.addresses?.length || !json.ipv6_addresses?.length) {
          throw new Error("нет списка IPv4 или IPv6");
        }

        return [...json.addresses, ...json.ipv6_addresses];
      }

      case "aws": {
        const json = await fetchJson<IAwsResponse>(source.url);
        const wanted = source.awsServices ? new Set(source.awsServices) : null;
        const out: string[] = [];

        if (!json.prefixes?.length || !json.ipv6_prefixes?.length) {
          throw new Error("нет списка IPv4 или IPv6");
        }

        for (const item of json.prefixes) {
          if (wanted && !wanted.has(item.service ?? "")) continue;
          out.push(item.ip_prefix ?? "");
        }

        for (const item of json.ipv6_prefixes) {
          if (wanted && !wanted.has(item.service ?? "")) continue;
          out.push(item.ipv6_prefix ?? "");
        }

        return out;
      }

      case "google": {
        const json = await fetchJson<IGoogleResponse>(source.url);

        return (json.prefixes ?? []).map(
          (item) => item.ipv4Prefix ?? item.ipv6Prefix ?? "",
        );
      }
    }
  }

  /**
   * Проверить весь список перед использованием или сохранением в кэш
   */
  private validCidrs(list: unknown): list is string[] {
    return (
      Array.isArray(list) &&
      list.length > 0 &&
      list.every((cidr) => typeof cidr === "string" && isValidCidr(cidr))
    );
  }

  /**
   * Загрузить один источник с кэшем. При ошибке сети берётся устаревший кэш
   */
  private async loadSource(source: IGuardSource): Promise<string[]> {
    const fresh = this.cache.get<string[]>(
      "guard",
      source.name,
      TimeContract.DAY,
    );

    if (this.validCidrs(fresh)) return fresh;

    try {
      const cidrs = await this.fetchSource(source);

      if (!this.validCidrs(cidrs)) {
        throw new Error("пустой или некорректный список");
      }

      this.cache.set("guard", source.name, cidrs);
      appLogger.verbose(`Guard ${source.name}: ${cidrs.length} подсетей`);

      return cidrs;
    } catch (err) {
      const stale = this.cache.get<string[]>(
        "guard",
        source.name,
        Number.MAX_SAFE_INTEGER,
      );

      if (this.validCidrs(stale)) {
        appLogger.warn(
          `Guard ${source.name}: беру кэш (${(err as Error).message})`,
        );

        return stale;
      }

      throw new Error(
        `Guard ${source.name}: нет корректного кэша (${(err as Error).message})`,
        { cause: err },
      );
    }
  }

  /**
   * Собрать все подсети guard: внешние источники плюс статический список
   */
  async loadCidrs(): Promise<string[]> {
    const lists = await pLimit(
      this.guard.sources.map((source) => () => this.loadSource(source)),
      appConfig.HTTP_CONCURRENCY,
    );
    const all = [...lists.flat(), ...this.guard.cidrs];

    return aggregate(all);
  }

  /**
   * Проверить запрет ASN во всех режимах, а владельцев и анонсы только с сетью
   */
  async verifyAsns(
    categories: IServiceCategory[],
    skipRipe = false,
  ): Promise<string[]> {
    const forbidden = new Map(
      this.guard.forbiddenAsns.map((a) => [a.asn, a.name]),
    );
    const checks: Array<() => Promise<string | null>> = [];

    for (const category of categories) {
      for (const service of category.services) {
        for (const entry of service.asns ?? []) {
          checks.push(async () => {
            const banned = forbidden.get(entry.asn);

            if (banned !== undefined) {
              return `${service.name}: AS${entry.asn} это ${banned}, хостинг или CDN, а не сервис`;
            }

            if (appConfig.OFFLINE || skipRipe) return null;

            const overview = await this.ripe.getAsnOverview(entry.asn);
            const holder = overview.holder.toLowerCase();

            if (!holder.includes(entry.holder.toLowerCase())) {
              return `${service.name}: AS${entry.asn} принадлежит «${overview.holder}», ожидалось «${entry.holder}»`;
            }

            if (!overview.announced) {
              return `${service.name}: AS${entry.asn} не анонсируется`;
            }

            return null;
          });
        }
      }
    }

    const results = await pLimit(checks, appConfig.HTTP_CONCURRENCY);

    return results.filter((r): r is string => r !== null);
  }
}
