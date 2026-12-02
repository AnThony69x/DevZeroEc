import { cn } from "@/shared/lib/cn";

interface SectionHeadingProps {
  /** Id del <h2>; debe ser `${id de la sección}-title` para el aria-labelledby de <Section>. */
  id: string;
  title: string;
  description?: string;
  className?: string;
  /** Nivel del título: h2 en la landing; h1 en páginas con una sola sección (p. ej. contacto). */
  as?: "h1" | "h2";
}

export function SectionHeading({
  id,
  title,
  description,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <Heading
        id={id}
        className="font-display text-foreground text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="text-muted mt-4 text-lg">{description}</p>
      ) : null}
    </header>
  );
}
