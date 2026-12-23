import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { services } from "@/data/services";
import { getPracticePalette } from "@/data/palette";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software, AI, Cloud & Enterprise Services",
  description:
    "Explore EESA services: custom software development, AI automation solutions, cloud and DevOps, UI/UX product engineering, enterprise software, and dedicated development teams in the UAE and GCC.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="A complete engineering catalogue, organised for real projects."
        description="Six practices covering software, AI, cloud, product design, enterprise systems, and dedicated teams. Every capability below is delivered as professional engineering work, not a slide-deck promise."
      />
      <section className="band-pearl mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {services.map((service) => {
            const palette = getPracticePalette(service.id);
            return (
              <article
                key={service.slug}
                className="relative overflow-hidden rounded-[28px] border border-line bg-white p-6"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${palette.orb}, ${palette.to})` }}
                />
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p
                      className="inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ background: palette.chip, color: palette.ink }}
                    >
                      {service.letter} · {service.shortTitle}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink">{service.title}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-ink-secondary">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="btn-primary inline-flex shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-white"
                  >
                    View service
                  </Link>
                </div>
                <details className="mt-5 rounded-2xl bg-pearl p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-ink">
                    Capabilities
                  </summary>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/services/${service.slug}/#${item.slug}`}
                        className="rounded-xl bg-white px-3 py-2 text-sm text-ink-secondary hover:text-ink"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
