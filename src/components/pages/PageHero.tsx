type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
};

export function PageHero({ eyebrow, title, description, accent = "#2D62FF" }: PageHeroProps) {
  return (
    <section className="ambient-hero relative overflow-hidden border-b border-line">
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full blur-3xl"
        style={{ background: `${accent}33` }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <p
          className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em]"
          style={{ borderColor: `${accent}40`, color: accent }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-secondary sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
