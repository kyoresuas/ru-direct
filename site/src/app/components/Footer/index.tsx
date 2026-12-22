import styles from "./styles.module.scss";
import Brand from "@/app/components/Brand";
import { REPO_URL } from "@/app/constants/routes";

/**
 * Ссылки на проект
 */
const Footer = () => (
  <footer className={styles.footer}>
    <div>
      <a className="brand-link" href={REPO_URL}>
        <Brand />
      </a>
      <p>Открытый код · MIT · Без рекламы</p>
    </div>
    <div className={styles.links}>
      <a href={`${REPO_URL}/issues/new/choose`}>Сообщить о проблеме</a>
      <a href={REPO_URL}>Поставить звезду</a>
    </div>
  </footer>
);

export default Footer;
