import path from "node:path";
import type { ICategory } from "@/types/services";
import { readFileSync, readdirSync } from "node:fs";

/**
 * Собрать названия и уровни для первого экрана без загрузки подсетей
 */
export const initialCatalogue = (): ICategory[] => {
  const directory = path.resolve(process.cwd(), "../config/services");

  return readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((file) => {
      const { title, services }: ICategory = JSON.parse(
        readFileSync(path.join(directory, file), "utf8"),
      );

      return {
        id: path.basename(file, ".json"),
        title,
        services: services.map(({ name, tier }) => ({
          name,
          tier,
          ipv4: [],
          ipv6: [],
        })),
      };
    });
};
