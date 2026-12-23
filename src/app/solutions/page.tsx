import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { solutions } from "@/data/solutions";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const accents = ["#2D62FF", "#8B5CF6", "#06B6D4", "#EC4899", "#10B981", "#D4A853", "#4F46E5"];

export const metadata = createMetadata({
  title: "Digital Transformation & Enterprise Software Solutions",
  description:
    "Outcome-focused solutions from EESA: AI-powered business solutions, enterprise software, SaaS platforms, custom ERP and CRM, workflow automation, cloud platforms, and digital transformation services.",
  path: "/solutions/",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Start from the business outcome, then choose the system."
        description="These solution paths combine software, AI, cloud, and enterprise engineering around the result your organisation needs."
      />
      <section className="band-ivory mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {solutions.map((solution, index) => {
            const accent = accents[index % accents.length];
            return (
              <article
                key={solution.slug}
                id={solution.slug}
                className="group relative scroll-mt-28 overflow-hidden rounded-[28px] border border-line bg-white p-6 transition hover:shadow-[0_16px_36px_rgba(45,98,255,0.1)]"
              >
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition group-hover:opacity-60"
                  style={{ background: accent }}
                />
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{solution.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-secondary">
                  {solution.summary}
                </p>
                <ul className="mt-4 grid gap-2 md:grid-cols-3">
                  {solution.outcomes.map((outcome) => (
                    <li key={outcome} className="rounded-2xl bg-pearl px-4 py-3 text-sm text-ink-secondary">
                      {outcome}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {solution.relatedServices.map((slug) => (
                    <Link
                      key={slug}
                      href={`/services/${slug}/`}
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                    >
                      {getServiceBySlug(slug)?.shortTitle ?? "Related service"}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
