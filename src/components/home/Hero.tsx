"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { IntelligenceHub } from "@/components/home/IntelligenceHub";

export function Hero() {
  return (
    <section className="ambient-hero relative overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pb-20 lg:pt-20">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-teal-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            UAE · GCC · International Technology Partner
          </p>
          <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Engineering the Future of Digital Business.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink-secondary sm:text-lg">
            We build intelligent software, AI-powered solutions and scalable digital products that
            help businesses innovate, automate and grow.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact/">Let&apos;s Talk</Button>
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
