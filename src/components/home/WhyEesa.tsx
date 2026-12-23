import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Senior-Led Architecture",
    copy: "Technical direction stays with experienced engineers, so early decisions do not become expensive rewrites.",
  },
  {
    title: "Built for Scale & Security",
    copy: "Access control, environments, and data boundaries are designed with production use in mind.",
  },
  {
    title: "AI-Native Execution",
    copy: "We use AI where it improves delivery and operations, with evaluation and human oversight.",
  },
  {
    title: "Transparent Delivery",
    copy: "Scope, progress, and risks stay visible. You always know what is being built and why.",
  },
  {
    title: "UAE / GCC Market Understanding",
    copy: "We work with regional operating realities while remaining comfortable with international stakeholders.",
  },
  {
    title: "Long-Term Ownership",
    copy: "Documentation, handover, and maintainable code matter as much as the first release.",
  },
];

export function WhyEesa() {
  return (
    <section className="band-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why choose EESA"
          title="Engineering principles we are willing to be measured by."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article key={reason.title} className="rounded-[24px] border border-line bg-pearl p-5">
              <h3 className="font-semibold text-ink">{reason.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{reason.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
