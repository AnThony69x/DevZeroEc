// Servicios: los usan la landing, la página de servicios y el formulario de contacto, por eso viven en content/.
// Texto: messages/*.json → Services.items.<slug> y ServicesPage.items.<slug>.
// CONTENIDO PROVISIONAL: la lista real está por definir (docs/01-producto/contenido-provisional.md).
import {
  Compass,
  Globe,
  PenTool,
  Plug,
  Smartphone,
  Wrench,
} from "lucide-react";

export const SERVICES = [
  { slug: "web", icon: Globe },
  { slug: "mobile", icon: Smartphone },
  { slug: "custom", icon: Wrench },
  { slug: "integrations", icon: Plug },
  { slug: "design", icon: PenTool },
  { slug: "consulting", icon: Compass },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];
