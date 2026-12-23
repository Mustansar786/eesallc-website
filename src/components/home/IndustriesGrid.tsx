import Link from "next/link";
import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";

const accents = ["#2D62FF", "#8B5CF6", "#06B6D4", "#EC4899", "#10B981", "#D4A853", "#4F46E5", "#0EA5E9"];

export function IndustriesGrid() {
  return (
    <section className="band-ivory py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Domain context without generic templates."
          description="We adapt architecture and delivery to the operating realities of each sector."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const accent = accents[index % accents.length];
            return (
              <Link
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                className="group relative overflow-hidden rounded-[24px] border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(45,98,255,0.1)]"
              >
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
                <span
                  className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition group-hover:opacity-70"
                  style={{ background: accent }}
                />
                <h3 className="font-semibold tracking-[-0.02em] text-ink">{industry.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{industry.summary}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
