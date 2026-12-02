import { existsSync, readdirSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { TECHNOLOGY_GROUPS, TECHNOLOGY_LOGOS } from "@/modules/home/data";
import { TechnologiesSection } from "./technologies-section";

const names = [
  ...new Set(TECHNOLOGY_GROUPS.flatMap((group) => [...group.items])),
];

describe("TechnologiesSection", () => {
  it("solo AWS y OpenAI van sin logo y no sobra ningún archivo", () => {
    expect(names.filter((name) => !TECHNOLOGY_LOGOS[name])).toEqual([
      "AWS",
      "OpenAI API",
    ]);
    const files = Object.values(TECHNOLOGY_LOGOS).map((file) => `${file}.svg`);
    for (const file of files)
      expect(existsSync(`public/tech/${file}`)).toBe(true);
    expect(
      readdirSync("public/tech")
        .filter((file) => file.endsWith(".svg"))
        .sort(),
    ).toEqual(files.sort());
  });

  it("una tarjeta enfocable por categoría, con sus tecnologías", () => {
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <TechnologiesSection />
      </NextIntlClientProvider>,
    );
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(TECHNOLOGY_GROUPS.length);
    for (const card of cards) expect(card).toHaveAttribute("tabindex", "0");
    expect(
      screen.getByRole("article", { name: es.Technologies.groups.cloud.title }),
    ).toHaveTextContent("AWS");
  });
});
