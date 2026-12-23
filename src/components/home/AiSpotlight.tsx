"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "agents",
    label: "Agentic AI Workflows",
    steps: ["Goal intake", "Tool selection", "Action", "Human review"],
    copy: "Agents break work into steps, call approved tools, and pause for a person when the decision carries risk.",
    accent: "#2D62FF",
    chip: "#DBEAFE",
  },
  {
    id: "rag",
    label: "RAG & Knowledge Assistants",
    steps: ["Ingest sources", "Retrieve passages", "Ground answer", "Cite evidence"],
    copy: "Assistants answer from your documents and policies, with citations and access boundaries.",
    accent: "#8B5CF6",
    chip: "#EDE9FE",
  },
  {
    id: "llm",
    label: "LLM Integrations",
    steps: ["Route request", "Apply policy", "Call model", "Log outcome"],
    copy: "Model calls sit behind your application layer, with routing, evaluation, and cost visibility.",
    accent: "#06B6D4",
    chip: "#CFFAFE",
  },
  {
    id: "process",
    label: "Process Automation",
    steps: ["Trigger", "Validate", "Automate", "Notify"],
    copy: "Rules, integrations, and AI combine to move work forward without losing operational control.",
    accent: "#10B981",
    chip: "#D1FAE5",
  },
];

function StepVisual({ accent, index }: { accent: string; index: number }) {
  return (
    <svg viewBox="0 0 120 48" className="mt-3 h-10 w-full" aria-hidden="true">
      <path d="M8 24 H112" stroke={accent} strokeOpacity="0.25" strokeWidth="2" />
      <path d="M8 24 H112" className="signal-line" stroke={accent} strokeWidth="2" fill="none" />
      {[20, 50, 80, 108].map((x, node) => (
        <circle
          key={x}
          cx={x}
          cy="24"
          r={node === index ? 6 : 4}
          fill={node <= index ? accent : "#fff"}
          stroke={accent}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export function AiSpotlight() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section className="band-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="AI & intelligent automation"
          title="Intelligence that fits the operating model."
          description="Explore how EESA structures AI work: agents, retrieval, model integration, and process automation."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                active === tab.id ? "text-white" : "bg-pearl text-ink-secondary hover:text-ink",
              )}
              style={active === tab.id ? { background: tab.accent } : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 rounded-[28px] border border-line bg-pearl p-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{current.label}</h3>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">{current.copy}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {current.steps.map((step, index) => (
              <motion.li
                key={`${current.id}-${step}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                className="rounded-2xl border border-white bg-white p-4 shadow-sm"
              >
                <span
                  className="inline-flex rounded-full px-2 py-0.5 font-mono text-xs tabular-nums"
                  style={{ background: current.chip, color: current.accent }}
                >
                  0{index + 1}
                </span>
                <p className="mt-2 font-medium text-ink">{step}</p>
                <StepVisual accent={current.accent} index={index} />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
