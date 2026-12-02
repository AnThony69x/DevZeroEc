import { useId } from "react";
import { cn } from "@/shared/lib/utils";

interface GridBackgroundProps {
  /** Tamaño de cada celda en px. */
  size?: number;
  className?: string;
}

/**
 * Cuadrícula técnica decorativa que se desvanece hacia los bordes.
 * Adaptada de `grid-pattern` de Magic UI (MIT): sin props de cuadrados, con tokens y máscara radial.
 */
export function GridBackground({ size = 44, className }: GridBackgroundProps) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "stroke-foreground/10 pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_50%_30%,black_25%,transparent_72%)]",
        className,
      )}
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          x={-1}
          y={-1}
        >
          <path d={`M.5 ${size}V.5H${size}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}
