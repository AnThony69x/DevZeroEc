import { ArrowUpRight } from "lucide-react";
import { TechnologyList } from "@/modules/home/presentation/sections/technologies/components";
import { Card } from "@/shared/components/ui/card";

interface ProjectCardProps {
  category: string;
  /** Naturaleza del proyecto ya traducida (p. ej. «Proyecto propio»): nunca se presenta como de un cliente si no lo es. */
  kind: string;
  title: string;
  summary: string;
  problemLabel: string;
  problem: string;
  technologies: readonly string[];
  technologiesLabel: string;
  link?: { href: string; label: string };
}

export function ProjectCard(props: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-muted font-mono text-xs tracking-widest uppercase">
          {props.category}
        </p>
        <p className="border-accent text-accent rounded-full border px-3 py-1 text-xs">
          {props.kind}
        </p>
      </div>
      <h3 className="font-display text-foreground mt-4 text-xl font-semibold">
        {props.title}
      </h3>
      <p className="text-muted mt-2">{props.summary}</p>
      <p className="text-muted mt-4 text-sm">
        <strong className="text-foreground">{props.problemLabel}: </strong>
        {props.problem}
      </p>
      <TechnologyList
        items={props.technologies}
        label={props.technologiesLabel}
        className="mt-5"
      />
      {props.link && (
        <a
          href={props.link.href}
          className="text-accent mt-5 inline-flex items-center gap-1 text-sm underline underline-offset-4"
        >
          {props.link.label}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </Card>
  );
}
