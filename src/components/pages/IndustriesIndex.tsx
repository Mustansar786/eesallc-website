"use client";

import { PageHero } from "@/components/pages/PageHero";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { industries } from "@/data/industries";
import { industryIcons } from "@/data/industryIcons";
import { industryTints } from "@/data/palette";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeIndustry } from "@/i18n/content";

export function IndustriesIndex() {
  const { locale, messages } = usePreferences();

  return (
    <>
      <PageHero
        eyebrow={messages.pages.industriesEyebrow}
        title={messages.pages.industriesTitle}
        description={messages.pages.industriesDescription}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {industries.map((industry, index) => {
            const localized = localizeIndustry(industry, locale);
            const tint = industryTints[index % industryTints.length];
            const Icon = industryIcons[industry.slug];
            return (
              <article
                key={industry.slug}
                id={industry.slug}
                className="tr-card scroll-mt-28 rounded-[22px] bg-white p-6"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[11px]"
                  style={{ background: tint.bg, color: tint.ink }}
                >
                  {Icon ? <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} /> : null}
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">{localized.title}</h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
                  {localized.summary}
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[12px] bg-mist p-4">
                    <p className="text-sm font-semibold text-ink">{messages.pages.pressures}</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-secondary">
                      {localized.challenges.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[12px] p-4" style={{ background: tint.bg }}>
                    <p className="text-sm font-semibold text-ink">{messages.pages.howWeHelp}</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-secondary">
                      {localized.howWeHelp.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <RelatedLinks />
    </>
  );
}
