import { PageHero } from "@/components/pages/PageHero";
import { industries } from "@/data/industries";
import { createMetadata } from "@/lib/seo";

const accents = ["#2D62FF", "#8B5CF6", "#06B6D4", "#EC4899", "#10B981", "#D4A853", "#4F46E5", "#0EA5E9"];

export const metadata = createMetadata({
  title: "Industries We Serve in UAE & GCC",
  description:
    "EESA builds software, AI, and enterprise systems for real estate, healthcare, retail, financial services, logistics, hospitality, professional services, and technology companies.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector context for software that has to work on Monday morning."
        description="We do not invent case studies. We do design systems around the operational pressures each industry actually faces."
      />
      <section className="band-pearl mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {industries.map((industry, index) => {
            const accent = accents[index % accents.length];
            return (
              <article
                key={industry.slug}
                id={industry.slug}
                className="relative scroll-mt-28 overflow-hidden rounded-[28px] border border-line bg-white p-6"
              >
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{industry.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-secondary">
                  {industry.summary}
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-pearl p-4">
                    <p className="text-sm font-semibold text-ink">Typical pressures</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-secondary">
                      {industry.challenges.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl p-4" style={{ background: `${accent}14` }}>
                    <p className="text-sm font-semibold text-ink">How EESA helps</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-secondary">
                      {industry.howWeHelp.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
