import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    n: "01",
    title: "Discover & Architect",
    copy: "Clarify the outcome, constraints, systems, and a target architecture before build work expands.",
  },
  {
    n: "02",
    title: "Design & Prototype",
    copy: "Shape flows, interfaces, and a clickable prototype so stakeholders align on the product.",
  },
  {
    n: "03",
    title: "Engineer & Automate",
    copy: "Build the software, integrations, and AI workflows with reviews, tests, and visible progress.",
  },
  {
    n: "04",
    title: "Deploy, Scale & Support",
    copy: "Release to production, document the system, and support growth or a clean handover.",
  },
];

export function Approach() {
  return (
    <section className="band-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our development approach"
          title="A clear path from intent to a system you can run."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <article key={step.n} className="rounded-[28px] border border-line bg-pearl p-5">
              <p className="font-mono text-sm tabular-nums text-electric">{step.n}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
