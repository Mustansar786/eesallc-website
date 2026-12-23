"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { getPracticePalette, statusPills } from "@/data/palette";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const previews: Record<string, { title: string; rows: string[]; pill: (typeof statusPills)[keyof typeof statusPills] }> = {
  software: {
    title: "PR pipeline",
    rows: ["feat/auth-gateway  ·  checks passed", "api/contracts  ·  review ready", "release/1.8  ·  staging deploy"],
    pill: statusPills.architectureMapped,
  },
  ai: {
    title: "Agent workflow",
    rows: ["Retrieve policy pack", "Draft response", "Human approval"],
    pill: statusPills.aiRouting,
  },
  cloud: {
    title: "AWS topology",
    rows: ["VPC · private subnets", "ECS services · healthy", "CloudWatch · alarms armed"],
    pill: statusPills.deployReady,
  },
  design: {
    title: "Design tokens",
    rows: ["color.electric  #2D62FF", "radius.card  24", "type.display  Rubik"],
    pill: statusPills.planReady,
  },
  enterprise: {
    title: "ERP status",
    rows: ["Finance  ·  reconciled", "Inventory  ·  3 exceptions", "HR  ·  payroll draft"],
    pill: statusPills.architectureMapped,
  },
  dedicated: {
    title: "Squad card",
    rows: ["Lead architect", "Full-stack pair", "QA / delivery"],
    pill: statusPills.deployReady,
  },
};

export function StackedServices() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(services[0].id);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.78,
          y: -8,
          ease: "none",
          scrollTrigger: {
            trigger: cards[index + 1],
            start: "top 78%",
            end: "top 28%",
            scrub: true,
          },
        });
      });

      cards.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActive(card.dataset.stackCard ?? services[0].id),
          onEnterBack: () => setActive(card.dataset.stackCard ?? services[0].id),
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToCard = (id: string) => {
    const node = document.getElementById(`service-stack-${id}`);
    node?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section ref={rootRef} className="band-pearl py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured services"
          title="Six practices. One delivery standard."
          description="Scroll through the service stack, or jump from the index. Each practice is a complete offering with its own detail page."
        />

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {services.map((service) => {
            const palette = getPracticePalette(service.id);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToCard(service.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-sm",
                  active === service.id ? "text-white" : "border-line bg-white text-ink-secondary",
                )}
                style={
                  active === service.id
                    ? { background: palette.orb, borderColor: palette.orb }
                    : undefined
                }
              >
                {service.letter} {service.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              {services.map((service) => {
                const palette = getPracticePalette(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => scrollToCard(service.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition",
                      active === service.id
                        ? "bg-white text-ink shadow-sm"
                        : "text-ink-muted hover:bg-white/70 hover:text-ink",
                    )}
                  >
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-lg font-mono text-[11px]"
                      style={{ background: palette.chip, color: palette.ink }}
                    >
                      {service.letter}
                    </span>
                    {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="space-y-6 pb-8">
            {services.map((service, index) => {
              const preview = previews[service.id];
              const palette = getPracticePalette(service.id);
              return (
                <article
                  key={service.id}
                  id={`service-stack-${service.id}`}
                  data-stack-card={service.id}
                  className="sticky top-24 overflow-hidden rounded-[32px] border border-white/15 p-6 text-white shadow-[0_24px_60px_rgba(14,23,46,0.22)] sm:p-8"
                  style={{
                    background: `linear-gradient(145deg, ${palette.from}, ${palette.to})`,
                    zIndex: index + 1,
                  }}
                >
                  <div
                    className="orb-drift pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl"
                    style={{ background: palette.glow }}
                  />
                  <div className="border-sheen pointer-events-none absolute inset-0 rounded-[32px]" />
                  <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                      <p
                        className="inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]"
                        style={{ background: palette.chip, color: palette.ink }}
                      >
                        {service.letter} · {service.shortTitle}
                      </p>
                      <h3 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.02em]">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-white/78">
                        {service.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.items.slice(0, 5).map((item) => (
                          <span
                            key={item.slug}
                            className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs text-white/85"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                          >
                            {item.title}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services/${service.slug}/`}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold"
                        style={{ color: palette.from }}
                      >
                        Explore Service →
                      </Link>
                    </div>
                    <div className="relative min-h-[220px]">
                      <div className="glass-shimmer absolute right-0 top-0 w-[92%] rounded-2xl bg-white/95 p-4 text-ink shadow-xl">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: palette.ink }}>
                            {preview.title}
                          </p>
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                            style={{ background: preview.pill.bg, color: preview.pill.ink }}
                          >
                            {preview.pill.label}
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          {preview.rows.map((row) => (
                            <div
                              key={row}
                              className="rounded-xl bg-pearl px-3 py-2 font-mono text-[11px] text-ink-secondary"
                            >
                              {row}
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pearl">
                          <div
                            className="progress-live h-full origin-left rounded-full"
                            style={{ background: palette.orb, width: "100%" }}
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 w-[70%] rounded-2xl border border-white/10 bg-white/10 p-3 text-xs text-white/85 backdrop-blur">
                        <span className="pulse-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-teal" />
                        Status · architecture reviewed · delivery ready
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
