import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "../../../../../../messages/en.json";
import es from "../../../../../../messages/es.json";
import { PrivacyContent } from "./privacy-content";

describe.each([
  ["es", es],
  ["en", en],
] as const)("PrivacyContent (%s)", (locale, messages) => {
  it("avisa de que es un borrador y explica cada punto", () => {
    render(
      <NextIntlClientProvider locale={locale} messages={messages}>
        <PrivacyContent />
      </NextIntlClientProvider>,
    );
    expect(screen.getByRole("note")).toHaveTextContent(messages.Privacy.draft);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(
      Object.keys(messages.Privacy.sections).length,
    );
  });
});
