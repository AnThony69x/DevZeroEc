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
      <AboutSection />
      <ServicesSection />
      <WhyUsSection />
      <TechnologiesSection />
      <ProjectsSection />
      <ProcessSection />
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
    expect(h1[0]).toHaveTextContent("Construimos lo que viene.");
  });

  it("el lema y la línea superior del Hero están traducidos en los dos idiomas", () => {
    expect(es.Hero.title).not.toBe(en.Hero.title);
    expect(es.Hero.eyebrow).not.toBe(en.Hero.eyebrow);
    expect(en.Hero.title).toContain("We build");
  });

  it("los títulos de sección (h2) siguen el idioma activo", () => {
    renderLanding("es");
    const titulos = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(titulos).toEqual([
      "Quiénes somos",
      "Servicios",
      "Por qué nosotros",
      "Nuestro stack tecnológico",
      "Cómo trabajamos",
      "Preguntas frecuentes",
      "¿Tienes una idea? Hagámosla realidad.",
    ]);
  });

  it("en inglés, los mismos títulos en inglés", () => {
    renderLanding("en");
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      "About us",
      "Services",
      "Why us",
      "Our technology stack",
      "How we work",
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
      "Quiénes somos",
      "Servicios",
      "Nuestro stack tecnológico",
    ]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }
  });

  it("muestra todos los servicios, cada uno con título y resumen", () => {
    renderLanding("es");
    const region = screen.getByRole("region", { name: "Servicios" });
    const items = within(region).getAllByRole("listitem");
    expect(items).toHaveLength(SERVICES.length);
    for (const item of items) {
      expect(within(item).getByRole("heading", { level: 3 })).toBeVisible();
    }
  });

  it("los pasos del proceso forman una lista ordenada", () => {
    renderLanding("es");
    const region = screen.getByRole("region", { name: "Cómo trabajamos" });
    expect(within(region).getAllByRole("listitem")).toHaveLength(4);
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

  it("no hay sección de proyectos mientras no haya proyectos reales", () => {
    const { container } = renderLanding("es");
    expect(container.querySelector("#projects")).toBeNull();
  });

  it("la terminal del Hero es decorativa y no entra en el árbol de accesibilidad", () => {
    const { container } = renderLanding("es");
    expect(
      container.querySelector("pre")?.closest("[aria-hidden]"),
    ).not.toBeNull();
  });
});
