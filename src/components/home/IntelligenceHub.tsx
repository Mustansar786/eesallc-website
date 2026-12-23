"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EesaMark } from "@/components/brand/EesaLogo";

const prompts = [
  "Automate multi-entity ERP approvals across finance and procurement.",
  "Launch an AI support agent grounded in our policy documents.",
  "Ship a SaaS analytics platform with tenant-ready architecture.",
  "Migrate core applications to AWS with a documented handover.",
];

const channels = ["ERP", "AI Agent", "SaaS", "AWS", "Mobile"];

const deliverables = [
  {
    title: "Software",
    lines: ["Web platform", "Role-based access", "API layer"],
  },
  {
    title: "AI",
    lines: ["Agent workflow", "RAG citations", "Human review"],
  },
  {
    title: "Cloud",
    lines: ["AWS topology", "CI/CD pipeline", "Monitoring"],
  },
  {
    title: "Mobile",
    lines: ["iOS / Android", "Offline-ready flows", "Secure auth"],
  },
  {
    title: "ERP",
    lines: ["Finance module", "Inventory status", "Approvals"],
  },
];

const pipeline = [
  "ingest request",
  "map architecture",
  "design interfaces",
  "engineer services",
  "automate workflows",
  "deploy & observe",
];

export function IntelligenceHub() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = window.setTimeout(() => setTyped(prompts[0]), 0);
      return () => window.clearTimeout(id);
    }
    const full = prompts[promptIndex];
    let i = 0;
    const typer = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(typer);
    }, 28);
    const next = window.setTimeout(() => {
      setPromptIndex((value) => (value + 1) % prompts.length);
    }, 4200);
    return () => {
      window.clearInterval(typer);
      window.clearTimeout(next);
    };
  }, [promptIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setCardIndex((value) => (value + 1) % deliverables.length);
      setTick((value) => value + 1);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const card = deliverables[cardIndex];

  return (
    <div className="relative mx-auto mt-12 max-w-6xl">
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_220px_1fr]">
        <div className="rounded-3xl border border-line bg-white p-4 shadow-[0_16px_40px_rgba(3,41,71,0.06)]">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {channels.map((channel) => (
              <span
                key={channel}
                className="rounded-full bg-ground px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
              >
                {channel}
              </span>
            ))}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-deep">
            Request composer
          </p>
          <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-ink">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-teal align-middle" />
          </p>
          <div className="mt-3 rounded-2xl bg-ground px-3 py-2 font-mono text-[11px] text-ink-muted">
            Routing to EESA CORE · architecture first
          </div>
        </div>

        <div className="relative mx-auto flex h-[220px] w-[220px] items-center justify-center">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 220" aria-hidden="true">
            <circle cx="110" cy="110" r="86" fill="none" stroke="#DFE4E9" />
            <circle cx="110" cy="110" r="64" fill="none" stroke="#BCE6DE" />
            <path d="M8 110 H46" className="signal-line" stroke="#3BB5A0" strokeWidth="2" fill="none" />
            <path d="M174 110 H212" className="signal-line" stroke="#032947" strokeWidth="2" fill="none" />
            <path d="M110 8 V46" className="signal-line" stroke="#196571" strokeWidth="2" fill="none" />
            <path d="M110 174 V212" className="signal-line" stroke="#3BB5A0" strokeWidth="2" fill="none" />
          </svg>
          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-mint-border bg-white shadow-[0_0_0_10px_rgba(59,181,160,0.08)]">
            <EesaMark className="h-8" />
            <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-navy">EESA CORE</p>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white p-4 shadow-[0_16px_40px_rgba(3,41,71,0.06)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-deep">
            Deliverable preview
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3"
            >
              <p className="text-lg font-semibold text-ink">{card.title}</p>
              <ul className="mt-3 space-y-2">
                {card.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-center justify-between rounded-xl bg-ground px-3 py-2 text-sm text-ink-secondary"
                  >
                    {line}
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-navy-950 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">
            Live pipeline
          </span>
          <div className="flex flex-1 flex-wrap gap-2">
            {pipeline.map((step, index) => {
              const active = index === tick % pipeline.length;
              return (
                <span
                  key={step}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                    active ? "bg-teal text-navy-950" : "bg-white/10 text-white/70"
                  }`}
                >
                  {step}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
