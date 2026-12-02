import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import { SERVICES } from "@/content/services";
import en from "../../../../../../messages/en.json";
import { ServiceDetailList } from "./service-detail-list";

describe("ServiceDetailList", () => {
  it("un artículo con ancla, título y enlace de cotización por servicio", () => {
    const { container } = render(
      <NextIntlClientProvider locale="en" messages={en}>
        <ServiceDetailList />
      </NextIntlClientProvider>,
    );
    expect(screen.getAllByRole("article")).toHaveLength(SERVICES.length);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(
      SERVICES.length,
    );
    for (const { slug } of SERVICES) {
      expect(container.querySelector(`#${slug}`)).not.toBeNull();
    }
    expect(screen.getAllByRole("link", { name: /Get a quote/ })).toHaveLength(
      SERVICES.length,
    );
  });
});
