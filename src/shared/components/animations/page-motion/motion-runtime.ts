import {
  animate,
  createAnimatable,
  createDrawable,
  createScope,
  createTimeline,
  onScroll,
  spring,
  stagger,
  utils,
} from "animejs";
import { ENTER, FROM, STAGGER_MS, TILT_DEG } from "./motion.presets";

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

/** Maqueta del Hero: barras con vida, teléfono flotando y profundidad al desplazarse. */
function ambient(root: ParentNode) {
  for (const chart of select(root, "bars")) {
    animate(Array.from(chart.children) as HTMLElement[], {
      scaleY: () => utils.random(62, 100) / 100,
      duration: 1800,
      delay: stagger(90),
      loop: true,
      alternate: true,
      ease: "inOutSine",
      // Solo corre mientras la gráfica está en pantalla.
      autoplay: onScroll({ target: chart, sync: "play pause resume pause" }),
    });
  }
  for (const phone of select(root, "float")) {
    animate(phone, {
      translateY: [-6, 8],
      duration: 3200,
      loop: true,
      alternate: true,
      ease: "inOutSine",
      autoplay: onScroll({ target: phone, sync: "play pause resume pause" }),
    });
  }
  for (const layer of select(root, "parallax")) {
    animate(layer, {
      translateY: [6, -6],
      ease: "linear",
      autoplay: onScroll({
        target: layer,
        enter: "bottom top",
        leave: "top bottom",
        sync: 0.6,
      }),
    });
  }
  // Línea de progreso del proceso: avanza con el desplazamiento.
  // Cada etapa se enciende cuando la línea la alcanza.
  for (const line of select(root, "line")) {
    const steps = Array.from(
      line.closest("section")?.querySelectorAll("[data-step]") ?? [],
    );
    animate(line, {
      scaleX: [0, 1],
      onUpdate: (animation) =>
        steps.forEach((step, index) =>
          step.toggleAttribute(
            "data-reached",
            animation.progress > index / steps.length + 0.02,
          ),
        ),
      ease: "linear",
      autoplay: onScroll({
        // El recorrido lo marcan las etapas, no la línea (de 1 px): así avanza mientras se leen.
        target: line.closest("section")?.querySelector("ol") ?? line,
        enter: "bottom-=15% top",
        leave: "center center",
        sync: 0.8,
      }),
    });
  }
}

/** Historia de la maqueta del Hero: entra un pedido, se marca y llega el aviso al teléfono. Sin datos. */
function story(root: ParentNode) {
  for (const stage of select(root, "story")) {
    const part = (name: string) =>
      Array.from(stage.querySelectorAll<HTMLElement>(`[data-story="${name}"]`));
    createTimeline({
      loop: true,
      loopDelay: 1400,
      defaults: { duration: 500, ease: "outExpo" },
      autoplay: onScroll({ target: stage, sync: "play pause resume pause" }),
    })
      .add(part("order"), { opacity: [0, 1], translateX: ["-100%", "0%"] }, 600)
      .add(part("status"), { scale: [1, 1.35, 1], duration: 600 })
      .add(part("toast"), { opacity: [0, 1], translateY: [-16, 0] }, "+=150")
      .add(
        part("bell"),
        { rotate: [0, -20, 16, -8, 0], duration: 700 },
        "<<+=200",
      )
      .add(part("toast"), { opacity: 0, translateY: -10 }, "+=1800")
      .add(part("order"), { opacity: 0 }, "<<");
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

/** Profundidad al mover el cursor (solo con ratón). */
function tilt(root: ParentNode, cleanups: (() => void)[]) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  for (const element of select(root, "tilt")) {
    utils.set(element, { perspective: 1200 });
    const motion = createAnimatable(element, {
      rotateX: { unit: "deg" },
      rotateY: { unit: "deg" },
      duration: 500,
      ease: spring({ bounce: 0.2 }).ease,
    });
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      motion.rotateY(x * TILT_DEG * 2);
      motion.rotateX(-y * TILT_DEG * 2);
    };
    const leave = () => {
      motion.rotateX(0);
      motion.rotateY(0);
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
    });
  }
}

/** Marca en la barra el enlace de la sección que se está leyendo. */
function activeSection(root: ParentNode, cleanups: (() => void)[]) {
  const links = Array.from(
    root.querySelectorAll<HTMLAnchorElement>('header nav a[href*="#"]'),
  );
  const byId = new Map<string, HTMLAnchorElement[]>();
  for (const link of links) {
    const id = link.hash.slice(1);
    byId.set(id, [...(byId.get(id) ?? []), link]);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const link of byId.get(entry.target.id) ?? []) {
          link.toggleAttribute("data-active", entry.isIntersecting);
        }
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  for (const id of byId.keys()) {
    const section = Array.from(
      root.querySelectorAll(`section[id="${id}"]`),
    ).find((node) => node.getClientRects().length > 0);
    if (section) observer.observe(section);
  }
  cleanups.push(() => {
    observer.disconnect();
    for (const link of links) link.removeAttribute("data-active");
  });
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
    story(root);
    slidingIndicator(root, cleanups);
    drawnIcons(root, cleanups);
    ambient(root);
    tilt(root, cleanups);
    activeSection(root, cleanups);
  });
  return () => {
    for (const cleanup of cleanups) cleanup();
    scope.revert();
  };
}
