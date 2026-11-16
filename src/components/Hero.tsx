import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Hero.css";

export default function Hero({ t }: { t: Dictionary }) {
  const c = t.hero;
  return (
    <section className="hero" id={t.ids.top}>
      <div className="hero__inner container">
        <div className="hero__main">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1 className="hero__title">{c.title}</h1>
          <p className="hero__lead">{c.lead}</p>
          <div className="hero__actions">
            <a href={`#${t.ids.contact}`} className="btn">
              {c.primary}
            </a>
            <a href={`#${t.ids.solution}`} className="link">
              {c.secondary}
            </a>
          </div>
        </div>

        <aside className="hero__aside">
          <h2 className="hero__aside-title">{c.asideTitle}</h2>
          <p className="hero__aside-text">{c.asideText}</p>
        </aside>
      </div>

      <div className="hero__wave container" aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" focusable="false">
          <path
            d="M-400 34 H270 C335 34 345 14 410 14 C475 14 485 40 550 40 C615 40 630 20 695 22 C760 24 770 38 835 37 L1295 33 C1322 33 1330 52 1330 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="hero__band">
        <div className="hero__band-inner container">
          <div className="hero__tower">
            <Image
              src={images.heroTower.src}
              alt={t.alt.heroTower}
              width={images.heroTower.width}
              height={images.heroTower.height}
              sizes="(max-width: 767px) 60vw, 20vw"
              priority
            />
          </div>
          <figure className="hero__figure">
            <Image
              className="figure__img"
              src={images.heroLabTent.src}
              alt={t.alt.heroLabTent}
              width={images.heroLabTent.width}
              height={images.heroLabTent.height}
              sizes="(max-width: 767px) 100vw, 25vw"
              priority
            />
            <figcaption className="figure__caption">{c.captionLab}</figcaption>
          </figure>
          <figure className="hero__figure">
            <Image
              className="figure__img"
              src={images.heroClassroom.src}
              alt={t.alt.heroClassroom}
              width={images.heroClassroom.width}
              height={images.heroClassroom.height}
              sizes="(max-width: 767px) 100vw, 25vw"
              priority
            />
            <figcaption className="figure__caption">{c.captionClassroom}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
