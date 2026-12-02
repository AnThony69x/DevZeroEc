"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/** Claro (por defecto) u oscuro, con clase `dark` en <html> y sin parpadeo inicial. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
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
