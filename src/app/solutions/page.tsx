import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { solutions } from "@/data/solutions";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Digital Transformation & Enterprise Software Solutions",
  description:
    "Outcome-focused solutions from EESA: AI-powered business solutions, enterprise software, SaaS platforms, custom ERP and CRM, Microsoft Dynamics 365 integration, Sage integration, ERPNext integration, Xero integration, workflow automation, cloud platforms, and digital transformation services.",
  path: "/solutions/",
  keywords: [
    "custom ERP CRM",
    "Microsoft Dynamics 365 integration",
    "Sage integration",
    "ERPNext integration",
    "Xero integration",
    "ERP CRM integration",
    "custom middleware integration platform",
    "UAE",
    "Dubai",
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Start from the business outcome, then choose the system."
        description="These solution paths combine software, AI, cloud, and enterprise engineering around the result your organisation needs."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {solutions.map((solution) => (
            <article
              key={solution.slug}
              id={solution.slug}
              className="tr-card scroll-mt-28 rounded-[22px] bg-white p-6"
            >
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{solution.title}</h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
                {solution.summary}
              </p>
              {solution.slug === "custom-erp-crm" || solution.slug === "enterprise-software" ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Microsoft Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map(
                    (label) => (
                      <span
                        key={label}
                        className="rounded-full border border-line bg-[#f3f4f6] px-3 py-1.5 text-xs font-medium text-ink-secondary"
                      >
                        {label}
                      </span>
                    ),
                  )}
                </div>
              ) : null}
              <ul className="mt-4 grid gap-2 md:grid-cols-3">
                {solution.outcomes.map((outcome) => (
                  <li key={outcome} className="rounded-[12px] bg-mist px-4 py-3 text-sm text-ink-secondary">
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
          ))}
        </div>
      </section>
    </>
  );
}
