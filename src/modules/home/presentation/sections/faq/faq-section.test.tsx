import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { FAQ_IDS } from "@/modules/home/data";
import { FaqSection } from "./faq-section";

describe("FaqSection", () => {
  it("acordeón exclusivo: la primera abierta y todas las respuestas en el HTML", () => {
    const { container } = render(
      <NextIntlClientProvider locale="es" messages={es}>
        <FaqSection />
      </NextIntlClientProvider>,
    );
    const items = [...container.querySelectorAll("details")];
    expect(items).toHaveLength(FAQ_IDS.length);
    expect(items.map((item) => item.open)).toEqual(
      FAQ_IDS.map((_, index) => index === 0),
    );
    expect(new Set(items.map((item) => item.getAttribute("name")))).toEqual(
      new Set(["faq"]),
    );
    for (const id of FAQ_IDS) {
      expect(container).toHaveTextContent(es.Faq.items[id].answer);
    }
  });
});
