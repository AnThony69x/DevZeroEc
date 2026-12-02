# Cache Components (`cacheComponents`) en este proyecto

`next.config.ts` trae `cacheComponents: true` y `partialPrefetching: true` (los activó `create-next-app` 16.4). Cambia las reglas del juego: **todo lo que depende de la petición o del tiempo debe declararse**, o el build falla. Esto es lo que se aprendió en la fase 2, con la documentación oficial de Next 16.4 (consultada con Context7: `node_modules/next/dist/docs/` no es legible por los permisos del entorno).

## Reglas prácticas

| Si necesitas… | Haz esto | Ejemplo en el proyecto |
| --- | --- | --- |
| La fecha u hora actual (`new Date()`, `Date.now()`, `Math.random()`) | Envuelve la lectura en una función con `"use cache"` + `cacheLife(...)`. El valor entra en el contenido estático y se renueva | `src/shared/lib/current-year.ts` |
| Un número en un texto traducido | Pásalo como **string**: `{year}` con un número se formatea ("2,026") | `footer("rights", { year })` |
| La ruta actual en un componente cliente (`usePathname`) | Solo es seguro en rutas prerenderizadas. Si la ruta se vuelve dinámica, necesita `<Suspense>` | `language-switcher.tsx` |
| `params`, `cookies()`, `headers()` en una ruta dinámica | Dentro de `<Suspense>`, o la ruta pasa a ser bloqueante (`export const instant = false`) | — |
| Un 404 real (estado HTTP 404 y HTML completo) | `notFound()` **antes** de cualquier `await` o `Suspense`. Para URL desconocidas bajo `[locale]`, usar `global-not-found` | ADR-0010 |

## Por qué `notFound()` en una ruta comodín no sirve aquí

Se probó `app/[locale]/[...rest]/page.tsx` + `app/[locale]/not-found.tsx` (el patrón habitual de next-intl). Con `cacheComponents`:

1. Sin tocar `params` el build funciona, pero la respuesta llega con **cuerpo vacío** (`<html id="__next_error__"><body></body>`).
2. Leyendo `params` el build exige `Suspense`, y un `notFound()` tras un `Suspense` entrega **estado 200** con `noindex` y la página se pinta solo en el cliente.

La salida soportada es `global-not-found` (experimental) con `experimental.globalNotFound: true`. Ver [ADR-0010](../06-decisiones/0010-404-global-bilingue.md).

## Cómo comprobarlo siempre

El build **y** una petición real: `pnpm build && pnpm exec next start -p 3111`, y comprobar con `curl -I` el estado HTTP y que el cuerpo tiene contenido. Que compile no demuestra que el 404 sea un 404. Al terminar, cerrar el servidor **por puerto** (`lsof -ti tcp:3111`): el proceso cambia de nombre y `pkill -f "next start"` no lo encuentra.

## Referencias

- Next.js · Cache Components, `use cache`, `cacheLife`, `instant`, `global-not-found` (documentación oficial 16.4)
- next-intl · routing, `proxy.ts`, `setRequestLocale`
