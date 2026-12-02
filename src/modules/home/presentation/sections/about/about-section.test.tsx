import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { AboutSection } from "./about-section";

describe("AboutSection", () => {
  it("muestra los tres pilares, el enfoque en tres pasos, misión, visión y el origen", () => {
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <AboutSection />
      </NextIntlClientProvider>,
    );
    const pillars = screen.getByRole("list", { name: es.About.pillarsLabel });
    expect(within(pillars).getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(3);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual([
      es.About.principles.approach.title,
      es.About.principles.mission.title,
      es.About.principles.vision.title,
    ]);
    expect(screen.getByText(es.About.madeIn)).toBeInTheDocument();
  });
});
