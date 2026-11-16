import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Footer.css";

export default function Footer({ t }: { t: Dictionary }) {
  const c = t.footer;
  const { ids } = t;
  const columns = [
    {
      title: c.project,
      links: [
        { href: `#${ids.about}`, label: c.about },
        { href: `#${ids.solution}`, label: c.solution },
        { href: `#${ids.materials}`, label: c.materials },
        { href: `#${ids.results}`, label: c.results },
      ],
    },
    {
      title: c.cooperation,
      links: [
        { href: `#${ids.audience}`, label: c.forSchools },
        { href: `#${ids.cooperation}`, label: c.forGovernment },
        { href: `#${ids.cooperation}`, label: c.forBusiness },
        { href: `#${ids.contact}`, label: c.contact },
      ],
    },
    {
      title: c.info,
      links: [
        // TODO: link to the real pages once the texts are delivered
        { href: "#", label: c.privacy },
        { href: "#", label: c.accessibility },
      ],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__main-inner container">
          <div className="footer__brand">
            <Image
              src={images.logoLight.src}
              alt="PION.ier"
              width={images.logoLight.width}
              height={images.logoLight.height}
            />
            <p>{c.tagline}</p>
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
              alt={t.alt.fundingLogos}
              width={images.fundingLogos.width}
              height={images.fundingLogos.height}
            />
            <span className="note">{c.logosNote}</span>
          </div>

          <dl className="footer__project">
            {c.funding.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow">{item.label}</dt>
                <dd>{item.note ? <span className="note">{item.value}</span> : item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="footer__bottom">
            <p>© PION.ier</p>
            <span className="note">{c.orgNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
