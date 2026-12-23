import Link from "next/link";
import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Industries we serve"
        title="Domain context without generic templates."
        description="We adapt architecture and delivery to the operating realities of each sector."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry) => (
          <Link
            key={industry.slug}
            href={`/industries/#${industry.slug}`}
            className="rounded-[24px] border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-mint-border"
          >
            <h3 className="font-semibold text-ink">{industry.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">{industry.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
