"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { EesaLogo } from "@/components/brand/EesaLogo";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { footerNav } from "@/data/navigation";
import { getExtra } from "@/i18n/extra";
import { mailtoHref, siteConfig } from "@/config/site";

export function Footer() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);
  const infoHref = mailtoHref(siteConfig.email);
  const supportHref = mailtoHref(siteConfig.supportEmail);
  const steps = messages.footer.steps.map((label, index) => ({
    n: `0${index + 1}`,
    label,
  }));

  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="pointer-events-none absolute -end-10 top-10 hidden lg:block">
        <svg viewBox="0 0 420 280" className="h-[22rem] w-[32rem]" aria-hidden="true">
          <defs>
            <radialGradient id="eesa-footer-glow" cx="62%" cy="48%" r="42%">
              <stop offset="0%" stopColor="#E8423E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E8423E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="250" cy="130" r="120" fill="url(#eesa-footer-glow)" />
          <rect x="70" y="48" width="168" height="168" rx="38" fill="none" stroke="#E8423E" strokeOpacity="0.22" strokeWidth="10" />
          <rect x="168" y="48" width="168" height="168" rx="38" fill="none" stroke="#3AB5A0" strokeOpacity="0.2" strokeWidth="10" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:pb-24 lg:pt-24">
        <div className="max-w-5xl">
          <h2 className="font-heading text-[clamp(32px,5vw,56px)] font-medium tracking-[-0.04em] text-white">
            {messages.footer.title}
            <span className="text-signal">.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[18px] leading-[1.6] text-white/65">
            {messages.footer.copy}
          </p>
          <ol className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-white/75 lg:flex-nowrap">
            {steps.map((step, index) => (
              <li key={step.n} className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-mono text-[12px] tabular-nums text-white/50">{step.n}</span>
                <span>{step.label}</span>
                {index < steps.length - 1 ? <span className="text-white/25">—</span> : null}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <LocaleLink
              href="/contact/"
              className="btn-white inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold"
            >
              {messages.nav.letsTalk} <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
            </LocaleLink>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium text-[#ffffffb8] hover:text-white"
            >
              {messages.footer.whatsapp}
            </a>
            {infoHref ? (
              <a href={infoHref} dir="ltr" className="text-[15px] font-medium text-[#ffffffb8] hover:text-white">
                {siteConfig.email}
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#ffffff1f] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <EesaLogo variant="dark" />
            <p className="mt-4 text-sm leading-6 text-white/60">
              {messages.footer.blurb}
            </p>
            {infoHref ? (
              <a href={infoHref} dir="ltr" className="mt-4 block text-sm text-white hover:underline">
                {siteConfig.email}
              </a>
            ) : null}
            {supportHref ? (
              <a href={supportHref} dir="ltr" className="mt-1 block text-sm text-white/75 hover:text-white">
                {siteConfig.supportEmail}
              </a>
            ) : null}
            <a href={siteConfig.phoneTel} dir="ltr" className="mt-1 block text-sm font-semibold text-white">
              {siteConfig.phoneDisplay}
            </a>
          </div>
          <FooterColumn
            title={messages.footer.services}
            links={footerNav.services.map((link) => ({
              href: link.href,
              label: extra.footerServices[link.href] ?? link.label,
            }))}
          />
          <FooterColumn
            title={messages.footer.company}
            links={footerNav.company.map((link) => ({
              href: link.href,
              label: extra.footerCompany[link.href] ?? link.label,
            }))}
          />
          <div>
            <p className="text-sm font-semibold">{messages.footer.contact}</p>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <LocaleLink href="/contact/" className="block hover:text-white">
                {messages.footer.enquiry}
              </LocaleLink>
              {infoHref ? (
                <a href={infoHref} dir="ltr" className="block hover:text-white">
                  {siteConfig.email}
                </a>
              ) : null}
              {supportHref ? (
                <a href={supportHref} dir="ltr" className="block hover:text-white">
                  {siteConfig.supportEmail}
                </a>
              ) : null}
              <a href={siteConfig.phoneTel} dir="ltr" className="block hover:text-white">
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#ffffff1f] pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}. {messages.footer.rights}
          </p>
          <p>{messages.footer.engineered}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-3 space-y-2">
        {links.map((link) => (
          <LocaleLink key={link.href} href={link.href} className="block text-sm text-[#ffffffb8] hover:text-white">
            {link.label}
          </LocaleLink>
        ))}
      </div>
    </div>
  );
}
