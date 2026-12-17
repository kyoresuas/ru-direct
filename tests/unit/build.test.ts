import { Tier } from "@/types/shared";
import { DnsService } from "@/services/dns";
import { it, expect, describe } from "vitest";
import { RipeService } from "@/services/ripe";
import { BuildService } from "@/services/build";
import { GuardService } from "@/services/guard";
import { ZonesService } from "@/services/zones";
import { IServiceCategory } from "@/types/config";

/**
 * Заглушки сервисов: сеть не трогаем
 */
const dns = {
  resolveMany: async (domains: readonly string[]) =>
    domains.map((domain) => ({
      domain,
      ipv4:
        domain === "foreign.example"
          ? ["8.8.8.8"]
          : domain === "dead.example"
            ? []
            : ["185.73.193.68"],
      ipv6: [],
    })),
} as unknown as DnsService;

const ripe = {
  getNetworkInfo: async () => ({ prefix: "188.130.153.0/24", asns: [204846] }),
  getAnnouncedPrefixes: async (asn: number) => ({
    asn,
    ipv4: ["185.73.192.0/22", "100.43.64.0/19"],
    ipv6: ["2a02:6b8::/32"],
  }),
  getPrefixCountries: async (prefix: string) =>
    prefix.startsWith("100.")
      ? ["US"]
      : prefix.startsWith("8.")
        ? ["US"]
        : ["RU"],
} as unknown as RipeService;

const guard = {
  loadCidrs: async () => ["8.8.8.0/24"],
} as unknown as GuardService;

const zones = {
  loadCountryZone: async () => ({
    name: "test",
    ipv4: ["185.73.192.0/22", "5.61.16.0/21", "192.168.0.0/16"],
    ipv6: ["2a02:6b8::/32"],
  }),
} as unknown as ZonesService;

const categories: IServiceCategory[] = [
  {
    id: "marketplaces",
    title: "Маркетплейсы",
    description: "тест",
    services: [
      {
        name: "Ozon",
        tier: Tier.STANDARD,
        domains: ["ozon.ru", "foreign.example", "dead.example"],
        asns: [{ asn: 44386, name: "Ozon", holder: "OZON" }],
        cidrs: [
          { cidr: "10.0.0.0/8", reason: "bogon для проверки очистки" },
          { cidr: "100.43.64.0/24", reason: "сеть за пределами страны" },
        ],
      },
    ],
  },
  {
    id: "banks",
    title: "Банки",
    description: "тест",
    services: [{ name: "Банк", tier: Tier.LITE, domains: ["bank.example"] }],
  },
];

