import { cn } from "@/shared/lib/utils";

interface SectionHeadingProps {
  /** Id del <h2>; debe ser `${id de la sección}-title` para el aria-labelledby de <Section>. */
  id: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className="font-display text-foreground text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-muted mt-4 text-lg">{description}</p>
      ) : null}
    </header>
  );
}
