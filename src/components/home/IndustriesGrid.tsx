"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { Building2 } from "lucide-react";
import { industries } from "@/data/industries";
import { industryIcons } from "@/data/industryIcons";
import { industryTints } from "@/data/palette";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeIndustry } from "@/i18n/content";

export function IndustriesGrid() {
  const { locale, messages } = usePreferences();

  return (
    <section id="industries" className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={messages.homeRest.industriesEyebrow}
          title={messages.homeRest.industriesTitle}
          description={messages.homeRest.industriesDescription}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const localized = localizeIndustry(industry, locale);
            const tint = industryTints[index % industryTints.length];
            const Icon = industryIcons[industry.slug] ?? Building2;
            return (
              <LocaleLink
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                className="tr-card rounded-[22px] bg-white p-5 transition hover:bg-[#fafafa]"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[11px]"
                  style={{ background: tint.bg, color: tint.ink }}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <h3 className="mt-3 font-semibold tracking-[-0.02em] text-ink">{localized.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{localized.summary}</p>
              </LocaleLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
