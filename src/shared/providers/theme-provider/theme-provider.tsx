"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/** Claro / oscuro / sistema, con clase `dark` en <html> y sin parpadeo inicial. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      // El script anti-parpadeo solo debe ejecutarse desde el HTML del servidor. Cuando el layout se vuelve
      // a pintar en el navegador (cambio de idioma), React 19 avisa por ese <script>: ahí se marca como datos.
      scriptProps={
        typeof window === "undefined" ? undefined : { type: "application/json" }
      }
    >
      {children}
    </NextThemesProvider>
  );
}
