"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const blueprints = [
  {
    id: "copilot",
    title: "AI Operations Copilot",
    summary: "An internal assistant that retrieves SOPs, drafts actions, and routes exceptions to owners.",
    panels: ["Knowledge sources", "Suggested action", "Approval required"],
  },
  {
    id: "erp",
    title: "Multi-Entity ERP Command Suite",
    summary: "A command view across entities for finance, procurement, and inventory exceptions.",
    panels: ["Entity switcher", "Close checklist", "Exception board"],
  },
  {
    id: "saas",
    title: "SaaS Analytics Platform",
    summary: "Tenant-aware dashboards, usage signals, and admin controls for a growing software product.",
    panels: ["Tenant health", "Usage trend", "Admin roles"],
  },
  {
    id: "logistics",
    title: "Smart Logistics & Dispatch App",
    summary: "Dispatch, driver status, and exception handling for teams coordinating live movement.",
    panels: ["Live jobs", "Driver roster", "Delay alerts"],
  },
];

export function Blueprints() {
  const [active, setActive] = useState(blueprints[0].id);
  const current = blueprints.find((item) => item.id === active) ?? blueprints[0];

  return (
    <section className="band-ivory py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected solution blueprints"
          title="Illustrative Solution Blueprints — Concept Architecture"
          description="These are original concept architectures that show how EESA would structure a solution. They are not client case studies."
        />
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {blueprints.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-[24px] border p-5 text-left",
                active === item.id ? "border-transparent text-white btn-primary" : "border-line bg-white",
              )}
            >
              <p className="font-semibold">{item.title}</p>
              <p className={cn("mt-2 text-sm leading-6", active === item.id ? "text-white/75" : "text-ink-secondary")}>
                {item.summary}
              </p>
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-[28px] border border-line bg-ground p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Concept interface
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{current.title}</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {current.panels.map((panel) => (
              <div key={panel} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-ink">{panel}</p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-card" />
                  <div className="h-2 w-4/5 rounded-full bg-mint" />
                  <div className="h-2 w-2/3 rounded-full bg-card" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
