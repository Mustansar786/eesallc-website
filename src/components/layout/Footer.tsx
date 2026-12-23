import Link from "next/link";
import { EesaLogo } from "@/components/brand/EesaLogo";
import { footerNav } from "@/data/navigation";
import { hasCompanyEmail, mailtoHref, siteConfig } from "@/config/site";

const steps = [
  { n: "01", label: "Tell us the outcome" },
  { n: "02", label: "We map the architecture" },
  { n: "03", label: "Engineers and AI work together" },
  { n: "04", label: "You receive a system you can own" },
];

export function Footer() {
  const emailHref = mailtoHref();

  return (
    <footer className="midnight-band relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -bottom-16 -right-10 hidden opacity-25 lg:block">
        <svg viewBox="0 0 220 160" className="h-48 w-64" aria-hidden="true">
          <defs>
            <linearGradient id="footer-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2D62FF" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="footer-right" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D4B8" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <rect x="28" y="28" width="92" height="92" rx="22" fill="url(#footer-left)" />
          <rect x="86" y="28" width="92" height="92" rx="22" fill="url(#footer-right)" opacity="0.9" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:pb-20 lg:pt-24">
        <div className="max-w-2xl">
          <h2 className="font-heading text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Ready to engineer the next system your business depends on?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
            Share the outcome, constraints, and current tools. We will help you map a practical
            architecture for software, AI, cloud, or enterprise operations.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {steps.map((step) => (
              <li key={step.n} className="flex items-center gap-3 text-sm text-white/75">
                <span className="font-mono text-xs tabular-nums text-cyan">{step.n}</span>
                {step.label}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact/"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            >
              Let&apos;s Talk <span className="pulse-dot live-dot h-1.5 w-1.5 rounded-full" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-8 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <EesaLogo variant="dark" />
            <p className="mt-4 text-sm leading-6 text-white/65">
              Software, AI, cloud, and enterprise systems for organisations in the UAE, GCC, and
              international markets.
            </p>
            <a href={siteConfig.phoneTel} className="mt-4 block text-sm font-semibold text-white">
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm text-teal"
            >
              WhatsApp
            </a>
            {hasCompanyEmail() && emailHref ? (
              <a href={emailHref} className="mt-1 block text-sm text-white/75">
                {siteConfig.email}
              </a>
            ) : null}
          </div>
          <FooterColumn title="Services" links={footerNav.services} />
          <FooterColumn title="Ways to work" links={footerNav.work} />
          <FooterColumn title="Company" links={footerNav.company} />
          <div>
            <p className="text-sm font-semibold">Contact</p>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <Link href="/contact/" className="block hover:text-white">
                Project enquiry
              </Link>
              <a href={siteConfig.phoneTel} className="block hover:text-white">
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

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.copyrightYear} EESA Information Technology LLC. All rights reserved.</p>
          <p>Engineered for UAE, GCC, and international teams.</p>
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
          <Link key={link.href} href={link.href} className="block text-sm text-white/70 hover:text-white">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
