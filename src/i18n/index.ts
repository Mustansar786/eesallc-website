import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import type { Locale, Messages } from "@/i18n/types";

export const dictionaries: Record<Locale, Messages> = { en, ar };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? en;
}

export type { Locale, Messages, Theme } from "@/i18n/types";
