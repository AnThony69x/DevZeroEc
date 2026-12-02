import { useEffect, useRef } from "react";
import {
  bindTilt,
  playEntrance,
  playNote,
  playViewChange,
  type Anime,
} from "./hero-visual.motion";

/**
 * Ciclo de vida de las animaciones de la maqueta: `createScope` sobre la raíz y `revert()` al desmontar.
 * Anime.js se descarga tras montar; con movimiento reducido no se descarga y todo sigue funcionando.
 */
export function useHeroMotion(view: string, latestNote: number) {
  const root = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const motion = useRef<{
    anime: Anime;
    scope: ReturnType<Anime["createScope"]>;
  }>(null);
  const shown = useRef({ view, latestNote });

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      element.removeAttribute("data-entrance");
      return;
    }
    let cancelled = false;
    let unbind = () => {};
    import("animejs").then((anime) => {
      if (cancelled) return;
      const scope = anime.createScope({ root: element }).add(() => {
        playEntrance(anime, element);
        if (tilt.current) unbind = bindTilt(anime, element, tilt.current);
      });
      motion.current = { anime, scope };
    });
    return () => {
      cancelled = true;
      unbind();
      motion.current?.scope.revert();
      motion.current = null;
    };
  }, []);

  useEffect(() => {
    if (shown.current.view === view) return;
    shown.current.view = view;
    const current = motion.current;
    const element = root.current;
    if (current && element) {
      current.scope.add(() => playViewChange(current.anime, element));
    }
  }, [view]);

  useEffect(() => {
    if (shown.current.latestNote === latestNote) return;
    shown.current.latestNote = latestNote;
    const current = motion.current;
    const note = root.current?.querySelector<HTMLElement>('[data-part="note"]');
    if (current && note) {
      current.scope.add(() => playNote(current.anime, note));
    }
  }, [latestNote]);

  return { root, tilt };
}
