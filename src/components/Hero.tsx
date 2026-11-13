import Image from "next/image";
import { images } from "@/lib/images";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner container">
        <div className="hero__main">
          <span className="eyebrow">Seria PION.ier · Innowacja społeczno-edukacyjna</span>
          <h1 className="hero__title">
            Edukacja ekologiczna, którą można zobaczyć, zmierzyć i wyhodować
          </h1>
          <p className="hero__lead">
            PION.ier to mobilne mikrolaboratorium hydroponiczne z kompletem materiałów edukacyjnych. Wdrażamy je w
            szkołach, instytucjach i społecznościach lokalnych – razem z samorządami i partnerami biznesowymi.
          </p>
          <div className="hero__actions">
            <a href="#kontakt" className="btn">
              Nawiąż współpracę
            </a>
            <a href="#rozwiazanie" className="link">
              Poznaj rozwiązanie
            </a>
          </div>
        </div>

        <aside className="hero__aside">
          <h2 className="hero__aside-title">Sprzęt i materiały w jednym</h2>
          <p className="hero__aside-text">
            Wieża hydroponiczna, oświetlenie, namiot uprawowy oraz 6 modułów: od wiedzy i scenariuszy lekcji po
            instrukcje montażu.
          </p>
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
              alt={images.heroTower.alt}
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
              alt={images.heroLabTent.alt}
              width={images.heroLabTent.width}
              height={images.heroLabTent.height}
              sizes="(max-width: 767px) 100vw, 25vw"
              priority
            />
            <figcaption className="figure__caption">Mikrolaboratorium PION.ier w szkole</figcaption>
          </figure>
          <figure className="hero__figure">
            <Image
              className="figure__img"
              src={images.heroClassroom.src}
              alt={images.heroClassroom.alt}
              width={images.heroClassroom.width}
              height={images.heroClassroom.height}
              sizes="(max-width: 767px) 100vw, 25vw"
              priority
            />
            <figcaption className="figure__caption">Stanowisko mieści się w zwykłej sali lekcyjnej</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
