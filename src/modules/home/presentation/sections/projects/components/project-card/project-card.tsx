import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { TechnologyList } from "@/modules/home/presentation/sections/technologies/components";
import { buttonStyles } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/cn";

interface ProjectCardProps {
  category: string;
  /** Naturaleza del proyecto ya traducida (p. ej. «Proyecto propio»): nunca se presenta como de un cliente si no lo es. */
  kind: string;
  title: string;
  summary: string;
  problemLabel: string;
  problem: string;
  image: { src: string; srcDark?: string; alt: string };
  features?: { label: string; items: readonly string[] };
  technologies: readonly string[];
  technologiesLabel: string;
  link?: { href: string; label: string };
  /** El primero: más grande. */
  featured?: boolean;
  /** Imagen a la derecha en pantallas grandes (se alterna entre proyectos). */
  reversed?: boolean;
}

export function ProjectCard(props: ProjectCardProps) {
  const { featured, reversed } = props;

  return (
    <Card
      className={cn(
        "group hover:border-primary/40 grid gap-6 transition-colors lg:grid-cols-12 lg:items-center lg:gap-8",
        featured && "lg:p-8",
      )}
    >
      <div
        className={cn(
          featured ? "lg:col-span-8" : "lg:col-span-5",
          reversed && "lg:order-last",
        )}
      >
        <BrowserFrame
          image={props.image}
          address={props.link && new URL(props.link.href).host}
          sizes={
            featured
              ? "(min-width: 1152px) 660px, (min-width: 1024px) 60vw, 100vw"
              : "(min-width: 1152px) 420px, (min-width: 1024px) 40vw, 100vw"
          }
        />
      </div>
      <div className={featured ? "lg:col-span-4" : "lg:col-span-7"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-muted font-mono text-xs tracking-widest uppercase">
            {props.category}
          </p>
          <p className="border-primary text-primary rounded-full border px-3 py-1 text-xs">
            {props.kind}
          </p>
        </div>
        <h3
          className={cn(
            "font-display text-foreground mt-3 text-2xl font-semibold",
            featured && "sm:text-3xl",
          )}
        >
          {props.title}
        </h3>
        <p className="text-muted mt-2">{props.summary}</p>
        <div className="border-primary bg-elevated mt-4 rounded-lg border p-4">
          <p className="text-primary text-xs font-semibold tracking-widest uppercase">
            {props.problemLabel}
          </p>
          <p className="text-foreground mt-1 text-sm">{props.problem}</p>
        </div>
        {props.features && (
          <ul
            aria-label={props.features.label}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {props.features.items.map((feature) => (
              <li
                key={feature}
                className="border-border bg-elevated text-foreground rounded-full border px-3 py-1 text-xs"
              >
                {feature}
              </li>
            ))}
          </ul>
        )}
        {props.technologies.length > 0 && (
          <TechnologyList
            items={props.technologies}
            label={props.technologiesLabel}
            logos
            className="mt-4"
          />
        )}
        {props.link && (
          <a
            href={props.link.href}
            className={buttonStyles({ className: "mt-6" })}
          >
            {props.link.label}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        )}
      </div>
    </Card>
  );
}

/** Captura dentro de una ventana de navegador, a 16:10 (la proporción de las capturas: no recorta). */
function BrowserFrame({
  image,
  address,
  sizes,
}: {
  image: ProjectCardProps["image"];
  address?: string;
  sizes: string;
}) {
  // Zoom mínimo (CSS) al pasar el cursor o al enfocar el botón: 1 % por lado no llega al texto.
  const zoom =
    "size-full object-cover transition-transform duration-700 ease-out motion-safe:group-focus-within:scale-[1.02] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none";

  return (
    <div className="border-border bg-elevated overflow-hidden rounded-xl border shadow-xl shadow-black/10">
      <div
        aria-hidden
        className="border-border flex h-9 items-center gap-1.5 border-b px-3"
      >
        <span className="bg-foreground/15 size-2.5 rounded-full" />
        <span className="bg-foreground/15 size-2.5 rounded-full" />
        <span className="bg-foreground/15 size-2.5 rounded-full" />
        <span className="bg-surface text-muted mx-auto flex h-5 w-1/2 items-center justify-center rounded font-mono text-xs">
          {address}
        </span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          width={1440}
          height={900}
          sizes={sizes}
          className={cn(zoom, image.srcDark && "dark:hidden")}
        />
        {image.srcDark && (
          <Image
            src={image.srcDark}
            alt={image.alt}
            width={1440}
            height={900}
            sizes={sizes}
            className={cn(zoom, "hidden dark:block")}
          />
        )}
      </div>
    </div>
  );
}
