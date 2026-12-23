"use client";

import Link from "next/link";
import { Bot, Cloud, Layers, Code2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    title: "Software & Product Engineering",
    href: "/services/software-development/",
    icon: Code2,
    copy: "Custom platforms, web and mobile products, and SaaS foundations built for real operations.",
    visual: ["App shell", "API", "Release"],
    chip: "#DBEAFE",
    ink: "#1D4ED8",
  },
  {
    title: "AI & Agentic Automation",
    href: "/services/ai-automation/",
    icon: Bot,
    copy: "Assistants, RAG, and workflow agents that reduce manual work while keeping people in control.",
    visual: ["Retrieve", "Reason", "Act"],
    chip: "#EDE9FE",
    ink: "#6D28D9",
  },
  {
    title: "Cloud & DevOps Infrastructure",
    href: "/services/cloud-devops/",
    icon: Cloud,
    copy: "AWS architecture, pipelines, containers, and monitoring designed for handover and scale.",
    visual: ["Build", "Deploy", "Observe"],
    chip: "#CFFAFE",
    ink: "#0E7490",
  },
  {
    title: "Enterprise Transformation",
    href: "/services/enterprise-solutions/",
    icon: Layers,
    copy: "ERP, CRM, finance, HR, and integrations that connect the systems running the business.",
    visual: ["Map", "Integrate", "Operate"],
    chip: "#D1FAE5",
    ink: "#047857",
  },
];

export function Capabilities() {
  return (
    <section className="band-white mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="What we do"
        title="Four engineering pillars. One accountable partner."
        description="EESA combines product engineering, AI, cloud, and enterprise systems so digital work does not stop at a prototype."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group relative overflow-hidden rounded-[28px] border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-electric/25 hover:shadow-[0_18px_40px_rgba(45,98,255,0.1)]"
            >
              <span
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: `linear-gradient(90deg, ${pillar.ink}, ${pillar.chip})` }}
              />
              <div className="flex items-start justify-between gap-4">
                <span
                  className="rounded-2xl p-3 shadow-sm transition group-hover:scale-105"
                  style={{ background: pillar.chip, color: pillar.ink }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex gap-1.5">
                  {pillar.visual.map((step) => (
                    <span
                      key={step}
                      className="rounded-full px-2 py-1 font-mono text-[10px] uppercase tracking-wider"
                      style={{ background: pillar.chip, color: pillar.ink }}
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{pillar.copy}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
