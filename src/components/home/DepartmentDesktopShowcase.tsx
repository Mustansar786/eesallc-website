"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bot,
  Check,
  Cloud,
  Code2,
  FileCheck,
  Layers,
  Palette,
  Receipt,
  TestTube2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";
import { cn } from "@/lib/utils";

type TabId =
  | "software"
  | "ai"
  | "cloud"
  | "design"
  | "erp"
  | "einvoice"
  | "qa"
  | "consulting";

type Tab = {
  id: TabId;
  label: string;
  title: string;
  subtitle: string;
  app: string;
  live: string;
  icon: LucideIcon;
  tone: string;
  ink: string;
  role: string;
  decision: string;
  approval: string;
};

const tabs: Tab[] = [
  {
    id: "software",
    label: "Software Dev",
    title: "Software Dev",
    subtitle: "Engineers & AI ship production code",
    app: "Editor",
    live: "EESA agent · Active",
    icon: Code2,
    tone: "var(--tint-build-bg)",
    ink: "var(--tint-build-fg)",
    role: "SE",
    decision: "Human decision · Senior engineer",
    approval: "Approved the pull request",
  },
  {
    id: "ai",
    label: "AI & Agents",
    title: "AI & Agents",
    subtitle: "Grounded agents with human review",
    app: "Agent Studio",
    live: "AI at work",
    icon: Bot,
    tone: "var(--tint-create-bg)",
    ink: "var(--tint-create-fg)",
    role: "AI",
    decision: "Human decision · AI lead",
    approval: "Approved the grounded reply",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    title: "Cloud & DevOps",
    subtitle: "Pipelines, regions, and handover",
    app: "Cluster",
    live: "EESA agent · Active",
    icon: Cloud,
    tone: "var(--tint-grow-bg)",
    ink: "var(--tint-grow-fg)",
    role: "CL",
    decision: "Human decision · Cloud engineer",
    approval: "Approved the production release",
  },
  {
    id: "design",
    label: "UI/UX Design",
    title: "UI/UX Design",
    subtitle: "Interfaces, tokens, and product craft",
    app: "Canvas",
    live: "AI at work",
    icon: Palette,
    tone: "var(--tint-create-bg)",
    ink: "var(--tint-create-fg)",
    role: "UX",
    decision: "Human decision · Product designer",
    approval: "Approved the component system",
  },
  {
    id: "erp",
    label: "Enterprise / ERP",
    title: "Enterprise / ERP",
    subtitle: "Orders, ledgers, and operating systems",
    app: "ERP Hub",
    live: "EESA agent · Active",
    icon: Layers,
    tone: "var(--tint-run-bg)",
    ink: "var(--tint-run-fg)",
    role: "ER",
    decision: "Human decision · Finance lead",
    approval: "Approved the commercial order",
  },
  {
    id: "einvoice",
    label: "E-Invoicing",
    title: "E-Invoicing",
    subtitle: "Validate, sign, and submit invoices",
    app: "E-Invoice",
    live: "AI at work",
    icon: Receipt,
    tone: "var(--tint-run-bg)",
    ink: "var(--tint-run-fg)",
    role: "ER",
    decision: "Human decision · Finance lead",
    approval: "Approved the cleared invoice",
  },
  {
    id: "qa",
    label: "QA & Testing",
    title: "QA & Testing",
    subtitle: "Automated checks before release",
    app: "Test Suite",
    live: "EESA agent · Active",
    icon: TestTube2,
    tone: "var(--tint-build-bg)",
    ink: "var(--tint-build-fg)",
    role: "SE",
    decision: "Human decision · Senior engineer",
    approval: "Approved the passing suite",
  },
  {
    id: "consulting",
    label: "Consulting",
    title: "Consulting",
    subtitle: "Architecture, roadmap, and delivery",
    app: "Roadmap",
    live: "AI at work",
    icon: Users,
    tone: "var(--tint-grow-bg)",
    ink: "var(--tint-grow-fg)",
    role: "SE",
    decision: "Human decision · Principal consultant",
    approval: "Approved the delivery roadmap",
  },
];

