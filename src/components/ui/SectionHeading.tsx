import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em]",
            invert
              ? "border-white/15 bg-white/5 text-cyan"
              : "border-electric/20 bg-white/80 text-electric",
          )}
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-teal" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold tracking-[-0.03em] sm:text-4xl",
          invert ? "text-offwhite" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-7 sm:text-lg",
            invert ? "text-white/70" : "text-ink-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
