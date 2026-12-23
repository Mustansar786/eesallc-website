import { marqueeTechnologies } from "@/data/technologies";

export function TechMarquee() {
  const loop = [...marqueeTechnologies, ...marqueeTechnologies];
  return (
    <section className="border-y border-line bg-white/90 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          Technologies & Platforms We Build With
        </p>
      </div>
      <div className="relative mt-5 overflow-hidden">
        <div className="marquee-track flex w-max gap-3 px-4">
          {loop.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="rounded-full border border-electric/15 bg-pearl px-4 py-2 text-sm font-medium text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
