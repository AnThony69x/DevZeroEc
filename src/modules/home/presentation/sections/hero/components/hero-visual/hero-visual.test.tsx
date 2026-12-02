import { fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import en from "../../../../../../../../messages/en.json";
import es from "../../../../../../../../messages/es.json";
import { HeroVisual } from "./hero-visual";

const renderDemo = (locale: "es" | "en" = "es") =>
  render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === "es" ? es : en}
    >
      <HeroVisual />
    </NextIntlClientProvider>,
  );

// Con movimiento reducido no se carga Anime.js y todo debe funcionar igual.
beforeEach(() => mockMedia({ reduced: true }));

describe("HeroVisual (demostración interactiva)", () => {
  it("avisa de que los datos son ficticios y no deja nada pendiente de animar", () => {
    const { container } = renderDemo();
    expect(screen.getByText(es.Hero.demo.caption)).toBeVisible();
    expect(container.querySelector("[data-entrance]")).toBeNull();
  });

  it("cada botón lateral cambia la vista", () => {
    renderDemo("en");
    const analytics = screen.getByRole("button", {
      name: en.Hero.demo.views.analytics.name,
    });
    fireEvent.click(analytics);
    expect(analytics).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(en.Hero.demo.views.analytics.cards.a),
    ).toBeVisible();
  });

  it("al enfocar una barra aparece su valor y al salir desaparece", () => {
    renderDemo();
    const bar = screen.getByRole("button", { name: "Barra 8: 92" });
    fireEvent.focus(bar);
    expect(screen.getByRole("tooltip")).toHaveTextContent("92");
    fireEvent.blur(bar);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("al elegir una fila queda activa y el indicador se mueve", () => {
    renderDemo();
    const row = screen.getByRole("button", {
      name: new RegExp(es.Hero.demo.views.overview.rows.c),
    });
    fireEvent.click(row);
    expect(row).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("demo-indicator").style.transform).toBe(
      "translateY(200%)",
    );
  });

  it("el botón del teléfono añade avisos, con un máximo de tres", () => {
    renderDemo();
    const list = screen.getByRole("list", {
      name: es.Hero.demo.notifications,
    });
    const notify = screen.getByRole("button", { name: es.Hero.demo.notify });
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
    for (let i = 0; i < 5; i++) fireEvent.click(notify);
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
  });
});
