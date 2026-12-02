import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../../../messages/es.json";
import { CtaBand } from "./cta-band";

describe("CtaBand", () => {
  it("lleva al formulario", () => {
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <CtaBand />
      </NextIntlClientProvider>,
    );
    expect(
      screen.getByRole("link", { name: es.Cta.band.button }),
    ).toHaveAttribute("href", expect.stringContaining("/contact"));
  });
});
