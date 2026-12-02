import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it } from "vitest";
import es from "../../../../../messages/es.json";
import { ThemeProvider } from "@/shared/presentation/providers/theme-provider";
import { ThemeToggle } from "./theme-toggle";

function renderToggle() {
  return render(
    <NextIntlClientProvider locale="es" messages={es}>
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    </NextIntlClientProvider>,
  );
}

afterEach(() => {
  localStorage.clear();
  document.documentElement.className = "";
});

describe("ThemeToggle", () => {
  it("ofrece Sistema, Claro y Oscuro con nombre accesible traducido", () => {
    renderToggle();
    expect(screen.getByRole("group", { name: "Tema" })).toBeInTheDocument();
    for (const name of ["Sistema", "Claro", "Oscuro"]) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
  });

  it("por defecto sigue al sistema", () => {
    renderToggle();
    expect(screen.getByRole("button", { name: "Sistema" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("elegir Oscuro aplica la clase dark, lo recuerda y marca el botón", () => {
    renderToggle();
    fireEvent.click(screen.getByRole("button", { name: "Oscuro" }));

    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Oscuro" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("elegir Claro después de Oscuro quita la clase dark", () => {
    renderToggle();
    fireEvent.click(screen.getByRole("button", { name: "Oscuro" }));
    fireEvent.click(screen.getByRole("button", { name: "Claro" }));

    expect(document.documentElement).not.toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("light");
  });
});
