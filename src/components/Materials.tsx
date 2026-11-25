import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { covers } from "@/lib/images";
import "./Materials.css";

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
              <a className="materials__cover-link" href={subpagePath(t.lang, `${routes.materials}/${c.coverSlugs[i]}`)}>
                <Image
                  className="materials__cover"
                  src={cover.src}
                  alt={c.covers[i].alt}
                  width={cover.width}
                  height={cover.height}
                  sizes="(max-width: 767px) 45vw, 150px"
                />
                <span className="materials__cover-text">
                  <strong>{c.covers[i].audience}</strong>
                  {c.covers[i].desc}
                </span>
                <span className="materials__cover-cta" aria-hidden="true">
                  {c.requestCta} →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="materials__pack-block">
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
    </section>
  );
}
