import type { ComponentProps } from "react";
import { cx } from "@/shared/lib/cx";

const VARIANTS = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  outline:
    "border border-border text-foreground hover:border-primary hover:bg-elevated",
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

/**
 * Clases del botón. Úsalas también en enlaces: `<Link className={buttonStyles({ variant: "outline" })}>`.
 * Usa `cx` (sin tailwind-merge) para poder usarse en componentes de cliente: `className` no debe
 * contradecir las clases de variante o tamaño (solo añadir, p. ej. un margen).
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  shimmer = false,
  className,
}: ButtonStyleOptions = {}) {
  return cx(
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
