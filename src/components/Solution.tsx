import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Solution.css";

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

            <figure className="solution__inline-photo">
              <Image
                className="figure__img"
                src={images.solutionPlants.src}
                alt={t.alt.solutionPlants}
                width={images.solutionPlants.width}
                height={images.solutionPlants.height}
                sizes="(max-width: 991px) 100vw, 33vw"
              />
            </figure>

            <p className="solution__cta">
              <a href={subpagePath(t.lang, routes.solution)} className="btn solution__btn">
                {c.cta}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
