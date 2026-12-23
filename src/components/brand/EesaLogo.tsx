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
  const leftGrad = `eesa-left-grad-${uid}`;
  const rightGrad = `eesa-right-grad-${uid}`;
  const overlapGrad = `eesa-overlap-grad-${uid}`;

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
        <linearGradient id={leftGrad} x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2D62FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={rightGrad} x1="46" y1="0" x2="118" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D4B8" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id={overlapGrad} x1="46" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1DA8F0" />
          <stop offset="100%" stopColor="#67E8F9" />
        </linearGradient>
        <clipPath id={leftClip}>
          <rect x="0" y="0" width="72" height="72" rx="14.5" />
        </clipPath>
        <clipPath id={rightClip}>
          <rect x="46" y="0" width="72" height="72" rx="14.5" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width="72" height="72" rx="14.5" fill={`url(#${leftGrad})`} />
      <rect x="46" y="0" width="72" height="72" rx="14.5" fill={`url(#${rightGrad})`} />
      <g clipPath={`url(#${leftClip})`}>
        <rect x="46" y="0" width="72" height="72" rx="14.5" fill={`url(#${overlapGrad})`} opacity="0.92" />
      </g>
      <g clipPath={`url(#${rightClip})`} opacity="0.35">
        <rect x="0" y="0" width="72" height="72" rx="14.5" fill="#FFFFFF" />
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

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <EesaMark className={cn("h-8", markClassName)} />
      {variant === "dark" ? (
        <span className="relative font-heading text-[1.35rem] font-bold leading-none tracking-[-0.04em] text-white">
          EESA
          <span className="absolute -right-1.5 top-0 h-1.5 w-1.5 rounded-full bg-[#67E8F9] shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
        </span>
      ) : (
        <span
          className="bg-clip-text font-heading text-[1.35rem] font-bold leading-none tracking-[-0.04em] text-transparent"
          style={{
            backgroundImage: "linear-gradient(90deg, #1E3A8A 0%, #2D62FF 52%, #0891B2 100%)",
          }}
        >
          EESA
        </span>
      )}
      <span className="sr-only">{title}</span>
    </span>
  );
}

export { EesaMark };
