const plural = new Intl.PluralRules("ru");
const number = new Intl.NumberFormat("ru-RU");

/**
 * Склонить слово по числу
 */
const countLabel = (count: number, one: string, few: string, many: string) => {
  const form = plural.select(count);
  const label = form === "one" ? one : form === "few" ? few : many;

  return `${number.format(count)} ${label}`;
};

/**
 * Количество сервисов и подсетей
 */
export const summaryText = (services: number, networks: number) => {
  const names = countLabel(services, "сервис", "сервиса", "сервисов");
  const ranges = countLabel(networks, "подсеть", "подсети", "подсетей");

  return `${names} · ${ranges}`;
};
