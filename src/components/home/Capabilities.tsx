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
    chip: "#e3ecff",
    ink: "#2f4fa8",
  },
  {
    title: "AI & Agentic Automation",
    href: "/services/ai-automation/",
    icon: Bot,
    copy: "Assistants, RAG, and workflow agents that reduce manual work while keeping people in control.",
    chip: "#ece6ff",
    ink: "#5b43b5",
  },
  {
    title: "Cloud & DevOps Infrastructure",
    href: "/services/cloud-devops/",
    icon: Cloud,
    copy: "AWS architecture, pipelines, containers, and monitoring designed for handover and scale.",
    chip: "#dff3e6",
    ink: "#22744a",
  },
  {
    title: "Enterprise Transformation",
    href: "/services/enterprise-solutions/",
    icon: Layers,
    copy: "ERP, CRM, finance, HR, and integrations that connect the systems running the business.",
    chip: "#fbefd4",
    ink: "#8a5a12",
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
              className="rounded-[22px] border border-line bg-white p-6 transition hover:bg-mist"
            >
              <span
                className="inline-flex rounded-[12px] p-3"
                style={{ background: pillar.chip, color: pillar.ink }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-secondary">{pillar.copy}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
