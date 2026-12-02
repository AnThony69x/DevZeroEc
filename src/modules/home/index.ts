export { HeroSection } from "./presentation/sections/hero";
export { AboutSection } from "./presentation/sections/about";
export { ServicesSection } from "./presentation/sections/services";
export { TechnologiesSection } from "./presentation/sections/technologies";
export { ProjectsSection } from "./presentation/sections/projects";
export { ProcessSection } from "./presentation/sections/process";
export { CtaSection } from "./presentation/sections/cta";

import { PROJECTS, SERVICES } from "./data";

/** La landing y la navegación muestran "proyectos" solo cuando hay proyectos reales. */
export const HAS_PROJECTS = PROJECTS.length > 0;

/** Identificadores de servicio (para el selector del formulario de contacto). */
export const SERVICE_SLUGS = SERVICES.map((service) => service.slug);
