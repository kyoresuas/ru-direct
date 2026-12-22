import type { Metadata } from "next";
import { REPO, SITE_URL } from "@/app/constants/routes";

const TITLE = "RU Direct: списки для раздельного туннелирования";
const IMAGE = {
  url: `${SITE_URL}assets/og.png`,
  alt: "rudirect. Российские сервисы напрямую, остальной трафик через VPN",
};

export const HOME_METADATA: Metadata = {
  title: "RU Direct — списки IP для AmneziaVPN и раздельного туннелирования",
  description:
    "Списки российских IP для AmneziaVPN, WireGuard, sing-box и роутеров. Три уровня, проверка IPv4/IPv6 и свой список сервисов. Российские сайты напрямую, остальное через VPN.",
  alternates: {
    canonical: SITE_URL,
    types: {
      "text/markdown": `https://raw.githubusercontent.com/${REPO}/main/README.md`,
    },
  },
  robots: "index, follow, max-snippet:-1, max-image-preview:large",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "RU Direct",
    url: SITE_URL,
    title: TITLE,
    description:
      "Выберите VPN-клиент и скачайте готовый список. Три уровня, проверка IP и персональный список сервисов. Бесплатно, без рекламы.",
    images: [{ ...IMAGE, type: "image/png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Российские сайты напрямую, остальное через VPN. Готовые списки, проверка IP и конструктор для AmneziaVPN.",
    images: [IMAGE],
  },
};
