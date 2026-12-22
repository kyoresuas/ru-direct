import styles from "./styles.module.scss";
import CopyButton from "@/app/components/CopyButton";
import type { IInstructionsProps } from "@/types/preset";
import { cdnUrl, releaseUrl } from "@/app/utils/release";

/**
 * Инструкции, примеры настроек и дополнительные файлы
 */
const Instructions: React.FC<IInstructionsProps> = ({ client, tier, link }) => {
  const snippet = client.snippet?.(tier.id, link);

  return (
    <>
      <details>
        <summary>Как подключить</summary>
        {client.steps.length === 1 ? (
          <p className={styles.steps}>{client.steps[0]}</p>
        ) : (
          <ol className={styles.steps}>
            {client.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}

        {snippet && (
          <>
            <pre>
              <code>{snippet}</code>
            </pre>
            <CopyButton
              label="Копировать пример"
              text={snippet}
              className={`btn ${styles.copy}`}
            />
          </>
        )}
      </details>

      {!!client.extra?.length && (
        <details>
          <summary>Другие форматы</summary>
          {client.extra.map((item) => {
            const file = item.file(tier.id);

            return (
              <div className={styles.extra} key={file}>
                <span>{item.title}</span>
                <a className="btn" href={releaseUrl(file)}>
                  Скачать
                </a>
                <CopyButton label="Ссылка" text={cdnUrl(file)} />
              </div>
            );
          })}
        </details>
      )}
    </>
  );
};

export default Instructions;
