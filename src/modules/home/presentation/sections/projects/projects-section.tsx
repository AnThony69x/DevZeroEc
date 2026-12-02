import { useTranslations } from "next-intl";
import { PROJECTS, type ProjectItem } from "@/modules/home/data";
import { Reveal } from "@/shared/components/animations/reveal";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { ProjectCard } from "./components";

/** No se muestra mientras no haya proyectos reales (modules/home/data/projects): no se inventan. */
export function ProjectsSection() {
  const t = useTranslations("Projects");

  // La lista puede volver a quedar vacía.
  if ((PROJECTS.length as number) === 0) return null;

  return (
    <Section id="projects" className="bg-surface/40">
      <Reveal>
        <SectionHeading
          id="projects-title"
          title={t("title")}
          description={t("text")}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6">
        {PROJECTS.map((project) => {
          const { url }: ProjectItem = project;
          return (
            <Reveal as="li" key={project.slug}>
              <ProjectCard
                image={{
                  src: project.image,
                  alt: t(`items.${project.slug}.imageAlt`),
                }}
                category={t(`items.${project.slug}.category`)}
                kind={t(`kinds.${project.kind}`)}
                title={t(`items.${project.slug}.title`)}
                summary={t(`items.${project.slug}.summary`)}
                problemLabel={t("problem")}
                problem={t(`items.${project.slug}.problem`)}
                technologies={project.technologies}
                technologiesLabel={t("technologies")}
                link={url ? { href: url, label: t("visit") } : undefined}
              />
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
