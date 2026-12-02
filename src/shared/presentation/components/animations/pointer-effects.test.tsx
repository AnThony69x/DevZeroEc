import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { SpotlightCard } from "@/shared/presentation/components/ui/spotlight-card";
import { CodeParticles } from "./code-particles";
import { Magnetic } from "./magnetic";

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  // jsdom no implementa canvas 2D: un contexto mínimo basta para montar el efecto.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    setTransform() {},
    clearRect() {},
    fillText() {},
  } as unknown as CanvasRenderingContext2D);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("efectos de cursor: solo con ratón y sin movimiento reducido", () => {
  describe("CodeParticles", () => {
    it("con ratón dibuja un canvas decorativo (aria-hidden)", () => {
      mockMedia({ fine: true });
      const { container } = render(<CodeParticles />);
      const canvas = container.querySelector("canvas");
      expect(canvas).not.toBeNull();
      expect(canvas).toHaveAttribute("aria-hidden", "true");
    });

    it("en táctil no renderiza nada", () => {
      mockMedia({ fine: false });
      const { container } = render(<CodeParticles />);
      expect(container.querySelector("canvas")).toBeNull();
    });

    it("con movimiento reducido no renderiza nada", () => {
      mockMedia({ fine: true, reduced: true });
      const { container } = render(<CodeParticles />);
      expect(container.querySelector("canvas")).toBeNull();
    });

    it("al desmontar retira sus listeners del contenedor", () => {
      mockMedia({ fine: true });
      const host = document.createElement("section");
      document.body.appendChild(host);
      const remove = vi.spyOn(host, "removeEventListener");
      const { unmount } = render(<CodeParticles />, { container: host });
      unmount();
      const removed = remove.mock.calls.map((c) => c[0]);
      expect(removed).toEqual(
        expect.arrayContaining(["pointermove", "pointerleave"]),
      );
      host.remove();
    });
  });

  describe("SpotlightCard", () => {
    it("con ratón, el foco sigue al cursor (variables --x e --y)", () => {
      mockMedia({ fine: true });
      render(<SpotlightCard data-testid="card">Contenido</SpotlightCard>);
      const card = screen.getByTestId("card");
      fireEvent.pointerMove(card, { clientX: 40, clientY: 25 });
      expect(card.style.getPropertyValue("--x")).toBe("40px");
      expect(card.style.getPropertyValue("--y")).toBe("25px");
    });

    it("en táctil no reacciona al puntero, pero el contenido se ve", () => {
      mockMedia({ fine: false });
      render(<SpotlightCard data-testid="card">Contenido</SpotlightCard>);
      const card = screen.getByTestId("card");
      fireEvent.pointerMove(card, { clientX: 40, clientY: 25 });
      expect(card.style.getPropertyValue("--x")).toBe("");
      expect(screen.getByText("Contenido")).toBeVisible();
    });

    it("el foco es decorativo y queda fuera del árbol de accesibilidad", () => {
      mockMedia({ fine: true });
      const { container } = render(<SpotlightCard>Contenido</SpotlightCard>);
      expect(container.querySelector("[aria-hidden]")).not.toBeNull();
    });
  });

  describe("Magnetic", () => {
    const renderMagnetic = () =>
      render(
        <Magnetic>
          <button>Enviar</button>
        </Magnetic>,
      );

    it("con ratón cerca, se inclina hacia el cursor", () => {
      mockMedia({ fine: true });
      renderMagnetic();
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 30, clientY: 0 }),
      );
      const wrapper = screen.getByRole("button").parentElement as HTMLElement;
      expect(wrapper.style.transform).toMatch(/^translate\(9px/);
    });

    it("con el cursor lejos, vuelve a su sitio", () => {
      mockMedia({ fine: true });
      renderMagnetic();
      const wrapper = screen.getByRole("button").parentElement as HTMLElement;
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 30, clientY: 0 }),
      );
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 900, clientY: 900 }),
      );
      expect(wrapper.style.transform).toBe("");
    });

    it("con movimiento reducido no se mueve", () => {
      mockMedia({ fine: true, reduced: true });
      renderMagnetic();
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 30, clientY: 0 }),
      );
      const wrapper = screen.getByRole("button").parentElement as HTMLElement;
      expect(wrapper.style.transform).toBe("");
    });

    it("el botón sigue siendo accesible y operable", () => {
      mockMedia({ fine: true });
      renderMagnetic();
      expect(screen.getByRole("button", { name: "Enviar" })).toBeEnabled();
    });
  });
});
