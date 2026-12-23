"use client";

import { Accordion } from "@/components/ui/Accordion";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeSolutionFaqs } from "@/i18n/content";

export function SolutionsFaq() {
  const { locale, messages } = usePreferences();

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <h2 className="mb-4 text-2xl font-semibold text-ink">{messages.pages.solutionsFaq}</h2>
      <Accordion items={localizeSolutionFaqs(locale)} />
    </section>
  );
}
