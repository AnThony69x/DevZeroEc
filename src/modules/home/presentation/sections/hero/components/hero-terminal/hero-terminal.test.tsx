import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TERMINAL_LINES } from "@/modules/home/data";
import { HeroTerminal } from "./hero-terminal";

describe("HeroTerminal", () => {
  it("es decorativa: queda fuera del árbol de accesibilidad", () => {
    const { container } = render(<HeroTerminal />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("todas las líneas están en el DOM desde el principio (el efecto es solo CSS)", () => {
    const { container } = render(<HeroTerminal />);
    for (const { text } of TERMINAL_LINES) {
      expect(container).toHaveTextContent(text);
    }
  });

  it("cada línea declara cuántos caracteres escribe (+2 del «$ » en los comandos)", () => {
    const { container } = render(<HeroTerminal />);
    const typed = [...container.querySelectorAll<HTMLElement>(".typed")];
    expect(typed).toHaveLength(TERMINAL_LINES.length);
    typed.forEach((el, i) => {
      const { kind, text } = TERMINAL_LINES[i];
      const expected = text.length + (kind === "command" ? 2 : 0);
      expect(el.style.getPropertyValue("--chars")).toBe(String(expected));
    });
  });

  it("las líneas se escriben una tras otra y el cursor llega al final", () => {
    const { container } = render(<HeroTerminal />);
    const delays = [...container.querySelectorAll<HTMLElement>(".typed")].map(
      (el) => parseInt(el.style.getPropertyValue("--delay")),
    );
    for (let i = 1; i < delays.length; i++) {
      expect(delays[i]).toBeGreaterThan(delays[i - 1]);
    }
    const caret = container.querySelector<HTMLElement>(".caret-block");
    expect(caret).not.toBeNull();
    expect(parseInt(caret!.style.getPropertyValue("--delay"))).toBeGreaterThan(
      delays[delays.length - 1],
    );
  });
});