const dockIcons = tabs.map((tab) => ({ id: tab.id, icon: tab.icon, tone: tab.tone, ink: tab.ink }));

const codeLines = [
  { n: 1, text: "import { createOrder } from '@/lib/orders';" },
  { n: 2, text: "" },
  { n: 3, text: "export async function checkout(cart) {" },
  { n: 4, text: "  const total = cart.items.reduce((s, i) => s + i.price, 0)" },
  { n: 5, text: "  const order = await createOrder({ total, currency: 'AED' })" },
  { n: 6, text: "  if (!order.ok) throw new Error('Order failed')" },
  { n: 7, text: "  return { id: order.id, status: 'paid' }" },
  { n: 8, text: "}" },
];

export function DepartmentDesktopShowcase() {
  const { locale, messages } = usePreferences();
  const extra = getExtra(locale);
  const localizedTabs = useMemo(
    () =>
      tabs.map((tab) => ({
        ...tab,
        ...messages.showcase.tabs[tab.id],
      })),
    [messages],
  );
  const [active, setActive] = useState<TabId>("software");
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const current = localizedTabs.find((tab) => tab.id === active) ?? localizedTabs[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      setActive((value) => {
        const index = tabs.findIndex((tab) => tab.id === value);
        return tabs[(index + 1) % tabs.length].id;
      });
      setProgressKey((value) => value + 1);
    }, 7000);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  const selectTab = (id: TabId) => {
    setActive(id);
    setPaused(true);
    setProgressKey((value) => value + 1);
  };

  return (
    <section id="team" className="bg-[#f3f4f6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={messages.showcase.eyebrow}
          title={messages.showcase.title}
          description={messages.showcase.description}
        />

        <div
          className="mt-8 overflow-x-auto pb-1"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="inline-flex min-w-full items-center gap-1.5 rounded-full bg-[#ededf0] p-1.5 sm:min-w-0">
            {localizedTabs.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={cn(
                    "relative inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium transition",
                    selected
                      ? "bg-white text-ink shadow-[0_2px_8px_-4px_#0f0f1940]"
                      : "text-ink-secondary hover:text-ink",
                  )}
                >
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[7px]"
                    style={{ background: tab.tone, color: tab.ink }}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                  {tab.label}
                  {selected ? (
                    <span
                      key={progressKey}
                      className={cn(
                        "so-tab-bar absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-obsidian/70",
                        paused && "so-tab-bar-paused",
                      )}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div id="team-showcase" className="tr-card mt-5 rounded-[22px] bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-[11px]"
                style={{ background: current.tone, color: current.ink }}
              >
                <current.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-[16px] font-semibold text-ink">{current.title}</p>
                <p className="text-[13px] text-ink-secondary">{current.subtitle}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {localizedTabs.slice(0, 6).map((tab) => (
                <span
                  key={tab.id}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-mist"
                  style={{ color: tab.ink }}
                >
                  <tab.icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              ))}
              <span className="rounded-full bg-obsidian px-3 py-1.5 text-[12px] font-semibold text-white">
                {extra.anyStack}
              </span>
            </div>
          </div>

          <div className="relative mt-4 min-h-[380px] overflow-hidden rounded-[16px] bg-[radial-gradient(circle_at_20%_0%,#23283a,transparent_42%),linear-gradient(180deg,#181c28,#0d0f15)] sm:min-h-[430px]">
            <div className="flex h-[26px] items-center justify-between bg-[rgba(20,21,26,.85)] px-3 text-[11px] text-white/80 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-white">{current.app}</span>
                <span className="hidden gap-2 sm:flex">
                  <span>File</span>
                  <span>Edit</span>
                  <span>View</span>
                  <span>Window</span>
                  <span>Help</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  {current.live}
                </span>
                <span className="hidden h-2 w-4 rounded-[2px] border border-white/50 sm:inline-block" />
                <span>9:41</span>
              </div>
            </div>

            <div key={current.id} className="dk-win relative px-3 pb-16 pt-4 sm:px-5">
              <Scene id={current.id} />
              <span className="dk-cursor pointer-events-none absolute left-[58%] top-[42%] h-4 w-4">
                <svg viewBox="0 0 16 16" className="h-4 w-4 drop-shadow">
                  <path d="M2 1.5 L13 8.2 L8.2 9.1 L6.4 14.2 Z" fill="#fff" stroke="#0b0b0c" strokeWidth="0.8" />
                </svg>
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-3 flex justify-center">
              <div className="flex items-end gap-1.5 rounded-[14px] border border-white/12 bg-white/8 px-1.5 py-1.5 backdrop-blur-[10px]">
                {dockIcons.map((item) => {
                  const Icon = item.icon;
                  const selected = item.id === active;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className="relative flex flex-col items-center"
                      aria-label={`Open ${item.id}`}
                    >
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[9px]"
                        style={{ background: item.tone, color: item.ink }}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      {selected ? <span className="mt-0.5 h-1 w-1 rounded-full bg-white" /> : <span className="mt-0.5 h-1 w-1" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-[14px] border border-[#e6e6ea] bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-mist text-[12px] font-semibold text-ink">
                {current.role}
              </span>
              <div>
                <p className="text-[12px] text-ink-muted">{current.decision}</p>
                <p className="text-[14px] font-medium text-ink">{current.approval}</p>
              </div>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tint-grow-bg)] text-[var(--tint-grow-fg)]">
              <Check className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Scene({ id }: { id: TabId }) {
  if (id === "software") return <SoftwareScene />;
  if (id === "ai") return <AiScene />;
  if (id === "cloud") return <CloudScene />;
  if (id === "design") return <DesignScene />;
  if (id === "erp") return <ErpScene />;
  if (id === "einvoice") return <InvoiceScene />;
  if (id === "qa") return <QaScene />;
  return <ConsultingScene />;
}

function SoftwareScene() {
  const [activeLine, setActiveLine] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveLine((value) => (value + 1) % codeLines.length);
    }, 700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[12px] bg-[#11131a] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[11px] text-white/60">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span>checkout/order.ts</span>
        <span>Editor</span>
      </div>
      <div className="grid min-h-[250px] grid-cols-[110px_minmax(0,1fr)]">
        <aside className="border-r border-white/10 px-3 py-3 font-mono text-[11px] text-white/45">
          <p>app/</p>
          <p className="pl-2">checkout/</p>
          <p className="pl-4 text-white">order.ts</p>
          <p className="pl-4">cart.tsx</p>
          <p>tests/</p>
        </aside>
        <div className="px-3 py-3 font-mono text-[12px] leading-6">
          {codeLines.map((line, index) => (
            <p
              key={line.n}
              className={cn("flex gap-3 rounded-[4px] px-1", index === activeLine ? "bg-white/8" : "")}
            >
              <span className="w-4 text-white/30">{line.n}</span>
              <span className={line.text.includes("import") || line.text.includes("export") ? "text-[#c4b5fd]" : line.text.includes("const") ? "text-[#93c5fd]" : "text-[#d6d7dc]"}>
                {line.text || " "}
              </span>
            </p>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-3 py-2 font-mono text-[11px]">
        <span>
          $ npm test <span className="text-[#86efac]">PASS checkout · 24 tests</span>
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5">PR #128</span>
      </div>
      <div className="absolute bottom-12 left-4 rounded-[12px] bg-white px-3 py-2 text-ink shadow-lg">
        <p className="text-[11px] text-ink-muted">Automated workflow</p>
        <p className="text-[13px] font-semibold">Spec from your brief</p>
      </div>
    </div>
  );
}

function AiScene() {
  const nodes = ["Prompt", "RAG Index", "Policy Check", "Draft Reply"];
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % nodes.length), 1400);
    return () => window.clearInterval(id);
  }, [nodes.length]);

  return (
    <div className="rounded-[12px] border border-white/10 bg-[#12141c] p-4 text-white">
      <div className="flex items-center justify-between text-[12px] text-white/60">
        <span>Agent workflow</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono">184 tok · 420ms</span>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        {nodes.map((node, index) => (
          <div
            key={node}
            className={cn(
              "rounded-[12px] border px-3 py-4 text-center text-[13px]",
              index === step ? "border-[#c4b5fd] bg-[#5b43b5]/30" : "border-white/10 bg-white/5",
            )}
          >
            {node}
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-1.5 font-mono text-[12px] text-white/70">
        <p>tool.search_policies · 3 passages</p>
        <p>tool.check_access · allowed</p>
        <p className="text-[#c4b5fd]">draft.reply · streaming…</p>
      </div>
    </div>
  );
}

function CloudScene() {
  const stages = ["Lint", "Build", "Container", "Route 53", "Amplify"];
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % (stages.length + 1)), 900);
    return () => window.clearInterval(id);
  }, [stages.length]);

  return (
    <div className="rounded-[12px] border border-white/10 bg-[#10151a] p-4 text-white">
      <div className="flex items-center justify-between text-[12px]">
        <span>Deployment board</span>
        <span className="rounded-full bg-[#dff3e6] px-2 py-0.5 text-[#22744a]">ap-southeast-1</span>
      </div>
      <div className="mt-4 space-y-2">
        {stages.map((stage, index) => (
          <div key={stage} className="flex items-center justify-between rounded-[10px] bg-white/5 px-3 py-2 text-[13px]">
            <span>{stage}</span>
            <span className={index < step ? "text-[#86efac]" : "text-white/35"}>
              {index < step ? "✓" : "·"}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-[#22744a] transition-all" style={{ width: `${Math.min(step, stages.length) * 20}%` }} />
      </div>
    </div>
  );
}

function DesignScene() {
  return (
    <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[12px] bg-white p-4 text-ink">
        <p className="text-[12px] text-ink-muted">Artboard · Dashboard shell</p>
        <div className="mt-3 rounded-[12px] border border-dashed border-line p-3">
          <div className="h-8 rounded-[8px] bg-mist" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-16 rounded-[8px] bg-[#e3ecff]" />
            <div className="h-16 rounded-[8px] bg-[#dff3e6]" />
            <div className="h-16 rounded-[8px] bg-[#ece6ff]" />
          </div>
        </div>
      </div>
      <div className="rounded-[12px] border border-white/10 bg-[#161820] p-4 text-white">
        <p className="text-[12px] text-white/60">Inspector</p>
        <div className="mt-3 flex gap-2">
          {["#0b0b0c", "#e3261b", "#e3ecff", "#dff3e6"].map((color) => (
            <span key={color} className="h-7 w-7 rounded-full border border-white/20" style={{ background: color }} />
          ))}
        </div>
        <p className="mt-4 text-[12px] text-white/70">Radius 12 · Type Inter Tight</p>
      </div>
    </div>
  );
}

function ErpScene() {
  return (
    <div className="grid gap-3 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="rounded-[12px] bg-white p-4 text-ink">
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-semibold">Commercial order</p>
          <span className="rounded-full bg-[#dff3e6] px-2 py-0.5 text-[11px] font-medium text-[#22744a]">Synced</span>
        </div>
        <p className="mt-1 text-[12px] text-ink-muted">Illustrative multi-entity purchase order</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-line bg-[#f3f4f6] px-2 py-0.5 text-[10px] font-medium text-ink-secondary"
            >
              {label}
            </span>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 rounded-full bg-mist" />
          <div className="h-2 w-5/6 rounded-full bg-mist" />
          <div className="h-2 w-2/3 rounded-full bg-mist" />
        </div>
        <div className="mt-8 flex items-end justify-between">
          <svg viewBox="0 0 220 48" className="h-11 w-44">
            <path
              className="sig-stroke"
              d="M8 34 C 14 18, 22 10, 20 26 C 18 36, 28 20, 34 16 C 42 12, 38 30, 46 32 C 56 34, 58 14, 68 18 C 78 22, 74 34, 84 30 C 96 26, 98 12, 110 16 C 122 20, 118 32, 130 28 C 144 24, 150 14, 164 20 C 176 25, 184 18, 198 22 C 206 24, 210 18, 214 16"
              fill="none"
              stroke="#1d3169"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[12px] font-medium text-[#22744a]">Signed</span>
        </div>
      </div>
      <div className="space-y-2">
        {[
          ["Queued by EESA agent", "09:10"],
          ["Validated schema", "09:12"],
          ["Posted to ERP", "09:15"],
        ].map(([label, time]) => (
          <div key={label} className="rounded-[12px] bg-white/90 px-3 py-2 text-ink">
            <p className="text-[12px] font-medium">{label}</p>
            <p className="font-mono text-[11px] text-ink-muted">{time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InvoiceScene() {
  const steps = ["Validate", "Sign", "Submit"];
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % 3), 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-xl rounded-[12px] bg-white p-4 text-ink">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[14px] font-semibold">Tax invoice preview</p>
          <p className="text-[12px] text-ink-muted">INV-2048 · illustrative sample</p>
        </div>
        <span className="rounded-full bg-[#dff3e6] px-2 py-0.5 text-[11px] font-medium text-[#22744a]">Cleared</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map((label) => (
          <span
            key={label}
            className="rounded-full border border-line bg-[#f3f4f6] px-2 py-0.5 text-[10px] font-medium text-ink-secondary"
          >
            {label}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[72px_minmax(0,1fr)] gap-3">
        <div className="flex h-[72px] items-center justify-center rounded-[8px] border border-dashed border-line text-[10px] text-ink-muted">
          QR
        </div>
        <div className="space-y-2 text-[12px] text-ink-secondary">
          <p>Net amount · AED 12,400</p>
          <p>VAT 5% · AED 620</p>
          <p className="font-semibold text-ink">Total · AED 13,020</p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {steps.map((item, index) => (
          <span
            key={item}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium",
              index <= step ? "bg-[#e3ecff] text-[#2f4fa8]" : "bg-mist text-ink-muted",
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function QaScene() {
  const specs = ["auth.spec.ts", "api.spec.ts", "checkout.spec.ts"];
  const [count, setCount] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setCount((value) => (value >= specs.length ? 1 : value + 1)), 1100);
    return () => window.clearInterval(id);
  }, [specs.length]);

  return (
    <div className="rounded-[12px] border border-white/10 bg-[#101218] p-4 text-white">
      <div className="flex items-center justify-between">
        <p className="text-[13px]">Automated test runner</p>
        <span className="rounded-full bg-[#dff3e6] px-2 py-0.5 text-[11px] font-medium text-[#22744a]">100% passing</span>
      </div>
      <div className="mt-4 space-y-2 font-mono text-[12px]">
        {specs.slice(0, count).map((spec) => (
          <p key={spec} className="flex items-center gap-2">
            <FileCheck className="h-3.5 w-3.5 text-[#86efac]" />
            {spec} · passed
          </p>
        ))}
      </div>
    </div>
  );
}

function ConsultingScene() {
  const lanes = useMemo(() => ["Discovery", "Architecture", "Delivery", "Scale"], []);
  return (
    <div className="rounded-[12px] bg-white p-4 text-ink">
      <p className="text-[14px] font-semibold">Architecture roadmap</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        {lanes.map((lane, index) => (
          <div key={lane} className="dk-lane rounded-[12px] bg-mist p-3" style={{ animationDelay: `${index * 120}ms` }}>
            <p className="text-[12px] font-semibold">{lane}</p>
            <div className="mt-2 h-2 rounded-full bg-white" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-white" />
          </div>
        ))}
      </div>
    </div>
  );
}
