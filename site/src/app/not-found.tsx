import type { Metadata } from "next";
import Brand from "@/app/components/Brand";
import { BASE_PATH } from "@/app/constants/routes";

export const metadata: Metadata = {
  title: "Страница не найдена — rudirect",
  robots: "noindex",
};

/**
 * Страница 404
 */
const NotFound = () => (
  <div className="page">
    <header className="top">
      <a className="brand-link" href={`${BASE_PATH}/`}>
        <Brand />
      </a>
    </header>
    <main className="panel">
      <h1>Страница не найдена</h1>
      <p>
        Списки и инструкции на <a href={`${BASE_PATH}/`}>главной странице</a>
      </p>
    </main>
  </div>
);

export default NotFound;
