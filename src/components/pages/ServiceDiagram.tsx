import { EesaMark } from "@/components/brand/EesaLogo";
import { getPracticePalette } from "@/data/palette";

const diagrams: Record<string, { title: string; nodes: string[] }> = {
  "software-development": {
    title: "Product delivery loop",
    nodes: ["Discover", "Design", "Build", "Release"],
  },
  "ai-automation": {
    title: "Grounded AI loop",
    nodes: ["Retrieve", "Reason", "Act", "Review"],
  },
  "cloud-devops": {
    title: "Cloud operating loop",
    nodes: ["Architect", "Provision", "Deploy", "Observe"],
  },
  "ui-ux-product-engineering": {
    title: "Product craft loop",
    nodes: ["Research", "Prototype", "Engineer", "Optimise"],
  },
  "enterprise-solutions": {
    title: "Enterprise integration loop",
    nodes: ["Map", "Model", "Integrate", "Operate"],
  },
  "dedicated-development": {
    title: "Squad operating loop",
    nodes: ["Align", "Embed", "Deliver", "Transfer"],
  },
};

export function ServiceDiagram({ slug }: { slug: string }) {
  const diagram = diagrams[slug] ?? diagrams["software-development"];
  const palette = getPracticePalette(slug);

  return (
    <div
      className="rounded-[28px] border border-white/10 p-6 text-white"
      style={{ background: `linear-gradient(145deg, ${palette.from}, ${palette.to})` }}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: palette.orb }}>
        {diagram.title}
      </p>
      <div className="mt-6 flex flex-col items-center gap-4">
        <EesaMark className="h-10" />
        <div className="grid w-full gap-3 sm:grid-cols-4">
          {diagram.nodes.map((node, index) => (
            <div key={node} className="rounded-2xl px-3 py-4 text-center" style={{ background: "rgba(255,255,255,0.1)" }}>
              <p className="font-mono text-[10px] tabular-nums" style={{ color: palette.chip }}>
                0{index + 1}
              </p>
              <p className="mt-1 text-sm font-medium">{node}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
