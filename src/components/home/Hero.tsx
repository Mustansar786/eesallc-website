"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { IntelligenceHub } from "@/components/home/IntelligenceHub";
import { EesaMark } from "@/components/brand/EesaLogo";
import { LocaleLink } from "@/components/layout/LocaleLink";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";

export function Hero() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);

  return (
    <section className="relative overflow-hidden bg-[#f3f4f6]">
      <div className="dot-grid hero-grid-mask absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px] px-4 pb-3 pt-1 sm:px-6 lg:pb-2 lg:pt-0">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#e4e4e8] bg-white/80 px-3 py-1 text-[13.5px] font-medium text-[#0b0b0c]">
            <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
            <span className="whitespace-nowrap">{messages.hero.badge}</span>
          </p>
          <h1 className="hero-title mt-2 font-heading font-medium leading-none tracking-[-0.05em] text-[#0b0b0c]">
            <span className="block">
              {messages.hero.titleLead}{" "}
              <span className="mx-1 inline-flex h-[0.72em] w-[0.72em] translate-y-[0.06em] items-center justify-center rounded-[0.22em] bg-obsidian align-middle">
                <EesaMark className="h-[0.42em] w-auto" variant="dark" />
              </span>{" "}
              {extra.futureOf}
            </span>
            <span className="mt-1 block">
              <span className="me-1.5 inline-flex h-[0.72em] w-[0.72em] translate-y-[0.06em] items-center justify-center rounded-[0.22em] bg-[var(--tint-create-bg)] align-middle text-[var(--tint-create-fg)]">
                <Sparkles className="h-[0.38em] w-[0.38em]" strokeWidth={1.75} />
              </span>
              {messages.hero.titleTrail}
              <span className="text-signal">.</span>
            </span>
          </h1>
          <p className="mx-auto mt-2 max-w-[660px] text-[15.5px] leading-[1.35] text-[#55575c]">
            {messages.hero.subtitle}
          </p>
          <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14.5px] text-[#55575c]">
            {messages.hero.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Check className="h-3.5 w-3.5 text-ink" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <LocaleLink
              href="/contact/"
              className="btn-primary inline-flex h-[54px] items-center gap-2 rounded-full px-5 text-[15px] font-medium"
            >
              {messages.nav.letsTalk}
              <span className="pulse-dot signal-dot h-2.5 w-2.5 rounded-full" />
            </LocaleLink>
            <LocaleLink
              href="/solutions/"
              className="hb-ghost inline-flex h-[54px] items-center gap-2 rounded-full px-4 text-[15px] font-medium"
            >
              <span className="flex items-center -space-x-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2f4fa8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22744a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#5b43b5]" />
              </span>
              {messages.hero.explore}
            </LocaleLink>
          </div>
        </motion.div>
        <IntelligenceHub />
      </div>
    </section>
  );
}
