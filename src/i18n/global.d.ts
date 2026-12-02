import type { routing } from "./routing";
import type messages from "../../messages/es.json";

// Tipa las claves de traducción y los idiomas: una clave inexistente falla en `pnpm typecheck`.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
