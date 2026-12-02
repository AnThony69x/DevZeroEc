export { HeroSection } from "./presentation/sections/hero";
export { AboutSection } from "./presentation/sections/about";
export { ServicesSection } from "./presentation/sections/services";
export { TechnologiesSection } from "./presentation/sections/technologies";
export { ProjectsSection } from "./presentation/sections/projects";
export { ProcessSection } from "./presentation/sections/process";
export { CtaSection } from "./presentation/sections/cta";
export { FaqSection } from "./presentation/sections/faq";
export { WhyUsSection } from "./presentation/sections/why-us";

import { PROJECTS } from "./data";

/** La landing y la navegación muestran "proyectos" solo cuando hay proyectos reales. */
export const HAS_PROJECTS = PROJECTS.length > 0;
