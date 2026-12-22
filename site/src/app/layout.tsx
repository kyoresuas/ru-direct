import "./globals.scss";
import { readFileSync } from "node:fs";
import type { PropsWithChildren } from "react";
import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/app/constants/routes";

export const metadata: Metadata = {
  icons: {
    icon: { url: `${BASE_PATH}/assets/mark.svg`, type: "image/svg+xml" },
    apple: `${BASE_PATH}/assets/apple-touch-icon.png`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Основной шаблон сайта
 */
const RootLayout = ({ children }: PropsWithChildren) => (
  <html lang="ru" suppressHydrationWarning>
    <head>
      <script
        dangerouslySetInnerHTML={{
          __html: `
        document.documentElement.dataset.initial = location.hash.split("?")[0] === "#services" ? "services" : "preset";
      `,
        }}
      />
      <link rel="stylesheet" href={`${BASE_PATH}/assets/icons.css`} />
      <link rel="describedby" href={`${BASE_PATH}/llms.txt`} />
    </head>
    <body>
      <div
        hidden
        dangerouslySetInnerHTML={{
          __html: readFileSync("public/assets/ui.svg", "utf8"),
        }}
      />
      {children}
    </body>
  </html>
);

export default RootLayout;
