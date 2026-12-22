import styles from "./styles.module.scss";
import Search from "@/app/components/Search";
import AppIcon from "@/app/components/AppIcon";
import { handleRadioKey } from "../navigation";
import Skeleton from "@/app/components/Skeleton";
import { REPO_URL } from "@/app/constants/routes";
import { CLIENTS } from "@/app/constants/clients";
import { useRef, useState, useEffect } from "react";
import { MOBILE_QUERY } from "@/app/constants/media";
import type { IClientPickerProps } from "@/types/preset";

/**
 * Поиск и выбор клиента по названию или движку
 */
const ClientPicker: React.FC<IClientPickerProps> = ({ client, onSelect }) => {
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const selected = useRef<HTMLLabelElement>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const clients = CLIENTS.filter((item) =>
    `${item.title} ${item.apps}`.toLowerCase().includes(query),
  );

  useEffect(() => {
    if (list.current) list.current.scrollTop = 0;
  }, [query]);

  useEffect(() => {
    const grid = list.current;
    const row = selected.current;

    if (!grid || !row || query) return;

    /**
     * Показать выбранный клиент без прокрутки страницы
     */
    const showSelected = () => {
      const top = row.offsetTop;
      const bottom = top + row.offsetHeight;

      if (top < grid.scrollTop) grid.scrollTop = top;
      else if (bottom > grid.scrollTop + grid.clientHeight) {
        grid.scrollTop = bottom - grid.clientHeight;
      }
    };

    const observer = new ResizeObserver(showSelected);

    observer.observe(grid);

    return () => observer.disconnect();
  }, [client.id, query]);

  /**
   * Закрыть выбор на телефоне и вернуть фокус к клиенту
   */
  const closePicker = () => {
    if (!window.matchMedia(MOBILE_QUERY).matches) return;

    setOpen(false);
    setSearch("");
    toggle.current?.focus();
  };

  return (
    <div className={`panel ${styles.clients}`}>
      <button
        ref={toggle}
        className={styles.toggle}
        id="client-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="client-picker"
        onClick={() => (open ? closePicker() : setOpen(true))}
      >
        <AppIcon client={client.id} />
        <span>{client.title}</span>
        <Skeleton field="client" />
      </button>

      <div
        className={styles.picker}
        id="client-picker"
        onKeyDown={(event) => {
          if (event.key === "Escape") closePicker();
        }}
      >
        <Search
          id="client-search"
          placeholder="Найти клиент"
          label="Найти VPN-клиент"
          controls="clients"
          value={search}
          onChange={setSearch}
        />

        <div
          ref={list}
          className="list-grid"
          id="clients"
          role="radiogroup"
          aria-label="VPN-клиент"
          hidden={!clients.length}
          onKeyDown={handleRadioKey}
        >
          {clients.map((item) => (
            <label
              key={item.id}
              ref={client.id === item.id ? selected : undefined}
              className="list-item"
              title={item.apps}
            >
              <AppIcon client={item.id} />
              <span>{item.title}</span>
              <input
                type="radio"
                name="client"
                className="radio-input"
                value={item.id}
                checked={client.id === item.id}
                onChange={() => onSelect(item)}
                onClick={closePicker}
              />
            </label>
          ))}
        </div>

        <p
          className="hint"
          id="client-empty"
          role="status"
          hidden={Boolean(clients.length)}
        >
          Такого клиента нет. Попробуйте название его движка или «Просто
          списки».
        </p>
      </div>

      <noscript>
        <p className="hint">
          Поддерживаются AmneziaVPN, WireGuard, sing-box, Hiddify, Xray, Clash,
          MikroTik, Keenetic и OpenWrt. Для выбора клиента нужен JavaScript.{" "}
          <a href={`${REPO_URL}/releases/latest`}>Скачать файлы релиза</a>
        </p>
      </noscript>
    </div>
  );
};

export default ClientPicker;
