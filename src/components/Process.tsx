import Image from "next/image";
import { routes, subpagePath, type Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Process.css";

export default function Process({ t }: { t: Dictionary }) {
  const c = t.process;
  const bannerRoutes = [routes.offer, routes.cooperation];
  return (
    <section className="process section section--white" id={t.ids.process}>
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="title">
          <span>{c.title}</span>
        </h2>
        <p className="lead lead--muted process__intro">{c.intro}</p>

        <div className="process__card">
          <ol className="process__steps">
            {c.steps.map((step, i) => (
              <li key={step.title} className="process__step">
                <span className="process__num" data-last={i === c.steps.length - 1}>
                  {i + 1}
                </span>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
              </li>
            ))}
          </ol>
          <Image
            className="process__tower"
            src={images.processTower.src}
            alt=""
            role="presentation"
            width={images.processTower.width}
            height={images.processTower.height}
            sizes="180px"
          />
        </div>

        <div className="process__banners">
          {c.banners.map((b, i) => (
            <a key={b.title} className="process__banner" href={subpagePath(t.lang, bannerRoutes[i])}>
              <span className="eyebrow eyebrow--lime">{b.eyebrow}</span>
              <h3 className="process__banner-title">{b.title}</h3>
              <p className="process__banner-text">{b.text}</p>
              <span className="process__banner-cta" aria-hidden="true">
                {b.cta} →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
