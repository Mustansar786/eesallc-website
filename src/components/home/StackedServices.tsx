"use client";

import { LocaleLink } from "@/components/layout/LocaleLink";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Cloud,
  Code2,
  Layers,
  Palette,
  Users,
} from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceDemo } from "@/components/home/ServiceDemo";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeService } from "@/i18n/content";
import { getExtra } from "@/i18n/extra";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const icons = {
  software: Code2,
  ai: Bot,
  cloud: Cloud,
  design: Palette,
  enterprise: Layers,
  dedicated: Users,
};

export function StackedServices() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);
  const localized = services.map((service) => localizeService(service, locale));
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(services[0].id);

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 42%",
          end: "bottom 42%",
          onEnter: () => setActive(card.dataset.stackCard ?? services[0].id),
          onEnterBack: () => setActive(card.dataset.stackCard ?? services[0].id),
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const scrollToCard = (id: string) => {
    document.getElementById(`service-stack-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeIndex = Math.max(
    0,
    services.findIndex((service) => service.id === active),
  );

  return (
    <section ref={rootRef} className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={messages.stack.eyebrow}
          title={messages.stack.title}
          description={messages.stack.description}
        />

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {localized.map((service) => {
            const Icon = icons[service.id as keyof typeof icons];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToCard(service.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-sm",
                  active === service.id
                    ? "border-obsidian bg-white text-ink"
                    : "border-line bg-white text-ink-secondary",
                )}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              {localized.map((service) => {
                const Icon = icons[service.id as keyof typeof icons];
                const selected = active === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => scrollToCard(service.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-full px-2.5 py-2 text-left text-sm transition",
                      selected ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:bg-white/70 hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full",
                        selected ? "bg-obsidian text-white" : "bg-white text-ink-muted",
                      )}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className={selected ? "font-semibold text-ink" : ""}>{service.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="relative pb-[28vh]">
            {localized.map((service, index) => {
              const palette = getPracticePalette(service.id);
              const Icon = icons[service.id as keyof typeof icons];
              const collapsed = index < activeIndex;
              return (
                <article
                  key={service.id}
                  id={`service-stack-${service.id}`}
                  data-stack-card={service.id}
                  data-collapsed={collapsed ? "true" : "false"}
                  className="ss-card sticky mb-8 overflow-hidden rounded-[26px] text-white shadow-[0_18px_40px_rgba(11,11,12,0.18)]"
                  style={{
                    top: `calc(92px + ${index} * 44px)`,
                    zIndex: index + 1,
                    ["--i" as string]: String(index),
                    ["--a" as string]: String(activeIndex),
                    background: `radial-gradient(circle at 92% 8%, ${palette.orb}55, transparent 32%), linear-gradient(145deg, ${palette.from}, ${palette.to})`,
                  }}
                >
                  <div className="flex h-11 items-center justify-between px-5 sm:px-7">
                    <p className="truncate text-[13px] font-medium text-white/90">{service.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="hidden text-[12px] text-white/60 sm:inline">{service.shortTitle}</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                  </div>
                  <div className="ss-body grid gap-8 px-5 pb-8 sm:px-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                        {service.shortTitle}
                      </p>
                      <h2 className="mt-3 font-heading text-[clamp(28px,2.8vw,44px)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
                        {service.title}
                      </h2>
                      <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#ffffffcc]">
                        {service.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.items.slice(0, 4).map((item) => (
                          <span
                            key={item.slug}
                            className="whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                          >
                            {item.title}
                          </span>
                        ))}
                      </div>
                      <LocaleLink
                        href={`/services/${service.slug}/`}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-obsidian"
                      >
                        {extra.exploreService} {service.shortTitle}
                      </LocaleLink>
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
