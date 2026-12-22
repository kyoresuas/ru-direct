import { buildList } from "@/app/utils/custom";
import { isListFormat } from "@/app/constants/custom";
import type { ListFormat, ISelection, IService } from "@/types/services";

export { getNetworks } from "@/app/utils/custom";

/**
 * Сохранить выбор во фрагменте ссылки
 */
export const selectionUrl = ({ format, names }: ISelection) => {
  const url = new URL(location.href);
  const params = new URLSearchParams({
    v: "1",
    format,
    services: JSON.stringify([...names].sort()),
  });

  url.search = "";
  url.hash = `services?${params}`;

  return url.href;
};

/**
 * Прочитать набор из ссылки
 */
export const parseSelection = (hash: string): ISelection => {
  if (hash.length > 32768) throw new Error("Слишком длинная ссылка на набор");

  const params = new URLSearchParams(hash.slice("#services?".length));
  const format = params.get("format");

  if (params.get("v") !== "1") {
    throw new Error("Эта версия ссылки на набор не поддерживается");
  }

  if (!isListFormat(format)) {
    throw new Error("В ссылке указан неизвестный формат");
  }

  const names: unknown = JSON.parse(params.get("services") || "null");

  if (
    !Array.isArray(names) ||
    names.length > 500 ||
    names.some((name) => typeof name !== "string" || !name || name.length > 128)
  ) {
    throw new Error("Некорректный список сервисов в ссылке");
  }

  return { format, names: [...new Set<string>(names)] };
};

/**
 * Скачать список в формате клиента
 */
export const downloadList = (services: IService[], format: ListFormat) => {
  const file = buildList(services, format);
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = file.name;

  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
