import { useTranslations } from "next-intl";
import { PROJECTS, type ProjectItem } from "@/content/projects";
import { Section } from "@/shared/presentation/components/layout/section";
import { Card } from "@/shared/presentation/components/ui/card";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";

// shortcut: con PROJECTS vacío las claves `items.<slug>.*` no existen y TypeScript las tipa como `never`,
// así que se convierten con `as never`. Cuando haya proyectos reales se puede quitar la conversión;
// src/content/content.test.ts ya exige que cada proyecto tenga sus textos en es y en.
const projects: readonly ProjectItem[] = PROJECTS;

/** No se muestra mientras no haya proyectos reales (src/content/projects.ts): no se inventan. */
export function ProjectsSection() {
  const t = useTranslations("Projects");

  if (projects.length === 0) return null;

  return (
    <Section id="projects" className="bg-surface/40">
      <SectionHeading
        id="projects-title"
        title={t("title")}
        description={t("text")}
      />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ slug, technologies }) => (
          <li key={slug}>
            <Card className="h-full">
              <h3 className="font-display text-foreground text-lg font-semibold">
                {t(`items.${slug}.title` as never)}
              </h3>
              <p className="text-muted mt-2">
                {t(`items.${slug}.summary` as never)}
              </p>
              <p className="text-muted mt-4 font-mono text-xs">
                {technologies.join(" · ")}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
