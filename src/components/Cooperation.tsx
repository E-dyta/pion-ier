import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Cooperation.css";

export default function Cooperation({ t }: { t: Dictionary }) {
  const c = t.cooperation;
  const paths = c.paths;
  /** Per-column subpage, same order as `paths` (A. local gov, B. business, C. facilities → schools). */
  const pathRoutes = [routes.governments, routes.companies, routes.schools];
  return (
    <section className="coop" id={t.ids.cooperation}>
      <div className="coop__band">
        <div className="coop__band-inner container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="title">
            <span>{c.title}</span>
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
            {c.intro.map((p) => (
              <p key={p} className="lead">
                {p}
              </p>
            ))}
          </div>

          <div className="coop__table-wrap">
            <table className="coop__table">
              <caption className="sr-only">{c.caption}</caption>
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
                  <th scope="row">{c.rowTogether}</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.together}
                    </td>
                  ))}
                </tr>
                <tr className="coop__row--tint">
                  <th scope="row">{c.rowFunding}</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.funding}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">{c.rowSupport}</th>
                  {paths.map((p) => (
                    <td key={p.name} data-label={p.name}>
                      {p.support}
                    </td>
                  ))}
                </tr>
                <tr className="coop__row--tint coop__row--cta">
                  <td />
                  {paths.map((p, i) => (
                    <td key={p.name} data-label={p.name}>
                      <a href={subpagePath(t.lang, pathRoutes[i])} className="btn btn--sm">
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
              <span className="eyebrow eyebrow--lime">{c.recommendEyebrow}</span>
              <p>{c.recommendText}</p>
            </div>
            <a
              className="coop__card coop__card--pale coop__card--link"
              href={subpagePath(t.lang, routes.institutions)}
            >
              <span className="coop__card-arrow" aria-hidden="true">↗</span>
              <span className="eyebrow">{c.costsEyebrow}</span>
              <p>{c.costsNote}</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
