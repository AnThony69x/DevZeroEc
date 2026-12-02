// Servicios: los usan la landing, la página de servicios, el pie y el formulario de contacto, por eso viven en content/.
// Texto: messages/*.json → Services.items.<slug> y ServicesPage.items.<slug>.
// Lista confirmada por el equipo (docs/01-producto/contenido-provisional.md).
import {
  BrainCircuit,
  Cloud,
  Globe,
  PenTool,
  Smartphone,
  Wrench,
} from "lucide-react";

export const SERVICES = [
  { slug: "web", icon: Globe },
  { slug: "mobile", icon: Smartphone },
  { slug: "custom", icon: Wrench },
  { slug: "ai", icon: BrainCircuit },
  { slug: "cloud", icon: Cloud },
  { slug: "design", icon: PenTool },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];
