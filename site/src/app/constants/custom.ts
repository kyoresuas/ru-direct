import { FormatId } from "@/types/formats";
import { CLIENTS } from "@/app/constants/clients";
import type { ListFormat, ICustomFormat } from "@/types/services";

export const CUSTOM_WRITERS = {
  amnezia: FormatId.AMNEZIA,
  wireguard: FormatId.WIREGUARD_INVERTED,
  singbox: FormatId.SINGBOX_JSON,
  xray: FormatId.GEOIP,
  clash: FormatId.CLASH_CLASSICAL,
  surge: FormatId.SURGE,
  quantumultx: FormatId.QUANTUMULTX,
  mikrotik: FormatId.MIKROTIK,
  keenetic: FormatId.KEENETIC_BAT,
  openwrt: FormatId.OPENWRT_NFT,
  desktop: FormatId.WINDOWS_BAT,
  ipv4: FormatId.IPV4,
  ipv6: FormatId.IPV6,
  linux: FormatId.LINUX_SH,
  macos: FormatId.MACOS_SH,
  happ: FormatId.HAPP,
  hiddify: FormatId.SINGBOX_JSON,
  karing: FormatId.SINGBOX_JSON,
  nekobox: FormatId.SINGBOX_JSON,
  throne: FormatId.SINGBOX_JSON,
  v2rayn: FormatId.V2RAYN,
  v2rayng: FormatId.V2RAYN,
  streisand: FormatId.GEOIP,
  clashverge: FormatId.CLASH_CLASSICAL,
  flclash: FormatId.CLASH_CLASSICAL,
  "surge-app": FormatId.SURGE,
  loon: FormatId.SURGE,
  amneziawg: FormatId.WIREGUARD_INVERTED,
  podkop: FormatId.SINGBOX_JSON,
  v2raytun: FormatId.GEOIP,
  v2box: FormatId.GEOIP,
  nekoray: FormatId.SINGBOX_JSON,
  exclave: FormatId.SINGBOX_JSON,
  clashmi: FormatId.CLASH_CLASSICAL,
  cmfa: FormatId.CLASH_CLASSICAL,
  clashparty: FormatId.CLASH_CLASSICAL,
  stash: FormatId.CLASH_CLASSICAL,
  egern: FormatId.SURGE,
  invisibleman: FormatId.GEOIP,
  v2raya: FormatId.GEOIP,
} as const;

const HINTS: Partial<Record<FormatId, string>> = {
  [FormatId.AMNEZIA]: "JSON для импорта сайтов · IPv4",
  [FormatId.WIREGUARD_INVERTED]: "Замените AllowedIPs в секции [Peer]",
  [FormatId.SINGBOX_JSON]: "sing-box · source JSON · правило direct",
  [FormatId.GEOIP]: "geoip.dat · тег geoip:ru-custom · direct",
  [FormatId.CLASH_CLASSICAL]: "YAML · classical · политика DIRECT",
  [FormatId.SURGE]: "RULE-SET · политика DIRECT",
  [FormatId.QUANTUMULTX]: "Фильтр LIST · политика direct",
  [FormatId.MIKROTIK]: "RSC · списки ru-custom для IPv4 и IPv6",
  [FormatId.KEENETIC_BAT]: "BAT для импорта маршрутов · IPv4",
  [FormatId.OPENWRT_NFT]: "nftables · наборы ru_custom и ru_custom6",
  [FormatId.WINDOWS_BAT]: "BAT · укажите шлюз IPv4 при запуске",
  [FormatId.LINUX_SH]: "Скрипт ip route · укажите шлюз при запуске",
  [FormatId.MACOS_SH]: "Скрипт route · укажите шлюз при запуске",
  [FormatId.HAPP]: "JSON · импорт профиля маршрутизации",
  [FormatId.V2RAYN]: "JSON · импорт правил из буфера обмена",
};

/**
 * Проверить формат из ссылки на список
 */
export const isListFormat = (id: string | null): id is ListFormat =>
  id !== null && Object.hasOwn(CUSTOM_WRITERS, id);

export const CUSTOM_FORMATS = CLIENTS.flatMap<ICustomFormat>(
  ({ id, title }) => {
    if (id === "text") {
      return [
        { id: "ipv4", title: "IPv4 · TXT", icon: id },
        { id: "ipv6", title: "IPv6 · TXT", icon: id },
      ];
    }

    if (!isListFormat(id)) return [];

    return [{ id, title, icon: id, hint: HINTS[CUSTOM_WRITERS[id]] }];
  },
);
