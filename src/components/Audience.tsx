import Image from "next/image";
import type { ReactNode } from "react";
import { images, type SiteImage } from "@/lib/images";
import "./Audience.css";

type Row = {
  image: SiteImage;
  tone: "grey" | "yellow" | "lime";
  kicker?: string;
  title: string;
  text: ReactNode;
  points: string[];
  cta: string;
};

const rows: Row[] = [
  {
    image: images.audienceSchools,
    tone: "grey",
    title: "Szkoły i placówki edukacyjne",
    text: "Praktyczna edukacja przyrodnicza bez przygotowywania wszystkiego od zera.",
    points: [
      "10 scenariuszy lekcji i karty pracy",
      "eksperymenty badawcze dla uczniów",
      "materiały ułatwiające realizację podstawy programowej",
    ],
    cta: "Porozmawiajmy o wdrożeniu",
  },
  {
    image: images.audienceJst,
    tone: "yellow",
    title: "JST i jednostki publiczne",
    text: "Narzędzie do realizacji lokalnych strategii edukacyjnych, środowiskowych i społecznych.",
    points: [
      "wdrożenia w jednostkach podległych samorządom",
      "projekty finansowane ze środków publicznych i grantów",
      "możliwość monitorowania efektów",
    ],
    cta: "Zrealizujmy wspólnie projekt",
  },
  {
    image: images.audienceBusiness,
    tone: "lime",
    title: "Biznes – CSR i ESG",
    text: (
      <>
        <strong>Firma nie musi korzystać z systemu, żeby zostać partnerem.</strong> Finansuje wdrożenie w placówce
        wybranej wspólnie z nami.
      </>
    ),
    points: [
      "sponsoring wyposażenia placówek",
      "wolontariat pracowniczy przy montażu i uprawach",
      "udokumentowane działania edukacyjne",
    ],
    cta: "Zostań partnerem",
  },
  {
    image: images.audienceInstitutions,
    tone: "grey",
    kicker: "Kierunek, który chcemy rozwijać",
    title: "Instytucje resocjalizacyjne i wychowawcze",
    text: "Uprawa roślin jako przestrzeń praktycznej nauki, aktywizacji i odpowiedzialności.",
    points: [
      "zajęcia praktyczne z ekologii i uprawy",
      "praca zespołowa i wspólna opieka nad uprawą",
      "pilotaż projektowany razem z instytucją",
    ],
    cta: "Zaproponuj pilotaż",
  },
];

export default function Audience() {
  return (
    <section className="audience section section--white" id="zastosowania">
      <div className="container">
        <div className="split-head">
          <div>
            <span className="eyebrow">Zastosowania</span>
            <h2 className="title">
              <span>Dla kogo jest PION.ier?</span>
            </h2>
          </div>
          <p className="lead lead--muted split-head__intro">
            Elementy systemu i materiały można wykorzystywać razem lub osobno, dopasowując zakres wdrożenia do
            instytucji.
          </p>
        </div>

        <ul className="audience__list">
          {rows.map((row) => (
            <li key={row.title} className="audience__row">
              <div className={`audience__thumb audience__thumb--${row.tone}`}>
                <Image
                  src={row.image.src}
                  alt=""
                  role="presentation"
                  width={row.image.width}
                  height={row.image.height}
                  sizes="(max-width: 767px) 100vw, 230px"
                />
              </div>
              <div className="audience__main">
                {row.kicker && <span className="eyebrow eyebrow--note audience__kicker">{row.kicker}</span>}
                <h3 className="audience__title">{row.title}</h3>
                <p className="audience__text">{row.text}</p>
              </div>
              <ul className="audience__points">
                {row.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="audience__cta">
                <a href="#kontakt" className="link">
                  {row.cta}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
