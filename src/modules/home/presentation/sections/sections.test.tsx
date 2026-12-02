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
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <AboutSection />
      <TechnologiesSection />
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
      "Soluciones para tu negocio.",
      "Productos y proyectos.",
      "De la idea al producto, paso a paso.",
      "Creamos soluciones con propósito.",
      "Con qué construimos",
      "Preguntas frecuentes",
      "¿Tienes una idea? Hagámosla realidad.",
    ]);
  });

  it("en inglés, los mismos títulos en inglés", () => {
    renderLanding("en");
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      "Solutions for your business.",
      "Products and projects.",
      "From idea to product, step by step.",
      "We create solutions with purpose.",
      "What we build with",
      "Frequently asked questions",
      "Have an idea? Let's make it real.",
    ]);
  });

  it("los enlaces de la barra siguen el orden de las secciones", () => {
    const { container } = renderLanding("es");
    const links = navItems(true)
      .filter((item) => item.href.startsWith("/#"))
      .map((item) => item.href.slice(2));
    const sections = [...container.querySelectorAll("section[id]")]
      .map((node) => node.id)
      .filter((id) => links.includes(id));
    expect(sections).toEqual(links);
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
      "Creamos soluciones con propósito.",
      "Soluciones para tu negocio.",
      "Con qué construimos",
    ]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }
  });

  it("los textos dibujados en las miniaturas quedan ocultos a lectores de pantalla", () => {
    const { container } = renderLanding("es");
    const labels = [...container.querySelectorAll("#services svg text")];
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(label.closest("[aria-hidden=true]")).not.toBeNull();
    }
  });

  it("muestra todos los servicios, cada uno con título y resumen", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Soluciones para tu negocio.",
    });
    const titles = within(region).getAllByRole("heading", { level: 3 });
    expect(titles).toHaveLength(SERVICES.length);
    for (const [index, title] of titles.entries()) {
      // Toda la tarjeta es un solo enlace a su servicio.
      expect(title.closest("a")).toHaveAttribute(
        "href",
        expect.stringContaining(`/services#${SERVICES[index].slug}`),
      );
    }
  });

  it("los pasos del proceso forman una lista ordenada", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "De la idea al producto, paso a paso.",
    });
    expect(within(region).getAllByRole("listitem")).toHaveLength(4);
    expect(region.querySelector("ol")).not.toBeNull();
  });

  it("los botones principales llevan a /contact y a los productos", () => {
    renderLanding("es");
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.endsWith("/contact"))).toBe(true);
    expect(hrefs.some((h) => h?.endsWith("#projects"))).toBe(true);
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
      name: "Productos y proyectos.",
    });
    expect(
      within(region).getAllByRole("heading", { level: 3 })[0],
    ).toHaveTextContent("TableOS");
    expect(
      within(region).getByRole("link", { name: "Ver proyecto" }),
    ).toHaveAttribute("href", "https://tableos.lat/");
  });

  it("TableOS va primero con funciones y botón; el sitio propio no se enlaza a sí mismo", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Productos y proyectos.",
    });
    const [first, second] = within(region)
      .getAllByRole("heading", { level: 3 })
      .map((title) => title.parentElement!);
    expect(first).toHaveTextContent("TableOS");
    expect(
      within(first)
        .getByRole("list", { name: es.Projects.features })
        .querySelectorAll("li"),
    ).toHaveLength(4);
    expect(within(second).queryByRole("link")).toBeNull();
  });

  it("el proyecto mostrado se presenta como propio, no como de un cliente", () => {
    renderLanding("es");
    const region = screen.getByRole("region", {
      name: "Productos y proyectos.",
    });
    expect(within(region).getAllByText("Proyecto propio")).toHaveLength(
      PROJECTS.length,
    );
    expect(PROJECTS.every((project) => project.kind === "own")).toBe(true);
  });
});
