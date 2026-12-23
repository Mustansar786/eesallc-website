"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Building2,
  Cloud,
  Layers,
  RefreshCw,
  Rocket,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { industryTints } from "@/data/palette";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeIndustry, localizeSolution } from "@/i18n/content";
import { cn } from "@/lib/utils";

const solutionIcons: LucideIcon[] = [Bot, Building2, Rocket, Layers, Workflow, Cloud, RefreshCw];
const outcomeIcons: LucideIcon[] = [Workflow, Layers, RefreshCw, Cloud];

export function MegaMenuSolutions({ onNavigate }: { onNavigate: () => void }) {
  const { locale, messages } = usePreferences();
  const localized = solutions.map((solution) => localizeSolution(solution, locale));
  const localizedIndustries = industries.map((industry) => localizeIndustry(industry, locale));
  const [active, setActive] = useState(solutions[0].slug);
  const current = localized.find((solution) => solution.slug === active) ?? localized[0];

  return (
    <div className="mega-panel overflow-hidden rounded-[22px] border border-[#fffffff2] bg-white shadow-[0_30px_60px_-24px_#14141e4d]">
      <div className="grid gap-0 lg:grid-cols-[260px_minmax(0,1fr)_280px]">
        <div className="mega-rail border-b border-[#e6e6ea] bg-[#fafafa] p-3 lg:border-b-0 lg:border-e">
          {localized.map((solution, index) => {
            const selected = solution.slug === active;
            const Icon = solutionIcons[index % solutionIcons.length];
            const tint = industryTints[index % industryTints.length];
            return (
              <button
                key={solution.slug}
                type="button"
                onMouseEnter={() => setActive(solution.slug)}
                onFocus={() => setActive(solution.slug)}
                className={cn(
                  "mb-1 flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition",
                  selected ? "bg-[var(--tint-build-bg)]" : "hover:bg-white",
                )}
              >
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                  style={{ background: tint.bg, color: tint.ink }}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </span>
                <span className={cn("text-[14px] font-semibold", selected ? "text-[var(--tint-build-fg)]" : "text-ink")}>{solution.title}</span>
              </button>
            );
          })}
        </div>
        <div className="p-5">
          <p className="text-[13px] font-medium text-ink-muted">{messages.mega.outcomes}</p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink-secondary">{current.summary}</p>
          <div className="mt-4 grid gap-x-3 sm:grid-cols-2">
            {current.outcomes.map((outcome, index) => {
              const tint = industryTints[index % industryTints.length];
              const Icon = outcomeIcons[index % outcomeIcons.length];
              return (
                <LocaleLink
                  key={outcome}
                  href={`/solutions/#${current.slug}`}
                  onClick={onNavigate}
                  className="flex gap-3 border-b border-[#e4e4e8] px-1 py-2.5 transition hover:bg-[#fafafa]"
                >
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                    style={{ background: tint.bg, color: tint.ink }}
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{outcome}</span>
                    <span className="mt-0.5 block text-xs leading-5 text-ink-muted">
                      {messages.mega.mapped}
                    </span>
                  </span>
                </LocaleLink>
              );
            })}
          </div>
        </div>
        <div className="mega-rail space-y-3 border-t border-[#e6e6ea] bg-[#fafafa] p-4 lg:border-s lg:border-t-0">
          <LocaleLink
            href="/industries/"
            onClick={onNavigate}
            className="block overflow-hidden rounded-[18px] border border-line bg-white"
          >
            <div className="relative h-[72px] bg-[#12151f] p-3">
              <div className="absolute right-3 top-3 h-9 w-9 rounded-full bg-[#3d5fd0]/30" />
              <div className="mt-6 grid grid-cols-4 gap-1.5">
                <span className="h-6 rounded-[6px] bg-white/10" />
                <span className="h-6 rounded-[6px] bg-[#2f4fa8]/50" />
                <span className="h-6 rounded-[6px] bg-white/10" />
                <span className="h-6 rounded-[6px] bg-[#e3261b]/30" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-ink">{messages.mega.industryMap}</p>
              <p className="mt-1 text-xs font-medium text-ink">{messages.mega.seeBlueprint}</p>
            </div>
          </LocaleLink>
          <LocaleLink
            href="/solutions/"
            onClick={onNavigate}
            className="block overflow-hidden rounded-[18px] border border-line bg-white"
          >
            <div className="relative h-[72px] bg-[#15131c] p-3">
              <div className="absolute right-3 top-3 h-9 w-9 rounded-full bg-[#6d4fd6]/30" />
              <div className="mt-6 grid grid-cols-3 gap-1.5">
                <span className="h-6 rounded-[6px] bg-[#5b43b5]/45" />
                <span className="h-6 rounded-[6px] bg-white/10" />
                <span className="h-6 rounded-[6px] bg-white/10" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-ink">{messages.mega.architecture}</p>
              <p className="mt-1 text-xs font-medium text-ink">{messages.mega.seeBlueprint}</p>
            </div>
          </LocaleLink>
          <div className="rounded-[18px] bg-obsidian p-4 text-white">
            <p className="text-sm font-semibold">{messages.mega.discovery}</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              {messages.mega.solutionsDiscovery}
            </p>
            <LocaleLink
              href="/contact/"
              onClick={onNavigate}
              className="mega-keep-white mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink"
            >
              {messages.nav.letsTalk}
            </LocaleLink>
          </div>
          <div className="space-y-1">
            {localizedIndustries.slice(0, 4).map((industry) => (
              <LocaleLink
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                onClick={onNavigate}
                className="flex items-center gap-1 text-sm text-ink-secondary hover:text-ink"
              >
                {industry.title} <ArrowRight className="rtl-flip h-3 w-3" />
              </LocaleLink>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-[#e6e6ea] bg-white px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          {messages.mega.unsureSolution}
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
