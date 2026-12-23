"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { industryTints } from "@/data/palette";
import { cn } from "@/lib/utils";

export function MegaMenuSolutions({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = useState(solutions[0].slug);
  const current = solutions.find((solution) => solution.slug === active) ?? solutions[0];

  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_60px_rgba(11,11,12,0.1)]">
      <div className="grid gap-0 lg:grid-cols-[260px_minmax(0,1fr)_280px]">
        <div className="border-b border-line bg-mist p-3 lg:border-b-0 lg:border-r">
          {solutions.map((solution) => {
            const selected = solution.slug === active;
            return (
              <button
                key={solution.slug}
                type="button"
                onMouseEnter={() => setActive(solution.slug)}
                onFocus={() => setActive(solution.slug)}
                className={cn(
                  "mb-1 flex w-full rounded-[12px] px-3 py-2.5 text-left text-[14px] font-semibold text-ink transition",
                  selected ? "bg-[#e3ecff]" : "hover:bg-white",
                )}
              >
                {solution.title}
              </button>
            );
          })}
        </div>
        <div className="p-5">
          <p className="text-[13px] font-medium text-ink-muted">Business outcomes</p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{current.title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink-secondary">{current.summary}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {current.outcomes.map((outcome, index) => {
              const tint = industryTints[index % industryTints.length];
              return (
                <Link
                  key={outcome}
                  href={`/solutions/#${current.slug}`}
                  onClick={onNavigate}
                  className="flex gap-3 rounded-[12px] border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-mist"
                >
                  <span
                    className="mt-0.5 h-8 w-8 shrink-0 rounded-[10px]"
                    style={{ background: tint.bg }}
                  />
                  <span className="text-sm font-medium text-ink">{outcome}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="space-y-3 border-t border-line bg-mist p-4 lg:border-l lg:border-t-0">
          <div className="rounded-[22px] border border-line bg-white p-4">
            <p className="text-[12px] font-medium text-ink-muted">Industries</p>
            <div className="mt-3 space-y-1.5">
              {industries.slice(0, 5).map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/#${industry.slug}`}
                  onClick={onNavigate}
                  className="block rounded-[12px] px-2 py-1.5 text-sm text-ink-secondary hover:bg-mist hover:text-ink"
                >
                  {industry.title}
                </Link>
              ))}
            </div>
            <Link
              href="/industries/"
              onClick={onNavigate}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink"
            >
              All industries <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-[22px] border border-line bg-white p-4">
            <p className="text-[12px] font-medium text-ink-muted">Delivery</p>
            <p className="mt-2 text-sm font-semibold text-ink">Architecture before build</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              We map the outcome, systems, and constraints before a delivery plan is locked.
            </p>
          </div>
          <div className="rounded-[22px] bg-obsidian p-4 text-white">
            <p className="text-sm font-semibold">FREE 30-minute discovery call →</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Share the business outcome and we will recommend the right combination of services.
            </p>
            <Link
              href="/contact/"
              onClick={onNavigate}
              className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-white px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-secondary">
          Not sure which outcome to start with? Describe the goal and we&apos;ll map the architecture.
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
