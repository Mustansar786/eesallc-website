"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { Bot, Cloud, Layers, Code2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";

const hrefs = [
  "/services/software-development/",
  "/services/ai-automation/",
  "/services/cloud-devops/",
  "/services/enterprise-solutions/",
];
const icons = [Code2, Bot, Cloud, Layers];
const chips = [
  { chip: "var(--tint-build-bg)", ink: "var(--tint-build-fg)" },
  { chip: "var(--tint-create-bg)", ink: "var(--tint-create-fg)" },
  { chip: "var(--tint-grow-bg)", ink: "var(--tint-grow-fg)" },
  { chip: "var(--tint-run-bg)", ink: "var(--tint-run-fg)" },
];

export function Capabilities() {
  const { messages } = usePreferences();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={messages.capabilities.eyebrow}
        title={messages.capabilities.title}
        description={messages.capabilities.description}
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {messages.capabilities.pillars.map((pillar, index) => {
          const Icon = icons[index];
          return (
            <LocaleLink
              key={pillar.title}
              href={hrefs[index]}
              className="tr-card rounded-[22px] bg-white p-6 transition hover:bg-[#fafafa]"
            >
              <span
                className="inline-flex rounded-[12px] p-3"
                style={{ background: chips[index].chip, color: chips[index].ink }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-secondary">{pillar.copy}</p>
            </LocaleLink>
          );
        })}
      </div>
    </section>
  );
}
