import Image from "next/image";
import { routes, subpagePath, type Dictionary, type RouteKey } from "@/i18n";
import { images, type SiteImage } from "@/lib/images";
import "./Audience.css";

/** Same order as `audience.rows` in the dictionaries. */
const visuals: { image: SiteImage; tone: "grey" | "yellow" | "lime"; route: RouteKey; cover?: boolean }[] = [
  { image: images.audienceSchools, tone: "grey", route: "schools" },
  { image: images.audienceJstCover, tone: "yellow", route: "governments", cover: true },
  { image: images.audienceInstitutions, tone: "grey", route: "institutions" },
  { image: images.audienceBusiness, tone: "lime", route: "companies" },
];

export default function Audience({ t }: { t: Dictionary }) {
  const c = t.audience;
  return (
    <section className="audience section section--white" id={t.ids.audience}>
      <div className="container">
        <div className="split-head">
          <div>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="title">
              <span>{c.title}</span>
            </h2>
          </div>
          <p className="lead lead--muted split-head__intro">{c.intro}</p>
        </div>

        <ul className="audience__list">
          {c.rows.map((row, i) => {
            const { image, tone, route, cover } = visuals[i];
            return (
              <li key={row.title} className="audience__row">
                <div className={`audience__thumb audience__thumb--${tone}${cover ? " audience__thumb--cover" : ""}`}>
                  <Image
                    src={image.src}
                    alt=""
                    role="presentation"
                    width={image.width}
                    height={image.height}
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
                  <a href={subpagePath(t.lang, routes[route])} className="link">
                    {row.cta}
                  </a>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
