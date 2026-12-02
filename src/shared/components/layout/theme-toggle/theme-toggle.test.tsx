import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it } from "vitest";
import es from "../../../../../messages/es.json";
import { ThemeProvider } from "@/shared/providers/theme-provider";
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
  it("ofrece solo Claro y Oscuro, con nombre accesible traducido", () => {
    renderToggle();
    expect(screen.getByRole("group", { name: "Tema" })).toBeInTheDocument();
    expect(
      screen.getAllByRole("button").map((b) => b.getAttribute("aria-label")),
    ).toEqual(["Claro", "Oscuro"]);
  });

  it.each([[null], ["system"]])("empieza en claro (guardado: %s)", (stored) => {
    if (stored) localStorage.setItem("theme", stored);
    renderToggle();
    expect(screen.getByRole("button", { name: "Claro" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(document.documentElement).not.toHaveClass("dark");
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
