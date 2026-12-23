"use client";

import { useState } from "react";
import { technologies, techFilters } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function TechStack() {
  const [filter, setFilter] = useState<(typeof techFilters)[number]>("All");
  const visible =
    filter === "All" ? technologies : technologies.filter((item) => item.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Technology stack"
        title="Tools chosen for the job, not for a slide."
        description="Filter the platforms we commonly engineer with across product, AI, cloud, and enterprise work."
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {techFilters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm",
              filter === item ? "btn-primary text-white" : "bg-white text-ink-secondary border border-line",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <div key={item.name} className="rounded-2xl border border-line bg-white px-4 py-3">
            <p className="font-medium text-ink">{item.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {item.category}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
