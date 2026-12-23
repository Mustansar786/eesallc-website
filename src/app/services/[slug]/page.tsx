import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/pages/PageHero";
import { ServiceDiagram } from "@/components/pages/ServiceDiagram";
import { getServiceBySlug, services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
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
  const palette = getPracticePalette(service.id);

  return (
    <>
      <PageHero
        eyebrow={`${service.letter} · Services`}
        title={service.title}
        description={service.hero}
        accent={palette.orb}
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
                  className="scroll-mt-28 rounded-2xl border border-line bg-white p-4"
                  style={{ borderTop: `3px solid ${palette.orb}` }}
                >
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <ServiceDiagram slug={service.slug} />
            <div className="rounded-[28px] border border-line bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">Architecture highlights</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {service.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] border border-line bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">Engagement models</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-secondary">
                {service.engagement.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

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

        <div
          className="mt-12 rounded-[28px] p-8 text-white"
          style={{ background: `linear-gradient(145deg, ${palette.from}, ${palette.to})` }}
        >
          <h2 className="text-2xl font-semibold">Discuss this service with EESA</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/70">
            Share the outcome you need. We will help map scope, architecture, and a practical next step.
          </p>
          <Link
            href="/contact/"
            className="btn-primary mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold text-white"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </section>
    </>
  );
}
