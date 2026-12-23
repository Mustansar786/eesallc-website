"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EesaMark } from "@/components/brand/EesaLogo";
import { statusPills } from "@/data/palette";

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
    pill: statusPills.architectureMapped,
  },
  {
    title: "AI",
    lines: ["Agent workflow", "RAG citations", "Human review"],
    pill: statusPills.aiRouting,
  },
  {
    title: "Cloud",
    lines: ["AWS topology", "CI/CD pipeline", "Monitoring"],
    pill: statusPills.deployReady,
  },
  {
    title: "Mobile",
    lines: ["iOS / Android", "Offline-ready flows", "Secure auth"],
    pill: statusPills.planReady,
  },
  {
    title: "ERP",
    lines: ["Finance module", "Inventory status", "Approvals"],
    pill: statusPills.architectureMapped,
  },
];

const pipeline = [
  { step: "ingest request", color: "#2D62FF" },
  { step: "map architecture", color: "#8B5CF6" },
  { step: "design interfaces", color: "#0EA5E9" },
  { step: "engineer services", color: "#10B981" },
  { step: "automate workflows", color: "#D4A853" },
  { step: "deploy & observe", color: "#06B6D4" },
];

const workflowPills = [
  statusPills.planReady,
  statusPills.architectureMapped,
  statusPills.aiRouting,
  statusPills.deployReady,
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
        <div className="glass-shimmer rounded-3xl border border-white/80 bg-white/90 p-4 shadow-[0_16px_40px_rgba(45,98,255,0.08)]">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {channels.map((channel) => (
              <span
                key={channel}
                className="rounded-full bg-pearl px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
              >
                {channel}
              </span>
            ))}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Request composer
          </p>
          <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-ink">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-electric align-middle" />
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {workflowPills.map((pill) => (
              <span
                key={pill.label}
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-medium"
                style={{ background: pill.bg, color: pill.ink }}
              >
                <span className="pulse-dot h-1.5 w-1.5 rounded-full" style={{ background: pill.ink }} />
                {pill.label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex h-[220px] w-[220px] items-center justify-center">
          <div className="core-ring absolute inset-3 rounded-full opacity-80" />
          <div className="absolute inset-[18px] rounded-full bg-pearl" />
          <span className="pulse-ring absolute h-[168px] w-[168px] rounded-full border border-electric/30" />
          <span className="pulse-ring absolute h-[132px] w-[132px] rounded-full border border-cyan/30 [animation-delay:0.6s]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 220" aria-hidden="true">
            <path d="M8 110 H46" className="signal-line" stroke="#2D62FF" strokeWidth="2" fill="none" />
            <path d="M174 110 H212" className="signal-line" stroke="#0EA5E9" strokeWidth="2" fill="none" />
            <path d="M110 8 V46" className="signal-line" stroke="#8B5CF6" strokeWidth="2" fill="none" />
            <path d="M110 174 V212" className="signal-line" stroke="#00D4B8" strokeWidth="2" fill="none" />
          </svg>
          <span className="signal-packet absolute left-[10px] top-[106px] h-2 w-2 rounded-full bg-[#2D62FF] shadow-[0_0_10px_#2D62FF]" />
          <span className="signal-packet absolute right-[10px] top-[106px] h-2 w-2 rounded-full bg-[#0EA5E9] shadow-[0_0_10px_#0EA5E9] [animation-direction:reverse]" />
          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white bg-white shadow-[0_0_0_10px_rgba(45,98,255,0.08)]">
            <EesaMark className="h-8" />
            <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-navy">EESA CORE</p>
          </div>
        </div>

        <div className="glass-shimmer rounded-3xl border border-white/80 bg-white/90 p-4 shadow-[0_16px_40px_rgba(45,98,255,0.08)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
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
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-semibold text-ink">{card.title}</p>
                <span
                  className="rounded-full px-2 py-1 text-[10px] font-medium"
                  style={{ background: card.pill.bg, color: card.pill.ink }}
                >
                  {card.pill.label}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {card.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-center justify-between rounded-xl bg-pearl px-3 py-2 text-sm text-ink-secondary"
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

      <div
        className="mt-4 overflow-hidden rounded-2xl border border-white/10 px-4 py-3 text-white shadow-[0_16px_40px_rgba(13,27,62,0.28)]"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,27,62,0.92), rgba(18,36,84,0.9))",
          boxShadow: "inset 0 0 0 1px rgba(45,98,255,0.28), 0 16px 40px rgba(13,27,62,0.28)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
            Live pipeline
          </span>
          <div className="flex flex-1 flex-wrap gap-2">
            {pipeline.map((item, index) => {
              const active = index === tick % pipeline.length;
              return (
                <span
                  key={item.step}
                  className="rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider tabular-nums"
                  style={
                    active
                      ? {
                          background: item.color,
                          color: "#fff",
                          boxShadow: `0 0 16px ${item.color}88`,
                        }
                      : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.72)" }
                  }
                >
                  {item.step}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
