import Image from "next/image";
import { images } from "@/lib/images";
import "./About.css";

export default function About() {
  return (
    <section className="about section section--cream" id="o-projekcie">
      <div className="container">
        <div className="about__grid">
          <div className="about__text">
            <span className="eyebrow">O projekcie</span>
            <h2 className="title">
              <span>Dlaczego powstał PION.ier?</span>
            </h2>
            <div className="about__body">
              <p className="lead">
                Uczniowie poznają definicje dotyczące środowiska, klimatu i bioróżnorodności, ale rzadko mają możliwość
                samodzielnego prowadzenia obserwacji, analizowania danych i wyciągania własnych wniosków.
              </p>
              <p className="lead">
                Edukatorzy pracują przy dużym obciążeniu organizacyjnym. Brakuje czasu na przygotowanie materiałów i
                zajęć praktycznych wymagających specjalistycznego zaplecza.
              </p>
              <p className="lead">
                PION.ier łączy mikrolaboratorium hydroponiczne z gotowymi scenariuszami, instrukcjami i narzędziami – w
                modelu, który można wdrażać w różnych typach placówek, według potrzeb i budżetu.
              </p>
            </div>
            <blockquote className="about__quote">
              <p>„Wiedza przestaje być zbiorem definicji, a staje się efektem własnych doświadczeń.”</p>
            </blockquote>
          </div>

          <div className="about__art">
            <Image
              src={images.aboutWorkshop.src}
              alt={images.aboutWorkshop.alt}
              width={images.aboutWorkshop.width}
              height={images.aboutWorkshop.height}
              sizes="(max-width: 991px) 100vw, 35vw"
            />
          </div>
        </div>

        <dl className="about__meta">
          <div className="about__meta-item">
            <dt className="eyebrow eyebrow--muted">Autorki</dt>
            <dd>
              <strong>Edyta Mebratu, Aleksandra Traczuk, Katarzyna Cichecka</strong>
            </dd>
          </div>
          <div className="about__meta-item">
            <dt className="eyebrow eyebrow--muted">Inkubator</dt>
            <dd>
              <strong>Greenowacje</strong> – generator pomysłów dla „zielonych” innowacji
            </dd>
          </div>
          <div className="about__meta-item">
            <dt className="eyebrow eyebrow--muted">Moduł badawczy</dt>
            <dd>
              przygotowany z <strong>Uniwersytetem Rolniczym w Krakowie</strong>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
