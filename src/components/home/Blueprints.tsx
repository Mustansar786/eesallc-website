"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";
import { cn } from "@/lib/utils";

export function Blueprints() {
  const { locale } = usePreferences();
  const extra = getExtra(locale);
  const [active, setActive] = useState<string>(extra.blueprints[0].id);
  const current = extra.blueprints.find((item) => item.id === active) ?? extra.blueprints[0];

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={extra.blueprintsEyebrow}
          title={extra.blueprintsTitle}
          description={extra.blueprintsDescription}
        />
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {extra.blueprints.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-[24px] border p-5 text-start",
                active === item.id ? "border-obsidian bg-obsidian text-white" : "border-[#e6e6ea] bg-white",
              )}
            >
              <p className="font-semibold">{item.title}</p>
              <p className={cn("mt-2 text-sm leading-6", active === item.id ? "text-white/75" : "text-ink-secondary")}>
                {item.summary}
              </p>
            </button>
          ))}
        </div>
        <div className="tr-card mt-6 rounded-[22px] bg-white p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            {extra.conceptInterface}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{current.title}</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {current.panels.map((panel) => (
              <div key={panel} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-ink">{panel}</p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-card" />
                  <div className="h-2 w-4/5 rounded-full bg-[var(--tint-build-bg)]" />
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
