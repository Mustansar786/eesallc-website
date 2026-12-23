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
}: {
  className?: string;
  title?: string;
  variant?: LogoVariant;
}) {
  return (
    <svg
      viewBox="0 0 118 72"
      className={cn("block h-8 w-auto shrink-0", className)}
      role="img"
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <rect x="0" y="0" width="72" height="72" rx="16" fill="#E8423E" fillOpacity={1} />
      <rect
        x="46"
        y="0"
        width="72"
        height="72"
        rx="16"
        fill="#3AB5A0"
        fillOpacity={0.82}
      />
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
    <span className={cn("inline-flex items-center gap-2.5 leading-none", className)} dir="ltr">
      <EesaMark className={cn("h-8", markClassName)} />
      <span
        className={cn(
          "eesa-wordmark relative font-heading text-[1.35rem] font-bold leading-none tracking-[0.16em]",
          variant === "dark" && "eesa-wordmark-on-dark",
        )}
      >
        EESA
        <span className="absolute -right-1 top-0 h-1.5 w-1.5 rounded-full bg-[#E8423E]" />
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}

export { EesaMark };
