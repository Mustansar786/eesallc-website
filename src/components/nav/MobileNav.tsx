"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { localizeService, localizeSolution } from "@/i18n/content";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

function subscribe() {
  return () => {};
}

function MobileNavPanel({ onClose }: { onClose: () => void }) {
  const { locale, messages, theme, setTheme } = usePreferences();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const localizedServices = services.map((service) => localizeService(service, locale));
  const localizedSolutions = solutions.map((solution) => localizeSolution(solution, locale));

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-auto fixed inset-0 z-[45] lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(11,11,12,0.18)]"
        aria-label={messages.mobile.close}
        onClick={onClose}
      />
      <motion.aside
        id="mobile-navigation"
        className="mobile-drawer absolute inset-x-[clamp(20px,4.5vw,96px)] top-[82px] flex max-h-[calc(100dvh-96px)] flex-col overflow-hidden rounded-[22px] border border-[#fffffff2] bg-white shadow-[0_30px_60px_-24px_#14141e4d]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <LanguageSwitcher inline />
            <div className="theme-inline" role="group" aria-label={messages.prefs.theme}>
              <button
                type="button"
                className={cn(theme === "light" && "is-active")}
                onClick={() => setTheme("light")}
              >
                {messages.prefs.light}
              </button>
              <button
                type="button"
                className={cn(theme === "dark" && "is-active")}
                onClick={() => setTheme("dark")}
              >
                {messages.prefs.dark}
              </button>
            </div>
          </div>
          <LocaleLink href="/" onClick={onClose} className="block py-3 text-base font-medium">
            {messages.mobile.home}
          </LocaleLink>
          <button
            type="button"
            className="flex w-full items-center justify-between py-3 text-base font-medium"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((value) => !value)}
          >
            {messages.nav.services}
            <ChevronDown className={cn("h-4 w-4 transition", servicesOpen && "rotate-180")} />
          </button>
          {servicesOpen ? (
            <div className="mb-2 space-y-1 rounded-[12px] bg-mist p-2">
              {localizedServices.map((service) => (
                <LocaleLink
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  onClick={onClose}
                  className="block rounded-[12px] px-3 py-2 text-sm text-ink-secondary"
                >
                  {service.title}
                </LocaleLink>
              ))}
              <LocaleLink
                href="/services/"
                onClick={onClose}
                className="block rounded-[12px] px-3 py-2 text-sm font-semibold text-ink"
              >
                {messages.mobile.allServices}
              </LocaleLink>
            </div>
          ) : null}
          <button
            type="button"
            className="flex w-full items-center justify-between py-3 text-base font-medium"
            aria-expanded={solutionsOpen}
            onClick={() => setSolutionsOpen((value) => !value)}
          >
            {messages.nav.solutions}
            <ChevronDown className={cn("h-4 w-4 transition", solutionsOpen && "rotate-180")} />
          </button>
          {solutionsOpen ? (
            <div className="mb-2 space-y-1 rounded-[12px] bg-mist p-2">
              {localizedSolutions.map((solution) => (
                <LocaleLink
                  key={solution.slug}
                  href={`/solutions/#${solution.slug}`}
                  onClick={onClose}
                  className="block rounded-xl px-3 py-2 text-sm text-ink-secondary"
                >
                  {solution.title}
                </LocaleLink>
              ))}
              <LocaleLink
                href="/solutions/"
                onClick={onClose}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink"
              >
                {messages.mobile.allSolutions}
              </LocaleLink>
            </div>
          ) : null}
          <LocaleLink href="/industries/" onClick={onClose} className="block py-3 text-base font-medium">
            {messages.nav.industries}
          </LocaleLink>
          <LocaleLink href="/about/" onClick={onClose} className="block py-3 text-base font-medium">
            {messages.nav.about}
          </LocaleLink>
          <LocaleLink href="/contact/" onClick={onClose} className="block py-3 text-base font-medium">
            {messages.nav.contact}
          </LocaleLink>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          <a
            href={siteConfig.phoneTel}
            dir="ltr"
            className="flex items-center justify-center gap-2 rounded-full border border-line py-2.5 text-sm font-semibold"
          >
            <Phone className="h-4 w-4" /> {siteConfig.phoneDisplay}
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-line py-2.5 text-sm font-semibold"
          >
            <MessageCircle className="h-4 w-4 text-ink" /> {messages.mobile.whatsapp}
          </a>
          <LocaleLink
            href="/contact/"
            onClick={onClose}
            className="btn-primary flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
          >
            {messages.nav.letsTalk} <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
          </LocaleLink>
        </div>
      </motion.aside>
    </motion.div>
  );
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>{open ? <MobileNavPanel onClose={onClose} /> : null}</AnimatePresence>,
    document.body,
  );
}
