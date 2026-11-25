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

/**
 * Subpage URL slugs. The URLs stay Polish for both languages (the English
 * version lives under the /en prefix, e.g. /en/dla-szkol) so a single slug map
 * drives the links from every component.
 */
export const routes = {
  schools: "dla-szkol",
  governments: "dla-samorzadow",
  companies: "dla-firm",
  institutions: "inne-placowki",
  offer: "oferta",
  cooperation: "wspolpraca",
  about: "o-projekcie",
  solution: "rozwiazanie",
  materials: "materialy",
} as const;

export type RouteKey = keyof typeof routes;

/** URL prefix for a language ("" for Polish at the root, "/en" otherwise). */
export function localeBase(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/** Absolute href to a subpage slug for a given language. */
export function subpagePath(locale: Locale, slug: string): string {
  return `${localeBase(locale)}/${slug}`;
}

/** Absolute href to a homepage section anchor for a given language. */
export function homeAnchor(locale: Locale, id: string): string {
  return `${localeBase(locale)}/#${id}`;
}
