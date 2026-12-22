import Icon from "@/app/components/Icon";
import styles from "./styles.module.scss";
import AppIcon from "@/app/components/AppIcon";
import { summaryText } from "@/app/utils/count";
import Skeleton from "@/app/components/Skeleton";
import { writeSession } from "@/app/utils/session";
import CopyButton from "@/app/components/CopyButton";
import { CUSTOM_FORMATS } from "@/app/constants/custom";
import type { ListFormat, ISelectionProps } from "@/types/services";
import { useRef, useState, useLayoutEffect, type PointerEvent } from "react";
import { downloadList, getNetworks, selectionUrl } from "@/app/utils/selection";

/**
 * Выбранные сервисы и формат выгрузки
 */
const Selection: React.FC<ISelectionProps> = ({
  services,
  loading,
  names,
  format,
  onClear,
  onRemove,
  onFormat,
}) => {
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");
  const client = CUSTOM_FORMATS.find(({ id }) => id === format)!;
  const handle = useRef<HTMLButtonElement>(null);
  const start = useRef(0);
  const dragged = useRef(false);
  const { cidrs, missing } = getNetworks(services, format);
  const empty = !services.length;
  const status = empty
    ? "Выберите сервисы"
    : summaryText(services.length, cidrs.length);

  const hint = client.hint ?? "По одной подсети в строке";

  useLayoutEffect(() => {
    if (loading) return;

    writeSession("custom-view", {
      url: location.hash,
      names: services.map(({ name }) => name),
      format,
      icon: client.icon,
      text: { status, hint },
    });
  }, [loading, services, client, format, status, hint]);

  /**
   * Скачать список для выбранного клиента
   */
  const download = () => {
    setError("");

    try {
      downloadList(services, format);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Не удалось скачать список",
      );
    }
  };

  /**
   * Раскрыть или свернуть список свайпом
   */
  const swipe = (event: PointerEvent<HTMLButtonElement>) => {
    const distance = event.clientY - start.current;

    if (Math.abs(distance) < 20) return;

    dragged.current = true;
    setOpened(distance < 0);
  };

  return (
    <aside
      className={`panel ${styles.selection}`}
      aria-label="Ваш список"
      inert={loading}
      aria-busy={loading}
      onKeyDown={(event) => {
        if (opened && event.key === "Escape") {
          setOpened(false);
          handle.current?.focus();
        }
      }}
    >
      <button
        ref={handle}
        className={styles.handle}
        type="button"
        aria-expanded={opened && !empty}
        aria-controls="selection-details"
        disabled={empty}
        onPointerDown={(event) => {
          start.current = event.clientY;
          dragged.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={swipe}
        onClick={(event) => {
          if (!dragged.current || !event.detail) setOpened(!opened);
        }}
      >
        {loading ? <Skeleton field="status" /> : status}
      </button>

      <div className={styles.details} id="selection-details">
        <div className={styles.meta}>
          <h2>Ваш список</h2>
          {(!empty || loading) && (
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setOpened(false);
                onClear();
              }}
            >
              Сбросить
            </button>
          )}
        </div>
        {loading ? (
          <p role="status" aria-label="Загружаем подсети">
            <Skeleton field="status" />
          </p>
        ) : !empty ? (
          <p role="status">{status}</p>
        ) : null}
        {empty && (
          <div className={styles.empty} id="empty-selection">
            <Icon name="grid" />
            <p>Выберите сервисы в каталоге</p>
          </div>
        )}
        <div className={styles.chosen}>
          {loading &&
            Array.from({ length: 3 }, (_, index) => (
              <div
                className={styles.item}
                key={index}
                data-chosen=""
                hidden
                suppressHydrationWarning
              >
                <span className="app-icon" suppressHydrationWarning />
                <Skeleton field="chosen" />
                <button type="button" disabled>
                  <Icon name="remove" />
                </button>
              </div>
            ))}
          {services.map(({ name, tier }) => (
            <div className={styles.item} key={name}>
              <AppIcon service={name} />
              <span>
                {name}
                <small>{tier === "lite" ? "Lite" : "Standard"}</small>
              </span>
              <button
                type="button"
                aria-label={`Убрать ${name}`}
                onClick={() => {
                  if (services.length === 1) setOpened(false);
                  onRemove(name);
                }}
              >
                <Icon name="remove" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {missing.length > 0 && (
        <p className={styles.warning} role="status">
          Без подходящих подсетей:{" "}
          {missing
            .slice(0, 3)
            .map(({ name }) => name)
            .join(", ")}
          {missing.length > 3 && ` и ещё ${missing.length - 3}`}
        </p>
      )}

      <div className={styles.controls}>
        <label className={styles.client} id="custom-client">
          <AppIcon client={client.icon} />
          <select
            id="custom-format"
            aria-label="VPN-клиент или формат списка"
            value={format}
            onChange={(event) => {
              setError("");
              onFormat(event.target.value as ListFormat);
            }}
          >
            {CUSTOM_FORMATS.map(({ id, title }) => (
              <option value={id} key={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
        <p className={styles.hint}>
          {loading ? <Skeleton field="hint" /> : hint}
        </p>
        {error && (
          <p className={styles.warning} role="alert">
            {error}
          </p>
        )}
        <button
          id="custom-download"
          className="btn primary"
          type="button"
          disabled={!cidrs.length}
          onClick={download}
        >
          <Icon name="download" />
          Скачать список
        </button>
        <CopyButton
          className={`text-button copy-link ${styles.share}`}
          label="Поделиться списком"
          text={() => selectionUrl({ names, format })}
          mobileShare
          icon="link"
          disabled={empty}
        />
      </div>
    </aside>
  );
};

export default Selection;
