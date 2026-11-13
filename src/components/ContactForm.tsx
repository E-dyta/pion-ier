"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";

const who = [
  { value: "szkola", label: "Szkoła lub placówka" },
  { value: "jst", label: "JST lub instytucja publiczna" },
  { value: "biznes", label: "Biznes i sponsoring" },
  { value: "inna", label: "Inna organizacja" },
];

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="contact__form contact__form--done" role="status">
        <h3>Wiadomość wysłana</h3>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form className="contact__form" action={action} noValidate>
      <fieldset className="contact__fieldset">
        <legend className="contact__label">Kogo reprezentujesz? *</legend>
        <div className="contact__radios">
          {who.map((opt) => (
            <label key={opt.value} className="contact__check">
              <input type="radio" name="who" value={opt.value} defaultChecked={v.who === opt.value} required />
              {opt.label}
            </label>
          ))}
        </div>
        {e.who && <p className="contact__error">{e.who}</p>}
      </fieldset>

      <div className="contact__row">
        <div className="contact__field">
          <label className="contact__label" htmlFor="cf-name">
            Imię i nazwisko *
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Anna Kowalska"
            defaultValue={v.name}
            aria-invalid={!!e.name}
            aria-describedby={e.name ? "cf-name-err" : undefined}
            required
          />
          {e.name && (
            <p className="contact__error" id="cf-name-err">
              {e.name}
            </p>
          )}
        </div>
        <div className="contact__field">
          <label className="contact__label" htmlFor="cf-institution">
            Instytucja *
          </label>
          <input
            id="cf-institution"
            name="institution"
            type="text"
            autoComplete="organization"
            placeholder="Nazwa instytucji"
            defaultValue={v.institution}
            aria-invalid={!!e.institution}
            aria-describedby={e.institution ? "cf-institution-err" : undefined}
            required
          />
          {e.institution && (
            <p className="contact__error" id="cf-institution-err">
              {e.institution}
            </p>
          )}
        </div>
      </div>

      <div className="contact__field">
        <label className="contact__label" htmlFor="cf-email">
          E-mail *
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="adres@instytucja.pl"
          defaultValue={v.email}
          aria-invalid={!!e.email}
          aria-describedby={e.email ? "cf-email-err" : undefined}
          required
        />
        {e.email && (
          <p className="contact__error" id="cf-email-err">
            {e.email}
          </p>
        )}
      </div>

      <div className="contact__field">
        <label className="contact__label" htmlFor="cf-message">
          Wiadomość
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Opisz krótko, co chcesz zrealizować…"
          defaultValue={v.message}
        />
      </div>

      {/* Honeypot — hidden from people, catches bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">Strona www</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="contact__check contact__consent">
          <input type="checkbox" name="consent" required />
          <span>
            Wyrażam zgodę na przetwarzanie danych w celu odpowiedzi na wiadomość.{" "}
            <span className="note">[Klauzula RODO]</span>
          </span>
        </label>
        {e.consent && <p className="contact__error">{e.consent}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p className="contact__error contact__error--form" role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Wysyłanie…" : "Wyślij wiadomość"}
      </button>
    </form>
  );
}
