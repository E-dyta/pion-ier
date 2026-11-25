import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./About.css";

export default function About({ t }: { t: Dictionary }) {
  const c = t.about;
  return (
    <section className="about section section--cream" id={t.ids.about}>
      <div className="container">
        <div className="about__grid">
          <div className="about__text">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="title">
              <span>{c.title}</span>
            </h2>
            <div className="about__body">
              {c.paragraphs.map((p) => (
                <p key={p} className="lead">
                  {p}
                </p>
              ))}
            </div>
            <blockquote className="about__quote">
              <p>{c.quote}</p>
            </blockquote>

            <p className="about__cta">
              <a href={subpagePath(t.lang, routes.about)} className="btn">
                {c.cta}
              </a>
            </p>
          </div>

          <div className="about__art">
            <Image
              src={images.aboutWorkshop.src}
              alt={t.alt.aboutWorkshop}
              width={images.aboutWorkshop.width}
              height={images.aboutWorkshop.height}
              sizes="(max-width: 991px) 100vw, 35vw"
            />
          </div>
        </div>

        <dl className="about__meta">
          {c.meta.map((item) => (
            <div key={item.label} className="about__meta-item">
              <dt className="eyebrow eyebrow--muted">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
