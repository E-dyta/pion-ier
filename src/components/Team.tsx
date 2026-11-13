import "./Team.css";

const people = ["Edyta Mebratu", "Aleksandra Traczuk", "Katarzyna Cichecka"];

export default function Team() {
  return (
    <section className="team section section--white" id="zespol">
      <div className="container">
        <span className="eyebrow">Zespół i partnerzy</span>
        <h2 className="title">
          <span>Ludzie i instytucje za PION.ier</span>
        </h2>

        <ul className="team__people">
          {people.map((name) => (
            <li key={name}>
              {/* TODO: replace with team-{name}.png once photos are delivered */}
              <div className="team__photo">
                <span className="note">[Zdjęcie lub obrys]</span>
              </div>
              <h3 className="team__name">{name}</h3>
              <p className="team__role">współautorka modułów PION.ier</p>
            </li>
          ))}
          <li>
            <div className="team__photo team__photo--empty" aria-hidden="true">
              +
            </div>
            <h3 className="team__name team__name--muted">Kolejna osoba</h3>
            <p className="team__role">
              <span className="note">[Do uzupełnienia]</span>
            </p>
          </li>
        </ul>

        <dl className="team__partners">
          <div>
            <dt className="eyebrow eyebrow--muted">Inkubator</dt>
            <dd>
              <strong>Greenowacje</strong> – generator pomysłów dla „zielonych” innowacji
            </dd>
          </div>
          <div>
            <dt className="eyebrow eyebrow--muted">Wsparcie merytoryczne</dt>
            <dd>
              <strong>Uniwersytet Rolniczy w Krakowie</strong> – Moduł badawczy
            </dd>
          </div>
          <div>
            <dt className="eyebrow eyebrow--muted">Partnerzy</dt>
            <dd>
              <span className="note">[Partnerzy – do uzupełnienia]</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
