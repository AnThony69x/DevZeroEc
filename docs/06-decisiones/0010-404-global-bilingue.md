# ADR-0010 · 404 global bilingüe con `global-not-found` (experimental)

- **Estado:** Aceptada, con riesgo conocido
- **Fecha:** 2026-12-01

## Contexto
El layout raíz vive bajo un segmento dinámico (`app/[locale]/layout.tsx`). Con `cacheComponents`, las dos formas habituales de servir un 404 fallan (detalle en [cache-components.md](../02-arquitectura/cache-components.md)): una ruta comodín con `notFound()` entrega el cuerpo vacío o un estado 200, y ambas se pintan solo en el cliente. Un 404 que responde 200 es un *soft 404* para los buscadores.

## Decisión
Usar `src/app/global-not-found.tsx` con `experimental.globalNotFound: true`, que Next documenta para el caso "layout raíz bajo un segmento dinámico de primer nivel". Como esa página no conoce el idioma, es **bilingüe**: muestra español e inglés con los textos de `messages/*.json` (vía `createTranslator`, nada escrito a mano) y enlaza a `/es` y `/en`. Responde **404 real** con HTML completo.

Se eliminan la ruta comodín y el `not-found.tsx` por idioma, que ya no se usan (si más adelante una ruta dinámica llama a `notFound()`, se reintroduce un `not-found.tsx` en `[locale]`).

## Alternativas descartadas
- **Ruta comodín + `not-found.tsx` por idioma:** probadas; estado 200 o cuerpo vacío.
- **Comprobar las rutas conocidas en el `proxy`:** exige mantener la lista de rutas en dos sitios.
- **Aceptar el 200 con `noindex`:** *soft 404* y página en blanco sin JavaScript.

## Consecuencias
- Depende de una API **experimental**: puede cambiar en una versión menor. El CI y las pruebas de la fase 7 (Playwright) deben comprobar que `/es/no-existe` devuelve 404 con contenido.
- Si la API desaparece o se rompe, el plan B es la comprobación de rutas en el `proxy`.
- Los textos del 404 (`NotFound` en `messages/`) siguen siendo parte de la paridad es/en.
