import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "../../../../../messages/en.json";
import es from "../../../../../messages/es.json";
import { NAV_ITEMS, navItems } from "@/content/site";
import { PROJECTS } from "@/modules/home/data";
import { SERVICES } from "@/content/services";
import { AboutSection } from "./about";
import { CtaSection } from "./cta";
import { FaqSection } from "./faq";
import { WhyUsSection } from "./why-us";
import { HeroSection } from "./hero";
import { ProcessSection } from "./process";
import { ProjectsSection } from "./projects";
import { ServicesSection } from "./services";
import { TechnologiesSection } from "./technologies";

function renderLanding(locale: "es" | "en") {
  return render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === "es" ? es : en}
    >
      <HeroSection />
      <TechnologiesSection />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
      <ProcessSection />
      <WhyUsSection />
      <FaqSection />
      <CtaSection />
    </NextIntlClientProvider>,
  );
}

describe("landing", () => {
  it("tiene un único <h1>, el del Hero", () => {
    renderLanding("es");
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(
      "Transformamos ideas en soluciones digitales.",
    );
  });

  it("el lema del Hero está traducido en los dos idiomas", () => {
    expect(es.Hero.title).not.toBe(en.Hero.title);
    expect(en.Hero.title).toContain("We turn");
  });

  it("los títulos de sección (h2) siguen el idioma activo", () => {
    renderLanding("es");
    const titulos = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(titulos).toEqual([
      "Construimos con tecnologías modernas.",
      "Tecnología diseñada para resolver desafíos reales.",
      "Ideas que se convierten en productos digitales.",
      "Más que desarrollar software, creamos soluciones con propósito.",
      "De la idea al producto, paso a paso.",
      "No solo escribimos código. Construimos soluciones.",
      "Preguntas frecuentes",
      "¿Tienes una idea? Hagámosla realidad.",
    ]);
  });

  it("en inglés, los mismos títulos en inglés", () => {
    renderLanding("en");
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      "We build with modern technologies.",
      "Technology designed to solve real challenges.",
      "Ideas that become digital products.",
      "More than building software, we create solutions with purpose.",
      "From idea to product, step by step.",
      "We don't just write code. We build solutions.",
      "Frequently asked questions",
      "Have an idea? Let's make it real.",
    ]);
  });

  it("cada ancla de la navegación existe en la página", () => {
    const { container } = renderLanding("es");
    for (const { href } of navItems(PROJECTS.length > 0).filter((i) =>
      i.href.startsWith("/#"),
    )) {
      expect(container.querySelector(`#${href.slice(2)}`), href).not.toBeNull();
    }
  });

  it("el enlace «contact» de la navegación apunta a la página de contacto y la sección CTA tiene su ancla", () => {
    const { container } = renderLanding("es");
    expect(NAV_ITEMS.find((i) => i.id === "contact")?.href).toBe("/contact");
    expect(container.querySelector("#contact")).not.toBeNull();
  });

  it("cada sección está nombrada por su encabezado", () => {
    renderLanding("es");
    for (const name of [
      "Más que desarrollar software, creamos soluciones con propósito.",
      "Tecnología diseñada para resolver desafíos reales.",
      "Construimos con tecnologías modernas.",
    ]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }
  });

  it("muestra todos los servicios, cada uno con título y resumen", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Tecnología diseñada para resolver desafíos reales.",
    });
    const items = within(region).getAllByRole("listitem");
    expect(items).toHaveLength(SERVICES.length);
    for (const item of items) {
      expect(within(item).getByRole("heading", { level: 3 })).toBeVisible();
    }
  });

  it("los pasos del proceso forman una lista ordenada", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "De la idea al producto, paso a paso.",
    });
    expect(within(region).getAllByRole("listitem")).toHaveLength(6);
    expect(region.querySelector("ol")).not.toBeNull();
  });

  it("los botones principales llevan a /contact y a los servicios", () => {
    renderLanding("es");
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.endsWith("/contact"))).toBe(true);
    expect(hrefs.some((h) => h?.endsWith("#services"))).toBe(true);
    expect(hrefs.some((h) => h?.endsWith("/services"))).toBe(true);
  });

  it("las preguntas frecuentes se despliegan con <details> y la respuesta está en el HTML", () => {
    const { container } = renderLanding("es");
    const items = container.querySelectorAll("#faq details");
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.querySelector("p")?.textContent).toMatch(/\S/);
    }
  });

  it("TableOS va destacado en primer lugar y enlaza a su sitio", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Ideas que se convierten en productos digitales.",
    });
    expect(
      within(region).getAllByRole("heading", { level: 3 })[0],
    ).toHaveTextContent("TableOS");
    expect(
      within(region).getByRole("link", { name: "Ver proyecto" }),
    ).toHaveAttribute("href", "https://tableos.lat/");
  });

  it("el proyecto mostrado se presenta como propio, no como de un cliente", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Ideas que se convierten en productos digitales.",
    });
    expect(within(region).getAllByText("Proyecto propio")).toHaveLength(
      PROJECTS.length,
    );
    expect(PROJECTS.every((project) => project.kind === "own")).toBe(true);
  });

  it("la maqueta del Hero es decorativa y no entra en el árbol de accesibilidad", () => {
    const { container } = renderLanding("es");
    const hero = container.querySelector(
      "section[aria-labelledby=hero-title]",
    )!;
    for (const icon of hero.querySelectorAll(".rise svg")) {
      expect(icon.closest("[aria-hidden=true]")).not.toBeNull();
    }
  });
});
