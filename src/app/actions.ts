"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"who" | "name" | "institution" | "email" | "consent", string>>;
  values?: Record<string, string>;
};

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
  const values = {
    who: get("who"),
    name: get("name"),
    institution: get("institution"),
    email: get("email"),
    message: get("message"),
  };

  // Honeypot: real users never fill this hidden field.
  if (get("website")) return { status: "success", message: "Dziękujemy! Wiadomość została wysłana." };

  const errors: ContactState["errors"] = {};
  if (!WHO[values.who]) errors.who = "Wybierz, kogo reprezentujesz.";
  if (values.name.length < 2) errors.name = "Podaj imię i nazwisko.";
  if (values.institution.length < 2) errors.institution = "Podaj nazwę instytucji.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Podaj poprawny adres e-mail.";
  if (formData.get("consent") !== "on") errors.consent = "Zgoda jest wymagana, abyśmy mogli odpowiedzieć.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Sprawdź zaznaczone pola i spróbuj ponownie.", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return {
      status: "error",
      message: "Formularz nie jest jeszcze skonfigurowany. Spróbuj ponownie później.",
      values,
    };
  }

  const rows = [
    ["Kogo reprezentuje", WHO[values.who]],
    ["Imię i nazwisko", values.name],
    ["Instytucja", values.institution],
    ["E-mail", values.email],
    ["Wiadomość", values.message || "—"],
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
      message: "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.",
      values,
    };
  }

  return { status: "success", message: "Dziękujemy! Odpowiemy z propozycją pierwszego kroku." };
}
