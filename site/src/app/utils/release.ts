import { REPO, REPO_URL } from "@/app/constants/routes";

/**
 * Ссылка на файл релиза
 */
export const releaseUrl = (file: string) =>
  `${REPO_URL}/releases/latest/download/${file}`;

/**
 * Ссылка для подписки
 */
export const cdnUrl = (file: string) =>
  `https://cdn.jsdelivr.net/gh/${REPO}@release/${file}`;

/**
 * Загрузить файл из ветки release или с CDN
 */
const loadFile = async <T>(
  file: string,
  parse: (response: Response) => Promise<T>,
): Promise<T> => {
  const sources = [
    `https://raw.githubusercontent.com/${REPO}/release/${file}`,
    cdnUrl(file),
  ];

  for (const url of sources) {
    try {
      const response = await fetch(url, {
        cache: "no-cache",
        signal: AbortSignal.timeout(8000),
      });

      if (response.ok) return await parse(response);
    } catch {
      continue;
    }
  }

  throw new Error("Источники списков недоступны. Попробуйте ещё раз позже");
};

/**
 * Загрузить JSON
 */
export const loadData = <T>(file: string) =>
  loadFile<T>(file, (response) => response.json());

/**
 * Загрузить список подсетей
 */
export const loadText = (file: string) =>
  loadFile(file, (response) => response.text());
