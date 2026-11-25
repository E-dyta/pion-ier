import Image from "next/image";
import { homeAnchor, type Dictionary } from "@/i18n";
import { covers } from "@/lib/images";
import EbookForm from "./EbookForm";
import Footer from "./Footer";
import Header from "./Header";
import "./EbookRequest.css";

export default function EbookRequest({ t, slug }: { t: Dictionary; slug: string }) {
  const c = t.ebook;
  const i = t.materials.coverSlugs.indexOf(slug);
  const backHref = homeAnchor(t.lang, t.ids.materials);

  return (
    <>
      <a href="#main" className="sr-only skip-link">
        {t.skipLink}
      </a>
      <Header lang={t.lang} t={t.header} ids={t.ids} atHome={false} />
      <main id="main">
        <section className="section section--cream ebook">
          <div className="container">
            {i === -1 ? (
              <div className="ebook__notfound">
                <h1 className="title">
                  <span>{c.notFoundTitle}</span>
                </h1>
                <p className="lead">{c.notFoundText}</p>
                <a href={backHref} className="link">
                  {c.back}
                </a>
              </div>
            ) : (
              <div className="ebook__grid">
                <figure className="ebook__cover">
                  <Image
                    src={covers[i].src}
                    alt={t.materials.covers[i].alt}
                    width={covers[i].width}
                    height={covers[i].height}
                    sizes="(max-width: 767px) 50vw, 240px"
                  />
                </figure>

                <div className="ebook__content">
                  <span className="eyebrow">{c.eyebrow}</span>
                  <h1 className="title ebook__title">
                    <span>
                      {c.titlePrefix} {c.names[i]}
                    </span>
                  </h1>
                  <p className="lead ebook__lead">{c.lead}</p>

                  <EbookForm lang={t.lang} ebook={c.names[i]} t={c} />

                  <p className="ebook__back">
                    <a href={backHref} className="link">
                      {c.back}
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer t={t} atHome={false} />
    </>
  );
}
