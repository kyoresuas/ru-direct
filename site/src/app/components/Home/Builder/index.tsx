"use client";

import Selection from "./Selection";
import styles from "./styles.module.scss";
import Search from "@/app/components/Search";
import AppIcon from "@/app/components/AppIcon";
import { MOBILE_QUERY } from "@/app/constants/media";
import type { IBuilderProps } from "@/types/services";
import { useCatalogue } from "@/app/hooks/useCatalogue";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { catalogueGroups, findServices } from "@/app/utils/catalogue";

/**
 * Конструктор списка
 */
const Builder: React.FC<IBuilderProps> = ({ active, categories: initial }) => {
  const list = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const {
    catalogue,
    failed,
    names,
    format,
    query,
    warning,
    setQuery,
    toggle,
    setFormat,
    clear,
    retry,
  } = useCatalogue(active);

  useLayoutEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);

    /**
     * Обновить раскладку каталога
     */
    const resize = () => setMobile(media.matches);

    resize();
    media.addEventListener("change", resize);

    return () => media.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    if (list.current) list.current.scrollTop = 0;
  }, [query]);

  if (failed) {
    return (
      <div className="panel" role="status">
        Каталог недоступен
        <button type="button" className="text-button" onClick={retry}>
          Повторить
        </button>
      </div>
    );
  }

  const categories = catalogue?.categories ?? initial;
  const services = categories.flatMap((category) => category.services);
  const ready = services.every(
    ({ ipv4, ipv6 }) => Array.isArray(ipv4) && Array.isArray(ipv6),
  );

  if (!ready) {
    return (
      <div className="panel">
        <p>
          Конструктор появится после следующей публикации данных. Сейчас
          доступны готовые уровни
        </p>
        {categories.map((category) => (
          <p key={category.id} className="hint">
            {category.title}:{" "}
            {category.services.map(({ name }) => name).join(", ")}
          </p>
        ))}
      </div>
    );
  }

  const search = query.trim().toLowerCase();
  const groups = search
    ? findServices(categories, search)
    : catalogueGroups(categories, mobile);
  const count = groups.reduce(
    (total, category) => total + category.services.length,
    0,
  );

  return (
    <>
      <div
        className={`panel ${styles.catalogue}`}
        inert={!catalogue}
        aria-busy={!catalogue}
      >
        <Search
          id="service-search"
          placeholder="Найти сервис"
          controls="service-list"
          value={query}
          onChange={setQuery}
        />
        {warning && (
          <p className="hint" role="alert">
            {warning}
          </p>
        )}
        {search && (
          <p className="hint" role="status">
            {count ? `Найдено: ${count}` : "Сервисы не найдены"}
          </p>
        )}

        <div className={styles.list} id="service-list" ref={list}>
          {groups.map((category) => (
            <section
              className={styles.category}
              key={category.id}
              data-category={category.id}
            >
              <h2>{category.title}</h2>
              <div className="list-grid">
                {category.services.map(({ name, tier }) => (
                  <label
                    className="list-item"
                    key={name}
                    title={`${name} · ${tier === "lite" ? "Lite" : "Standard"}`}
                  >
                    <AppIcon service={name} />
                    <span>{name === "ФНС и Мой налог" ? "ФНС" : name}</span>
                    <input
                      className="radio-input"
                      type="checkbox"
                      aria-label={name}
                      checked={names.includes(name)}
                      onChange={() => toggle(name)}
                    />
                  </label>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <Selection
        loading={!catalogue}
        names={names}
        services={services.filter(({ name }) => names.includes(name))}
        format={format}
        onClear={clear}
        onRemove={toggle}
        onFormat={setFormat}
      />
    </>
  );
};

export default Builder;
