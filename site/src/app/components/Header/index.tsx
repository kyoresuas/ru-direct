import Icon from "@/app/components/Icon";
import styles from "./styles.module.scss";
import Brand from "@/app/components/Brand";
import type { IHeaderProps } from "@/types/ui";
import Skeleton from "@/app/components/Skeleton";
import { REPO, REPO_URL } from "@/app/constants/routes";
import { readSession, writeSession } from "@/app/utils/session";
import { useState, useLayoutEffect, type KeyboardEvent } from "react";

/**
 * Шапка и переключатель списков
 */
const Header: React.FC<IHeaderProps> = ({ custom, onChange }) => {
  const [stars, setStars] = useState<number | null>();

  useLayoutEffect(() => {
    /**
     * Загрузить число звёзд на GitHub
     */
    const loadStars = async () => {
      try {
        const response = await fetch(`https://api.github.com/repos/${REPO}`, {
          signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) return setStars(null);

        const { stargazers_count: count } = await response.json();

        if (!Number.isInteger(count) || count < 0) return setStars(null);

        writeSession("stars", count);
        setStars(count);
      } catch {
        setStars(null);
      }
    };

    const cached = readSession<number>("stars");

    if (typeof cached === "number") setStars(cached);
    if (readSession("stars", 300_000) === undefined) void loadStars();
  }, []);

  /**
   * Переключить вкладку с клавиатуры
   */
  const changeTab = (event: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

    event.preventDefault();

    const next =
      event.key === "Home" ? false : event.key === "End" ? true : !custom;

    onChange(next);
    document.getElementById(next ? "custom-tab" : "preset-tab")?.focus();
  };

  return (
    <header className={styles.header}>
      <a
        className="brand-link"
        href={custom ? "#services" : "#setup"}
        aria-label="rudirect, главная"
      >
        <Brand />
      </a>

      <div
        className={`segmented ${styles.tabs}`}
        role="tablist"
        aria-label="Способ создания списка"
        onKeyDown={changeTab}
      >
        <button
          id="preset-tab"
          role="tab"
          aria-selected={!custom}
          aria-controls="preset-panel"
          tabIndex={custom ? -1 : 0}
          onClick={() => onChange(false)}
        >
          Готовый список
        </button>
        <button
          id="custom-tab"
          role="tab"
          aria-selected={custom}
          aria-controls="services"
          tabIndex={custom ? 0 : -1}
          onClick={() => onChange(true)}
        >
          Свой список
        </button>
      </div>

      <nav aria-label="Навигация">
        <a className={styles.check} href="#check" aria-label="Проверить адрес">
          <Icon name="globe" />
          <span>Проверить адрес</span>
        </a>
        <a
          className={styles.repo}
          href={REPO_URL}
          aria-label={
            stars == null
              ? "RU Direct на GitHub"
              : `RU Direct на GitHub, звёзд: ${stars}`
          }
        >
          <Icon name="github" />
          <Icon name="star" />
          {stars === undefined && <Skeleton field="stars" />}
          {stars != null && <span>{stars.toLocaleString("ru-RU")}</span>}
        </a>
      </nav>
    </header>
  );
};

export default Header;
