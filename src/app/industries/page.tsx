import { PageHero } from "@/components/pages/PageHero";
import { industries } from "@/data/industries";
import { industryIcons } from "@/data/industryIcons";
import { industryTints } from "@/data/palette";
import { createMetadata } from "@/lib/seo";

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
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5">
          {industries.map((industry, index) => {
            const tint = industryTints[index % industryTints.length];
            const Icon = industryIcons[industry.slug];
            return (
              <article
                key={industry.slug}
                id={industry.slug}
                className="scroll-mt-28 rounded-[22px] border border-line bg-white p-6"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[11px]"
                  style={{ background: tint.bg, color: tint.ink }}
                >
                  {Icon ? <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} /> : null}
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">{industry.title}</h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-secondary">
                  {industry.summary}
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[12px] bg-mist p-4">
                    <p className="text-sm font-semibold text-ink">Typical pressures</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-secondary">
                      {industry.challenges.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[12px] p-4" style={{ background: tint.bg }}>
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
