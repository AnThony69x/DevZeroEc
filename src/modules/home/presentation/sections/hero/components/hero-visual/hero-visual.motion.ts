import { DEMO_TILT_DEG } from "./hero-visual.constants";

export type Anime = typeof import("animejs");

/** Entrada al desplazarse: ventana → tarjetas → barras en cascada → teléfono con su aviso. */
export function playEntrance(anime: Anime, root: HTMLElement) {
  const { createTimeline, onScroll, spring, stagger, utils } = anime;
  const part = (name: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`));
  const [windowPart, cards, bars, phone, note] = [
    "window",
    "card",
    "bar",
    "phone",
    "note",
  ].map(part);

  // Se fija el punto de partida antes de quitar el estado «pendiente» del CSS: no hay parpadeo.
  utils.set([...windowPart, ...cards, ...phone, ...note], { opacity: 0 });
  utils.set(bars, { scaleY: 0 });
  root.removeAttribute("data-entrance");

  createTimeline({
    defaults: { duration: 700, ease: "outExpo" },
    autoplay: onScroll({ target: root, enter: "bottom-=8% top" }),
  })
    .add(windowPart, { opacity: [0, 1], translateY: [32, 0] })
    .add(
      cards,
      { opacity: [0, 1], translateY: [16, 0], delay: stagger(80) },
      "-=400",
    )
    .add(bars, { scaleY: [0, 1], duration: 550, delay: stagger(40) }, "-=450")
    .add(phone, { opacity: [0, 1], translateX: [40, 0] }, "-=350")
    .add(
      note,
      {
        opacity: [0, 1],
        translateY: [-20, 0],
        ease: spring({ bounce: 0.55, duration: 600 }),
      },
      "-=250",
    );
}

/** Transición al cambiar de vista. */
export function playViewChange(anime: Anime, root: HTMLElement) {
  const { animate, stagger } = anime;
  const all = (selector: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(selector));
  animate(all('[data-part="card"], [data-part="row"]'), {
    opacity: [0, 1],
    translateY: [10, 0],
    duration: 420,
    delay: stagger(45),
    ease: "outExpo",
  });
  animate(all('[data-part="bar"]'), {
    scaleY: [0.15, 1],
    duration: 500,
    delay: stagger(25),
    ease: "outExpo",
  });
}

/** La notificación nueva entra con rebote. */
export function playNote(anime: Anime, element: HTMLElement) {
  anime.animate(element, {
    opacity: [0, 1],
    translateY: [-22, 0],
    scale: [0.9, 1],
    ease: anime.spring({ bounce: 0.6, duration: 600 }),
  });
}

/** Inclinación 3D que sigue al cursor (solo puntero fino). Devuelve cómo quitar los listeners. */
export function bindTilt(anime: Anime, root: HTMLElement, target: HTMLElement) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return () => {};
  }
  anime.utils.set(target, { perspective: 1200 });
  const tilt = anime.createAnimatable(target, {
    rotateX: { unit: "deg" },
    rotateY: { unit: "deg" },
    duration: 600,
    ease: "out(3)",
  });
  const move = (event: PointerEvent) => {
    const box = root.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tilt.rotateY(x * DEMO_TILT_DEG * 2);
    tilt.rotateX(-y * DEMO_TILT_DEG * 2);
  };
  const leave = () => {
    tilt.rotateX(0);
    tilt.rotateY(0);
  };
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", leave);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
  };
}
