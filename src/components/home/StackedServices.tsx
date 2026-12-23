"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceDemo } from "@/components/home/ServiceDemo";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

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
          scale: 0.97,
          opacity: 0.82,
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
    document.getElementById(`service-stack-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section ref={rootRef} className="bg-mist py-20">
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
                  ? "border-obsidian bg-obsidian text-white"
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
                    "flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm transition",
                    active === service.id
                      ? "bg-white text-ink shadow-sm"
                      : "text-ink-muted hover:bg-white/70 hover:text-ink",
                  )}
                >
                  <span className="font-mono text-xs text-ink-muted">{service.letter}</span>
                  {service.shortTitle}
                </button>
              ))}
            </div>
          </aside>

          <div className="space-y-6 pb-8">
            {services.map((service, index) => {
              const palette = getPracticePalette(service.id);
              return (
                <article
                  key={service.id}
                  id={`service-stack-${service.id}`}
                  data-stack-card={service.id}
                  className="sticky top-24 overflow-hidden rounded-[22px] p-6 text-white sm:p-8"
                  style={{
                    background: `radial-gradient(circle at 92% 8%, ${palette.orb}55, transparent 32%), linear-gradient(145deg, ${palette.from}, ${palette.to})`,
                    zIndex: index + 1,
                  }}
                >
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                      <p className="text-[13px] font-medium text-white/70">
                        {service.letter} · {service.shortTitle}
                      </p>
                      <h3 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.03em] text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#b4b5ba]">
                        {service.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.items.slice(0, 4).map((item) => (
                          <span
                            key={item.slug}
                            className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                          >
                            {item.title}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services/${service.slug}/`}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-obsidian"
                      >
                        Explore Service →
                      </Link>
                    </div>
                    <ServiceDemo id={service.id} />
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
