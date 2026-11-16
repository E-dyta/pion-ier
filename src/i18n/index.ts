import { defaultLocale, type Dictionary, type Locale } from "./config";
import en from "./en";
import pl from "./pl";

export * from "./config";

const dictionaries: Record<Locale, Dictionary> = { pl, en };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[locale as Locale] ?? dictionaries[defaultLocale];
}
