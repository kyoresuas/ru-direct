"use client";

import styles from "./styles.module.scss";
import Header from "@/app/components/Header";
import { useState, useLayoutEffect } from "react";
import Preset from "@/app/components/Home/Preset";
import type { ICatalogue } from "@/types/services";
import Builder from "@/app/components/Home/Builder";

/**
 * Выбор готового или персонального списка
 */
const Setup = ({
  categories,
  children,
}: React.PropsWithChildren<ICatalogue>) => {
  const [custom, setCustom] = useState(false);

  /**
   * Сохранить вкладку в адресе страницы
   */
  const changeTab = (next: boolean) => {
    if (custom === next) return;

    history.replaceState(null, "", next ? "#services" : "#setup");
    setCustom(next);
  };

  useLayoutEffect(() => {
    /**
     * Открыть вкладку из ссылки
     */
    const openTab = () => {
      const [tab] = location.hash.split("?");

      if (tab === "#services") {
        setCustom(true);
        if (location.hash.startsWith("#services?")) window.scrollTo(0, 0);
      }
      if (tab === "#setup") setCustom(false);
    };

    openTab();
    const root = document.documentElement;

    delete root.dataset.initial;
    delete root.dataset.restoring;
    delete root.dataset.full;
    root.style.removeProperty("--initial-icon");
    window.addEventListener("hashchange", openTab);

    return () => window.removeEventListener("hashchange", openTab);
  }, []);

  return (
    <>
      <Header custom={custom} onChange={changeTab} />
      <main>
        <section id="setup" aria-label="Настройка списка" tabIndex={-1}>
          <div className={styles.intro} data-custom={custom}>
            <h1>
              <span className={styles.presetTitle}>Выберите VPN-клиент</span>
              <span className={styles.mobileTitle}>Готовый список</span>
              <span className={styles.customTitle}>Выберите сервисы</span>
            </h1>
            <p>
              Сервисы из списка работают напрямую, остальной трафик идёт через
              VPN
            </p>
          </div>

          <div
            className={styles.columns}
            id="preset-panel"
            role="tabpanel"
            aria-labelledby="preset-tab"
            hidden={custom}
          >
            <Preset />
          </div>
          <div
            className={styles.columns}
            id="services"
            role="tabpanel"
            aria-labelledby="custom-tab"
            hidden={!custom}
          >
            <Builder active={custom} categories={categories} />
          </div>
        </section>
        {children}
      </main>
    </>
  );
};

export default Setup;
