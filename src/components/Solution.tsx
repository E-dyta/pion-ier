import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Solution.css";

/** Same order as `solution.detailCaptions` in the dictionaries. */
const details = [
  { image: images.solutionDiagram, alt: "solutionDiagram" },
  { image: images.solutionPlants, alt: "solutionPlants" },
  { image: images.solutionCorridor, alt: "solutionCorridor" },
] as const;

export default function Solution({ t }: { t: Dictionary }) {
  const c = t.solution;
  return (
    <section className="solution section section--green" id={t.ids.solution}>
      <div className="container">
        <div className="solution__grid">
          <figure className="solution__photo">
            <Image
              className="figure__img"
              src={images.solutionTwoTowers.src}
              alt={t.alt.solutionTwoTowers}
              width={images.solutionTwoTowers.width}
              height={images.solutionTwoTowers.height}
              sizes="(max-width: 991px) 100vw, 33vw"
            />
            <figcaption className="figure__caption">{c.photoCaption}</figcaption>
          </figure>

          <div className="solution__content">
            <span className="eyebrow eyebrow--lime">{c.eyebrow}</span>
            <h2 className="title title--light">
              <span>{c.title}</span>
            </h2>
            <p className="solution__lead">{c.lead}</p>

            <table className="solution__table">
              <thead>
                <tr>
                  <th scope="col" className="eyebrow eyebrow--lime">
                    {c.colElement}
                  </th>
                  <th scope="col" className="eyebrow eyebrow--lime">
                    {c.colFunction}
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.elements.map(([name, fn]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{fn}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="solution__note">
              <span className="note">{c.note}</span>
            </p>
          </div>
        </div>

        <div className="solution__details">
          {details.map((d, i) => (
            <figure key={d.image.src}>
              <Image
                className="figure__img solution__detail-img"
                src={d.image.src}
                alt={t.alt[d.alt]}
                width={d.image.width}
                height={d.image.height}
                sizes="(max-width: 767px) 100vw, 25vw"
              />
              <figcaption className="figure__caption">{c.detailCaptions[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
