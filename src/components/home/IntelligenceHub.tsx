"use client";

import { useEffect, useState } from "react";
import { Bot, Check, Cpu, Workflow } from "lucide-react";
import { EesaMark } from "@/components/brand/EesaLogo";
import { statusPills } from "@/data/palette";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "web", label: "Web App", prompt: "Ship a tenant-ready SaaS analytics web app." },
  { id: "ai", label: "AI Agent", prompt: "Launch a support agent grounded in policy docs." },
  { id: "erp", label: "ERP", prompt: "Automate multi-entity ERP approvals." },
] as const;

const reelCards = [
  { title: "Bank reconciliation", subtitle: "Ledger matched to statement lines", tone: "#e3ecff", ink: "#2f4fa8" },
  { title: "Data pipeline", subtitle: "Events landed and quality-checked", tone: "#dff3e6", ink: "#22744a" },
  { title: "Cloud release", subtitle: "Preview promoted after checks", tone: "#ece6ff", ink: "#5b43b5" },
  { title: "E-invoice sync", subtitle: "Approval posted to finance", tone: "#fbefd4", ink: "#8a5a12" },
];

const workflowRows = [
  { key: "api", label: "api · contract checks", pill: statusPills.active, status: "Live" },
  { key: "rag", label: "rag · grounded retrieval", pill: statusPills.done, status: "Ready" },
  { key: "cloud", label: "cloud · release train", pill: statusPills.create, status: "Queued" },
  { key: "erp", label: "erp · invoice sync", pill: statusPills.run, status: "Review" },
];

export function IntelligenceHub() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("web");
  const [typed, setTyped] = useState("");
  const [rowIndex, setRowIndex] = useState(0);
  const current = tabs.find((item) => item.id === tab) ?? tabs[0];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = window.setTimeout(() => setTyped(current.prompt), 0);
      return () => window.clearTimeout(id);
    }
    let i = 0;
    const typer = window.setInterval(() => {
      i += 1;
      setTyped(current.prompt.slice(0, i));
      if (i >= current.prompt.length) window.clearInterval(typer);
    }, 26);
    const cycle = window.setTimeout(() => {
      setTab((value) => {
        const index = tabs.findIndex((item) => item.id === value);
        return tabs[(index + 1) % tabs.length].id;
      });
    }, 4200);
    return () => {
      window.clearInterval(typer);
      window.clearTimeout(cycle);
    };
  }, [current.prompt, tab]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setRowIndex((value) => (value + 1) % workflowRows.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const loop = [...reelCards, ...reelCards];

  return (
    <div className="relative mx-auto mt-3 max-w-[1120px]">
      <div className="mb-2 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e8] bg-white/80 px-2.5 py-1 text-[11.5px] font-medium text-ink-secondary">
          <span className="flex items-center -space-x-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-obsidian text-white">
              <Cpu className="h-3 w-3" strokeWidth={1.75} />
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2f4fa8] text-white">
              <Bot className="h-3 w-3" strokeWidth={1.75} />
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#22744a] text-white">
              <Workflow className="h-3 w-3" strokeWidth={1.75} />
            </span>
          </span>
          EXPERTS · review every architecture
        </span>
      </div>

      <div className="relative grid items-center gap-3 lg:grid-cols-[270px_minmax(0,1fr)_370px]">
        <svg
          className="pointer-events-none absolute inset-x-[250px] top-1/2 hidden h-8 -translate-y-1/2 lg:block"
          viewBox="0 0 520 32"
          aria-hidden="true"
        >
          <path
            d="M8 16 H200"
            className="hb-flow"
            stroke="rgba(11, 11, 12, 0.65)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M320 16 H512"
            className="hb-flow"
            stroke="#E8423E"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <div className="hb-card relative z-10 h-[120px] w-full rounded-[16px] bg-white p-3 lg:w-[270px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium",
                    tab === item.id ? "bg-obsidian text-white" : "bg-mist text-ink-secondary",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#22744a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22744a]" />
              Connected
            </span>
          </div>
          <p className="mt-2.5 truncate rounded-[10px] bg-mist px-2.5 py-1.5 text-[12px] text-ink">
            {typed}
            <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-obsidian align-middle" />
          </p>
          <p className="mt-2 font-mono text-[10px] text-ink-muted">Used EESA · Routed to senior engineer</p>
        </div>

        <div className="relative z-10 mx-auto flex h-[138px] w-[138px] items-center justify-center overflow-visible">
          <span className="absolute -left-[86px] top-1 hidden font-mono text-[9px] tracking-[0.12em] text-ink-muted xl:block">
            FROM YOUR BRIEF
          </span>
          <span className="absolute -right-[58px] top-1 hidden font-mono text-[9px] tracking-[0.12em] text-ink-muted xl:block">
            SHIPPED
          </span>
          <span className="pulse-ring pulse-ring-a pointer-events-none absolute inset-0 rounded-full" />
          <span className="pulse-ring pulse-ring-b pointer-events-none absolute inset-0 rounded-full" />
          <span className="pointer-events-none absolute inset-0 rounded-full border border-[rgba(11,11,12,0.16)]" />
          <div className="relative flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full border-[1.25px] border-[rgba(11,11,12,0.29)] bg-[#f3f4f6]">
            <EesaMark className="h-6" />
            <p className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-ink">EESA ENGINE</p>
            <p className="mt-0.5 text-[10px] text-ink-muted">engineers + AI</p>
          </div>
        </div>

        <div className="reel-mask relative z-10 h-[120px] overflow-hidden px-2 lg:w-[370px]">
          <div className="reel-track flex h-full w-max items-center gap-2.5">
            {loop.map((card, index) => (
              <article
                key={`${card.title}-${index}`}
                className="hb-card flex h-[104px] w-[168px] shrink-0 flex-col rounded-[14px] bg-white p-2.5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[7px]"
                    style={{ background: card.tone, color: card.ink }}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span className="flex gap-0.5">
                    <span className="h-1.5 w-4 rounded-full" style={{ background: card.tone }} />
                    <span className="h-1.5 w-2.5 rounded-full bg-mist" />
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] font-semibold leading-4 text-ink">✓ {card.title}</p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-ink-muted">{card.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="hb-card mx-auto mt-1.5 max-w-[380px] rounded-[16px] bg-white px-3 py-1.5">
        <div className="flex items-center justify-between">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-ink">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
            AI & ENGINEERING WORKFLOWS
          </p>
          <p className="font-mono text-[10px] text-ink-muted">4 WORKFLOWS</p>
        </div>
        <div className="mt-1.5 space-y-1">
          {workflowRows.map((row, index) => (
            <div
              key={row.key}
              className={cn(
                "flex items-center justify-between rounded-[8px] px-1.5 py-[2px]",
                index === rowIndex ? "bg-mist" : "",
              )}
            >
              <span className="font-mono text-[11px] text-ink-secondary">{row.label}</span>
              <span
                className="status-soft rounded-full px-2 py-0.5 text-[10px] font-medium"
                style={{ background: row.pill.bg, color: row.pill.ink }}
              >
                {index === rowIndex ? "Active" : row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
