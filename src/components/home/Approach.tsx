"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";

export function Approach() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={messages.homeRest.approachEyebrow}
          title={messages.homeRest.approachTitle}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {extra.approachSteps.map((step) => (
            <article key={step.n} className="tr-card rounded-[22px] bg-white p-5">
              <p className="font-mono text-sm tabular-nums text-ink-muted">{step.n}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
