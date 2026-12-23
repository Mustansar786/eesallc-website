"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { PageHero } from "@/components/pages/PageHero";
import { SolutionsFaq } from "@/components/pages/PageFaq";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { solutions } from "@/data/solutions";
import { getServiceBySlug } from "@/data/services";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeService, localizeSolution } from "@/i18n/content";
import { getExtra } from "@/i18n/extra";

export function SolutionsIndex() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);

  return (
    <>
      <PageHero
        eyebrow={messages.pages.solutionsEyebrow}
        title={messages.pages.solutionsTitle}
        description={messages.pages.solutionsDescription}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {solutions.map((solution) => {
            const localized = localizeSolution(solution, locale);
            return (
              <article
                key={solution.slug}
                id={solution.slug}
                className="tr-card scroll-mt-28 rounded-[22px] bg-white p-6"
              >
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{localized.title}</h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
                  {localized.summary}
                </p>
                {solution.slug === "custom-erp-crm" || solution.slug === "enterprise-software" ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Microsoft Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map(
                      (label) => (
                        <span
                          key={label}
                          className="rounded-full border border-line bg-[#f3f4f6] px-3 py-1.5 text-xs font-medium text-ink-secondary"
                          dir="ltr"
                        >
                          {label}
                        </span>
                      ),
                    )}
                  </div>
                ) : null}
                <ul className="mt-4 grid gap-2 md:grid-cols-3">
                  {localized.outcomes.map((outcome) => (
                    <li key={outcome} className="rounded-[12px] bg-mist px-4 py-3 text-sm text-ink-secondary">
                      {outcome}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {solution.relatedServices.map((slug) => {
                    const service = getServiceBySlug(slug);
                    return (
                      <LocaleLink
                        key={slug}
                        href={`/services/${slug}/`}
                        className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                      >
                        {service ? localizeService(service, locale).shortTitle : extra.relatedService}
                      </LocaleLink>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <SolutionsFaq />
      <RelatedLinks />
    </>
  );
}
