"use client";

import { useLayoutEffect } from "react";
import Icon from "@/app/components/Icon";
import ClientPicker from "./ClientPicker";
import Instructions from "./Instructions";
import styles from "./styles.module.scss";
import { handleRadioKey } from "./navigation";
import { TIERS } from "@/app/constants/clients";
import Skeleton from "@/app/components/Skeleton";
import { releaseUrl } from "@/app/utils/release";
import { usePreset } from "@/app/hooks/usePreset";
import { REPO_URL } from "@/app/constants/routes";
import { writeSession } from "@/app/utils/session";
import CopyButton from "@/app/components/CopyButton";

/**
 * Выбор и скачивание готового списка
 */
const Preset: React.FC = () => {
  const {
    client,
    tier,
    file,
    link,
    sha256,
    release,
    select,
    tierCount,
    presetUrl,
  } = usePreset();

  const date = release
    ? `Списки от ${release.date}${release.stale ? " · проверьте обновления" : ""}`
    : "";
  const count = tierCount(tier);

  useLayoutEffect(() => {
    if (!file || !release) return;

    writeSession("preset-view", {
      url: location.search,
      client: client.id,
      icon: client.id,
      tier: tier.id,
      extra: Boolean(client.extra?.length),
      text: { date, file, count, client: client.title, hint: tier.hint },
    });
  }, [client, tier, release, file, count, date]);

  return (
    <div className={styles.group}>
      <ClientPicker client={client} onSelect={(item) => select(item, tier)} />

      <div className={`panel ${styles.panel}`} inert={!file}>
        <div className={styles.download}>
          <h2 id="tier-title">Уровень списка</h2>
          <div
            className={`segmented ${styles.tiers}`}
            id="tiers"
            role="radiogroup"
            aria-labelledby="tier-title"
            onKeyDown={handleRadioKey}
          >
            {TIERS.map((item) => (
              <label key={item.id} title={tierCount(item)}>
                {item.title}
                <input
                  type="radio"
                  name="tier"
                  value={item.id}
                  checked={item.id === tier.id}
                  onChange={() => select(client, item)}
                />
              </label>
            ))}
          </div>

          <p className={styles.hint} id="tier-hint">
            {file ? tier.hint : <Skeleton field="hint" />}
          </p>
          <p className={styles.count} id="tier-count" role="status">
            {release === undefined ? <Skeleton field="count" /> : count}
          </p>
          <div className={styles.result} id="result" aria-live="polite">
            <div className={styles.filename}>
              <Icon name="file" />
              {file ? <span>{file}</span> : <Skeleton field="file" />}
              <CopyButton
                key={client.id + tier.id}
                label="Поделиться настройками"
                icon="share"
                text={presetUrl}
                disabled={!file}
                className={`text-button ${styles.share}`}
              />
            </div>
            <a
              className="btn primary"
              href={file ? releaseUrl(file) : undefined}
              download={file}
              title={file}
            >
              <Icon name="download" />
              Скачать список
            </a>
            <CopyButton
              key={file}
              label="Скопировать ссылку"
              text={link}
              disabled={!file}
              className="text-button copy-link"
              icon="link"
            />
            {(!file || (client.id === "amnezia" && tier.id === "ru-full")) && (
              <p className="hint" id="full-warning">
                Тысячи маршрутов могут замедлить подключение. Для телефона
                начните с Lite
              </p>
            )}
          </div>
        </div>

        <div className={styles.info}>
          {file ? (
            <Instructions
              key={client.id}
              client={client}
              tier={tier}
              link={link}
            />
          ) : (
            <div className="loading-rows" aria-hidden="true">
              <details>
                <summary>Как подключить</summary>
              </details>
              <details>
                <summary>Другие форматы</summary>
              </details>
            </div>
          )}
          <details
            className={styles.status}
            data-stale={release?.stale}
            id="build-status"
          >
            <summary>
              {release === undefined && <Skeleton field="date" />}
              {release === null && "Дата обновления недоступна"}
              {date}
            </summary>
            <div className={styles.release}>
              <div className={styles.meta}>
                {sha256 && <span>SHA-256</span>}
                <a href={`${REPO_URL}/actions/workflows/update.yml`}>
                  История обновлений
                  <Icon name="external" />
                </a>
              </div>
              {sha256 && (
                <div className={styles.checksum} id="checksum" key={sha256}>
                  <code>
                    {sha256.slice(0, 32)}
                    <wbr />
                    {sha256.slice(32)}
                  </code>
                  <CopyButton
                    className={`text-button ${styles.copy}`}
                    label="Копировать SHA-256"
                    icon="copy"
                    text={sha256}
                  />
                </div>
              )}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};

export default Preset;
