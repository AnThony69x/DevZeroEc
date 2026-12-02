# Rendimiento y accesibilidad

> **Medición vigente (ADR-0016):** JavaScript inicial 203,5 kB gzip; Anime.js ~23 kB diferidos, no se descargan con movimiento reducido. Lighthouse móvil local (`next start`, 2026-12-02): rendimiento 100, accesibilidad 100, buenas prácticas 100, SEO 92 (solo `canonical`, porque la URL del sitio no coincidía con la del servidor de prueba); FCP y LCP 0,9 s, TBT 50 ms, CLS 0.

Los efectos visuales son el mayor riesgo de rendimiento. Estos límites son **requisitos**, no deseos.

## Presupuesto de rendimiento (móvil, conexión 4G)

| Métrica | Objetivo |
| --- | --- |
| Lighthouse Performance | ≥ 90 |
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| JS de la ruta crítica de `/[locale]` | **≤ 215 kB gzip**. Medido el 2026-12-01: una app de Next 16.4.6 **vacía** ya pesa 180,1 kB y el sitio actual 196,4 kB (el 170 anterior era inalcanzable) |
| JS de efectos, **diferido** (tras pintar) | ≤ 80 kB gzip adicionales (Motion `domAnimation` 29 kB, WebGL…). Ver [catalogo-de-efectos.md](catalogo-de-efectos.md) |
| Peso de imagen hero | ≤ 200 kB (AVIF/WebP vía `next/image`) |

## Reglas

- **El `<h1>` del Hero es el elemento LCP**: ningún efecto puede dejarlo invisible hasta que cargue JavaScript.
- **Medido tras la fase 4: 198,1 kB de JS crítico en `/es`** (suelo del framework 180,1). Margen restante bajo el presupuesto de 215 kB: ~17 kB.
- Si hace falta Motion: `LazyMotion` y `m` (núcleo 5,5 kB; funciones diferidas), nunca `motion.div` (47,8 kB). Hoy no está instalado ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)).
- **Los componentes de cliente (`"use client"`) usan `cx()`, no `cn()`**: `cn()` incluye `tailwind-merge` (~10 kB gzip) y lo enviaría al navegador. Lo vigila `src/shared/lib/client-bundle.test.ts`.
- Un efecto de cursor o de canvas solo se descarga si el visitante tiene ratón y no pidió movimiento reducido (`useInteractiveEffects`).
- Para medir: `pnpm build`, servidor de producción y gzip -9 de cada `.js` de la ruta (método en el catálogo de efectos).

- Server Components por defecto; `'use client'` solo en hojas.
- Efectos pesados (canvas, partículas, grid dinámico) con `next/dynamic` y `ssr: false`, cargados **después** del contenido principal, y pausados cuando no están en pantalla (`IntersectionObserver`).
- Animar solo `transform` y `opacity`. Nada de animar `width`, `top` ni `box-shadow` en bucle.
- Un solo bucle de `requestAnimationFrame` compartido por los efectos del cursor.
- Fuentes con `next/font`; imágenes con `next/image` y `sizes`; sin `<img>` sueltas.
- Sin librerías de animación duplicadas; revisar el tamaño del bundle antes de añadir una.
- En táctil o `pointer: coarse` se desactivan los efectos que dependen del cursor.
- Con `prefers-reduced-motion: reduce`: sin animación de movimiento, sin partículas, sin parallax; los contenidos son visibles desde el inicio.
- `prefers-reduced-data`/ahorro de datos: no cargar video ni efectos canvas (cuando el navegador lo soporte).

## Accesibilidad (WCAG 2.2 AA)

- Navegación completa por teclado; orden de foco lógico; enlace "Saltar al contenido".
- Foco visible en ambos temas.
- HTML semántico: `header`, `nav`, `main`, `footer`, un `<h1>`, jerarquía de encabezados sin saltos.
- Contraste AA en ambos temas ([temas](temas-claro-oscuro.md)).
- Formularios: `<label>` por campo, errores asociados con `aria-describedby`, `aria-live="polite"` para el resultado del envío.
- Elementos decorativos con `aria-hidden="true"`. Contenido que solo aparece al animar debe existir en el DOM.
- `lang` correcto en `<html>` y `lang` en fragmentos de otro idioma.
- Objetivos táctiles ≥ 24×24 px (preferible 44×44).
- Animaciones que duren más de 5 s o parpadeen: prohibidas (parpadeo > 3 veces/segundo).

## Cómo se verifica

Lighthouse en móvil en ambos temas y ambos idiomas, axe (extensión o `@axe-core/playwright` en e2e), prueba manual con teclado y con `prefers-reduced-motion`. Ver [testing.md](../04-desarrollo/testing.md).
