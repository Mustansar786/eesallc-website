"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { cn } from "@/lib/utils";

export function EnterpriseMatrix() {
  const { messages } = usePreferences();
  const modules = messages.enterprise.modules;
  const [active, setActive] = useState(modules[0].id);
  const current = modules.find((item) => item.id === active) ?? modules[0];

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow={messages.enterprise.eyebrow}
        title={messages.enterprise.title}
        description={messages.enterprise.description}
      />
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-3xl border p-5 text-start transition",
                active === item.id
                  ? "border-obsidian bg-mist"
                  : "border-[#e6e6ea] bg-white hover:border-obsidian/20",
              )}
            >
              <p className="font-semibold text-ink">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.copy}</p>
            </button>
          ))}
        </div>
        <div className="rounded-[22px] bg-obsidian p-5 text-white">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
            {messages.enterprise.preview}
          </p>
          <h3 className="mt-2 text-xl font-semibold">{current.title}</h3>
          <div className="mt-4 space-y-2">
            {current.preview.map((row) => (
              <div key={row} className="rounded-xl bg-white/8 px-3 py-2 text-sm text-white/80" style={{ background: "rgba(255,255,255,0.08)" }}>
                {row}
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
