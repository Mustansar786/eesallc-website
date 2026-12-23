import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/pages/PageHero";
import { ServiceDiagram } from "@/components/pages/ServiceDiagram";
import { getServiceBySlug, services } from "@/data/services";
import { industries } from "@/data/industries";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createMetadata({
      title: "Service",
      description: "EESA service details.",
      path: `/services/${slug}/`,
    });
  }
  return createMetadata({
    title: `${service.title} in UAE`,
    description: `${service.summary} Delivered by EESA Information Technology LLC for UAE, GCC, and international clients.`,
    path: `/services/${service.slug}/`,
    keywords:
      service.slug === "enterprise-solutions"
        ? [
            "ERP CRM integration",
            "Microsoft Dynamics 365 integration",
            "Sage integration",
            "ERPNext integration",
            "Xero integration",
            "custom middleware integration platform",
            "UAE",
            "Dubai",
          ]
        : undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = industries.filter((industry) =>
    service.relatedIndustries.includes(industry.slug),
  );

  return (
    <>
      <PageHero
        eyebrow={`${service.letter} · Services`}
        title={service.title}
        description={service.hero}
        accent="#0b0b0c"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Capabilities</h2>
            <div className="mt-5 grid gap-3">
              {service.items.map((item) => (
                <article
                  key={item.slug}
                  id={item.slug}
                  className="tr-card scroll-mt-28 rounded-[22px] bg-white p-4"
                >
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <ServiceDiagram slug={service.slug} />
            <div className="tr-card rounded-[28px] bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">Architecture highlights</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {service.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="tr-card rounded-[28px] bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">Engagement models</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {service.engagement.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {service.slug === "enterprise-solutions" ? (
          <section className="tr-card mt-12 rounded-[22px] bg-white p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              ERP, CRM & Custom Connectivity
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">
              Integration services for supported ERP and CRM platforms
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
              EESA builds connectors and custom connectivity platforms around Microsoft Dynamics 365,
              Sage, ERPNext, and Xero, then links those systems to e-commerce, payment gateways, banks,
              e-invoicing, logistics, CRM and marketing tools, and analytics or BI.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Microsoft Dynamics 365", "Sage", "ERPNext", "Xero", "Custom Middleware API"].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-full border border-line bg-[#f3f4f6] px-3 py-1.5 text-sm text-ink-secondary"
                  >
                    {label}
                  </span>
                ),
              )}
            </div>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                "API hubs and webhooks for bi-directional ERP and CRM sync.",
                "Retry queues, reconciliation, and audit logs for failed or partial updates.",
                "Monitoring so finance and operations can see connector health.",
                "Custom middleware when packaged connectors cannot cover the workflow.",
              ].map((item) => (
                <li key={item} className="rounded-[12px] bg-mist px-4 py-3 text-sm leading-6 text-ink-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-ink">Related industries</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {related.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/#${industry.slug}`}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-secondary hover:text-ink"
              >
                {industry.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold text-ink">Service FAQ</h2>
          <Accordion items={service.faqs} />
        </div>

        <div className="mt-12 rounded-[22px] bg-obsidian p-8 text-white">
          <h2 className="text-2xl font-semibold">Discuss this service with EESA</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70">
            Share the outcome you need. We will help map scope, architecture, and a practical next step.
          </p>
          <Link
            href="/contact/"
            className="btn-white mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Let&apos;s Talk
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </Link>
        </div>
      </section>
    </>
  );
}
