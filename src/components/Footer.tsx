import Image from "next/image";
import { images } from "@/lib/images";
import "./Footer.css";

const columns = [
  {
    title: "Projekt",
    links: [
      { href: "#o-projekcie", label: "O projekcie" },
      { href: "#rozwiazanie", label: "Rozwiązanie" },
      { href: "#materialy", label: "Edukacja i materiały" },
      { href: "#rezultaty", label: "Rezultaty" },
    ],
  },
  {
    title: "Współpraca",
    links: [
      { href: "#zastosowania", label: "Dla szkół i placówek" },
      { href: "#wspolpraca", label: "Dla JST" },
      { href: "#wspolpraca", label: "Dla biznesu" },
      { href: "#kontakt", label: "Kontakt" },
    ],
  },
  {
    title: "Informacje",
    links: [
      // TODO: link to the real pages once the texts are delivered
      { href: "#", label: "Polityka prywatności" },
      { href: "#", label: "Deklaracja dostępności" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__main-inner container">
          <div className="footer__brand">
            <Image
              src={images.logoLight.src}
              alt={images.logoLight.alt}
              width={images.logoLight.width}
              height={images.logoLight.height}
            />
            <p>Innowacja społeczno-edukacyjna oparta na hydroponice pionowej. Materiały na licencji CC BY 4.0.</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="eyebrow eyebrow--lime">{col.title}</h2>
              <ul className="footer__links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="footer__funding">
        <div className="container">
          <div className="footer__logos">
            <Image
              src={images.fundingLogos.src}
              alt={images.fundingLogos.alt}
              width={images.fundingLogos.width}
              height={images.fundingLogos.height}
            />
            <span className="note">[Zestawienie znaków w wersji pełnokolorowej – od operatora]</span>
          </div>

          <dl className="footer__project">
            <div>
              <dt className="eyebrow">Projekt dofinansowany ze środków UE</dt>
              <dd>Innowacja powstała w inkubatorze zielonych innowacji Greenowacje. #FunduszeUE</dd>
            </div>
            <div>
              <dt className="eyebrow">Tytuł i cel projektu</dt>
              <dd>
                <span className="note">[Do uzupełnienia]</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Wartość projektu</dt>
              <dd>
                <span className="note">[Kwota]</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Wkład Funduszy Europejskich</dt>
              <dd>
                <span className="note">[Kwota]</span>
              </dd>
            </div>
          </dl>

          <div className="footer__bottom">
            <p>© PION.ier</p>
            <span className="note">[Dane organizacji]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
