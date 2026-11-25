"use server";

import { getDictionary } from "@/i18n";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"who" | "name" | "institution" | "email" | "consent", string>>;
  values?: Record<string, string>;
};

/** Labels used in the notification e-mail (always Polish — it goes to the team). */
const WHO: Record<string, string> = {
  szkola: "Szkoła lub placówka",
  jst: "JST lub instytucja publiczna",
  biznes: "Biznes i sponsoring",
  inna: "Inna organizacja",
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Sends the contact form by e-mail through Resend (https://resend.com).
 * Required env vars: RESEND_API_KEY, CONTACT_TO_EMAIL.
 * Optional: CONTACT_FROM_EMAIL (must belong to a domain verified in Resend).
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const lang = getDictionary(get("lang")).lang;
  const m = getDictionary(lang).form.server;
  const values = {
    who: get("who"),
    name: get("name"),
    institution: get("institution"),
    email: get("email"),
    message: get("message"),
  };

  // Honeypot: real users never fill this hidden field.
  if (get("website")) return { status: "success", message: m.sent };

  const errors: ContactState["errors"] = {};
  if (!WHO[values.who]) errors.who = m.errWho;
  if (values.name.length < 2) errors.name = m.errName;
  if (values.institution.length < 2) errors.institution = m.errInstitution;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = m.errEmail;
  if (formData.get("consent") !== "on") errors.consent = m.errConsent;

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: m.invalid, errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return {
      status: "error",
      message: m.notConfigured,
      values,
    };
  }

  const rows = [
    ["Kogo reprezentuje", WHO[values.who]],
    ["Imię i nazwisko", values.name],
    ["Instytucja", values.institution],
    ["E-mail", values.email],
    ["Wiadomość", values.message || "—"],
    ["Język strony", lang.toUpperCase()],
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "PION.ier <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `PION.ier – nowa wiadomość: ${values.institution} (${WHO[values.who]})`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<table cellpadding="6">${rows
          .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
          .join("")}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("Contact form: sending failed.", err);
    return {
      status: "error",
      message: m.failed,
      values,
    };
  }

  return { status: "success", message: m.success };
}

/* ========================================================================== */
/* E-book request (materials subpages) — collects an e-mail; the automated     */
/* delivery of the chosen e-book is wired up later.                            */
/* ========================================================================== */

export type EbookState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"email" | "consent", string>>;
  values?: Record<string, string>;
};

export async function requestEbook(_prev: EbookState, formData: FormData): Promise<EbookState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const lang = getDictionary(get("lang")).lang;
  const m = getDictionary(lang).ebook.server;
  const values = { email: get("email") };
  const ebook = get("ebook");

  // Honeypot
  if (get("website")) return { status: "success", message: m.success };

  const errors: EbookState["errors"] = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = m.errEmail;
  if (formData.get("consent") !== "on") errors.consent = m.errConsent;

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: m.invalid, errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // No mail provider yet: record the request server-side so nothing is lost
    // once the automated delivery is connected.
    console.info(`E-book request (not yet configured): ${values.email} → ${ebook || "—"} [${lang}]`);
    return { status: "success", message: m.success };
  }

  const rows = [
    ["Materiał / Material", ebook || "—"],
    ["E-mail", values.email],
    ["Język strony / Site language", lang.toUpperCase()],
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "PION.ier <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `PION.ier – prośba o materiał: ${ebook || "e-book"}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<table cellpadding="6">${rows
          .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
          .join("")}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("E-book request: sending failed.", err);
    return { status: "error", message: m.failed, values };
  }

  return { status: "success", message: m.success };
}
