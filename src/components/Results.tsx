import "./Results.css";

const stats = [
  { value: "25", text: "miejsc na rośliny w każdej wieży", source: "Moduł techniczny" },
  { value: "6", text: "modułów merytorycznych", source: "Przewodnik" },
  { value: "10", text: "scenariuszy lekcji z kartami pracy", source: "Moduł edukacyjny" },
  { value: "3", text: "scenariusze eksperymentów", source: "Moduł badawczy" },
];

const research = [
  ["Przebadane podmioty", "[Liczba – do uzupełnienia]"],
  ["Typy instytucji", "[Do uzupełnienia]"],
  ["Zidentyfikowane potrzeby", "[Do uzupełnienia]"],
  ["Bariery", "[Do uzupełnienia]"],
];

const testing = [
  ["Placówki testujące", "[Liczba – po testach]"],
  ["Edukatorzy", "[Liczba – po testach]"],
  ["Ocena użytkowników", "[Wynik – do potwierdzenia]"],
  ["Zmiany po testach", "[Do uzupełnienia]"],
];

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

export default function Results() {
  return (
    <section className="results" id="rezultaty">
      <div className="results__band">
        <div className="container">
          <div className="split-head">
            <div>
              <span className="eyebrow">Badania i rezultaty</span>
              <h2 className="title">
                <span>PION.ier w liczbach</span>
              </h2>
            </div>
            <p className="lead split-head__intro">
              Liczby pochodzą z dokumentacji projektu. Wyniki badania rynku i testów uzupełnimy po zakończeniu
              pilotażu.
            </p>
          </div>

          <ul className="results__stats">
            {stats.map((s) => (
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
            <h3 className="results__subtitle">Badanie rynku</h3>
            <p className="results__sub">Zakres analizy, potrzeby i bariery</p>
            <DataList rows={research} />
          </div>
          <div>
            <h3 className="results__subtitle">Testowanie</h3>
            <p className="results__sub">W toku – wyniki po zakończeniu testów</p>
            <DataList rows={testing} />
            <div className="results__card">
              <span className="eyebrow">Z testowania prototypu</span>
              <p>
                Przy wysokich systemach wertykalnych stosujemy krótkie mocowanie lamp LED bezpośrednio do konstrukcji
                dachu namiotu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
