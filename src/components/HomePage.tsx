import type { Dictionary } from "@/i18n";
import About from "./About";
import Audience from "./Audience";
import Contact from "./Contact";
import Cooperation from "./Cooperation";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import Materials from "./Materials";
import Process from "./Process";
import Results from "./Results";
import Solution from "./Solution";
import Team from "./Team";

export default function HomePage({ t }: { t: Dictionary }) {
  return (
    <>
      <a href="#main" className="sr-only skip-link">
        {t.skipLink}
      </a>
      <Header lang={t.lang} t={t.header} ids={t.ids} />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Audience t={t} />
        <Cooperation t={t} />
        <Process t={t} />
        <Solution t={t} />
        <Materials t={t} />
        <Results t={t} />
        <Team t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
