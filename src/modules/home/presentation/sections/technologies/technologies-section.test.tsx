import { existsSync, readdirSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import es from "../../../../../../messages/es.json";
import { TECHNOLOGIES, TECHNOLOGY_LOGOS } from "@/modules/home/data";
import { TechnologiesSection } from "./technologies-section";

describe("TechnologiesSection", () => {
  it("solo AWS y OpenAI van sin logo y no sobra ningún archivo", () => {
    expect(TECHNOLOGIES.filter((name) => !TECHNOLOGY_LOGOS[name])).toEqual([
      "AWS",
      "OpenAI API",
    ]);
    const files = Object.values(TECHNOLOGY_LOGOS).map((file) => `${file}.svg`);
    for (const file of files) {
      expect(existsSync(`public/tech/${file}`)).toBe(true);
    }
    expect(
      readdirSync("public/tech")
        .filter((file) => file.endsWith(".svg"))
        .sort(),
    ).toEqual(files.sort());
  });

  it("una sola franja con cada tecnología una vez", () => {
    render(
      <NextIntlClientProvider locale="es" messages={es}>
        <TechnologiesSection />
      </NextIntlClientProvider>,
    );
    const list = screen.getByRole("list", { name: es.Technologies.title });
    const names = within(list)
      .getAllByRole("listitem")
      .map((item) => item.textContent);
    expect(names).toEqual([...TECHNOLOGIES]);
    expect(new Set(names).size).toBe(names.length);
  });
});
