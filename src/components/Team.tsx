import type { Dictionary } from "@/i18n";
import "./Team.css";

const people = ["Edyta Mebratu", "Aleksandra Traczuk", "Katarzyna Cichecka"];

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
              <div className="team__photo">
                <span className="note">{c.photoNote}</span>
              </div>
              <h3 className="team__name">{name}</h3>
              <p className="team__role">{c.role}</p>
            </li>
          ))}
          <li>
            <div className="team__photo team__photo--empty" aria-hidden="true">
              +
            </div>
            <h3 className="team__name team__name--muted">{c.nextPerson}</h3>
            <p className="team__role">
              <span className="note">{c.todo}</span>
            </p>
          </li>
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
