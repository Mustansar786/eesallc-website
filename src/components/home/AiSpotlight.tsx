"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "agents",
    label: "Agentic AI Workflows",
    steps: ["Goal intake", "Tool selection", "Action", "Human review"],
    copy: "Agents break work into steps, call approved tools, and pause for a person when the decision carries risk.",
    chip: "#ece6ff",
    ink: "#5b43b5",
  },
  {
    id: "rag",
    label: "RAG & Knowledge Assistants",
    steps: ["Ingest sources", "Retrieve passages", "Ground answer", "Cite evidence"],
    copy: "Assistants answer from your documents and policies, with citations and access boundaries.",
    chip: "#e3ecff",
    ink: "#2f4fa8",
  },
  {
    id: "llm",
    label: "LLM Integrations",
    steps: ["Route request", "Apply policy", "Call model", "Log outcome"],
    copy: "Model calls sit behind your application layer, with routing, evaluation, and cost visibility.",
    chip: "#dff3e6",
    ink: "#22744a",
  },
  {
    id: "process",
    label: "Process Automation",
    steps: ["Trigger", "Validate", "Automate", "Notify"],
    copy: "Rules, integrations, and AI combine to move work forward without losing operational control.",
    chip: "#fbefd4",
    ink: "#8a5a12",
  },
];

export function AiSpotlight() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section className="bg-[#f3f4f6] py-20">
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
                active === tab.id ? "bg-obsidian text-white" : "bg-mist text-ink-secondary hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="tr-card mt-6 grid gap-6 rounded-[22px] bg-white p-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{current.label}</h3>
            <p className="mt-3 text-[15px] leading-7 text-ink-secondary">{current.copy}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {current.steps.map((step, index) => (
              <li key={step} className="rounded-[22px] border border-[#e6e6ea] bg-[#fafafa] p-4">
                <span
                  className="inline-flex rounded-full px-2 py-0.5 font-mono text-xs tabular-nums"
                  style={{ background: current.chip, color: current.ink }}
                >
                  0{index + 1}
                </span>
                <p className="mt-2 font-medium text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
