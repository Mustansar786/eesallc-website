"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { PageHero } from "@/components/pages/PageHero";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeService } from "@/i18n/content";

export function ServicesIndex() {
  const { locale, messages } = usePreferences();

  return (
    <>
      <PageHero
        eyebrow={messages.pages.servicesEyebrow}
        title={messages.pages.servicesTitle}
        description={messages.pages.servicesDescription}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {services.map((service) => {
            const localized = localizeService(service, locale);
            const palette = getPracticePalette(service.id);
            return (
              <article key={service.slug} className="tr-card rounded-[22px] bg-white p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p
                      className="inline-flex rounded-full px-2.5 py-1 text-[13px] font-medium"
                      style={{ background: palette.chip, color: palette.ink }}
                    >
                      {service.letter} · {localized.shortTitle}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink">{localized.title}</h2>
                    <p className="mt-2 max-w-3xl text-[15px] leading-7 text-ink-secondary">
                      {localized.summary}
                    </p>
                  </div>
                  <LocaleLink
                    href={`/services/${service.slug}/`}
                    className="btn-primary inline-flex shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
                  >
                    {messages.pages.viewService}
                  </LocaleLink>
                </div>
                <details className="mt-5 rounded-[12px] bg-mist p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-ink">
                    {messages.pages.capabilities}
                  </summary>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {localized.items.map((item) => (
                      <LocaleLink
                        key={item.slug}
                        href={`/services/${service.slug}/#${item.slug}`}
                        className="rounded-[12px] bg-white px-3 py-2 text-sm text-ink-secondary hover:text-ink"
                      >
                        {item.title}
                      </LocaleLink>
                    ))}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </section>
      <RelatedLinks />
    </>
  );
}
