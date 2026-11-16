"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import type { Dictionary, Locale } from "@/i18n";

const initial: ContactState = { status: "idle" };

export default function ContactForm({ lang, t }: { lang: Locale; t: Dictionary["form"] }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="contact__form contact__form--done" role="status">
        <h3>{t.doneTitle}</h3>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form className="contact__form" action={action} noValidate>
      {/* Tells the server action which language to answer in */}
      <input type="hidden" name="lang" value={lang} />

      <fieldset className="contact__fieldset">
        <legend className="contact__label">{t.whoLegend}</legend>
        <div className="contact__radios">
          {Object.entries(t.who).map(([value, label]) => (
            <label key={value} className="contact__check">
              <input type="radio" name="who" value={value} defaultChecked={v.who === value} required />
              {label}
            </label>
          ))}
        </div>
        {e.who && <p className="contact__error">{e.who}</p>}
      </fieldset>

      <div className="contact__row">
        <div className="contact__field">
          <label className="contact__label" htmlFor="cf-name">
            {t.name}
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.namePlaceholder}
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
            {t.institution}
          </label>
          <input
            id="cf-institution"
            name="institution"
            type="text"
            autoComplete="organization"
            placeholder={t.institutionPlaceholder}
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
          {t.email}
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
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
          {t.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder={t.messagePlaceholder}
          defaultValue={v.message}
        />
      </div>

      {/* Honeypot — hidden from people, catches bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">{t.honeypot}</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="contact__check contact__consent">
          <input type="checkbox" name="consent" required />
          <span>
            {t.consent} <span className="note">{t.consentNote}</span>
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
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
