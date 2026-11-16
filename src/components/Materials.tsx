import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { covers, images } from "@/lib/images";
import "./Materials.css";

/** Same order as `materials.galleryCaptions` in the dictionaries. */
const gallery = [
  { image: images.galleryCuttings, alt: "galleryCuttings", wide: true },
  { image: images.galleryBaskets, alt: "galleryBaskets", wide: false },
  { image: images.galleryMeasurements, alt: "galleryMeasurements", wide: false },
  { image: images.galleryRoots, alt: "galleryRoots", wide: true },
] as const;

export default function Materials({ t }: { t: Dictionary }) {
  const c = t.materials;
  return (
    <section className="materials section section--cream" id={t.ids.materials}>
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="title">
          <span>{c.title}</span>
        </h2>
        <p className="lead materials__intro">{c.intro}</p>

        <ul className="materials__covers">
          {covers.map((cover, i) => (
            <li key={cover.src}>
              <Image
                className="materials__cover"
                src={cover.src}
                alt={c.covers[i].alt}
                width={cover.width}
                height={cover.height}
                sizes="(max-width: 767px) 45vw, 150px"
              />
              <p className="materials__cover-text">
                <strong>{c.covers[i].audience}</strong>
                {c.covers[i].desc}
              </p>
            </li>
          ))}
        </ul>

        <div className="materials__columns">
          <div>
            <h3 className="materials__subtitle">{c.lessonsTitle}</h3>
            <ol className="materials__lessons">
              {c.lessons.map((lesson, i) => (
                <li key={lesson}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {lesson}
                </li>
              ))}
            </ol>
            <p className="materials__more">{c.lessonsMore}</p>
          </div>

          <div>
            <h3 className="materials__subtitle">{c.packTitle}</h3>
            <ul className="materials__pack">
              {c.pack.map((item) => (
                <li key={item.value}>
                  <strong>{item.value}</strong>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="materials__gallery">
          {gallery.map((g, i) => (
            <figure key={g.image.src} data-wide={g.wide}>
              <Image
                className="figure__img"
                src={g.image.src}
                alt={t.alt[g.alt]}
                width={g.image.width}
                height={g.image.height}
                sizes="(max-width: 767px) 50vw, 300px"
              />
              <figcaption className="figure__caption">{c.galleryCaptions[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
