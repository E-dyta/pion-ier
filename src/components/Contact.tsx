import Image from "next/image";
import { images } from "@/lib/images";
import ContactForm from "./ContactForm";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact section" id="kontakt">
      <div className="contact__grid container">
        <div className="contact__info">
          <span className="eyebrow">Kontakt</span>
          <h2 className="title">
            <span>Porozmawiajmy o PION.ier w Twojej instytucji</span>
          </h2>
          <p className="lead contact__lead">
            Napisz, kim jesteś i co chcesz zrealizować. Odpowiemy z propozycją pierwszego kroku.
          </p>

          <dl className="contact__details">
            <div>
              <dt className="eyebrow">E-mail</dt>
              <dd>
                <span className="note note--block">[Adres e-mail – do uzupełnienia]</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Telefon</dt>
              <dd>
                <span className="note note--block">[Telefon – do uzupełnienia]</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Organizacja</dt>
              <dd>
                <span className="note note--block">[Nazwa i dane – do uzupełnienia]</span>
              </dd>
            </div>
          </dl>

          <Image
            className="contact__art"
            src={images.contactGroup.src}
            alt={images.contactGroup.alt}
            width={images.contactGroup.width}
            height={images.contactGroup.height}
            sizes="(max-width: 991px) 100vw, 33vw"
          />
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
