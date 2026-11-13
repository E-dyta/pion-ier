import Image from "next/image";
import { images } from "@/lib/images";
import "./Solution.css";

const elements = [
  ["Wieża hydroponiczna", "25 miejsc na rośliny, uprawa bez gleby dzięki obiegowi wody z pożywką"],
  ["Oświetlenie LED full spectrum", "światło do fotosyntezy niezależnie od warunków zewnętrznych"],
  ["Namiot uprawowy", "kontrolowana przestrzeń: światło, temperatura, wilgotność"],
  ["Wentylacja", "wymiana powietrza i stabilne warunki"],
  ["Napowietrzanie", "więcej tlenu dla systemu korzeniowego"],
  ["Elementy bezpieczeństwa", "przedłużacze, mocowania, prowadzenie przewodów"],
];

const details = [
  {
    image: images.solutionDiagram,
    caption: "Pompa tłoczy wodę z pożywką na górę wieży, a ta spływa z powrotem do zbiornika.",
  },
  {
    image: images.solutionPlants,
    caption: "Rośliny rosną bez gleby, a korzenie mają stały dostęp do wody i składników mineralnych.",
  },
  {
    image: images.solutionCorridor,
    caption: "Stanowisko jest mobilne – może stanąć w sali lub na korytarzu.",
  },
];

export default function Solution() {
  return (
    <section className="solution section section--green" id="rozwiazanie">
      <div className="container">
        <div className="solution__grid">
          <figure className="solution__photo">
            <Image
              className="figure__img"
              src={images.solutionTwoTowers.src}
              alt={images.solutionTwoTowers.alt}
              width={images.solutionTwoTowers.width}
              height={images.solutionTwoTowers.height}
              sizes="(max-width: 991px) 100vw, 33vw"
            />
            <figcaption className="figure__caption">Dwie wieże PION.ier z oświetleniem LED i wentylacją.</figcaption>
          </figure>

          <div className="solution__content">
            <span className="eyebrow eyebrow--lime">Rozwiązanie</span>
            <h2 className="title title--light">
              <span>Mikrolaboratorium, które mieści się w jednej sali</span>
            </h2>
            <p className="solution__lead">
              Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w
              kontrolowanych warunkach.
            </p>

            <table className="solution__table">
              <thead>
                <tr>
                  <th scope="col" className="eyebrow eyebrow--lime">
                    Element
                  </th>
                  <th scope="col" className="eyebrow eyebrow--lime">
                    Funkcja
                  </th>
                </tr>
              </thead>
              <tbody>
                {elements.map(([name, fn]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{fn}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="solution__note">
              <span className="note">[Wersje zestawu: 1 lub 2 wieże – do potwierdzenia]</span>
            </p>
          </div>
        </div>

        <div className="solution__details">
          {details.map((d) => (
            <figure key={d.image.src}>
              <Image
                className="figure__img solution__detail-img"
                src={d.image.src}
                alt={d.image.alt}
                width={d.image.width}
                height={d.image.height}
                sizes="(max-width: 767px) 100vw, 25vw"
              />
              <figcaption className="figure__caption">{d.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
