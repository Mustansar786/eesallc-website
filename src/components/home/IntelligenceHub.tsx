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

const outputs = [
  { title: "Architecture", lines: ["Domain map", "Service boundaries", "Risk notes"] },
  { title: "Cloud deploy", lines: ["AWS topology", "CI/CD pipeline", "Observability"] },
  { title: "Analytics", lines: ["Event model", "Dashboards", "Access roles"] },
  { title: "Invoice sync", lines: ["ERP connector", "Approval flow", "Audit trail"] },
];

const workflowRows = [
  { label: "architecture mapped", pill: statusPills.active },
  { label: "cloud deploy ready", pill: statusPills.done },
  { label: "ai routing", pill: statusPills.create },
  { label: "invoice sync queued", pill: statusPills.run },
];

export function IntelligenceHub() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [rowIndex, setRowIndex] = useState(0);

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
      setCardIndex((value) => (value + 1) % outputs.length);
      setRowIndex((value) => (value + 1) % workflowRows.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const card = outputs[cardIndex];

  return (
    <div className="relative mx-auto mt-12 max-w-6xl">
      <div className="mb-4 flex justify-center">
        <span className="rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-secondary shadow-sm">
          EXPERTS · review every architecture
        </span>
      </div>
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_220px_1fr]">
        <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_16px_40px_rgba(11,11,12,0.05)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Request composer
          </p>
          <p className="mt-3 min-h-[4.5rem] text-[15px] leading-6 text-ink">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-obsidian align-middle" />
          </p>
          <div className="mt-3 rounded-[12px] bg-mist px-3 py-2 font-mono text-[11px] text-ink-muted">
            Routing to EESA ENGINE · architecture first
          </div>
        </div>

        <div className="relative mx-auto flex h-[220px] w-[220px] items-center justify-center">
          <div className="core-ring absolute inset-3 rounded-full opacity-80" />
          <div className="absolute inset-[18px] rounded-full bg-white" />
          <span className="pulse-ring absolute h-[168px] w-[168px] rounded-full border border-signal/30" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 220" aria-hidden="true">
            <path d="M8 110 H46" className="signal-line" stroke="#0b0b0c" strokeWidth="2" fill="none" />
            <path d="M174 110 H212" className="signal-line" stroke="#e3261b" strokeWidth="2" fill="none" />
            <path d="M110 8 V46" className="signal-line" stroke="#0b0b0c" strokeWidth="2" fill="none" />
            <path d="M110 174 V212" className="signal-line" stroke="#e3261b" strokeWidth="2" fill="none" />
          </svg>
          <span className="signal-packet absolute left-[10px] top-[106px] h-2 w-2 rounded-full bg-obsidian" />
          <span className="signal-packet absolute right-[10px] top-[106px] h-2 w-2 rounded-full bg-signal [animation-direction:reverse]" />
          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-line bg-white shadow-[0_0_0_10px_rgba(227,38,27,0.06)]">
            <EesaMark className="h-8" />
            <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-ink">EESA ENGINE</p>
            <span className="pulse-dot mt-1 h-1.5 w-1.5 rounded-full bg-signal" />
          </div>
        </div>

        <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_16px_40px_rgba(11,11,12,0.05)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Output preview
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
                    className="flex items-center justify-between rounded-[12px] bg-mist px-3 py-2 text-sm text-ink-secondary"
                  >
                    {line}
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[22px] border border-line bg-white">
        <div className="border-b border-line px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            AI & engineering workflows
          </p>
        </div>
        <div className="divide-y divide-line">
          {workflowRows.map((row, index) => (
            <div
              key={row.label}
              className={`flex items-center justify-between px-4 py-3 text-sm ${
                index === rowIndex ? "bg-mist" : "bg-white"
              }`}
            >
              <span className="text-ink">{row.label}</span>
              <span
                className="rounded-full px-2.5 py-1 text-[12px] font-medium"
                style={{ background: row.pill.bg, color: row.pill.ink }}
              >
                {index === rowIndex ? "live" : "queued"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
