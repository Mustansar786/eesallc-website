"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/pages/PageHero";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { ServiceDiagram } from "@/components/pages/ServiceDiagram";
import { getServiceBySlug } from "@/data/services";
import { industries } from "@/data/industries";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeIndustry, localizeService } from "@/i18n/content";

export function ServiceDetail({ slug }: { slug: string }) {
  const { locale, messages } = usePreferences();
  const service = getServiceBySlug(slug);
  if (!service) return null;
  const localized = localizeService(service, locale);
  const related = industries
    .filter((industry) => service.relatedIndustries.includes(industry.slug))
    .map((industry) => localizeIndustry(industry, locale));

  return (
    <>
      <PageHero
        eyebrow={`${service.letter} · ${messages.pages.servicesEyebrow}`}
        title={localized.title}
        description={localized.hero}
        accent="#0b0b0c"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink">{messages.pages.capabilities}</h2>
            <div className="mt-5 grid gap-3">
              {localized.items.map((item) => (
                <article
                  key={item.slug}
                  id={item.slug}
                  className="tr-card scroll-mt-28 rounded-[22px] bg-white p-4"
                >
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <ServiceDiagram slug={service.slug} />
            <div className="tr-card rounded-[28px] bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">{messages.pages.highlights}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {localized.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="tr-card rounded-[28px] bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">{messages.pages.engagement}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {localized.engagement.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {service.slug === "enterprise-solutions" ? (
          <section className="tr-card mt-12 rounded-[22px] bg-white p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {messages.pages.connectivityEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">
              {messages.pages.connectivityTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
              {messages.pages.connectivityCopy}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Microsoft Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-full border border-line bg-[#f3f4f6] px-3 py-1.5 text-sm text-ink-secondary"
                    dir="ltr"
                  >
                    {label}
                  </span>
                ),
              )}
            </div>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {messages.pages.connectivityPoints.map((item) => (
                <li key={item} className="rounded-[12px] bg-mist px-4 py-3 text-sm leading-6 text-ink-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-ink">{messages.pages.relatedIndustries}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {related.map((industry) => (
              <LocaleLink
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink"
              >
                {industry.title}
              </LocaleLink>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold text-ink">{messages.pages.serviceFaq}</h2>
          <Accordion items={localized.faqs} />
        </div>

        <div className="mt-12 rounded-[22px] bg-obsidian p-8 text-white">
          <h2 className="text-2xl font-semibold">{messages.pages.discuss}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70">
            {messages.pages.discussCopy}
          </p>
          <LocaleLink
            href="/contact/"
            className="btn-white mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            {messages.nav.letsTalk}
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </LocaleLink>
        </div>
      </section>
      <RelatedLinks />
    </>
  );
}
