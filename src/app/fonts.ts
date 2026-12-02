import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Fuentes únicas del sitio (se usan en el layout y en la 404 global). Variables CSS: docs/03-diseno/design-system.md
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});
export const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
});
