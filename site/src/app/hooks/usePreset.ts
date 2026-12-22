import { summaryText } from "@/app/utils/count";
import { useLayoutEffect, useState } from "react";
import { loadData, cdnUrl } from "@/app/utils/release";
import { TIERS, CLIENTS } from "@/app/constants/clients";
import { readSession, writeSession } from "@/app/utils/session";
import type {
  IPresetTier,
  IPresetClient,
  IPresetRelease,
  IPresetManifest,
  IPresetSelection,
} from "@/types/preset";

/**
 * Восстановить настройки с приоритетом параметров ссылки
 */
const readSelection = (): Partial<IPresetSelection> => {
  const params = new URLSearchParams(location.search);
  let saved: Partial<IPresetSelection>;

  try {
    saved = JSON.parse(localStorage.getItem("ru-direct") || "{}") || {};
  } catch {
    saved = {};
  }

  return {
    client: params.get("client") || saved.client,
    tier: params.get("tier") || saved.tier,
  };
};

/**
 * Проверить манифест и дату публикации
 */
const loadRelease = async (): Promise<IPresetRelease> => {
  const manifest = await loadData<IPresetManifest>("manifest.json");
  const date = new Date(manifest.generatedAt);
  const valid = TIERS.every(({ id }) =>
    Number.isInteger(manifest.tiers?.[id]?.ipv4),
  );

  if (!Number.isFinite(date.getTime()) || !valid) {
    throw new Error("Некорректный манифест");
  }

  return {
    manifest,
    date: date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" }),
    stale: Date.now() - date.getTime() > 3 * 86_400_000,
  };
};

/**
 * Выбор клиента, уровня и файла готового списка
 */
export const usePreset = () => {
  const [selection, setSelection] = useState<Partial<IPresetSelection>>();
  const [release, setRelease] = useState<IPresetRelease | null>();

  useLayoutEffect(() => {
    let active = true;

    setSelection(readSelection());
    const cached = readSession<IPresetRelease>("release", 86_400_000);

    if (cached?.manifest?.tiers && cached.date) {
      setRelease(cached);
      if (readSession("release", 60_000)) return;
    }

    loadRelease()
      .then((data) => {
        if (!active) return;

        writeSession("release", data);
        setRelease(data);
      })
      .catch(() => {
        if (active)
          setRelease((current) =>
            current ? { ...current, stale: true } : null,
          );
      });

    return () => {
      active = false;
    };
  }, []);

  const client =
    CLIENTS.find(({ id }) => id === selection?.client) ?? CLIENTS[0]!;
  const tier = TIERS.find(({ id }) => id === selection?.tier) ?? TIERS[0]!;
  const file = selection && client.file(tier.id);
  const manifest = release?.manifest;
  const files = manifest?.tiers[tier.id]?.files;
  const metadata = [
    ...(Array.isArray(files) ? files : []),
    ...(Array.isArray(manifest?.shared) ? manifest.shared : []),
  ].find((item) => item?.name === file);

  /**
   * Сохранить клиент и уровень
   */
  const select = (client: IPresetClient, tier: IPresetTier) => {
    const next = { client: client.id, tier: tier.id };

    setSelection(next);

    const url = new URL(location.href);

    if (url.searchParams.has("client") || url.searchParams.has("tier")) {
      url.searchParams.set("client", client.id);
      url.searchParams.set("tier", tier.id);
      history.replaceState(null, "", url);
    }

    try {
      localStorage.setItem("ru-direct", JSON.stringify(next));
    } catch {
      return;
    }
  };

  /**
   * Ссылка на выбранные настройки
   */
  const presetUrl = () => {
    const url = new URL(location.href);
    url.search = new URLSearchParams({
      client: client.id,
      tier: tier.id,
    }).toString();
    url.hash = "setup";

    return url.href;
  };

  /**
   * Размер списка из манифеста или лимит уровня
   */
  const tierCount = (item: IPresetTier) => {
    const stats = manifest?.tiers[item.id];

    if (!stats) return item.limit ? `до ${item.limit} IPv4` : "Вся зона RU";
    if (Number.isInteger(stats.services))
      return summaryText(stats.services, stats.ipv4);

    return `${stats.ipv4.toLocaleString("ru-RU")} IPv4`;
  };

  return {
    client,
    tier,
    file,
    link: file ? cdnUrl(file) : "",
    sha256: typeof metadata?.sha256 === "string" ? metadata.sha256 : undefined,
    release,
    select,
    tierCount,
    presetUrl,
  };
};
