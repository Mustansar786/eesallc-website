"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";
import { cn } from "@/lib/utils";

const chips = [
  { chip: "var(--tint-create-bg)", ink: "var(--tint-create-fg)" },
  { chip: "var(--tint-build-bg)", ink: "var(--tint-build-fg)" },
  { chip: "var(--tint-grow-bg)", ink: "var(--tint-grow-fg)" },
  { chip: "var(--tint-run-bg)", ink: "var(--tint-run-fg)" },
];

export function AiSpotlight() {
  const { locale } = usePreferences();
  const extra = getExtra(locale);
  const [active, setActive] = useState<string>(extra.aiTabs[0].id);
  const current = extra.aiTabs.find((tab) => tab.id === active) ?? extra.aiTabs[0];
  const currentIndex = extra.aiTabs.findIndex((tab) => tab.id === current.id);
  const tint = chips[currentIndex] ?? chips[0];

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={extra.aiSpotEyebrow}
          title={extra.aiSpotTitle}
          description={extra.aiSpotDescription}
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {extra.aiTabs.map((tab) => (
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
                  style={{ background: tint.chip, color: tint.ink }}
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
