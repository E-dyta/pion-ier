"use client";

import { useActionState } from "react";
import { requestEbook, type EbookState } from "@/app/actions";
import type { Dictionary, Locale } from "@/i18n";

const initial: EbookState = { status: "idle" };

export default function EbookForm({
  lang,
  ebook,
  t,
}: {
  lang: Locale;
  ebook: string;
  t: Dictionary["ebook"];
}) {
  const [state, action, pending] = useActionState(requestEbook, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="ebook__form ebook__form--done" role="status">
        <h2>{t.doneTitle}</h2>
        <p>{state.message || t.doneText}</p>
      </div>
    );
  }

  return (
    <form className="ebook__form" action={action} noValidate>
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="ebook" value={ebook} />

      <div className="ebook__field">
        <label className="ebook__label" htmlFor="eb-email">
          {t.emailLabel}
        </label>
        <input
          id="eb-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          defaultValue={v.email}
          aria-invalid={!!e.email}
          aria-describedby={e.email ? "eb-email-err" : undefined}
          required
        />
        {e.email && (
          <p className="ebook__error" id="eb-email-err">
            {e.email}
          </p>
        )}
      </div>

      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="eb-website">Website</label>
        <input id="eb-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="ebook__check">
          <input type="checkbox" name="consent" required />
          <span>{t.consent}</span>
        </label>
        {e.consent && <p className="ebook__error">{e.consent}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p className="ebook__error ebook__error--form" role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className="btn" disabled={pending}>
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
