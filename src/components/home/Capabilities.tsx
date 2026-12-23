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
  },
  {
    title: "AI & Agentic Automation",
    href: "/services/ai-automation/",
    icon: Bot,
    copy: "Assistants, RAG, and workflow agents that reduce manual work while keeping people in control.",
    visual: ["Retrieve", "Reason", "Act"],
  },
  {
    title: "Cloud & DevOps Infrastructure",
    href: "/services/cloud-devops/",
    icon: Cloud,
    copy: "AWS architecture, pipelines, containers, and monitoring designed for handover and scale.",
    visual: ["Build", "Deploy", "Observe"],
  },
  {
    title: "Enterprise Transformation",
    href: "/services/enterprise-solutions/",
    icon: Layers,
    copy: "ERP, CRM, finance, HR, and integrations that connect the systems running the business.",
    visual: ["Map", "Integrate", "Operate"],
  },
];

export function Capabilities() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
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
              className="group rounded-[28px] border border-line bg-card/70 p-6 transition hover:-translate-y-0.5 hover:border-mint-border hover:bg-white"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-2xl bg-white p-3 text-navy shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex gap-1.5">
                  {pillar.visual.map((step) => (
                    <span
                      key={step}
                      className="rounded-full bg-white px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted group-hover:bg-mint group-hover:text-teal-deep"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{pillar.copy}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
