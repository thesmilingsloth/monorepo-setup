import "server-only";
import { LOCALE } from "@bloombudget/definitions/constants/locales";
import type { Locale } from "@bloombudget/definitions/types/locales";
import englishDictionary from "./dictionaries/en.json" with { type: "json" };

export const locales = Object.values(LOCALE);

export type Dictionary = typeof englishDictionary

const dictionaries: Record<string, () => Promise<Dictionary>> =
  Object.fromEntries(
    locales.map((locale) => [
      locale,
      () =>
        import(`./dictionaries/${locale}.json`)
          .then((mod) => mod.default)
          .catch((_err) =>
            import("./dictionaries/en.json").then((mod) => mod.default)
          ),
    ])
  );

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const normalizedLocale = locale.split("-")[0];

  if (!locales.includes(normalizedLocale as Locale)) {
    return dictionaries.en();
  }

  try {
    return await dictionaries[normalizedLocale as Locale]();
  } catch (_error) {
    return dictionaries.en();
  }
};
