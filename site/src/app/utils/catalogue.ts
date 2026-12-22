import type { ICategory, ICatalogue } from "@/types/services";

const BANKS = [
  "Сбербанк",
  "Т-Банк",
  "ВТБ",
  "Альфа-Банк",
  "Газпромбанк",
  "Райффайзенбанк",
];

/**
 * Проверить список строк
 */
const isStringList = (value: unknown) =>
  Array.isArray(value) &&
  value.every((item) => typeof item === "string" && item.trim());

/**
 * Проверить каталог с учётом старого формата без подсетей
 */
export const isValidCatalogue = (data: ICatalogue): boolean => {
  if (!Array.isArray(data?.categories) || !data.categories.length) return false;

  for (const category of data.categories) {
    if (
      typeof category?.id !== "string" ||
      !category.id.trim() ||
      typeof category.title !== "string" ||
      !category.title.trim() ||
      !Array.isArray(category.services) ||
      !category.services.length
    ) {
      return false;
    }

    for (const service of category.services) {
      if (typeof service?.name !== "string" || !service.name.trim())
        return false;
      if (service.apps !== undefined && !isStringList(service.apps))
        return false;
    }
  }

  const services = data.categories.flatMap((category) => category.services);

  if (
    services.every(({ ipv4, ipv6 }) => ipv4 === undefined && ipv6 === undefined)
  ) {
    return true;
  }

  return services.every(
    ({ tier, ipv4, ipv6 }) =>
      (tier === "lite" || tier === "standard") &&
      isStringList(ipv4) &&
      isStringList(ipv6),
  );
};

/**
 * Сгруппировать банки и госуслуги в начале каталога
 */
export const catalogueGroups = (categories: ICategory[], mobile: boolean) => {
  const banks = categories.find((category) => category.id === "banks");
  const government = categories.find(
    (category) => category.id === "government",
  );

  if (!banks || !government) return categories;

  const names = mobile ? BANKS.slice(0, 4) : BANKS;
  const featured = banks.services
    .filter((service) => names.includes(service.name))
    .sort((a, b) => names.indexOf(a.name) - names.indexOf(b.name));

  return [
    { ...banks, services: featured },
    government,
    {
      id: "other-banks",
      title: "Остальные банки",
      services: banks.services.filter(
        (service) => !names.includes(service.name),
      ),
    },
    ...categories.filter(
      (category) => category !== banks && category !== government,
    ),
  ].filter((category) => category.services.length);
};

/**
 * Поиск по сервису, приложению и категории
 */
export const findServices = (categories: ICategory[], query: string) =>
  categories
    .map((category) => ({
      ...category,
      services: category.services.filter((service) =>
        [service.name, category.title, ...(service.apps ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(query),
      ),
    }))
    .filter((category) => category.services.length);
