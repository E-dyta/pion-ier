import type pl from "./pl";

/** Language list and types only — safe to import from client components (no dictionary text is bundled). */
export type Dictionary = typeof pl;
export type Locale = Dictionary["lang"];

/** Polish is the default language and lives at "/"; every other language gets a URL prefix. */
export const defaultLocale: Locale = "pl";

export const locales: { code: Locale; path: string; short: string; name: string; ogLocale: string }[] = [
  { code: "pl", path: "/", short: "PL", name: "Polski", ogLocale: "pl_PL" },
  { code: "en", path: "/en", short: "EN", name: "English", ogLocale: "en_GB" },
];
