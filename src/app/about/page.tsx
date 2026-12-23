import { PageHero } from "@/components/pages/PageHero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About EESA Information Technology LLC",
  description:
    "Learn how EESA Information Technology LLC approaches software engineering, AI, cloud, and enterprise delivery for organisations in the UAE, GCC, and international markets.",
  path: "/about/",
});

const principles = [
  {
    title: "Architecture before ornament",
    copy: "We start with the operating model, data, and constraints. Visual polish follows a structure that can survive production.",
  },
  {
    title: "Honest scope",
    copy: "We would rather define a smaller first release than hide uncertainty behind optimistic language.",
  },
  {
    title: "Systems people can own",
    copy: "Documentation, access, and maintainable code are part of delivery, not an afterthought.",
  },
  {
    title: "Regional and international fluency",
    copy: "We work with UAE and GCC organisations and with international clients who need a capable technology partner in this market.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="EESA Information Technology LLC engineers software for businesses that need it to last."
        description="We are a technology partner for custom software, AI automation, cloud platforms, and enterprise systems. Our work is measured by clarity, reliability, and whether the client can operate what we deliver."
      />
      <section className="band-white mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[28px] border border-line bg-white p-6">
            <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#2D62FF,#0EA5E9)]" />
            <h2 className="text-2xl font-semibold text-ink">What we stand for</h2>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">
              EESA exists to turn operational intent into working systems: products, platforms,
              automations, and enterprise tools. We combine senior engineering judgement with
              practical delivery, and we stay close to the business outcome rather than treating
              technology as an isolated exercise.
            </p>
          </article>
          <article className="relative overflow-hidden rounded-[28px] border border-line bg-white p-6">
            <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8B5CF6,#00D4B8)]" />
            <h2 className="text-2xl font-semibold text-ink">How we work</h2>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">
              Engagements typically move through discovery, architecture, design, engineering, and
              deployment. Depending on the need, we deliver a scoped project, embed a dedicated
              team, or support a longer transformation programme. Communication stays direct, and
              progress stays visible.
            </p>
          </article>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {principles.map((item) => (
            <article key={item.title} className="rounded-[24px] border border-line bg-pearl p-5">
              <h3 className="font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
