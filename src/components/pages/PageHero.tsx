type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#e4e4e8] bg-[#f3f4f6]">
      <div className="dot-grid absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium text-ink-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-[clamp(36px,5vw,56px)] font-medium tracking-[-0.04em] text-ink">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-[1.6] text-ink-secondary">
          {description}
        </p>
      </div>
    </section>
  );
}
