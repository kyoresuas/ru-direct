"use client";

import { useState } from "react";
import styles from "./styles.module.scss";
import { TIERS } from "@/app/constants/clients";
import { checkAddress } from "@/app/utils/check";
import type { ICheckResult } from "@/types/check";

/**
 * Проверка домена или IP по готовым спискам
 */
const AddressCheck: React.FC = () => {
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ICheckResult | null>(null);

  /**
   * Проверить адрес из формы
   */
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (running) return;

    setRunning(true);
    setError("");
    setResult(null);

    try {
      setResult(await checkAddress(input));
    } catch (reason) {
      if (reason instanceof TypeError) {
        setError("Введите корректный домен, URL или IP-адрес");
      } else {
        setError(
          reason instanceof Error
            ? reason.message
            : "Не удалось проверить адрес",
        );
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <section
      id="check"
      className={`panel ${styles.section}`}
      aria-labelledby="check-title"
    >
      <h2 id="check-title">Проверить адрес</h2>
      <form id="check-form" className={styles.form} onSubmit={handleSubmit}>
        <input
          id="check-input"
          type="text"
          aria-label="Домен, URL или IP-адрес"
          aria-describedby="check-hint"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="ozon.ru, ссылка или IP-адрес"
          required
          maxLength={2048}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button className="btn primary" type="submit" disabled={running}>
          {running ? "Проверяем…" : "Проверить"}
        </button>
      </form>

      <p className={styles.hint} id="check-hint">
        IP сравнивается в браузере. Домен отправляется DNS-провайдеру Cloudflare
        или Google
      </p>

      <div
        id="check-result"
        aria-live="polite"
        aria-atomic="true"
        aria-busy={running}
      >
        {error && <p className={styles.hint}>{error}</p>}
        {result && (
          <>
            <div className={styles.results}>
              {result.addresses.map(({ ip, tiers }) => (
                <div className={styles.verdict} key={ip}>
                  <h3>{ip}</h3>
                  <table aria-label={`Вхождение ${ip} в IP-списки`}>
                    <tbody>
                      {TIERS.map(({ id, title }) => (
                        <tr key={id}>
                          <th scope="row">{title}</th>
                          <td className={tiers[id] ? styles.yes : styles.no}>
                            {tiers[id]
                              ? `В списке · ${tiers[id]}`
                              : "Нет в IP-списке"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
            <p className={styles.hint}>
              Проверено адресов: {result.addresses.length} из {result.total}.
              Это проверка IP-списков, а не вашего VPN-подключения. Доменные
              правила клиента и DNS провайдера могут дать другой результат
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default AddressCheck;
