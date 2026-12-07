import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images } from "@/lib/images";
import ContactForm from "./ContactForm";
import "./Contact.css";

export default function Contact({ t }: { t: Dictionary }) {
  const c = t.contact;
  return (
    <section className="contact section" id={t.ids.contact}>
      <div className="contact__grid container">
        <div className="contact__info">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="title">
            <span>{c.title}</span>
          </h2>
          <p className="lead contact__lead">{c.lead}</p>

          <dl className="contact__details">
            {c.details.map(([label, value]) => {
              const isEmail = value.includes("@");
              const isPhone = /^[+\d][\d\s]+$/.test(value);
              const href = isEmail ? `mailto:${value}` : isPhone ? `tel:${value.replace(/\s+/g, "")}` : undefined;
              return (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd>
                    {href ? (
                      <a className="contact__value contact__value--link" href={href}>
                        {value}
                      </a>
                    ) : (
                      <span className="contact__value">{value}</span>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>

          <Image
            className="contact__art"
            src={images.contactGroup.src}
            alt={t.alt.contactGroup}
            width={images.contactGroup.width}
            height={images.contactGroup.height}
            sizes="(max-width: 991px) 100vw, 33vw"
          />
        </div>

        <ContactForm lang={t.lang} t={t.form} />
      </div>
    </section>
  );
}
