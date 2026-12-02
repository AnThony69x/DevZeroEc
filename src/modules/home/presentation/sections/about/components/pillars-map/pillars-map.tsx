import { Code2, Lightbulb, Palette, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { PILLARS } from "@/modules/home/data";

const NODES = {
  engineering: { icon: Code2, position: "left-1/2 top-[16%]" },
  creativity: { icon: Palette, position: "left-[22%] top-[82%]" },
  innovation: { icon: Lightbulb, position: "left-[78%] top-[82%]" },
} satisfies Record<
  (typeof PILLARS)[number],
  { icon: LucideIcon; position: string }
>;

/** Nodos que conectan los tres pilares. Las líneas se dibujan al verse (`data-motion="draw"`). */
export function PillarsMap() {
  const t = useTranslations("About");

  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-md">
      <div data-motion="draw" aria-hidden className="absolute inset-0">
        {/* Solo trazos como hijos directos: es lo que se dibuja. Coordenadas = posiciones en %. */}
        <svg viewBox="0 0 400 300" className="size-full fill-none">
          <path
            d="M200 48 88 246"
            className="stroke-primary/50"
            strokeWidth="1.5"
          />
          <path
            d="M88 246 312 246"
            className="stroke-primary/50"
            strokeWidth="1.5"
          />
          <path
            d="M312 246 200 48"
            className="stroke-primary/50"
            strokeWidth="1.5"
          />
          <path d="M200 180 200 48" className="stroke-accent" strokeWidth="2" />
          <path d="M200 180 88 246" className="stroke-accent" strokeWidth="2" />
          <path
            d="M200 180 312 246"
            className="stroke-accent"
            strokeWidth="2"
          />
          <circle
            cx="200"
            cy="180"
            r="30"
            className="stroke-primary/40"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <span
        aria-hidden
        className="bg-primary absolute top-[60%] left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_32px_8px_var(--glow)]"
      />
      <ul aria-label={t("pillarsLabel")}>
        {PILLARS.map((id) => {
          const { icon: Icon, position } = NODES[id];
          return (
            <li
              key={id}
              className={`border-primary bg-surface text-foreground absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium whitespace-nowrap shadow-lg shadow-black/10 ${position}`}
            >
              <Icon aria-hidden className="text-primary size-4" />
              {t(`pillars.${id}`)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
