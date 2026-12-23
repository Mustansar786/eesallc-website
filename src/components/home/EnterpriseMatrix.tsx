"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const modules = [
  {
    id: "erp",
    title: "ERP",
    copy: "Core operations, approvals, and cross-department records in one modular system.",
    preview: ["Procurement queue", "Month-end close", "Role matrix"],
  },
  {
    id: "crm",
    title: "CRM",
    copy: "Accounts, pipelines, and service history shared by sales and support.",
    preview: ["Open opportunities", "Renewal watch", "Account notes"],
  },
  {
    id: "hr",
    title: "HR & Payroll",
    copy: "People records, leave, attendance, and payroll workflows with clear controls.",
    preview: ["Headcount view", "Leave approvals", "Payroll draft"],
  },
  {
    id: "finance",
    title: "Accounting & Finance",
    copy: "Invoicing, expenses, ledgers, and reporting aligned to how finance actually works.",
    preview: ["Invoice run", "Expense policy", "Cash position"],
  },
  {
    id: "inventory",
    title: "Inventory",
    copy: "Stock, warehouses, purchasing, and fulfilment visibility across locations.",
    preview: ["SKU health", "Reorder alerts", "Transfer status"],
  },
  {
    id: "api",
    title: "Enterprise APIs",
    copy: "Connectors for Dynamics 365, Sage, ERPNext, Xero, and the tools already in use.",
    preview: ["Sync jobs", "Webhook health", "Error queue"],
  },
];

export function EnterpriseMatrix() {
  const [active, setActive] = useState(modules[0].id);
  const current = modules.find((item) => item.id === active) ?? modules[0];

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow="Enterprise solutions"
        title="The operating systems behind the business."
        description="Select a module to preview the kind of operational surface we design for enterprise teams."
      />
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-3xl border p-5 text-left transition",
                active === item.id
                  ? "border-obsidian bg-mist"
                  : "border-[#e6e6ea] bg-white hover:border-obsidian/20",
              )}
            >
              <p className="font-semibold text-ink">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.copy}</p>
            </button>
          ))}
        </div>
        <div className="rounded-[22px] bg-obsidian p-5 text-white">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
            Module preview
          </p>
          <h3 className="mt-2 text-xl font-semibold">{current.title}</h3>
          <div className="mt-4 space-y-2">
            {current.preview.map((row) => (
              <div key={row} className="rounded-xl bg-white/8 px-3 py-2 text-sm text-white/80" style={{ background: "rgba(255,255,255,0.08)" }}>
                {row}
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
