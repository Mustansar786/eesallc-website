"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";

export function WhyEesa() {
  const { locale } = usePreferences();
  const extra = getExtra(locale);

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={extra.whyEyebrow} title={extra.whyTitle} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {extra.whyReasons.map((reason) => (
            <article key={reason.title} className="tr-card rounded-[22px] bg-white p-5">
              <h3 className="font-semibold text-ink">{reason.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{reason.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
