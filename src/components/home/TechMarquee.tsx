"use client";

import { marqueeTechnologies } from "@/data/technologies";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function TechMarquee() {
  const { messages } = usePreferences();
  const loop = [...marqueeTechnologies, ...marqueeTechnologies];
  return (
    <section className="border-y border-[#e4e4e8] bg-[#f3f4f6] py-3" dir="ltr">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          {messages.marquee}
        </p>
      </div>
      <div className="relative mt-3 overflow-hidden">
        <div className="marquee-track flex w-max gap-8 px-4">
          {loop.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="text-[14px] font-semibold tracking-[-0.02em] text-ink/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
