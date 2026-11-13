import Image from "next/image";
import { images } from "@/lib/images";
import "./Cooperation.css";

const paths = [
  {
    name: "A. JST i instytucje publiczne",
    sub: "wdrożenia w jednostkach",
    together: "Wdrożenia w jednostkach, projekty edukacyjne i ekologiczne, partnerstwa lokalne",
    funding: "Środki publiczne i granty",
    support: "Koncepcja i budżet projektu",
    cta: "Porozmawiajmy o wdrożeniu",
  },
  {
    name: "B. Biznes",
    sub: "finansowanie wdrożeń",
    together: "Finansowanie wdrożeń w placówkach, projekty CSR i inicjatywy ESG, partnerstwa społeczne",
    funding: "Budżet CSR, sponsoring wyposażenia",
    support: "Wolontariat pracowniczy, dokumentacja działań",
    cta: "Zostań partnerem PION.ier",
  },
  {
    name: "C. Placówki i organizacje",
    sub: "korzystanie z PION.ier",
    together: "Zakup lub wdrożenie systemu, dopasowanie rozwiązania, materiały edukacyjne",
    funding: "Budżet własny lub partner finansujący",
    support: "Wsparcie wdrożeniowe, szkolenia i warsztaty w uzgodnionym zakresie",
    cta: "Zrealizujmy wspólnie projekt",
  },
];

export default function Cooperation() {
  return (
    <section className="coop" id="wspolpraca">
      <div className="coop__band">
        <div className="coop__band-inner container">
          <span className="eyebrow">Współpraca</span>
          <h2 className="title">
            <span>Zrealizujmy wspólnie projekt</span>
          </h2>
          <Image
            className="coop__decor"
            src={images.cooperationDecor.src}
            alt=""
            role="presentation"
            width={images.cooperationDecor.width}
            height={images.cooperationDecor.height}
            sizes="240px"
          />
        </div>
      </div>

      <div className="coop__body">
        <div className="container">
          <div className="coop__intro">
            <p className="lead">
              Zakres współpracy dopasowujemy do potrzeb instytucji, jej możliwości organizacyjnych i budżetu – od
              jednego stanowiska po program w wielu placówkach.
            </p>
            <p className="lead">
              Wybierz ścieżkę, która pasuje do Twojej organizacji. Każdą zaczynamy od rozmowy.
            </p>
          </div>

          <div className="coop__table-wrap">
            <table className="coop__table">
              <caption className="sr-only">Ścieżki współpracy z PION.ier</caption>
              <thead>
                <tr>
                  <td />
                  {paths.map((p) => (
                    <th key={p.name} scope="col">
                      {p.name}
                      <span>{p.sub}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Co możemy zrobić razem</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.together}
                    </td>
                  ))}
                </tr>
                <tr className="coop__row--tint">
                  <th scope="row">Finansowanie</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.funding}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Wsparcie</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.support}
                    </td>
                  ))}
                </tr>
                <tr className="coop__row--tint coop__row--cta">
                  <td />
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      <a href="#kontakt" className="btn btn--sm">
                        {p.cta}
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="coop__cards">
            <div className="coop__card coop__card--green">
              <span className="eyebrow eyebrow--lime">Rekomendujemy</span>
              <p>Elementy systemu można wdrażać razem lub niezależnie – zaczynając od jednego stanowiska.</p>
            </div>
            <div className="coop__card coop__card--pale">
              <span className="eyebrow">Modele i koszty wdrożeń</span>
              <p>
                <span className="note">[Do uzupełnienia – Moduł JST]</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
