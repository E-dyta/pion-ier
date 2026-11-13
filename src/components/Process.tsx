import Image from "next/image";
import { images } from "@/lib/images";
import "./Process.css";

const steps = [
  {
    title: "Rozmowa i rozpoznanie potrzeb",
    text: "Poznajemy instytucję, odbiorców i warunki na miejscu.",
  },
  {
    title: "Dobór rozwiązania",
    text: "Wybieramy wersję sprzętu i moduły, które mają sens w danym miejscu.",
  },
  {
    title: "Koncepcja i budżet",
    text: "Zakres, harmonogram i budżet – także jako podstawa rozmów z partnerem finansującym.",
  },
  {
    title: "Wdrożenie",
    text: "Montaż z zespołem placówki, pierwsze nasadzenia i uruchomienie systemu.",
  },
  {
    title: "Edukacja i ewaluacja",
    text: "Zajęcia, eksperymenty i dokumentowanie efektów.",
  },
];

export default function Process() {
  return (
    <section className="process section section--white">
      <div className="container">
        <span className="eyebrow">Jak wygląda współpraca</span>
        <h2 className="title">
          <span>Od pierwszej rozmowy do pierwszych zbiorów</span>
        </h2>
        <p className="lead lead--muted process__intro">
          Każdy etap dopasowujemy do instytucji lub partnera – od jednego stanowiska po program w wielu placówkach.
        </p>

        <div className="process__card">
          <ol className="process__steps">
            {steps.map((step, i) => (
              <li key={step.title} className="process__step">
                <span className="process__num" data-last={i === steps.length - 1}>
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
      </div>
    </section>
  );
}
