import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import "./Process.css";

export default function Process({ t }: { t: Dictionary }) {
  const c = t.process;
  return (
    <section className="process section section--white">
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
      </div>
    </section>
  );
}
