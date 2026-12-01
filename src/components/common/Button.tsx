import type { ReactNode } from "react";
import { cx, externalProps, isExternal } from "../../lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
}

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui px-5 text-sm font-bold transition-colors duration-150";
const variants = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "border-2 border-ink bg-white text-ink hover:border-brand hover:text-brand",
  inverse: "bg-white text-brand-deep hover:bg-lavender",
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const external = isExternal(href);
  return (
    <a href={href} className={cx(base, variants[variant], className)} {...(external ? externalProps : {})}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
