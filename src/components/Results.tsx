import type { Dictionary } from "@/i18n";
import "./Results.css";

function DataList({ rows }: { rows: string[][] }) {
  return (
    <dl className="results__data">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span className="note">{value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Results({ t }: { t: Dictionary }) {
  const c = t.results;
  return (
    <section className="results" id={t.ids.results}>
      <div className="results__band">
        <div className="container">
          <div className="split-head">
            <div>
              <span className="eyebrow">{c.eyebrow}</span>
              <h2 className="title">
                <span>{c.title}</span>
              </h2>
            </div>
            <p className="lead split-head__intro">{c.intro}</p>
          </div>

          <ul className="results__stats">
            {c.stats.map((s) => (
              <li key={s.source}>
                <strong>{s.value}</strong>
                <p>{s.text}</p>
                <span className="eyebrow eyebrow--muted">{s.source}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="results__body">
        <div className="results__columns container">
          <div>
            <h3 className="results__subtitle">{c.researchTitle}</h3>
            <p className="results__sub">{c.researchSub}</p>
            <DataList rows={c.research} />
          </div>
          <div>
            <h3 className="results__subtitle">{c.testingTitle}</h3>
            <p className="results__sub">{c.testingSub}</p>
            <DataList rows={c.testing} />
            <div className="results__card">
              <span className="eyebrow">{c.cardEyebrow}</span>
              <p>{c.cardText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
