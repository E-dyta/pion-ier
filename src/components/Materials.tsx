import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { covers } from "@/lib/images";
import CoverCarousel from "./CoverCarousel";
import "./Materials.css";

/** E-books whose request page is live. Add a slug here as each e-book is uploaded. */
const READY = new Set(["przewodnik"]);

export default function Materials({ t }: { t: Dictionary }) {
  const c = t.materials;
  return (
    <section className="materials materials--carousel section section--cream" id={t.ids.materials}>
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="title">
          <span>{c.title}</span>
        </h2>
        <p className="lead materials__intro">{c.intro}</p>

        <CoverCarousel
          count={covers.length}
          labels={{
            region: c.carouselLabel,
            prev: c.carouselPrev,
            next: c.carouselNext,
            goTo: c.carouselGoTo,
            swipeHint: c.carouselSwipeHint,
          }}
        >
          {covers.map((cover, i) => {
            const slug = c.coverSlugs[i];
            const ready = READY.has(slug);
            const info = (
              <>
                <Image
                  className="materials__cover"
                  src={cover.src}
                  alt={c.covers[i].alt}
                  width={cover.width}
                  height={cover.height}
                  sizes="(max-width: 767px) 65vw, (max-width: 991px) 40vw, 360px"
                />
                <span className="materials__cover-text">
                  <span className="materials__cover-num">{c.covers[i].num}</span>
                  <strong>{c.covers[i].audience}</strong>
                  {c.covers[i].desc}
                </span>
                <span
                  className={`materials__cover-cta${ready ? "" : " materials__cover-cta--soon"}`}
                  aria-hidden="true"
                >
                  {ready ? `${c.requestCta} →` : c.comingSoon}
                </span>
              </>
            );
            return (
              <li key={cover.src}>
                {ready ? (
                  <a
                    className="materials__cover-link"
                    href={subpagePath(t.lang, `${routes.materials}/${slug}`)}
                  >
                    {info}
                  </a>
                ) : (
                  <div className="materials__cover-link materials__cover-link--soon">{info}</div>
                )}
              </li>
            );
          })}
        </CoverCarousel>

        <div className="materials__pack-block">
          <h3 className="materials__subtitle">{c.packTitle}</h3>
          <ul className="materials__pack">
            {c.pack.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
