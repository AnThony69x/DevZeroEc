import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "../../../../../messages/en.json";
import es from "../../../../../messages/es.json";
import { BackHome } from "./back-home";

describe("BackHome", () => {
  it.each([
    ["es", es, "services", "/es#services"],
    ["en", en, undefined, "/en"],
  ] as const)(
    "en %s apunta al inicio y a su sección",
    (locale, messages, section, href) => {
      render(
        <NextIntlClientProvider locale={locale} messages={messages}>
          <BackHome section={section} />
        </NextIntlClientProvider>,
      );
      expect(
        screen.getByRole("link", { name: messages.Common.backHome }),
      ).toHaveAttribute("href", href);
    },
  );
});
