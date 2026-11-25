import type { Dictionary } from "@/i18n";
import type { SubpageContent } from "@/i18n/blocks";
import Blocks from "./Blocks";
import Footer from "./Footer";
import Header from "./Header";
import "./Subpage.css";

export default function Subpage({ t, content }: { t: Dictionary; content: SubpageContent }) {
  const { hero } = content;
  return (
    <>
      <a href="#main" className="sr-only skip-link">
        {t.skipLink}
      </a>
      <Header lang={t.lang} t={t.header} ids={t.ids} atHome={false} />
      <main id="main">
        <section className="subpage-hero section section--cream">
          <div className="container subpage-hero__inner">
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="title subpage-hero__title">
              <span>{hero.title}</span>
            </h1>
            <p className="lead subpage-hero__lead">{hero.lead}</p>
            {hero.actions.length > 0 && (
              <div className="subpage-hero__actions">
                {hero.actions.map((a) => (
                  <a key={a.label} href={a.href} className={a.variant === "link" ? "link" : "btn"}>
                    {a.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="section section--white subpage-body-section">
          <div className="container subpage-body">
            <Blocks blocks={content.blocks} />
          </div>
        </section>
      </main>
      <Footer t={t} atHome={false} />
    </>
  );
}
