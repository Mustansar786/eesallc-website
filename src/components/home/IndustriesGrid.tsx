import Link from "next/link";
import { industries } from "@/data/industries";
import { industryTints } from "@/data/palette";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesGrid() {
  return (
    <section id="industries" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Domain context without generic templates."
          description="We adapt architecture and delivery to the operating realities of each sector."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const tint = industryTints[index % industryTints.length];
            return (
              <Link
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                className="rounded-[22px] border border-line bg-white p-5 transition hover:bg-mist"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-[12px] font-semibold"
                  style={{ background: tint.bg, color: tint.ink }}
                >
                  {industry.title.slice(0, 1)}
                </span>
                <h3 className="mt-3 font-semibold tracking-[-0.02em] text-ink">{industry.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{industry.summary}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
