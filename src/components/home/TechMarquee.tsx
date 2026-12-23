import { marqueeTechnologies } from "@/data/technologies";

export function TechMarquee() {
  const loop = [...marqueeTechnologies, ...marqueeTechnologies];
  return (
    <section className="border-y border-line bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Technologies & Platforms
        </p>
      </div>
      <div className="relative mt-5 overflow-hidden">
        <div className="marquee-track flex w-max gap-8 px-4">
          {loop.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="text-[15px] font-semibold tracking-[-0.02em] text-ink/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
