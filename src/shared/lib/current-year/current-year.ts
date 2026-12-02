import { cacheLife } from "next/cache";

/**
 * Año actual como texto (evita que un número se formatee como "2,026").
 * Con `cacheComponents`, leer la hora exige "use cache": el valor entra en el contenido estático
 * y se renueva cada día sin esperar a un nuevo despliegue.
 */
export async function getCurrentYear(): Promise<string> {
  "use cache";
  cacheLife("days");
  return String(new Date().getFullYear());
}
