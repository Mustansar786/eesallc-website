"use client";

import { EesaMark } from "@/components/brand/EesaLogo";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getExtra } from "@/i18n/extra";

export function ServiceDiagram({ slug }: { slug: string }) {
  const { locale } = usePreferences();
  const extra = getExtra(locale);
  const diagram = extra.diagrams[slug] ?? extra.diagrams["software-development"];

  return (
    <div className="rounded-[22px] bg-obsidian p-6 text-white">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">{diagram.title}</p>
      <div className="mt-6 flex flex-col items-center gap-4">
        <EesaMark className="h-10" variant="dark" />
        <div className="grid w-full gap-3 sm:grid-cols-4">
          {diagram.nodes.map((node, index) => (
            <div key={node} className="rounded-[12px] bg-white/8 px-3 py-4 text-center" style={{ background: "rgba(255,255,255,0.08)" }}>
              <p className="font-mono text-[10px] tabular-nums text-white/50">0{index + 1}</p>
              <p className="mt-1 text-sm font-medium">{node}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
