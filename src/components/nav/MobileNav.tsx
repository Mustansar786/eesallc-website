"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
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
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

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
        aria-label="Close menu"
        onClick={onClose}
      />
      <motion.aside
        id="mobile-navigation"
        className="absolute inset-x-[clamp(20px,4.5vw,96px)] top-[82px] flex max-h-[calc(100dvh-96px)] flex-col overflow-hidden rounded-[22px] border border-[#fffffff2] bg-white shadow-[0_30px_60px_-24px_#14141e4d]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          <Link href="/" onClick={onClose} className="block py-3 text-base font-medium">
            Home
          </Link>
          <button
            type="button"
            className="flex w-full items-center justify-between py-3 text-base font-medium"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((value) => !value)}
          >
            Services
            <ChevronDown className={cn("h-4 w-4 transition", servicesOpen && "rotate-180")} />
          </button>
          {servicesOpen ? (
            <div className="mb-2 space-y-1 rounded-[12px] bg-mist p-2">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  onClick={onClose}
                  className="block rounded-[12px] px-3 py-2 text-sm text-ink-secondary"
                >
                  {service.title}
                </Link>
              ))}
              <Link
                href="/services/"
                onClick={onClose}
                className="block rounded-[12px] px-3 py-2 text-sm font-semibold text-ink"
              >
                All services
              </Link>
            </div>
          ) : null}
          <button
            type="button"
            className="flex w-full items-center justify-between py-3 text-base font-medium"
            aria-expanded={solutionsOpen}
            onClick={() => setSolutionsOpen((value) => !value)}
          >
            Solutions
            <ChevronDown className={cn("h-4 w-4 transition", solutionsOpen && "rotate-180")} />
          </button>
          {solutionsOpen ? (
            <div className="mb-2 space-y-1 rounded-[12px] bg-mist p-2">
              {solutions.map((solution) => (
                <Link
                  key={solution.slug}
                  href={`/solutions/#${solution.slug}`}
                  onClick={onClose}
                  className="block rounded-xl px-3 py-2 text-sm text-ink-secondary"
                >
                  {solution.title}
                </Link>
              ))}
              <Link
                href="/solutions/"
                onClick={onClose}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink"
              >
                All solutions
              </Link>
            </div>
          ) : null}
          <Link href="/industries/" onClick={onClose} className="block py-3 text-base font-medium">
            Industries
          </Link>
          <Link href="/about/" onClick={onClose} className="block py-3 text-base font-medium">
            About
          </Link>
          <Link href="/contact/" onClick={onClose} className="block py-3 text-base font-medium">
            Contact
          </Link>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          <a
            href={siteConfig.phoneTel}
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
            <MessageCircle className="h-4 w-4 text-ink" /> WhatsApp
          </a>
          <Link
            href="/contact/"
            onClick={onClose}
            className="btn-primary flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white"
          >
            Let&apos;s Talk <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
          </Link>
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
