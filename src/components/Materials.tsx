import Image from "next/image";
import { covers, images } from "@/lib/images";
import "./Materials.css";

const lessons = [
  "Przyszłość produkcji żywności – czy tradycyjne rolnictwo wystarczy?",
  "Hydroponika – jak działa uprawa roślin bez gleby?",
  "Uprawy współrzędne w systemach hydroponicznych",
  "Smart farming i IoT – jak dane pomagają zarządzać uprawą?",
];

const pack = [
  { value: "3", text: "scenariusze eksperymentów: pożywka, światło, napowietrzanie" },
  { value: "7", text: "animowanych instrukcji montażu i uprawy" },
  { value: "QR", text: "materiały połączone i dostępne online" },
  { value: "CC BY 4.0", text: "otwarta licencja – materiały można udostępniać" },
];

const gallery = [
  { image: images.galleryCuttings, caption: "Przygotowanie sadzonek", wide: true },
  { image: images.galleryBaskets, caption: "Rośliny w koszyczkach", wide: false },
  { image: images.galleryMeasurements, caption: "Pomiary pożywki", wide: false },
  { image: images.galleryRoots, caption: "Obserwacja systemu korzeniowego", wide: true },
];

export default function Materials() {
  return (
    <section className="materials section section--cream" id="materialy">
      <div className="container">
        <span className="eyebrow">Edukacja i materiały</span>
        <h2 className="title">
          <span>Sprzęt to dopiero początek</span>
        </h2>
        <p className="lead materials__intro">
          Kluczowym elementem PION.ier jest komplet podręczników, scenariuszy, instrukcji i narzędzi. Uczniowie
          zaczynają od Modułu wiedzy, nauczyciele od Modułu operacyjnego i edukacyjnego.
        </p>

        <ul className="materials__covers">
          {covers.map((cover) => (
            <li key={cover.src}>
              <Image
                className="materials__cover"
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(max-width: 767px) 45vw, 150px"
              />
              <p className="materials__cover-text">
                <strong>{cover.audience}</strong>
                {cover.desc}
              </p>
            </li>
          ))}
        </ul>

        <div className="materials__columns">
          <div>
            <h3 className="materials__subtitle">Przykładowe scenariusze lekcji</h3>
            <ol className="materials__lessons">
              {lessons.map((lesson, i) => (
                <li key={lesson}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {lesson}
                </li>
              ))}
            </ol>
            <p className="materials__more">oraz 6 kolejnych scenariuszy w Module edukacyjnym</p>
          </div>

          <div>
            <h3 className="materials__subtitle">W pakiecie</h3>
            <ul className="materials__pack">
              {pack.map((item) => (
                <li key={item.value}>
                  <strong>{item.value}</strong>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="materials__gallery">
          {gallery.map((g) => (
            <figure key={g.image.src} data-wide={g.wide}>
              <Image
                className="figure__img"
                src={g.image.src}
                alt={g.image.alt}
                width={g.image.width}
                height={g.image.height}
                sizes="(max-width: 767px) 50vw, 300px"
              />
              <figcaption className="figure__caption">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
