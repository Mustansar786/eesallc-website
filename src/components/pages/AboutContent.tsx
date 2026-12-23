"use client";

import { PageHero } from "@/components/pages/PageHero";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { siteConfig } from "@/config/site";

export function AboutContent() {
  const { messages } = usePreferences();

  return (
    <>
      <PageHero
        eyebrow={messages.pages.aboutEyebrow}
        title={messages.pages.aboutTitle}
        description={messages.pages.aboutDescription}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="tr-card rounded-[22px] bg-white p-6">
            <h2 className="text-2xl font-semibold text-ink">{messages.pages.standFor}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink-secondary">
              {messages.pages.standForCopy}
            </p>
          </article>
          <article className="tr-card rounded-[22px] bg-white p-6">
            <h2 className="text-2xl font-semibold text-ink">{messages.pages.howWeWork}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink-secondary">
              {messages.pages.howWeWorkCopy}
            </p>
          </article>
        </div>
        <p className="mt-6 text-sm text-ink-muted" dir="ltr">
          {siteConfig.legalName}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {messages.pages.principles.map((item) => (
            <article key={item.title} className="tr-card rounded-[22px] bg-white p-5">
              <h3 className="font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <RelatedLinks />
    </>
  );
}
