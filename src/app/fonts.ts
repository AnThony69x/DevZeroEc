import localFont from "next/font/local";

// Fuentes únicas del sitio (layout y 404 global), servidas desde el repositorio: así no dependen de que
// el servidor pueda descargarlas de Google Fonts (si falla, Next usa en silencio una fuente de reserva).
// Subconjunto latino (cubre es/en). Licencia SIL OFL: src/app/_fonts/*-OFL.txt.
export const inter = localFont({
  src: "./_fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
});
export const jetbrainsMono = localFont({
  src: "./_fonts/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
});
