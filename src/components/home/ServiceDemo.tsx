"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const demos = {
  software: {
    title: "Release board",
    subtitle: "Build, review, and ship",
    action: "Approve release →",
    rows: ["Contract tests", "Preview deploy", "Security scan", "Release tagged"],
    next: ["Confirm changelog", "Notify stakeholders"],
  },
  ai: {
    title: "Agent run",
    subtitle: "Retrieve, draft, review",
    action: "Deploy agent →",
    rows: ["Retrieve policy pack", "Draft grounded answer", "Route for review", "Human approval"],
    next: ["Attach citations", "Publish to workspace"],
  },
  cloud: {
    title: "Cluster health",
    subtitle: "Pipeline and regions",
    action: "Scale cluster →",
    rows: ["Build image", "Run tests", "Security gate", "Promote release"],
    next: ["Watch error budget", "Confirm handover"],
  },
  enterprise: {
    title: "Ledger sync",
    subtitle: "Invoices and approvals",
    action: "Post batch →",
    rows: ["INV-2041 posted", "INV-2042 matched", "INV-2043 review", "INV-2044 queued"],
    next: ["Lock period", "Export audit pack"],
  },
  design: {
    title: "System tokens",
    subtitle: "Layout and components",
    action: "Lock system →",
    rows: ["Navigation shell", "Form layout", "Dashboard cards", "Empty states"],
    next: ["Review contrast", "Publish library"],
  },
  dedicated: {
    title: "Sprint board",
    subtitle: "Queued to reviewed",
    action: "Start sprint →",
    rows: ["Auth module", "Billing hooks", "Admin roles", "Release notes"],
    next: ["Assign reviewers", "Book sign-off"],
  },
} as const;

function useCycle(length: number, ms = 1800) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms]);
  return index;
}

function statusFor(index: number, step: number) {
  if (index < step) return { label: "Done", className: "bg-obsidian text-white" };
  if (index === step) return { label: "In progress", className: "bg-[#e3ecff] text-[#2f4fa8]" };
  return { label: "Planned", className: "bg-[#f4f4f6] text-[#55575c]" };
}

export function ServiceDemo({ id }: { id: string }) {
  const demo = demos[id as keyof typeof demos] ?? demos.software;
  const step = useCycle(demo.rows.length);

  return (
    <div className="relative min-h-[340px] pb-8">
      <div className="relative rounded-[18px] bg-white p-5 pt-7 text-[#0b0b0c] shadow-[0_24px_60px_rgba(0,0,0,.35)]">
        <span className="absolute -top-3 left-4 rounded-full bg-obsidian px-3 py-1 text-[11px] font-medium text-white shadow-lg">
          Senior architect · Reviews every step
        </span>
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-obsidian text-white">
            <Check className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-[15px] font-semibold">{demo.title}</p>
            <p className="text-[12px] text-[#55575c]">{demo.subtitle}</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {demo.rows.map((row, index) => {
            const status = statusFor(index, step);
            return (
              <div
                key={row}
                className={`flex items-center justify-between rounded-[12px] px-3 py-2 text-[13px] ${
                  index === step ? "bg-mist" : "bg-[#fafafa]"
                }`}
              >
                <span>{row}</span>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${status.className}`}>
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[12px] text-[#55575c]">
          <span>Sign-off ready</span>
          <span className="font-medium text-ink">Architecture review</span>
        </div>
      </div>

      <div className="relative z-10 -mt-5 ml-8 rounded-[16px] border border-[#e6e6ea] bg-white p-4 pb-8 text-[#0b0b0c] shadow-[0_20px_50px_rgba(0,0,0,.3)] sm:ml-14">
        <p className="text-[13px] font-semibold">Next steps</p>
        <div className="mt-2 space-y-2">
          {demo.next.map((item) => (
            <div key={item} className="rounded-[10px] bg-mist px-3 py-2 text-[12.5px] text-[#55575c]">
              {item}
            </div>
          ))}
        </div>
        <span className="absolute -bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] font-semibold text-ink shadow-md">
          {demo.action}
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
        </span>
      </div>
    </div>
  );
}
