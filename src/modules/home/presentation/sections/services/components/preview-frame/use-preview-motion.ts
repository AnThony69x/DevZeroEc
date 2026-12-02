import { useEffect, type RefObject } from "react";

export type Anime = typeof import("animejs");
export type PreviewTimeline = ReturnType<Anime["createTimeline"]>;
/** Añade a la línea de tiempo común los pasos de una miniatura. */
export type BuildPreview = (context: {
  anime: Anime;
  timeline: PreviewTimeline;
  all: (selector: string) => SVGGeometryElement[];
}) => void;

/** Ritmo común a las seis miniaturas (ms). */
export const RHYTHM = { duration: 500, step: 120, ease: "outExpo" } as const;

/**
 * Reproduce la animación de una miniatura: con ratón, cada vez que se apunta o enfoca su enlace;
 * sin ratón, una sola vez al entrar en pantalla (y al enfocar). Con movimiento reducido no hace nada.
 * Anime.js se descarga al montar; `createScope` + `revert()` al desmontar.
 */
export function usePreviewMotion(
  root: RefObject<HTMLElement | null>,
  build: BuildPreview,
) {
  useEffect(() => {
    const element = root.current;
    const link = element?.closest("a");
    if (!element || !link) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const cleanups: (() => void)[] = [];

    import("animejs").then((anime) => {
      if (cancelled) return;
      const scope = anime.createScope({ root: element }).add(() => {});
      let timeline: PreviewTimeline | undefined;
      const play = () => {
        // La línea de tiempo se crea al primer uso: antes, la miniatura se ve completa.
        if (!timeline) {
          scope.add(() => {
            timeline = anime.createTimeline({
              defaults: { duration: RHYTHM.duration, ease: RHYTHM.ease },
            });
            build({
              anime,
              timeline,
              all: (selector) => Array.from(element.querySelectorAll(selector)),
            });
          });
        }
        // restart() también la primera vez: aplica ya el estado inicial y evita un parpadeo.
        timeline?.restart();
      };
      cleanups.push(() => scope.revert());

      const listen = (type: "pointerenter" | "focus") => {
        link.addEventListener(type, play);
        cleanups.push(() => link.removeEventListener(type, play));
      };
      listen("focus");

      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        listen("pointerenter");
      } else if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            play();
          },
          { threshold: 0.6 },
        );
        observer.observe(element);
        cleanups.push(() => observer.disconnect());
      }
    });

    return () => {
      cancelled = true;
      for (const cleanup of cleanups) cleanup();
    };
  }, [root, build]);
}
