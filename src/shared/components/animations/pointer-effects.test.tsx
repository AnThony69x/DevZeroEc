import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { SpotlightCard } from "@/shared/components/ui/spotlight-card";
import { Magnetic } from "./magnetic";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("efectos de cursor: solo con ratón y sin movimiento reducido", () => {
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
