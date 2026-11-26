import type { Dictionary } from "@/i18n";
import "./Team.css";

const people = ["Edyta Mebratu", "Aleksandra Traczuk", "Katarzyna Cichecka"];

/** Temporary avatar until real photos arrive: first letter of each of the first two words. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

export default function Team({ t }: { t: Dictionary }) {
  const c = t.team;
  return (
    <section className="team section section--white" id={t.ids.team}>
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="title">
          <span>{c.title}</span>
        </h2>

        <ul className="team__people">
          {people.map((name) => (
            <li key={name}>
              {/* TODO: replace with team-{name}.png once photos are delivered */}
              <div className="team__photo" aria-hidden="true">
                <span className="team__initials">{initials(name)}</span>
              </div>
              <h3 className="team__name">{name}</h3>
              <p className="team__role">{c.role}</p>
            </li>
          ))}
        </ul>

        <dl className="team__partners">
          {c.partners.map((p) => (
            <div key={p.label}>
              <dt className="eyebrow eyebrow--muted">{p.label}</dt>
              <dd>{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
