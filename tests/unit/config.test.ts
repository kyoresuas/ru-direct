import { join } from "node:path";
import { tmpdir } from "node:os";
import { Tier } from "@/types/shared";
import { RipeService } from "@/services/ripe";
import { CacheService } from "@/services/cache";
import { GuardService } from "@/services/guard";
import { ConfigService } from "@/services/config";
import { IServiceCategory } from "@/types/config";
import { it, vi, expect, describe, afterEach, beforeEach } from "vitest";
import { rmSync, utimesSync, mkdtempSync, writeFileSync } from "node:fs";

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "ru-direct-config-"));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

/**
 * Корректная категория для тестов
 */
const category = (): IServiceCategory => ({
  id: "banks",
  title: "Банки",
  description: "Описание",
  services: [
    {
      name: "Сбербанк",
      tier: Tier.LITE,
      domains: ["sberbank.ru", "online.sberbank.ru"],
      asns: [{ asn: 35237, name: "Сбербанк", holder: "Sberbank" }],
      cidrs: [{ cidr: "1.2.3.0/24", reason: "тест" }],
      apps: [
        { package: "ru.sberbankmobile", version: "1", auditedAt: "2026-09-25" },
      ],
    },
  ],
});

describe("ConfigService", () => {
  it("читает категории из каталога и берёт id из имени файла", () => {
    writeFileSync(
      join(dir, "banks.json"),
      JSON.stringify({ title: "Банки", description: "Описание", services: [] }),
    );

    const categories = new ConfigService(dir).loadCategories();

    expect(categories).toHaveLength(1);
    expect(categories[0]!.id).toBe("banks");
    expect(categories[0]!.title).toBe("Банки");
  });

  it("пропускает корректную конфигурацию", () => {
    expect(new ConfigService(dir).validate([category()])).toEqual([]);
  });

  it("ловит невалидные домены, ASN без holder и дубли", () => {
    const broken = category();

    broken.services[0]!.domains = [
      "Sberbank.ru",
      "плохой домен",
      "ok.ru",
      "ok.ru",
    ];
    broken.services[0]!.asns = [{ asn: 0, name: "", holder: "" }];
    broken.services[0]!.cidrs = [{ cidr: "999.1.1.1/24", reason: "" }];
    broken.services[0]!.apps = [
      { package: "", version: "1", auditedAt: "вчера" },
    ];

    const errors = new ConfigService(dir).validate([broken]);

    expect(errors.some((e) => e.includes("не в нижнем регистре"))).toBe(true);
    expect(errors.some((e) => e.includes("невалидный домен"))).toBe(true);
    expect(errors.some((e) => e.includes("дубль домена"))).toBe(true);
    expect(errors.some((e) => e.includes("невалидный ASN"))).toBe(true);
    expect(errors.some((e) => e.includes("невалидная подсеть"))).toBe(true);
    expect(errors.some((e) => e.includes("auditedAt"))).toBe(true);
  });

  it("запрещает один ASN у двух сервисов и пустой сервис", () => {
    const first = category();
    const second = category();

    second.services[0]!.name = "Другой";
    first.services.push({ name: "Пустой", tier: Tier.STANDARD, domains: [] });

    const errors = new ConfigService(dir).validate([first, second]);

    expect(errors.some((e) => e.includes("AS35237 указан и у"))).toBe(true);
    expect(errors.some((e) => e.includes("нет ни доменов"))).toBe(true);
  });

  it("принимает punycode-домены", () => {
    const cat = category();

    cat.services[0]!.domains = ["xn--b1aew.xn--p1ai"];

    expect(new ConfigService(dir).validate([cat])).toEqual([]);
  });
});

describe("GuardService", () => {
  it("проверяет запрет ASN даже при пропуске RIPE", async () => {
    const cache = new CacheService(dir);
    const config = new ConfigService().loadGuard();
    const ripe = new RipeService(cache);
    const guard = new GuardService(config, ripe, cache);
    const cat = category();

    ripe.getAsnOverview = async () => {
      throw new Error("Запрос к RIPE");
    };
    cat.services[0]!.asns!.push({
      asn: 13335,
      name: "Cloudflare",
      holder: "Cloudflare",
    });

    const errors = await guard.verifyAsns([cat], true);

    expect(errors).toEqual([expect.stringContaining("AS13335")]);
  });

  it("при ошибке источника требует целый список в кэше", async () => {
    const cache = new CacheService(dir);
    const config = new ConfigService().loadGuard();

    config.sources = [
      { name: "test", format: "text", url: "data:text/plain,10.0.0.0/8%0Abad" },
    ];
    config.cidrs = [];

    const guard = new GuardService(config, new RipeService(cache), cache);

    await expect(guard.loadCidrs()).rejects.toThrow("Guard test");
    cache.set("guard", "test", ["9.9.9.0/24", "bad"]);
    await expect(guard.loadCidrs()).rejects.toThrow("Guard test");
    cache.set("guard", "test", ["9.9.9.0/24"]);
    utimesSync(join(dir, "guard/test.json"), 0, 0);
    await expect(guard.loadCidrs()).resolves.toEqual(["9.9.9.0/24"]);
  });
});

describe("RipeService", () => {
  it("оставляет анонсы, видимые на конец периода RIPE", async () => {
    const cache = new CacheService(dir);
    const ripe = new RipeService(cache);
    const old = { endtime: "2026-12-08T16:00:00" };
    const current = { endtime: "2026-12-16T16:00:00" };
    const data = {
      query_endtime: current.endtime,
      prefixes: [
        { prefix: "188.72.104.0/24", timelines: [old] },
        { prefix: "188.72.105.0/24", timelines: [old, current] },
        { prefix: "2a02:6b8::/32", timelines: [current] },
      ],
    };
    const request = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        Response.json({
          data: { ...data, prefixes: [{ prefix: "188.72.104.0/24" }] },
        }),
      )
      .mockResolvedValueOnce(Response.json({ data }));

    try {
      await expect(ripe.getAnnouncedPrefixes(215013)).rejects.toThrow(
        "неполные данные",
      );

      const result = await ripe.getAnnouncedPrefixes(215013);

      expect(result.ipv4).toEqual(["188.72.105.0/24"]);
      expect(result.ipv6).toEqual(["2a02:6b8::/32"]);
      expect(await ripe.getAnnouncedPrefixes(215013)).toEqual(result);
      expect(request).toHaveBeenCalledTimes(2);
    } finally {
      request.mockRestore();
    }
  });
});
