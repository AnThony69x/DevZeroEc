import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Container } from "@/shared/components/layout/container";

interface SectionProps {
  /** Ancla de la sección (`/#id`). El título debe tener el id `${id}-title`. */
  id: string;
  children: ReactNode;
  className?: string;
}

/** Sección de página con ancla, espaciado vertical común y nombre accesible por su encabezado. */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-20 sm:py-24", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
