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

function EesaMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const leftClip = `eesa-left-${uid}`;
  const rightClip = `eesa-right-${uid}`;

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
        <clipPath id={rightClip}>
          <rect x="46" y="0" width="72" height="72" rx="14.5" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width="72" height="72" rx="14.5" fill="#032947" />
      <rect x="46" y="0" width="72" height="72" rx="14.5" fill="#3BB5A0" />
      <g clipPath={`url(#${leftClip})`}>
        <rect x="46" y="0" width="72" height="72" rx="14.5" fill="#196571" />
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
    return <EesaMark className={cn("h-9", className)} title={title} />;
  }

  const wordmark = variant === "dark" ? "#F4F7FA" : "#032947";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <EesaMark className={cn("h-8", markClassName)} />
      <span
        className="font-heading text-[1.35rem] font-extrabold leading-none tracking-[-0.04em]"
        style={{ color: wordmark }}
      >
        EESA
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}

export { EesaMark };
