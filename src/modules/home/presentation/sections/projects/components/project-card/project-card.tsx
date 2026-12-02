import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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
  image: { src: string; alt: string };
  technologies: readonly string[];
  technologiesLabel: string;
  link?: { href: string; label: string };
}

export function ProjectCard(props: ProjectCardProps) {
  return (
    <Card
      data-motion="tilt"
      className="group hover:border-primary/40 grid gap-8 overflow-hidden transition-colors lg:grid-cols-5 lg:items-center"
    >
      <div className="border-border bg-elevated overflow-hidden rounded-lg border lg:col-span-3">
        <div data-motion="parallax" className="scale-[1.04]">
          <Image
            src={props.image.src}
            alt={props.image.alt}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-muted font-mono text-xs tracking-widest uppercase">
            {props.category}
          </p>
          <p className="border-primary text-primary rounded-full border px-3 py-1 text-xs">
            {props.kind}
          </p>
        </div>
        <h3 className="font-display text-foreground mt-4 text-2xl font-semibold">
          {props.title}
        </h3>
        <p className="text-muted mt-3">{props.summary}</p>
        <p className="text-muted mt-4 text-sm">
          <strong className="text-foreground">{props.problemLabel}: </strong>
          {props.problem}
        </p>
        {props.technologies.length > 0 && (
          <TechnologyList
            items={props.technologies}
            label={props.technologiesLabel}
            className="mt-6"
          />
        )}
        {props.link && (
          <a
            href={props.link.href}
            className="text-primary mt-6 inline-flex items-center gap-1 text-sm underline underline-offset-4"
          >
            {props.link.label}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        )}
      </div>
    </Card>
  );
}
