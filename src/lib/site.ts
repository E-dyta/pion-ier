import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { locales, routes, subpagePath, type Dictionary } from "@/i18n";

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#173c26",
};

/** Page metadata for one language, including hreflang links to the other versions. */
export function siteMetadata(t: Dictionary): Metadata {
  const path = locales.find((l) => l.code === t.lang)!.path;
  return {
    metadataBase: new URL("https://pion-ier.eu"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l.code, l.path])),
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l.code !== t.lang).map((l) => l.ogLocale),
      url: path,
      siteName: "PION.ier",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}

/** Metadata for a content subpage, taken from its own `meta` in the dictionary. */
export function subpageMetadata(t: Dictionary, key: keyof Dictionary["subpages"]): Metadata {
  const { meta } = t.subpages[key];
  const slug = routes[key];
  const path = subpagePath(t.lang, slug);
  return {
    metadataBase: new URL("https://pion-ier.eu"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l.code, subpagePath(l.code, slug)])),
        "x-default": subpagePath("pl", slug),
      },
    },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: path,
      siteName: "PION.ier",
      title: meta.title,
      description: meta.description,
    },
  };
}
