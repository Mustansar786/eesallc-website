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
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px] font-medium",
            invert
              ? "border-white/15 bg-white/5 text-white/80"
              : "border-line bg-white text-ink-secondary",
          )}
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading text-[clamp(30px,3.6vw,54px)] font-medium leading-[1.05] tracking-[-0.035em]",
          invert ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-[17px] leading-[1.5]",
            invert ? "text-white/70" : "text-ink-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
