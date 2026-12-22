import { releaseUrl } from "@/app/utils/release";
import { REPO_URL, SITE_URL } from "@/app/constants/routes";

const LICENSE = "https://opensource.org/license/mit";
const FILES = [
  "ru-lite.amnezia.json",
  "ru-standard.amnezia.json",
  "ru-full.amnezia.json",
  "manifest.json",
];

const DATASET = {
  "@type": "Dataset",
  "@id": `${SITE_URL}#dataset`,
  name: "RU Direct: российские подсети и домены для раздельного туннелирования",
  alternateName: ["ru-lite", "ru-standard", "ru-full", "ru-direct"],
  description:
    "Списки российских IPv4 и IPv6 подсетей и доменов для раздельного туннелирования. Три уровня Lite, Standard и Full. Готовые файлы для AmneziaVPN, WireGuard, sing-box, Xray, Clash, MikroTik, Keenetic и OpenWrt. Источники — RIPE, DNS и аудит приложений. Защитные исключения применяются к IP-спискам.",
  url: SITE_URL,
  sameAs: REPO_URL,
  identifier: REPO_URL,
  license: LICENSE,
  isAccessibleForFree: true,
  inLanguage: "ru",
  creator: {
    "@type": "Person",
    name: "kyoresuas",
    url: "https://github.com/kyoresuas",
  },
  keywords: [
    "split tunneling",
    "раздельное туннелирование",
    "AmneziaVPN",
    "AmneziaWG",
    "WireGuard",
    "sing-box",
    "Xray",
    "Clash",
    "MikroTik",
    "Keenetic",
    "OpenWrt",
    "CIDR",
    "IPv4",
    "IPv6",
    "Russia",
    "geoip",
    "ru-direct",
  ],
  spatialCoverage: { "@type": "Place", name: "Russia" },
  dateModified: process.env.GENERATED_AT?.trim() || undefined,
  distribution: FILES.map((name) => ({
    "@type": "DataDownload",
    name,
    encodingFormat: "application/json",
    contentUrl: releaseUrl(name),
  })),
  isBasedOn: ["https://stat.ripe.net/", "https://www.rustore.ru/"],
};

const GENERATOR = {
  "@type": "SoftwareSourceCode",
  "@id": `${SITE_URL}#generator`,
  name: "RU Direct generator",
  description:
    "Генератор списков: RIPE Stat, DNS, аудит APK, guard от чужих CDN, 27 форматов из одного источника",
  codeRepository: REPO_URL,
  programmingLanguage: "TypeScript",
  runtimePlatform: "Node.js >= 22",
  license: LICENSE,
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  name: "RU Direct",
  url: SITE_URL,
  inLanguage: "ru",
  description:
    "Российские сайты напрямую, остальное через VPN. Списки подсетей и доменов для раздельного туннелирования в 27 форматах.",
};

/**
 * Разметка сайта, генератора и списков для поисковиков
 */
const JsonLd = () => {
  const data = {
    "@context": "https://schema.org",
    "@graph": [DATASET, GENERATOR, WEBSITE],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default JsonLd;
