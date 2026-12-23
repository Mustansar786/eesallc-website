"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function RelatedLinks() {
  const { messages } = usePreferences();

  return (
    <nav
      aria-label={messages.pages.relatedLinks}
      className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 pb-16 sm:px-6"
    >
      <LocaleLink href="/services/" className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink">
        {messages.nav.services}
      </LocaleLink>
      <LocaleLink href="/solutions/" className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink">
        {messages.nav.solutions}
      </LocaleLink>
      <LocaleLink href="/industries/" className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink">
        {messages.nav.industries}
      </LocaleLink>
      <LocaleLink href="/contact/" className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink">
        {messages.nav.contact}
      </LocaleLink>
    </nav>
  );
}
