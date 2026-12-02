import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { REASONS } from "@/modules/home/data";
import { AboutSection } from "./about-section";

describe("AboutSection", () => {
  it("muestra los tres pilares, tres razones y el origen", () => {
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <AboutSection />
      </NextIntlClientProvider>,
    );
    const pillars = screen.getByRole("list", { name: es.About.pillarsLabel });
    expect(within(pillars).getAllByRole("listitem")).toHaveLength(3);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual(REASONS.map((id) => es.About.reasons[id].title));
    expect(screen.getByText(es.About.madeIn)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: es.About.more })).toHaveAttribute(
      "href",
      "/es/about",
    );
  });
});
