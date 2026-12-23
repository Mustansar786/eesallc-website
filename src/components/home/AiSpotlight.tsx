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
  },
  {
    id: "rag",
    label: "RAG & Knowledge Assistants",
    steps: ["Ingest sources", "Retrieve passages", "Ground answer", "Cite evidence"],
    copy: "Assistants answer from your documents and policies, with citations and access boundaries.",
  },
  {
    id: "llm",
    label: "LLM Integrations",
    steps: ["Route request", "Apply policy", "Call model", "Log outcome"],
    copy: "Model calls sit behind your application layer, with routing, evaluation, and cost visibility.",
  },
  {
    id: "process",
    label: "Process Automation",
    steps: ["Trigger", "Validate", "Automate", "Notify"],
    copy: "Rules, integrations, and AI combine to move work forward without losing operational control.",
  },
];

export function AiSpotlight() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section className="bg-white py-20">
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
                active === tab.id ? "bg-navy text-white" : "bg-ground text-ink-secondary hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 rounded-[28px] border border-line bg-ground p-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-2xl font-semibold text-ink">{current.label}</h3>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">{current.copy}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {current.steps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-line bg-white p-4">
                <span className="font-mono text-xs text-teal-deep">0{index + 1}</span>
                <p className="mt-2 font-medium text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
