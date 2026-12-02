import { clsx, type ClassValue } from "clsx";

/**
 * Une clases condicionales SIN resolver conflictos de Tailwind. Es la versión para componentes de cliente
 * (`"use client"`): `cn()` incluye `tailwind-merge`, que añade ~10 kB gzip al JavaScript del navegador.
 * En componentes de servidor usa `cn()`.
 */
export function cx(...inputs: ClassValue[]) {
  return clsx(inputs);
}
