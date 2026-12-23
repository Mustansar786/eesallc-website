"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoVariant = "light" | "dark" | "icon";

type EesaLogoProps = {
  variant?: LogoVariant;
  className?: string;
  markClassName?: string;
  title?: string;
};

function EesaMark({
  className,
  title,
  variant = "light",
}: {
  className?: string;
  title?: string;
  variant?: LogoVariant;
}) {
  const uid = useId().replace(/:/g, "");
  const leftClip = `eesa-left-${uid}`;
  const leftFill = variant === "dark" ? "#FFFFFF" : "#0B0B0C";
  const rightFill = "#E3261B";
  const overlapFill = variant === "dark" ? "#F4F4F6" : "#161618";

  return (
    <svg
      viewBox="0 0 118 72"
      className={cn("h-8 w-auto shrink-0", className)}
      role="img"
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <clipPath id={leftClip}>
          <rect x="0" y="0" width="72" height="72" rx="14.5" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width="72" height="72" rx="14.5" fill={leftFill} />
      <rect x="46" y="0" width="72" height="72" rx="14.5" fill={rightFill} />
      <g clipPath={`url(#${leftClip})`}>
        <rect x="46" y="0" width="72" height="72" rx="14.5" fill={overlapFill} />
      </g>
    </svg>
  );
}

export function EesaLogo({
  variant = "light",
  className,
  markClassName,
  title = "EESA",
}: EesaLogoProps) {
  if (variant === "icon") {
    return <EesaMark className={cn("h-9", className)} title={title} variant="light" />;
  }

  const word = variant === "dark" ? "#FFFFFF" : "#0B0B0C";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <EesaMark className={cn("h-8", markClassName)} variant={variant} />
      <span
        className="relative font-heading text-[1.35rem] font-bold leading-none tracking-[-0.04em]"
        style={{ color: word }}
      >
        EESA
        <span className="absolute -right-1.5 top-0 h-1.5 w-1.5 rounded-full bg-[#E3261B]" />
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}

export { EesaMark };
