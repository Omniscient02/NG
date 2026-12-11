import type { Locale } from "@/config/site";
import { ru, type Dictionary } from "./ru";

const dictionaries: Record<Locale, Dictionary> = { ru };

/** Возвращает тексты интерфейса для выбранного языка. */
export function getDictionary(locale: Locale = "ru"): Dictionary {
  return dictionaries[locale];
}
