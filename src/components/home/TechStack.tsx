"use client";

import { useState } from "react";
import { technologies, techFilters } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { cn } from "@/lib/utils";

export function TechStack() {
  const { messages } = usePreferences();
  const [filter, setFilter] = useState<(typeof techFilters)[number]>("All");
  const visible =
    filter === "All" ? technologies : technologies.filter((item) => item.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={messages.homeRest.stackEyebrow}
        title={messages.homeRest.stackTitle}
        description={messages.homeRest.stackDescription}
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {techFilters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm",
              filter === item ? "bg-obsidian text-white" : "bg-white text-ink-secondary border border-line",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <div key={item.name} className="tr-card rounded-2xl bg-white px-4 py-3">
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
