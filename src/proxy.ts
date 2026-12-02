import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16: "proxy" sustituye a "middleware". Negocia el idioma y redirige a /es o /en.
export default createMiddleware(routing);

export const config = {
  // Todo menos /api, /trpc, /_next, /_vercel y archivos con extensión (favicon.ico…)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
