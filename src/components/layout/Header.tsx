"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EesaLogo } from "@/components/brand/EesaLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { MegaMenuServices } from "@/components/nav/MegaMenuServices";
import { MegaMenuSolutions } from "@/components/nav/MegaMenuSolutions";
import { MobileNav } from "@/components/nav/MobileNav";
import { primaryNav } from "@/data/navigation";
import { stripLocalePrefix } from "@/lib/locale-path";
import { cn } from "@/lib/utils";

type MegaKey = "services" | "solutions" | null;

export function Header() {
  const pathname = usePathname();
  const { messages } = usePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const servicesId = useId();
  const solutionsId = useId();

  const navLabel = (href: string, fallback: string) => {
    if (href === "/") return messages.nav.home;
    if (href.startsWith("/services")) return messages.nav.services;
    if (href.startsWith("/solutions")) return messages.nav.solutions;
    if (href.startsWith("/industries")) return messages.nav.industries;
    if (href.startsWith("/about")) return messages.nav.about;
    if (href.startsWith("/contact")) return messages.nav.contact;
    return fallback;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMega(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMega(null);
        setMobileOpen(false);
      }
    };
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setMega(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const scheduleOpen = (key: MegaKey) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setMega(key), 90);
  };

  const scheduleClose = () => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setMega(null), 160);
  };

  return (
    <header className="hdr">
      {mega ? (
        <div className="pointer-events-none fixed inset-0 z-40 bg-[rgba(11,11,12,0.06)]" aria-hidden="true" />
      ) : null}
      <div
        ref={wrapRef}
        className="relative z-50 pointer-events-auto"
        onMouseLeave={scheduleClose}
      >
        <div
          className={cn(
            "hdr-in flex w-full items-center backdrop-blur-[24px] backdrop-saturate-[1.6] transition-all duration-[280ms]",
            scrolled ? "shadow-[inset_0_1px_#ffffffe6,0_30px_60px_-24px_#14141e4d]" : "",
          )}
        >
          <LocaleLink href="/" aria-label="EESA home" className="inline-flex h-10 shrink-0 items-center leading-none" dir="ltr">
            <EesaLogo />
          </LocaleLink>

          <nav className="ms-5 hidden items-center gap-0.5 lg:flex" aria-label={messages.nav.primary}>
            {primaryNav
              .filter((item) => item.href !== "/")
              .map((item) => {
                if (item.mega) {
                  const expanded = mega === item.mega;
                  const panelId = item.mega === "services" ? servicesId : solutionsId;
                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => scheduleOpen(item.mega ?? null)}
                    >
                      <button
                        type="button"
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[14px] font-medium text-ink transition hover:text-ink",
                          expanded
                            ? "border-[#0b0b0c] bg-white text-ink"
                            : "border-transparent hover:bg-white/70",
                        )}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        aria-haspopup="true"
                        onClick={() => setMega(expanded ? null : item.mega ?? null)}
                      >
                        {navLabel(item.href, item.label)}
                        <ChevronDown className={cn("h-3.5 w-3.5 transition", expanded && "rotate-180")} />
                      </button>
                    </div>
                  );
                }

                const barePath = stripLocalePrefix(pathname);
                const active = barePath.startsWith(item.href.replace(/\/$/, ""));

                return (
                  <LocaleLink
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[14px] font-medium transition hover:text-ink",
                      active
                        ? "border-[#0b0b0c] bg-white text-ink"
                        : "border-transparent text-ink hover:bg-white/70",
                    )}
                  >
                    {navLabel(item.href, item.label)}
                  </LocaleLink>
                );
              })}
          </nav>

          <div className="flex-1" />

          <div className="hdr-right">
            <LanguageSwitcher />
            <ThemeToggle />
            <LocaleLink
              href="/contact/"
              className="btn-primary hidden h-11 items-center gap-2 rounded-full px-4 text-[14px] font-medium sm:inline-flex"
            >
              {messages.nav.letsTalk}
              <span className="pulse-dot signal-dot h-2.5 w-2.5 rounded-full" />
            </LocaleLink>
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line leading-none lg:hidden"
              aria-label={mobileOpen ? messages.nav.closeMenu : messages.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega ? (
            <motion.div
              id={mega === "services" ? servicesId : solutionsId}
              className="absolute left-0 right-0 top-[calc(100%-0.25rem)] hidden lg:block"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              onMouseEnter={clearTimers}
            >
              <div className="pt-3">
                {mega === "services" ? (
                  <MegaMenuServices onNavigate={() => setMega(null)} />
                ) : (
                  <MegaMenuSolutions onNavigate={() => setMega(null)} />
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
