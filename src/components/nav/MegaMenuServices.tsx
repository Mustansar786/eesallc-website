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
  MessageCircle,
} from "lucide-react";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { siteConfig } from "@/config/site";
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
    <div className="overflow-hidden rounded-[28px] border border-white/70 bg-white/95 shadow-[0_30px_80px_rgba(45,98,255,0.16)] backdrop-blur-xl">
      <div className="grid gap-0 lg:grid-cols-[280px_minmax(0,1fr)_280px]">
        <div className="border-b border-line bg-pearl/80 p-3 lg:border-b-0 lg:border-r">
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
                  "mb-1 flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition",
                  selected ? "bg-white shadow-sm" : "hover:bg-white/70",
                )}
              >
                <span
                  className="mt-0.5 rounded-xl p-2"
                  style={{ background: palette.iconBg, color: palette.ink }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold text-ink">
                    {service.shortTitle}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-muted">
                    {service.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-5">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.16em]"
            style={{ color: currentPalette.ink }}
          >
            {current.letter} · {current.shortTitle}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mt-1 text-sm text-ink-secondary">{current.summary}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {current.items.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${current.slug}/#${item.slug}`}
                onClick={onNavigate}
                className="rounded-2xl border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-pearl"
              >
                <span className="block text-sm font-medium text-ink">{item.title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-ink-muted">
                  {item.description}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-line bg-ivory/70 p-4 lg:border-l lg:border-t-0">
          <Link
            href="/services/ai-automation/"
            onClick={onNavigate}
            className="block rounded-2xl border border-line bg-white p-4 transition hover:border-electric/30"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
              Blueprint
            </p>
            <p className="mt-2 text-sm font-semibold text-ink">
              AI Agents & Automation Blueprint
            </p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              Map assistants, retrieval, and workflow steps before a build starts.
            </p>
          </Link>
          <Link
            href="/services/enterprise-solutions/"
            onClick={onNavigate}
            className="block rounded-2xl border border-line bg-white p-4 transition hover:border-electric/30"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
              Blueprint
            </p>
            <p className="mt-2 text-sm font-semibold text-ink">
              Enterprise ERP & Cloud Modernization
            </p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              Connect operations, finance, and cloud delivery in staged releases.
            </p>
          </Link>
          <div className="midnight-band rounded-2xl p-4 text-white">
            <p className="text-sm font-semibold">Free Technical Discovery</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Tell us the outcome. We will map architecture, risks, and a practical next step.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/contact/"
                onClick={onNavigate}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy"
              >
                Contact <ArrowRight className="h-3 w-3" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3 w-3 text-teal" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-pearl px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          Not sure where your project fits? Describe your goal and we&apos;ll map the architecture.
        </p>
        <Link
          href="/contact/"
          onClick={onNavigate}
          className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
        >
          Let&apos;s Talk <span className="pulse-dot live-dot h-1.5 w-1.5 rounded-full" />
        </Link>
      </div>
    </div>
  );
}
