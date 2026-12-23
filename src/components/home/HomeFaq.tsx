"use client";

import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeHomeFaqs } from "@/i18n/content";

export function HomeFaq() {
  const { locale, messages } = usePreferences();

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow={messages.homeRest.faqEyebrow}
          title={messages.homeRest.faqTitle}
          description={messages.homeRest.faqDescription}
        />
        <Accordion items={localizeHomeFaqs(locale)} />
      </div>
      </div>
    </section>
  );
}
