"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Phone, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { siteConfig } from "@/config/site";
import { EesaLogo } from "@/components/brand/EesaLogo";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy-950/50"
            aria-label="Close menu"
            onClick={onClose}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-[min(100%,24rem)] flex-col bg-white shadow-2xl"
            initial={{ x: 40 }}
            animate={{ x: 0 }}
            exit={{ x: 40 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-4">
              <Link href="/" onClick={onClose}>
                <EesaLogo />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-line p-2"
                aria-label="Close navigation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-4 py-4">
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
                <div className="mb-2 space-y-1 rounded-2xl bg-ground p-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      onClick={onClose}
                      className="block rounded-xl px-3 py-2 text-sm text-ink-secondary"
                    >
                      {service.title}
                    </Link>
                  ))}
                  <Link
                    href="/services/"
                    onClick={onClose}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-teal-deep"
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
                <div className="mb-2 space-y-1 rounded-2xl bg-ground p-2">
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
                </div>
              ) : null}
              <Link href="/industries/" onClick={onClose} className="block py-3 text-base font-medium">
                Industries
              </Link>
              <Link href="/about/" onClick={onClose} className="block py-3 text-base font-medium">
                About Us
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
                <MessageCircle className="h-4 w-4 text-teal-deep" /> WhatsApp
              </a>
              <Link
                href="/contact/"
                onClick={onClose}
                className="btn-primary flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white"
              >
                Let&apos;s Talk <span className="pulse-dot live-dot h-1.5 w-1.5 rounded-full" />
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