describe("BuildService", () => {
  it("собирает уровни: префиксы ASN только российские, /32 для чужих сетей, guard и bogon вычитаются", async () => {
    const build = new BuildService({
      dns,
      ripe,
      guard,
      zones,
      cdnAsns: [],
      exclude: [{ cidr: "5.61.16.0/24", comment: "" }],
      categories,
    });
    const result = await build.build();

    const lite = result.tiers[Tier.LITE];
    const standard = result.tiers[Tier.STANDARD];
    const full = result.tiers[Tier.FULL];

    // Lite: только банк, его адрес не входит в чужие сети, поэтому точный /32
    expect(lite.ipv4).toEqual(["185.73.193.68/32"]);
    expect(lite.services).toBe(1);
    expect(lite.domains).toEqual(["bank.example"]);

    // Standard: префикс Ozon покрывает адрес банка, зарубежный префикс ASN отброшен, 8.8.8.8 отброшен, bogon вычищен
    expect(standard.ipv4).toEqual(["185.73.192.0/22"]);
    expect(standard.ipv6).toEqual(["2a02:6b8::/32"]);
    expect(standard.services).toBe(2);
    expect(standard.categories).toBe(2);
    expect(standard.domainIps.get("foreign.example")).toEqual([]);

    // Full: зона страны без bogon и без исключённой подсети
    expect(full.ipv4).toContain("5.61.17.0/24");
    expect(full.ipv4).not.toContain("5.61.16.0/21");
    expect(full.ipv4).not.toContain("192.168.0.0/16");
    expect(full.ipv4).toContain("185.73.192.0/22");
    expect(result.guard.subtracted4).toBeGreaterThan(0);

    const ozon = result.services.find((service) => service.name === "Ozon")!;

    expect(ozon.ipv4).toEqual(["185.73.192.0/22"]);
    expect(ozon.ipv6).toEqual(["2a02:6b8::/32"]);
  });

  it("персональные списки вычитают guard и исключения из IPv4 и IPv6", async () => {
    const build = new BuildService({
      dns,
      ripe,
      zones,
      guard: {
        loadCidrs: async () => ["185.73.192.0/24", "2a02:6b8::/33"],
      } as unknown as GuardService,
      cdnAsns: [],
      exclude: [{ cidr: "185.73.193.0/24", comment: "тест" }],
      categories,
    });
    const result = await build.build();
    const ozon = result.services.find((service) => service.name === "Ozon")!;
    const bank = result.services.find((service) => service.name === "Банк")!;

    expect(ozon.ipv4).toEqual(["185.73.194.0/23"]);
    expect(ozon.ipv6).toEqual(["2a02:6b8:8000::/33"]);
    expect(bank.ipv4).toEqual([]);
    expect(bank.ipv6).toEqual([]);
    expect(bank.domainIps.get("bank.example")).toEqual([]);
  });

  it("адрес в сети CDN попадает подсетью ноды, а не /32", async () => {
    const cdnDns = {
      resolveMany: async (domains: readonly string[]) =>
        domains.map((domain) => ({
          domain,
          ipv4: domain === "cdn.bank.example" ? ["46.42.188.59"] : [],
          ipv6: [],
        })),
    } as unknown as DnsService;
    const cdnRipe = {
      getNetworkInfo: ripe.getNetworkInfo,
      getAnnouncedPrefixes: async (asn: number) => ({
        asn,
        ipv4: ["46.42.184.0/21", "46.42.188.0/24"],
        ipv6: [],
      }),
      getPrefixCountries: async () => ["RU"],
    } as unknown as RipeService;
    const build = new BuildService({
      dns: cdnDns,
      ripe: cdnRipe,
      guard,
      zones,
      cdnAsns: [57363],
      exclude: [],
      categories: [
        {
          id: "banks",
          title: "Банки",
          description: "тест",
          services: [
            { name: "Банк", tier: Tier.LITE, domains: ["cdn.bank.example"] },
          ],
        },
      ],
    });
    const result = await build.build();

    expect(result.tiers[Tier.LITE].ipv4).toEqual(["46.42.188.0/24"]);
  });

  it("вычитает и частичные пересечения с зарезервированными сетями", async () => {
    const result = await new BuildService({
      dns,
      ripe,
      guard,
      zones: {
        loadCountryZone: async () => ({
          name: "test",
          ipv4: ["10.0.0.0/7"],
          ipv6: ["2001:db8::/31"],
        }),
      } as unknown as ZonesService,
      cdnAsns: [],
      exclude: [],
      categories: [],
    }).build();

    expect(result.tiers[Tier.FULL].ipv4).toContain("11.0.0.0/8");
    expect(result.tiers[Tier.FULL].ipv6).toEqual(["2001:db9::/32"]);
  });

  it("дополняет только Full и вычитает guard и исключения из дополнений", async () => {
    const result = await new BuildService({
      dns,
      ripe,
      guard: {
        loadCidrs: async () => ["188.130.153.0/26"],
      } as unknown as GuardService,
      zones,
      cdnAsns: [],
      exclude: [{ cidr: "188.130.153.128/25", comment: "тест" }],
      categories: [],
    }).build();

    expect(result.tiers[Tier.LITE].ipv4).toEqual([]);
    expect(result.tiers[Tier.STANDARD].ipv4).toEqual([]);
    expect(
      result.tiers[Tier.FULL].ipv4.filter((cidr) => cidr.startsWith("188.130.")),
    ).toEqual(["188.130.153.64/26"]);
  });

  it.each([
    ["CZ", "188.130.153.0/24", [204846]],
    ["RU", "188.130.128.0/18", [204846]],
    ["RU", "188.130.153.0/24", [12345]],
    ["RU", "188.130.153.0/24", [204846, 12345]],
    ["RU", null, []],
  ])(
    "пропускает неподтверждённое дополнение %s %s %j",
    async (country, prefix, asns) => {
      const result = await new BuildService({
        dns,
        ripe: {
          getPrefixCountries: async () => [country],
          getNetworkInfo: async () => ({ prefix, asns }),
        } as unknown as RipeService,
        guard,
        zones,
        cdnAsns: [],
        exclude: [],
        categories: [],
      }).build();

      expect(result.tiers[Tier.FULL].ipv4).not.toContain("188.130.153.0/24");
    },
  );

  it("падает при превышении лимита уровня", async () => {
    const many: IServiceCategory[] = [
      {
        id: "x",
        title: "x",
        description: "x",
        services: [
          {
            name: "Много",
            tier: Tier.LITE,
            domains: [],
            cidrs: Array.from({ length: 501 }, (_, i) => ({
              cidr: `5.${i >> 8}.${i & 255}.0/25`,
              reason: "тест",
            })),
          },
        ],
      },
    ];
    const build = new BuildService({
      dns,
      ripe,
      guard,
      zones,
      cdnAsns: [],
      exclude: [],
      categories: many,
    });

    await expect(build.build()).rejects.toThrow(/лимите 500/);
  });
});
