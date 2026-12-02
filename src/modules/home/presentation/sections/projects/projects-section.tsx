import { useTranslations } from "next-intl";
import { PROJECTS, type ProjectItem } from "@/modules/home/data";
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
      <div>
        <SectionHeading
          id="projects-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <ul data-motion="stagger" className="mt-12 grid gap-6">
        {PROJECTS.map((project, index) => {
          const { url, imageDark, hasFeatures }: ProjectItem = project;
          return (
            <li key={project.slug}>
              <ProjectCard
                image={{
                  src: project.image,
                  srcDark: imageDark,
                  alt: t(`items.${project.slug}.imageAlt`),
                }}
                category={t(`items.${project.slug}.category`)}
                kind={t(`kinds.${project.kind}`)}
                title={t(`items.${project.slug}.title`)}
                summary={t(`items.${project.slug}.summary`)}
                problemLabel={t("problem")}
                problem={t(`items.${project.slug}.problem`)}
                features={
                  hasFeatures
                    ? {
                        label: t("features"),
                        items: t(
                          `items.${project.slug as "tableos"}.features`,
                        ).split(" · "),
                      }
                    : undefined
                }
                featured={index === 0}
                reversed={index % 2 === 1}
                technologies={project.technologies}
                technologiesLabel={t("technologies")}
                link={url ? { href: url, label: t("visit") } : undefined}
              />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
