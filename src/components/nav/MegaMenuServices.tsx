"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bot,
  Cloud,
  Code2,
  Layers,
  Palette,
  Users,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { cn } from "@/lib/utils";

const icons = {
  software: Code2,
  ai: Bot,
  cloud: Cloud,
  design: Palette,
  enterprise: Layers,
  dedicated: Users,
};

export function MegaMenuServices({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((service) => service.id === active) ?? services[0];
  const currentPalette = getPracticePalette(current.id);

  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_60px_rgba(11,11,12,0.1)]">
      <div className="grid gap-0 lg:grid-cols-[300px_minmax(0,1fr)_260px]">
        <div className="border-b border-line bg-mist p-3 lg:min-w-[300px] lg:border-b-0 lg:border-r">
          {services.map((service) => {
            const Icon = icons[service.id as keyof typeof icons];
            const selected = service.id === active;
            const palette = getPracticePalette(service.id);
            return (
              <button
                key={service.id}
                type="button"
                onMouseEnter={() => setActive(service.id)}
                onFocus={() => setActive(service.id)}
                className={cn(
                  "mb-1 flex w-full items-start gap-3 rounded-[12px] px-3 py-2.5 text-left transition",
                  selected ? "bg-[#e3ecff]" : "hover:bg-white",
                )}
              >
                <span
                  className="mt-0.5 rounded-[10px] p-2"
                  style={{ background: palette.iconBg, color: palette.ink }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-[14px] font-semibold text-ink">
                    {service.shortTitle}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-ink-muted">
                    {service.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-5">
          <p className="text-[13px] font-medium" style={{ color: currentPalette.ink }}>
            {current.letter} · {current.shortTitle}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink-secondary">{current.summary}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {current.items.map((item, index) => {
              const tints = [
                { bg: "#e3ecff", ink: "#2f4fa8" },
                { bg: "#dff3e6", ink: "#22744a" },
                { bg: "#ece6ff", ink: "#5b43b5" },
                { bg: "#fbefd4", ink: "#8a5a12" },
              ];
              const tint = tints[index % tints.length];
              return (
                <Link
                  key={item.slug}
                  href={`/services/${current.slug}/#${item.slug}`}
                  onClick={onNavigate}
                  className="flex gap-3 rounded-[12px] border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-mist"
                >
                  <span
                    className="mt-0.5 h-8 w-8 shrink-0 rounded-[10px]"
                    style={{ background: tint.bg }}
                  />
                  <span className="text-sm font-medium leading-5 text-ink">{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 border-t border-line bg-mist p-4 lg:border-l lg:border-t-0">
          <Link
            href="/services/ai-automation/"
            onClick={onNavigate}
            className="block rounded-[22px] border border-line bg-white p-4 transition hover:border-obsidian/20"
          >
            <p className="text-[12px] font-medium text-ink-muted">Blueprint</p>
            <p className="mt-2 text-sm font-semibold text-ink">AI Agents & Automation Blueprint</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              Map assistants, retrieval, and workflow steps before a build starts.
            </p>
          </Link>
          <Link
            href="/services/enterprise-solutions/"
            onClick={onNavigate}
            className="block rounded-[22px] border border-line bg-white p-4 transition hover:border-obsidian/20"
          >
            <p className="text-[12px] font-medium text-ink-muted">Blueprint</p>
            <p className="mt-2 text-sm font-semibold text-ink">Enterprise ERP & Cloud Modernization</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              Connect operations, finance, and cloud delivery in staged releases.
            </p>
          </Link>
          <div className="rounded-[22px] bg-obsidian p-4 text-white">
            <p className="text-sm font-semibold">FREE 30-minute discovery call →</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Tell us the outcome. We will map architecture, risks, and a practical next step.
            </p>
            <Link
              href="/contact/"
              onClick={onNavigate}
              className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink"
            >
              Contact <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-white px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          Not sure where your project fits? Describe your goal and we&apos;ll map the architecture.
        </p>
        <Link
          href="/contact/"
          onClick={onNavigate}
          className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
        >
          Let&apos;s Talk <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
        </Link>
      </div>
    </div>
  );
}
