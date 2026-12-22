import FAQ from "@/app/components/Home/FAQ";
import JsonLd from "@/app/components/JsonLd";
import Footer from "@/app/components/Footer";
import Setup from "@/app/components/Home/Setup";
import { INITIAL_VIEW } from "@/app/utils/initialView";
import AddressCheck from "@/app/components/Home/AddressCheck";
import { initialCatalogue } from "@/app/utils/initialCatalogue";

export { HOME_METADATA as metadata } from "@/app/constants/metadata";

/**
 * Главная
 */
const Home = () => (
  <div className="page">
    <link rel="expect" blocking="render" href="#initial-view" />
    <JsonLd />
    <a className="skip-link" href="#setup">
      К настройке
    </a>
    <Setup categories={initialCatalogue()}>
      <script
        id="initial-view"
        dangerouslySetInnerHTML={{ __html: INITIAL_VIEW }}
      />
      <AddressCheck />
      <FAQ />
    </Setup>
    <Footer />
  </div>
);

export default Home;
