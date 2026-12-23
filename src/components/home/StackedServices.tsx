"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const previews: Record<string, { title: string; rows: string[] }> = {
  software: {
    title: "PR pipeline",
    rows: ["feat/auth-gateway  ·  checks passed", "api/contracts  ·  review ready", "release/1.8  ·  staging deploy"],
  },
  ai: {
    title: "Agent workflow",
    rows: ["Retrieve policy pack", "Draft response", "Human approval"],
  },
  cloud: {
    title: "AWS topology",
    rows: ["VPC · private subnets", "ECS services · healthy", "CloudWatch · alarms armed"],
  },
  design: {
    title: "Design tokens",
    rows: ["color.navy  #032947", "radius.card  24", "type.display  Inter Tight"],
  },
  enterprise: {
    title: "ERP status",
    rows: ["Finance  ·  reconciled", "Inventory  ·  3 exceptions", "HR  ·  payroll draft"],
  },
  dedicated: {
    title: "Squad card",
    rows: ["Lead architect", "Full-stack pair", "QA / delivery"],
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
          opacity: 0.72,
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
    <section ref={rootRef} className="bg-ground py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured services"
          title="Six practices. One delivery standard."
          description="Scroll through the service stack, or jump from the index. Each practice is a complete offering with its own detail page."
        />

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {services.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToCard(service.id)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-sm",
                active === service.id
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-ink-secondary",
              )}
            >
              {service.letter} {service.shortTitle}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              {services.map((service) => (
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
                  <span className="font-mono text-xs text-teal-deep">{service.letter}</span>
                  {service.shortTitle}
                </button>
              ))}
            </div>
          </aside>

          <div className="space-y-6 pb-8">
            {services.map((service, index) => {
              const preview = previews[service.id];
              return (
                <article
                  key={service.id}
                  id={`service-stack-${service.id}`}
                  data-stack-card={service.id}
                  className="sticky top-24 overflow-hidden rounded-[32px] p-6 text-white shadow-[0_24px_60px_rgba(3,41,71,0.18)] sm:p-8"
                  style={{
                    background: `linear-gradient(145deg, ${service.stackTone}, #061524)`,
                    zIndex: index + 1,
                  }}
                >
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                        {service.letter} · {service.shortTitle}
                      </p>
                      <h3 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-white/72">
                        {service.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.items.slice(0, 5).map((item) => (
                          <span
                            key={item.slug}
                            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                          >
                            {item.title}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services/${service.slug}/`}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy"
                      >
                        Explore Service →
                      </Link>
                    </div>
                    <div className="relative min-h-[220px]">
                      <div className="absolute right-0 top-0 w-[92%] rounded-2xl bg-white p-4 text-ink shadow-xl">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-deep">
                          {preview.title}
                        </p>
                        <div className="mt-3 space-y-2">
                          {preview.rows.map((row) => (
                            <div
                              key={row}
                              className="rounded-xl bg-ground px-3 py-2 font-mono text-[11px] text-ink-secondary"
                            >
                              {row}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 w-[70%] rounded-2xl border border-white/10 bg-navy-900/90 p-3 text-xs text-white/80">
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
