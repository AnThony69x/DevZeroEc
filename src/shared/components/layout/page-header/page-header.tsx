import { GridBackground } from "@/shared/components/animations/grid-background";
import { BackHome } from "@/shared/components/layout/back-home";
import { Container } from "@/shared/components/layout/container";

interface PageHeaderProps {
  title: string;
  description: string;
  /** Sección del inicio desde la que se llega; sin ella, «volver» lleva arriba. */
  section?: string;
}

/** Cabecera de las páginas interiores: contiene su único <h1>. */
export function PageHeader({ title, description, section }: PageHeaderProps) {
  return (
    <div className="border-border relative isolate overflow-hidden border-b">
      <GridBackground className="-z-10" />
      <Container className="pt-8 pb-16 sm:pt-10 sm:pb-20">
        <BackHome section={section} />
        <h1 className="font-display text-foreground max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="text-muted mt-5 max-w-2xl text-lg">{description}</p>
      </Container>
    </div>
  );
}
