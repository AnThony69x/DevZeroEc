import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

const VARIANTS = {
  primary: "bg-accent text-accent-foreground hover:bg-accent/90",
  outline: "border border-border text-foreground hover:bg-elevated",
  ghost: "text-foreground hover:bg-elevated",
} as const;

const SIZES = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

interface ButtonStyleOptions {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  /** Destello periódico (solo CSS; se desactiva con movimiento reducido). Para el botón principal. */
  shimmer?: boolean;
  className?: string;
}

/** Clases del botón. Úsalas también en enlaces: `<Link className={buttonStyles({ variant: "outline" })}>`. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  shimmer = false,
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    shimmer && "btn-shimmer",
    className,
  );
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleOptions;

export function Button({
  variant,
  size,
  shimmer,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, shimmer, className })}
      {...props}
    />
  );
}
