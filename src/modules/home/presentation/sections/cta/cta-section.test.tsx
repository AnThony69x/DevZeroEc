import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { mockMedia } from "@/test/media";
import { CtaSection } from "./cta-section";

describe("CtaSection", () => {
  it("lleva al formulario, muestra las dos notas y no inventa WhatsApp", () => {
    mockMedia({ reduced: true });
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <CtaSection />
      </NextIntlClientProvider>,
    );
    expect(screen.getByRole("link", { name: es.Cta.button })).toHaveAttribute(
      "href",
      expect.stringContaining("/contact"),
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByRole("link", { name: /whatsapp/i })).toBeNull();
  });
});
