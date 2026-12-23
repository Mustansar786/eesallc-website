"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EesaLogo } from "@/components/brand/EesaLogo";
import { MegaMenuServices } from "@/components/nav/MegaMenuServices";
import { MegaMenuSolutions } from "@/components/nav/MegaMenuSolutions";
import { MobileNav } from "@/components/nav/MobileNav";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

type MegaKey = "services" | "solutions" | null;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const servicesId = useId();
  const solutionsId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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
    <header className="sticky top-0 z-50">
      <div
        ref={wrapRef}
        className={cn(
          "relative mx-auto transition-all duration-300",
          scrolled ? "max-w-6xl px-3 pt-3" : "max-w-7xl px-4 pt-0 sm:px-6",
        )}
        onMouseLeave={scheduleClose}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4 border border-transparent bg-white/80 px-4 py-3 backdrop-blur-xl transition-all duration-300",
            scrolled
              ? "rounded-full border-electric/20 shadow-[0_12px_40px_rgba(45,98,255,0.12),inset_0_0_0_1px_rgba(45,98,255,0.12)]"
              : "rounded-none border-b-line",
          )}
        >
          <Link href="/" aria-label="EESA home" className="shrink-0">
            <EesaLogo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => {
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
                        "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink-secondary transition hover:bg-mint hover:text-ink",
                        expanded && "bg-mint text-ink",
                      )}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      aria-haspopup="true"
                      onClick={() => setMega(expanded ? null : item.mega ?? null)}
                    >
                      {item.label}
                      <ChevronDown className={cn("h-3.5 w-3.5 transition", expanded && "rotate-180")} />
                    </button>
                  </div>
                );
              }

              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.replace(/\/$/, ""));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition hover:bg-mint hover:text-ink",
                    active ? "bg-mint text-ink" : "text-ink-secondary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact/"
              className="btn-primary hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white sm:inline-flex"
            >
              Let&apos;s Talk
              <span className="pulse-dot live-dot h-1.5 w-1.5 rounded-full" />
            </Link>
            <button
              type="button"
              className="rounded-full border border-line p-2 lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega ? (
            <motion.div
              id={mega === "services" ? servicesId : solutionsId}
              className="absolute left-3 right-3 top-[calc(100%-0.25rem)] hidden lg:block"
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              onMouseEnter={clearTimers}
            >
              <div className="mx-auto max-w-6xl pt-3">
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
