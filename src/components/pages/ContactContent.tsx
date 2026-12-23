"use client";

import { PageHero } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/pages/ContactForm";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { mailtoHref, siteConfig } from "@/config/site";

export function ContactContent() {
  const { messages } = usePreferences();
  const infoHref = mailtoHref(siteConfig.email);
  const supportHref = mailtoHref(siteConfig.supportEmail);

  return (
    <>
      <PageHero
        eyebrow={messages.pages.contactEyebrow}
        title={messages.pages.contactTitle}
        description={messages.pages.contactDescription}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="space-y-4">
          <a
            href={infoHref ?? "mailto:info@eesallc.com"}
            className="tr-card block rounded-[22px] bg-white p-5 transition hover:bg-[#fafafa]"
          >
            <p className="text-[13px] font-medium text-ink-muted">{messages.pages.general}</p>
            <p className="mt-2 text-lg font-semibold text-ink" dir="ltr">
              {siteConfig.email}
            </p>
          </a>
          <a
            href={supportHref ?? "mailto:support@eesallc.com"}
            className="tr-card block rounded-[22px] bg-white p-5 transition hover:bg-[#fafafa]"
          >
            <p className="text-[13px] font-medium text-ink-muted">{messages.pages.support}</p>
            <p className="mt-2 text-lg font-semibold text-ink" dir="ltr">
              {siteConfig.supportEmail}
            </p>
          </a>
          <a
            href={siteConfig.phoneTel}
            className="tr-card block rounded-[22px] bg-white p-5 transition hover:bg-[#fafafa]"
          >
            <p className="text-[13px] font-medium text-ink-muted">{messages.pages.phone}</p>
            <p className="mt-2 text-lg font-semibold text-ink" dir="ltr">
              {siteConfig.phoneDisplay}
            </p>
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tr-card block rounded-[22px] bg-white p-5 transition hover:bg-[#fafafa]"
          >
            <p className="text-[13px] font-medium text-ink-muted">{messages.pages.whatsapp}</p>
            <p className="mt-2 text-lg font-semibold text-ink" dir="ltr">
              {siteConfig.phoneDisplay}
            </p>
          </a>
          <div className="tr-card rounded-[22px] bg-white p-5">
            <h2 className="text-lg font-semibold text-ink">{messages.pages.nextTitle}</h2>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
              {messages.pages.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-ink-muted" dir="ltr">
              {siteConfig.legalName}
            </p>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
