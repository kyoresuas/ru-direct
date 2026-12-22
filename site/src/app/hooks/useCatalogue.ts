import { loadData } from "@/app/utils/release";
import { useState, useLayoutEffect } from "react";
import { isValidCatalogue } from "@/app/utils/catalogue";
import { readSession, writeSession } from "@/app/utils/session";
import { parseSelection, selectionUrl } from "@/app/utils/selection";
import type { ICatalogue, ISelection, ListFormat } from "@/types/services";

/**
 * Каталог и выбранные сервисы
 */
export const useCatalogue = (active: boolean) => {
  const [catalogue, setCatalogue] = useState<ICatalogue>();
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [warning, setWarning] = useState("");
  const [selection, setSelection] = useState<ISelection>({
    names: [],
    format: "amnezia",
  });

  useLayoutEffect(() => {
    if (!active || failed) return;

    const cached = readSession<ICatalogue>("catalogue", 86_400_000);

    const available = cached && isValidCatalogue(cached);

    if (available) {
      setCatalogue(cached);
      if (readSession("catalogue", 60_000)) return;
    }

    let cancelled = false;

    /**
     * Загрузить и проверить каталог
     */
    const loadCatalogue = async () => {
      try {
        const data = await loadData<ICatalogue>("services.json");

        if (!isValidCatalogue(data)) throw new Error("Некорректный каталог");
        if (cancelled) return;

        writeSession("catalogue", data);
        setCatalogue(data);
      } catch {
        if (cancelled) return;

        if (available)
          setWarning(
            "Не удалось обновить каталог. Показаны сохранённые данные",
          );
        else setFailed(true);
      }
    };

    void loadCatalogue();

    return () => {
      cancelled = true;
    };
  }, [active, failed]);

  useLayoutEffect(() => {
    if (!catalogue) return;

    /**
     * Открыть набор из ссылки или текущей вкладки
     */
    const restoreSelection = () => {
      const hash = location.hash.startsWith("#services?")
        ? location.hash
        : readSession<string>("selection");

      if (!hash) return;

      setWarning("");

      try {
        const { names, format } = parseSelection(hash);
        const services = catalogue.categories.flatMap(
          (category) => category.services,
        );
        const available = new Set(services.map((service) => service.name));
        const missing = names.filter((name) => !available.has(name));

        setSelection({
          names: names.filter((name) => available.has(name)),
          format,
        });
        writeSession("selection", hash);

        if (missing.length) {
          setWarning(
            `Сервисы из ссылки отсутствуют в каталоге: ${missing.join(", ")}`,
          );
        }
      } catch (error) {
        setSelection({ names: [], format: "amnezia" });
        setWarning(
          error instanceof Error && !(error instanceof SyntaxError)
            ? error.message
            : "Некорректный список сервисов в ссылке",
        );
      }
    };

    restoreSelection();

    /**
     * Открыть другую ссылку на набор без перезагрузки
     */
    const openLink = () => {
      if (!location.hash.startsWith("#services?")) return;

      setQuery("");
      restoreSelection();
    };

    window.addEventListener("hashchange", openLink);

    return () => window.removeEventListener("hashchange", openLink);
  }, [catalogue]);

  /**
   * Сохранить набор и обновить открытую ссылку
   */
  const save = (next: ISelection) => {
    const url = new URL(selectionUrl(next));

    setWarning("");
    setSelection(next);
    writeSession("selection", url.hash);

    if (location.hash.startsWith("#services?"))
      history.replaceState(null, "", url);
  };

  /**
   * Добавить или убрать сервис
   */
  const toggle = (name: string) => {
    const { names, format } = selection;

    save({
      format,
      names: names.includes(name)
        ? names.filter((item) => item !== name)
        : [...names, name],
    });
  };

  return {
    ...selection,
    catalogue,
    failed,
    query,
    warning,
    setQuery,
    toggle,
    setFormat: (format: ListFormat) => save({ ...selection, format }),
    retry: () => setFailed(false),
    clear: () => save({ ...selection, names: [] }),
  };
};
