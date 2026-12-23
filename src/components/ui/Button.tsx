import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "whatsapp";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const styles = {
  primary:
    "bg-navy text-white hover:bg-navy-800 shadow-[0_8px_24px_rgba(3,41,71,0.18)]",
  secondary:
    "bg-white text-navy border border-line hover:border-teal/50 hover:bg-mint/40",
  ghost: "bg-transparent text-navy hover:bg-navy/5",
  light: "bg-white text-navy hover:bg-offwhite",
  whatsapp: "bg-teal text-navy-950 hover:bg-teal-deep hover:text-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:opacity-60",
    styles[variant],
    className,
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
