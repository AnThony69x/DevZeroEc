import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../messages/es.json";
import { Footer } from "./footer";

function renderFooter(channels: Parameters<typeof Footer>[0]["channels"]) {
  render(
    <NextIntlClientProvider locale="es" messages={es}>
      <Footer
        brand="DevZeroEc"
        subtitle="s"
        description="d"
        location="Ecuador"
        rights="r"
        columns={[]}
        channels={channels}
        backToTop="Volver arriba"
      />
    </NextIntlClientProvider>,
  );
}

describe("Footer", () => {
  it("sin datos de contacto solo ofrece volver arriba", () => {
    renderFooter([]);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Volver arriba" })).toHaveAttribute(
      "href",
      "#top",
    );
  });

  it("muestra con icono y nombre los canales que reciba", () => {
    renderFooter([{ id: "email", href: "mailto:a@b.co", label: "Correo" }]);
    expect(screen.getByRole("link", { name: "Correo" })).toHaveAttribute(
      "href",
      "mailto:a@b.co",
    );
  });
});
