import type {
  IPresetTier,
  IPresetClient,
  IPresetVariant,
} from "@/types/preset";

// Уровни списков из src/contracts/tiers
export const TIERS: IPresetTier[] = [
  {
    id: "ru-lite",
    title: "Lite",
    limit: 500,
    hint: "Банки, платежи, госуслуги и соцсети",
  },
  {
    id: "ru-standard",
    title: "Standard",
    limit: 2000,
    hint: "Плюс Ozon, Wildberries, Яндекс, Авито, операторы и стриминги",
  },
  {
    id: "ru-full",
    title: "Full",
    limit: null,
    hint: "Вся российская зона. Только для роутеров и десктопов",
  },
];

export const FEATURED = [
  "amnezia",
  "wireguard",
  "happ",
  "hiddify",
  "karing",
  "clash",
  "mikrotik",
  "openwrt",
];

const BASE_CLIENTS: IPresetClient[] = [
  {
    id: "amnezia",
    title: "AmneziaVPN",
    apps: "Android, iOS, Windows, macOS",
    file: (tier) => `${tier}.amnezia.json`,
    extra: [
      {
        title: "с доменами для десктопа",
        file: (tier) => `${tier}.amnezia-domains.json`,
      },
    ],
    steps: [
      "Скачайте файл на устройство",
      "Подключение -> Настройки подключения -> Split Tunneling -> Site-based",
      "Режим «Адреса из списка не идут через VPN»",
      "⋮ -> Import -> Replace site list, выберите файл и переподключитесь",
    ],
  },
  {
    id: "wireguard",
    title: "WireGuard",
    apps: "AmneziaWG, WireGuard",
    file: (tier) => `${tier}.wireguard-inverted.txt`,
    extra: [
      {
        title: "только Россия через туннель",
        file: (tier) => `${tier}.wireguard.txt`,
      },
    ],
    steps: [
      "Откройте конфиг туннеля",
      "В секции [Peer] замените AllowedIPs строками из файла",
      "Сохраните и переподключитесь",
    ],
  },
  {
    id: "singbox",
    title: "sing-box",
    apps: "Hiddify, NekoBox, NekoRay, Exclave, Karing, Throne, Podkop",
    file: (tier) => `${tier}.singbox.srs`,
    extra: [{ title: "source JSON", file: (tier) => `${tier}.singbox.json` }],
    steps: ["Добавьте remote rule-set с этой ссылкой и правило direct"],
    snippet: (tier, url) =>
      [
        "{",
        '  "route": {',
        `    "rules": [{ "rule_set": ["${tier}"], "outbound": "direct" }],`,
        `    "rule_set": [{ "type": "remote", "tag": "${tier}", "format": "binary", "url": "${url}" }]`,
        "  }",
        "}",
      ].join("\n"),
  },
  {
    id: "xray",
    title: "Xray",
    apps: "v2rayN, v2rayNG, v2RayTun, V2Box, Happ, Streisand, v2rayA, XKeen",
    file: () => "geoip.dat",
    extra: [
      { title: "geosite.dat", file: () => "geosite.dat" },
      { title: "правила v2rayN", file: (tier) => `${tier}.v2rayn.json` },
      { title: "профиль Happ", file: (tier) => `${tier}.happ.json` },
    ],
    steps: [
      "Положите geoip.dat и geosite.dat в каталог ресурсов клиента",
      "В правилах маршрутизации используйте теги ниже с outbound direct",
    ],
    snippet: (tier) => `geoip:${tier}\ngeosite:${tier}`,
  },
  {
    id: "clash",
    title: "Clash",
    apps: "Mihomo, Clash Verge, Clash Mi, Clash Party, CMFA, FlClash, Stash",
    file: (tier) => `${tier}.mihomo.mrs`,
    extra: [
      { title: "YAML ipcidr", file: (tier) => `${tier}.mihomo.yaml` },
      { title: "YAML classical", file: (tier) => `${tier}.clash.yaml` },
    ],
    steps: ["Добавьте rule-provider и правило RULE-SET с политикой DIRECT"],
    snippet: (tier, url) =>
      [
        "rule-providers:",
        `  ${tier}:`,
        "    type: http",
        "    behavior: ipcidr",
        "    format: mrs",
        `    url: "${url}"`,
        "    interval: 86400",
        "rules:",
        `  - RULE-SET,${tier},DIRECT,no-resolve`,
      ].join("\n"),
  },
  {
    id: "surge",
    title: "Shadowrocket",
    apps: "Surge, Loon, Egern",
    file: (tier) => `${tier}.surge.list`,
    steps: ["Rules -> + -> RULE-SET, вставьте ссылку, политика DIRECT"],
    snippet: (_, url) => `RULE-SET,${url},DIRECT,no-resolve`,
  },
  {
    id: "quantumultx",
    title: "Quantumult X",
    apps: "iOS",
    file: (tier) => `${tier}.quantumultx.list`,
    steps: ["Settings -> Rules -> Filter remote -> +, вставьте ссылку"],
  },
  {
    id: "mikrotik",
    title: "MikroTik",
    apps: "RouterOS",
    file: (tier) => `${tier}.mikrotik.rsc`,
    extra: [{ title: "IPv6", file: (tier) => `${tier}.mikrotik-ipv6.rsc` }],
    steps: [
      "Скачайте скрипт на роутер и импортируйте, address-list пересоздаётся",
    ],
    snippet: (tier, url) =>
      `/tool fetch url="${url}" dst-path=${tier}.mikrotik.rsc\n/import file-name=${tier}.mikrotik.rsc`,
  },
  {
    id: "keenetic",
    title: "Keenetic",
    apps: "KeeneticOS, XKeen",
    file: (tier) => `${tier}.keenetic.bat`,
    extra: [
      { title: "команды CLI", file: (tier) => `${tier}.keenetic-cli.txt` },
    ],
    steps: [
      "Маршрутизация -> Загрузить из файла, выберите файл и интерфейс провайдера",
    ],
  },
  {
    id: "openwrt",
    title: "OpenWrt",
    apps: "fw4, dnsmasq",
    file: (tier) => `${tier}.openwrt.nft`,
    extra: [
      { title: "dnsmasq nftset", file: (tier) => `${tier}.dnsmasq.conf` },
    ],
    steps: [
      "Примените набор командой ниже, затем добавьте правило policy routing",
    ],
    snippet: (tier, url) =>
      `wget -O /tmp/${tier}.nft "${url}"\nnft -f /tmp/${tier}.nft`,
  },
  {
    id: "desktop",
    title: "Windows",
    apps: "route add",
    file: (tier) => `${tier}.windows.bat`,
    extra: [],
    steps: [
      "Откройте командную строку от администратора",
      "Запустите файл, передав адрес шлюза провайдера аргументом. Маршруты действуют до перезагрузки",
    ],
  },
  {
    id: "text",
    title: "Просто списки",
    apps: "ipset, скрипты",
    file: (tier) => `${tier}.ipv4.txt`,
    extra: [
      { title: "IPv6", file: (tier) => `${tier}.ipv6.txt` },
      { title: "домены", file: (tier) => `${tier}.domains.txt` },
    ],
    steps: ["Подсети по строке без комментариев"],
  },
];

