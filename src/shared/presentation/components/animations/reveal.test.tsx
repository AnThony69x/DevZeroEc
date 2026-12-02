import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { Reveal } from "./reveal";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

let trigger: Callback | null = null;
const observe = vi.fn();
const disconnect = vi.fn();

function stubObserver() {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: Callback) {
        trigger = cb;
      }
      observe = observe;
      disconnect = disconnect;
    },
  );
}

/** Coloca el elemento en pantalla (top < alto de ventana) o bajo el pliegue. */
function placeElement(top: number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top,
  } as DOMRect);
}

beforeEach(() => {
  mockMedia({});
  stubObserver();
  Object.defineProperty(window, "innerHeight", {
    value: 800,
    configurable: true,
  });
});

afterEach(() => {
  trigger = null;
  observe.mockClear();
  disconnect.mockClear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Reveal", () => {
  it("renderiza su contenido, visible, en el primer pintado (sin JavaScript también)", () => {
    render(<Reveal>Hola</Reveal>);
    expect(screen.getByText("Hola")).toBeVisible();
  });

  it("si está bajo el pliegue se oculta al montar y se muestra al entrar en pantalla", () => {
    placeElement(2000);
    render(<Reveal>Abajo</Reveal>);
    const el = screen.getByText("Abajo");

    expect(el).toHaveAttribute("data-reveal", "hidden");
    expect(observe).toHaveBeenCalledOnce();

    trigger?.([{ isIntersecting: false }]);
    expect(el).toHaveAttribute("data-reveal", "hidden");

    trigger?.([{ isIntersecting: true }]);
    expect(el).toHaveAttribute("data-reveal", "visible");
    expect(disconnect).toHaveBeenCalled(); // revela una sola vez
  });

  it("si ya se ve al cargar, no se oculta (no parpadea)", () => {
    placeElement(100);
    render(<Reveal>Arriba</Reveal>);
    expect(screen.getByText("Arriba")).not.toHaveAttribute("data-reveal");
    expect(observe).not.toHaveBeenCalled();
  });

  it("con movimiento reducido nunca se oculta", () => {
    mockMedia({ reduced: true });
    placeElement(2000);
    render(<Reveal>Quieto</Reveal>);
    expect(screen.getByText("Quieto")).not.toHaveAttribute("data-reveal");
  });

  it("sin IntersectionObserver el contenido sigue visible", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    placeElement(2000);
    render(<Reveal>Sin observer</Reveal>);
    expect(screen.getByText("Sin observer")).not.toHaveAttribute("data-reveal");
  });

  it("al desmontar limpia el observador y el atributo", () => {
    placeElement(2000);
    const { unmount } = render(<Reveal>Limpio</Reveal>);
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("admite otro elemento (as) y un retraso como variable CSS", () => {
    const { container } = render(
      <ul>
        <Reveal as="li" delay={180}>
          Item
        </Reveal>
      </ul>,
    );
    const li = container.querySelector("li");
    expect(li).not.toBeNull();
    expect(li?.style.getPropertyValue("--reveal-delay")).toBe("180ms");
  });
});
