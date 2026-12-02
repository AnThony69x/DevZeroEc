import {
  animate,
  createDrawable,
  createScope,
  onScroll,
  stagger,
  utils,
} from "animejs";
import { ENTER, FROM, STAGGER_MS } from "./motion.presets";

/** Solo lo que aún no se ve se oculta para animar su entrada: nada visible parpadea. */
function belowFold(element: Element) {
  return (
    element.getClientRects().length > 0 &&
    element.getBoundingClientRect().top > window.innerHeight * 0.92
  );
}

function select(root: ParentNode, name: string) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(`[data-motion="${name}"]`),
  );
}

/** Ejecuta `play` una vez, cuando el elemento entra en pantalla (o si ya quedó por encima). */
function whenSeen(
  element: Element,
  play: () => void,
  cleanups: (() => void)[],
) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      observer.disconnect();
      play();
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  observer.observe(element);
  cleanups.push(() => observer.disconnect());
}

/** Entrada escalonada de los hijos de cada contenedor. */
function entrances(root: ParentNode, cleanups: (() => void)[]) {
  for (const group of select(root, "stagger")) {
    if (!belowFold(group)) continue;
    const items = Array.from(group.children) as HTMLElement[];
    utils.set(items, FROM);
    whenSeen(
      group,
      () =>
        animate(items, {
          opacity: 1,
          translateY: 0,
          scale: 1,
          delay: stagger(STAGGER_MS),
          ...ENTER,
        }),
      cleanups,
    );
  }
}

/** Los iconos (SVG de lucide) se dibujan al aparecer. */
function drawnIcons(root: ParentNode, cleanups: (() => void)[]) {
  select(root, "draw").forEach((holder, index) => {
    if (!belowFold(holder)) return;
    const shapes = createDrawable(
      Array.from(holder.querySelectorAll<SVGGeometryElement>("svg > *")),
    );
    utils.set(shapes, { draw: "0 0" });
    whenSeen(
      holder,
      () =>
        animate(shapes, {
          draw: ["0 0", "0 1"],
          duration: 1100,
          delay: 150 + (index % 4) * 90,
          ease: "inOutQuad",
        }),
      cleanups,
    );
  });
}

/**
 * Línea de tiempo vertical: la línea se rellena con el desplazamiento (sin fijarlo) hasta la mitad de la
 * pantalla y cada paso queda `pending`, `current` o `done`. Sin estado (sin JS o con movimiento
 * reducido) se ve el final: línea llena y todo completado.
 */
function timelines(root: ParentNode, cleanups: (() => void)[]) {
  for (const line of select(root, "timeline")) {
    const steps = Array.from(
      line.parentElement?.querySelectorAll<HTMLElement>("[data-step]") ?? [],
    );
    const fill = createDrawable(
      Array.from(line.querySelectorAll<SVGGeometryElement>("[data-fill]")),
    );
    const mark = () => {
      const tip = window.innerHeight / 2;
      const reached = steps.filter((step) => {
        const node = step.querySelector("[data-node]") ?? step;
        return node.getBoundingClientRect().top <= tip;
      }).length;
      const finished = line.getBoundingClientRect().bottom <= tip + 1;
      steps.forEach((step, index) => {
        step.dataset.state =
          finished || index < reached - 1
            ? "done"
            : index === reached - 1
              ? "current"
              : "pending";
      });
    };
    animate(fill, {
      draw: ["0 0", "0 1"],
      ease: "linear",
      onUpdate: mark,
      autoplay: onScroll({
        target: line,
        enter: "center top",
        leave: "center bottom",
        sync: true,
      }),
    });
    mark();
    cleanups.push(() => {
      for (const step of steps) delete step.dataset.state;
    });
  }
}

/** Un único subrayado que se desliza hasta el enlace bajo el cursor, con foco o activo. */
function slidingIndicator(root: ParentNode, cleanups: (() => void)[]) {
  const mark = root.querySelector<HTMLElement>('[data-motion="indicator"]');
  const nav = mark?.parentElement;
  if (!mark || !nav) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a"));
  let pointed: HTMLAnchorElement | undefined;

  const update = () => {
    const link =
      pointed ??
      links.find((a) => a.hasAttribute("data-active")) ??
      links.find((a) => a.getAttribute("aria-current") === "page");
    if (!link || !link.getClientRects().length) {
      animate(mark, { opacity: 0, duration: 200 });
      return;
    }
    const box = link.getBoundingClientRect();
    animate(mark, {
      opacity: 1,
      translateX: box.left - nav.getBoundingClientRect().left + 12,
      scaleX: box.width - 24,
      duration: 450,
      ease: "outExpo",
    });
  };
  const point = (event: Event) => {
    pointed = event.currentTarget as HTMLAnchorElement;
    update();
  };
  const release = () => {
    pointed = undefined;
    update();
  };

  nav.setAttribute("data-sliding", "");
  for (const link of links) {
    link.addEventListener("pointerenter", point);
    link.addEventListener("focus", point);
    link.addEventListener("blur", release);
  }
  nav.addEventListener("pointerleave", release);
  const observer = new MutationObserver(update);
  observer.observe(nav, {
    subtree: true,
    attributeFilter: ["data-active", "aria-current"],
  });
  update();

  cleanups.push(() => {
    observer.disconnect();
    nav.removeAttribute("data-sliding");
    nav.removeEventListener("pointerleave", release);
    for (const link of links) {
      link.removeEventListener("pointerenter", point);
      link.removeEventListener("focus", point);
      link.removeEventListener("blur", release);
    }
  });
}

/** Fundido corto al cambiar de página (no en la primera carga: retrasaría lo primero que se lee). */
function pageEnter(root: ParentNode) {
  const main = root.querySelector<HTMLElement>("main");
  if (main)
    animate(main, { opacity: [0.2, 1], duration: 420, ease: "outQuad" });
}

/** Arranca todas las animaciones bajo `root` y devuelve cómo deshacerlas. */
export function startMotion(
  root: HTMLElement,
  { navigated = false }: { navigated?: boolean } = {},
): () => void {
  const cleanups: (() => void)[] = [];
  const scope = createScope({ root }).add(() => {
    if (navigated) pageEnter(root);
    entrances(root, cleanups);
    slidingIndicator(root, cleanups);
    drawnIcons(root, cleanups);
    timelines(root, cleanups);
  });
  return () => {
    for (const cleanup of cleanups) cleanup();
    scope.revert();
  };
}
