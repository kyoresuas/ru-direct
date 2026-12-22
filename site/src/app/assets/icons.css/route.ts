import { readFileSync } from "node:fs";
import { CLIENTS } from "@/app/constants/clients";
import { SERVICE_ICONS } from "@/app/constants/services";

export const dynamic = "force-static";

/**
 * Собрать логотипы клиентов и сервисов в один файл со стилями
 */
export const GET = () => {
  const clients = CLIENTS.filter(({ id }) => id !== "text").map(
    ({ id }) => `clients/${id}`,
  );
  const services = Object.values(SERVICE_ICONS).map((id) => `services/${id}`);
  const icons = [...clients, ...services].map((path) => {
    const data = readFileSync(`public/assets/${path}.webp`, "base64");

    return `--${path.replace("/", "-")}:url(data:image/webp;base64,${data});`;
  });

  const mark = readFileSync("public/assets/mark.svg", "base64");
  const css = `:root{--mark:url(data:image/svg+xml;base64,${mark});${icons.join("")}}`;

  return new Response(css, { headers: { "Content-Type": "text/css" } });
};