// Клиенты наследуют форматы и инструкции своего движка
const VARIANTS: IPresetVariant[] = [
  {
    id: "linux",
    base: "desktop",
    title: "Linux",
    apps: "ip route",
    file: (tier) => `${tier}.linux.sh`,
    extra: [],
    steps: [
      "Откройте терминал в папке со скачанным файлом",
      "Запустите sudo sh имя-файла шлюз-IPv4. Вторым аргументом можно передать шлюз IPv6",
    ],
  },
  {
    id: "macos",
    base: "desktop",
    title: "macOS",
    apps: "route",
    file: (tier) => `${tier}.macos.sh`,
    extra: [],
    steps: [
      "Откройте терминал в папке со скачанным файлом",
      "Запустите sudo sh имя-файла шлюз-IPv4. Вторым аргументом можно передать шлюз IPv6",
    ],
  },
  {
    id: "happ",
    base: "xray",
    title: "Happ",
    apps: "Android, iOS, Windows, macOS",
    file: (tier) => `${tier}.happ.json`,
    extra: [],
    steps: [
      "Скачайте профиль маршрутизации",
      "Импортируйте его в разделе маршрутизации Happ и включите профиль",
    ],
    snippet: null,
  },
  {
    id: "hiddify",
    base: "singbox",
    title: "Hiddify",
    apps: "sing-box",
  },
  {
    id: "karing",
    base: "singbox",
    title: "Karing",
    apps: "sing-box",
  },
  {
    id: "nekobox",
    base: "singbox",
    title: "NekoBox",
    apps: "Android, sing-box",
  },
  {
    id: "throne",
    base: "singbox",
    title: "Throne",
    apps: "Windows, Linux, macOS",
  },
  {
    id: "v2rayn",
    base: "xray",
    title: "v2rayN",
    apps: "Xray",
    file: (tier) => `${tier}.v2rayn.json`,
    extra: [],
    steps: [
      "Скопируйте содержимое JSON-файла",
      "Откройте настройки маршрутизации v2rayN и импортируйте правила из буфера обмена",
    ],
    snippet: null,
  },
  {
    id: "v2rayng",
    base: "xray",
    title: "v2rayNG",
    apps: "Android, Xray",
  },
  {
    id: "streisand",
    base: "xray",
    title: "Streisand",
    apps: "iOS, Xray",
  },
  {
    id: "clashverge",
    base: "clash",
    title: "Clash Verge Rev",
    apps: "Windows, Linux, macOS",
  },
  {
    id: "flclash",
    base: "clash",
    title: "FlClash",
    apps: "Mihomo",
  },
  {
    id: "surge-app",
    base: "surge",
    title: "Surge",
    apps: "iOS, macOS",
  },
  {
    id: "loon",
    base: "surge",
    title: "Loon",
    apps: "iOS",
  },
  {
    id: "amneziawg",
    base: "wireguard",
    title: "AmneziaWG",
    apps: "Android, iOS, Windows, macOS",
  },
  {
    id: "podkop",
    base: "singbox",
    title: "Podkop",
    apps: "OpenWrt, sing-box",
    steps: [
      "В настройках Podkop добавьте внешний список rule-set (SRS) с этой ссылкой и направьте его в direct",
    ],
  },
  {
    id: "v2raytun",
    base: "xray",
    title: "v2RayTun",
    apps: "Android, iOS, Windows, macOS",
  },
  {
    id: "v2box",
    base: "xray",
    title: "V2Box",
    apps: "Android, iOS, macOS",
  },
  {
    id: "nekoray",
    base: "singbox",
    title: "NekoRay",
    apps: "Windows, Linux, macOS",
  },
  {
    id: "exclave",
    base: "singbox",
    title: "Exclave",
    apps: "Android, sing-box",
  },
  {
    id: "clashmi",
    base: "clash",
    title: "Clash Mi",
    apps: "Android, iOS, Windows, macOS",
  },
  {
    id: "cmfa",
    base: "clash",
    title: "Clash Meta (CMFA)",
    apps: "Android, Mihomo",
  },
  {
    id: "clashparty",
    base: "clash",
    title: "Clash Party",
    apps: "Windows, Linux, macOS",
  },
  {
    id: "stash",
    base: "clash",
    title: "Stash",
    apps: "iOS, macOS",
  },
  {
    id: "egern",
    base: "surge",
    title: "Egern",
    apps: "iOS",
  },
  {
    id: "invisibleman",
    base: "xray",
    title: "Invisible Man XRay",
    apps: "Windows, Linux, macOS",
  },
  {
    id: "v2raya",
    base: "xray",
    title: "v2rayA",
    apps: "Linux, роутеры, Xray",
  },
];

/**
 * Определить порядок клиента на первом экране
 */
const priority = ({ id }: IPresetClient): number => {
  const index = FEATURED.indexOf(id);

  return index < 0 ? FEATURED.length : index;
};

export const CLIENTS: IPresetClient[] = [
  ...BASE_CLIENTS,
  ...VARIANTS.map((variant) => ({
    ...BASE_CLIENTS.find((client) => client.id === variant.base)!,
    ...variant,
  })),
].sort((a, b) => priority(a) - priority(b));
