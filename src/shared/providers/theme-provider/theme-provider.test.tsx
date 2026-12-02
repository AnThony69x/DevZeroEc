import { render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ThemeProvider } from "./theme-provider";

// Al cambiar de idioma el layout se vuelve a pintar en el navegador: React 19 avisa si ahí crea un <script>.
it("pintado en el cliente no provoca el aviso de React sobre <script>", () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  const { container } = render(
    <ThemeProvider>
      <p>x</p>
    </ThemeProvider>,
  );
  expect(error.mock.calls.flat().join(" ")).not.toContain("script tag");
  expect(container.querySelector("script")?.type).toBe("application/json");
  error.mockRestore();
});
