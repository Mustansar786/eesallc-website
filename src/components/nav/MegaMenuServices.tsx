"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { useState } from "react";
import {
  AppWindow,
  ArrowRight,
  Bot,
  Boxes,
  Cloud,
  Code2,
  Database,
  Layers,
  Palette,
  Plug,
  RefreshCw,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeService } from "@/i18n/content";
import { cn } from "@/lib/utils";

const icons = {
  software: Code2,
  ai: Bot,
  cloud: Cloud,
  design: Palette,
  enterprise: Layers,
  dedicated: Users,
};

const itemIcons: LucideIcon[] = [
  Code2,
  AppWindow,
  Smartphone,
  Boxes,
  Layers,
  Database,
  Plug,
  Cloud,
  RefreshCw,
  Users,
  Workflow,
];

const tints = [
  { bg: "var(--tint-build-bg)", ink: "var(--tint-build-fg)" },
  { bg: "var(--tint-grow-bg)", ink: "var(--tint-grow-fg)" },
  { bg: "var(--tint-create-bg)", ink: "var(--tint-create-fg)" },
  { bg: "var(--tint-run-bg)", ink: "var(--tint-run-fg)" },
];

export function MegaMenuServices({ onNavigate }: { onNavigate: () => void }) {
  const { locale, messages } = usePreferences();
  const localized = services.map((service) => localizeService(service, locale));
  const [active, setActive] = useState(services[0].id);
  const current = localized.find((service) => service.id === active) ?? localized[0];
  const currentPalette = getPracticePalette(current.id);

  return (
    <div className="mega-panel overflow-hidden rounded-[22px] border border-[#fffffff2] bg-white shadow-[0_30px_60px_-24px_#14141e4d]">
      <div className="grid gap-0 lg:grid-cols-[280px_minmax(0,1fr)_280px]">
        <div className="mega-rail border-b border-[#e6e6ea] bg-[#fafafa] p-3 lg:border-b-0 lg:border-e">
          {localized.map((service) => {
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
                  selected ? "bg-[var(--tint-build-bg)]" : "hover:bg-white",
                )}
              >
                <span
                  className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-[10px]"
                  style={{ background: palette.iconBg, color: palette.ink }}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className={cn("block whitespace-nowrap text-[14px] font-semibold", selected ? "text-[var(--tint-build-fg)]" : "text-ink")}>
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
            {current.shortTitle}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink-secondary">{current.summary}</p>
          <div className="mt-4 grid gap-x-3 sm:grid-cols-2">
            {current.items.map((item, index) => {
              const tint = tints[index % tints.length];
              const Icon = itemIcons[index % itemIcons.length];
              return (
                <LocaleLink
                  key={item.slug}
                  href={`/services/${current.slug}/#${item.slug}`}
                  onClick={onNavigate}
                  className="flex gap-3 border-b border-[#e4e4e8] px-1 py-2.5 transition hover:bg-[#fafafa]"
                >
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                    style={{ background: tint.bg, color: tint.ink }}
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-5 text-ink">{item.title}</span>
                    <span className="mt-0.5 block truncate text-xs leading-5 text-ink-muted">
                      {item.description}
                    </span>
                  </span>
                </LocaleLink>
              );
            })}
          </div>
        </div>

        <div className="mega-rail space-y-3 border-t border-[#e6e6ea] bg-[#fafafa] p-4 lg:border-s lg:border-t-0">
          <LocaleLink
            href="/services/ai-automation/"
            onClick={onNavigate}
            className="block overflow-hidden rounded-[18px] border border-line bg-white transition hover:border-obsidian/20"
          >
            <div className="relative h-[78px] bg-[#15131c] p-3">
              <div className="absolute right-3 top-3 h-10 w-10 rounded-full bg-[#6d4fd6]/30" />
              <div className="flex gap-1.5">
                <span className="h-2 w-8 rounded-full bg-[#ece6ff]/80" />
                <span className="h-2 w-5 rounded-full bg-white/20" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                <span className="h-7 rounded-[6px] bg-white/10" />
                <span className="h-7 rounded-[6px] bg-[#5b43b5]/50" />
                <span className="h-7 rounded-[6px] bg-white/10" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-ink">{messages.mega.aiBlueprint}</p>
              <p className="mt-1 text-xs font-medium text-ink">{messages.mega.seeBlueprint}</p>
            </div>
          </LocaleLink>
          <LocaleLink
            href="/services/enterprise-solutions/"
            onClick={onNavigate}
            className="block overflow-hidden rounded-[18px] border border-line bg-white transition hover:border-obsidian/20"
          >
            <div className="relative h-[78px] bg-[#12151f] p-3">
              <div className="absolute right-3 top-3 h-10 w-10 rounded-full bg-[#3d5fd0]/30" />
              <div className="flex gap-1.5">
                <span className="h-2 w-8 rounded-full bg-[#e3ecff]/80" />
                <span className="h-2 w-5 rounded-full bg-white/20" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                <span className="h-7 rounded-[6px] bg-[#2f4fa8]/45" />
                <span className="h-7 rounded-[6px] bg-white/10" />
                <span className="h-7 rounded-[6px] bg-[#e3261b]/35" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-ink">{messages.mega.erpBlueprint}</p>
              <p className="mt-1 text-xs font-medium text-ink">{messages.mega.seeBlueprint}</p>
            </div>
          </LocaleLink>
          <div className="rounded-[18px] bg-obsidian p-4 text-white">
            <p className="text-sm font-semibold">{messages.mega.discovery}</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              {messages.mega.discoveryCopy}
            </p>
            <LocaleLink
              href="/contact/"
              onClick={onNavigate}
              className="mega-keep-white mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink"
            >
              {messages.mega.contact} <ArrowRight className="rtl-flip h-3 w-3" />
            </LocaleLink>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-[#e6e6ea] bg-white px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          {messages.mega.unsureService}
        </p>
        <LocaleLink
          href="/contact/"
          onClick={onNavigate}
          className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
        >
          {messages.nav.letsTalk} <span className="pulse-dot signal-dot h-1.5 w-1.5 rounded-full" />
        </LocaleLink>
      </div>
    </div>
  );
}
