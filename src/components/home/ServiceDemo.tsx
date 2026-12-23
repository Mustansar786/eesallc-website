"use client";

import { useEffect, useState } from "react";

function useCycle(length: number, ms = 1800) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms]);
  return index;
}

export function ServiceDemo({ id }: { id: string }) {
  if (id === "software") return <SoftwareDemo />;
  if (id === "ai") return <AiDemo />;
  if (id === "cloud") return <CloudDemo />;
  if (id === "enterprise") return <EnterpriseDemo />;
  if (id === "design") return <DesignDemo />;
  return <DedicatedDemo />;
}

function Shell({ title, chip, children }: { title: string; chip: string; children: React.ReactNode }) {
  return (
    <div className="relative min-h-[230px]">
      <div className="float-card absolute right-0 top-0 w-[94%] rounded-[22px] bg-white p-4 text-ink shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">{title}</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2 py-0.5 text-[11px] font-medium text-ink">
            {chip}
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
        </div>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}

function SoftwareDemo() {
  const step = useCycle(4);
  const rows = ["Lint and typecheck", "Contract tests", "Preview deploy", "Release tagged"];
  return (
    <Shell title="Build pipeline" chip="Ship release">
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div key={row} className="flex items-center justify-between rounded-[12px] bg-mist px-3 py-2 text-[13px]">
            <span>{row}</span>
            <span className={index <= step ? "text-[#22744a]" : "text-ink-muted"}>
              {index <= step ? "✓" : "·"}
            </span>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 180 36" className="mt-3 h-8 w-full" aria-hidden="true">
        <polyline
          className="sparkline"
          fill="none"
          stroke="#0b0b0c"
          strokeWidth="2"
          points="0,24 20,18 40,22 60,12 80,16 100,8 120,14 140,10 160,6 180,12"
        />
      </svg>
    </Shell>
  );
}

function AiDemo() {
  const step = useCycle(4);
  const rows = ["Retrieve policy pack", "Draft grounded answer", "Route for review", "Human approval"];
  return (
    <Shell title="Agent run log" chip="ai routing">
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div
            key={row}
            className={`rounded-[12px] px-3 py-2 text-[13px] ${index === step ? "bg-[#ece6ff] text-[#5b43b5]" : "bg-mist text-ink-secondary"}`}
          >
            {row}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between px-2">
        {[0, 1, 2, 3].map((node) => (
          <span
            key={node}
            className={`h-2.5 w-2.5 rounded-full ${node <= step ? "bg-signal" : "bg-line"}`}
          />
        ))}
      </div>
    </Shell>
  );
}

function CloudDemo() {
  const step = useCycle(4, 1600);
  const stages = ["Build", "Test", "Security", "Deploy"];
  return (
    <Shell title="Delivery pipeline" chip="Healthy">
      <div className="grid grid-cols-4 gap-2">
        {stages.map((stage, index) => (
          <div key={stage} className="rounded-[12px] bg-mist px-2 py-3 text-center text-[11px] font-medium">
            <span className={index <= step ? "text-ink" : "text-ink-muted"}>{stage}</span>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#23885a] transition-all duration-500"
                style={{ width: index <= step ? "100%" : "18%" }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-ink-muted">Region health · me-central-1 · eu-west-1</p>
    </Shell>
  );
}

function EnterpriseDemo() {
  const step = useCycle(3, 2000);
  const rows = ["INV-2041 · posted", "INV-2042 · matched", "INV-2043 · awaiting approval"];
  return (
    <Shell title="Ledger sync" chip="Approve">
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div key={row} className="flex items-center justify-between rounded-[12px] bg-mist px-3 py-2 text-[13px]">
            <span>{row}</span>
            <span className={`h-4 w-8 rounded-full ${index <= step ? "bg-obsidian" : "bg-line"}`} />
          </div>
        ))}
      </div>
    </Shell>
  );
}

function DesignDemo() {
  const step = useCycle(3, 1900);
  const cards = ["Navigation shell", "Form layout", "Dashboard cards"];
  return (
    <Shell title="Component tokens" chip="In review">
      <div className="grid gap-2">
        {cards.map((card, index) => (
          <div
            key={card}
            className={`rounded-[12px] border px-3 py-3 text-[13px] ${
              index === step ? "border-obsidian bg-white" : "border-line bg-mist"
            }`}
          >
            {card}
          </div>
        ))}
      </div>
    </Shell>
  );
}

function DedicatedDemo() {
  const step = useCycle(3, 1700);
  const cols = ["Queued", "In Progress", "Reviewed"];
  return (
    <Shell title="Sprint board" chip="Sign-off">
      <div className="grid grid-cols-3 gap-2">
        {cols.map((col, index) => (
          <div key={col} className="rounded-[12px] bg-mist p-2">
            <p className="text-[11px] font-medium text-ink-muted">{col}</p>
            <div
              className={`mt-2 rounded-[10px] px-2 py-3 text-[12px] ${
                index === step ? "bg-white text-ink shadow-sm" : "bg-white/60 text-ink-muted"
              }`}
            >
              Auth module
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
