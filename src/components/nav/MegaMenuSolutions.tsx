"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";

export function MegaMenuSolutions({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/70 bg-white/95 shadow-[0_30px_80px_rgba(45,98,255,0.16)] backdrop-blur-xl">
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Business outcomes
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">
            Solutions shaped around how the organisation needs to operate.
          </h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {solutions.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/#${solution.slug}`}
                onClick={onNavigate}
                className="rounded-2xl border border-transparent px-3 py-3 transition hover:border-electric/20 hover:bg-pearl"
              >
                <span className="block text-sm font-semibold text-ink">{solution.title}</span>
                <span className="mt-1 block text-xs leading-5 text-ink-muted">
                  {solution.summary}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="border-t border-line bg-ivory/70 p-5 lg:border-l lg:border-t-0">
          <p className="text-sm font-semibold text-ink">Industries</p>
          <div className="mt-3 space-y-1.5">
            {industries.slice(0, 6).map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                onClick={onNavigate}
                className="block rounded-xl px-2 py-1.5 text-sm text-ink-secondary hover:bg-white hover:text-ink"
              >
                {industry.title}
              </Link>
            ))}
          </div>
          <Link
            href="/industries/"
            onClick={onNavigate}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric"
          >
            All industries <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <div className="midnight-band mt-5 rounded-2xl p-4 text-white">
            <p className="text-sm font-semibold">Need a tailored path?</p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Share the business outcome and we will recommend the right combination of services.
            </p>
            <Link
              href="/contact/"
              onClick={onNavigate}
              className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
