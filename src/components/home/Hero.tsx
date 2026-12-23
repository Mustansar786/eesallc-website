"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IntelligenceHub } from "@/components/home/IntelligenceHub";

const highlights = [
  "Architecture before build",
  "UAE, GCC, and international delivery",
  "Software, AI, cloud, and enterprise systems",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="dot-grid absolute inset-0 opacity-80" />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium text-ink-secondary">
            <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
            <span className="whitespace-nowrap">UAE · GCC · International Technology Partner</span>
          </p>
          <h1 className="hero-title mt-6 font-heading text-[clamp(44px,7vw,72px)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
            Engineering the Future of Digital Business
            <span className="text-signal">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[18px] leading-[1.6] text-ink-secondary">
            We build intelligent software, AI-powered solutions and scalable digital products that
            help businesses innovate, automate and grow.
          </p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px] text-ink-secondary">
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-ink" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact/">
              Let&apos;s Talk
              <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
            </Button>
            <Button href="/solutions/" variant="secondary">
              Explore Our Solutions
            </Button>
          </div>
        </motion.div>
        <IntelligenceHub />
      </div>
    </section>
  );
}
