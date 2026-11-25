import type { Dictionary } from "@/i18n";
import "./Results.css";

function StatRow({ stats }: { stats: { value: string; text: string }[] }) {
  return (
    <ul className="results__stats">
      {stats.map((s) => (
        <li key={s.text}>
          <strong>{s.value}</strong>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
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

          <StatRow stats={c.stats} />
          <StatRow stats={c.statsPilot} />
        </div>
      </div>
    </section>
  );
}
