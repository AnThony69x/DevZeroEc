# Componentes de terceros copiados al proyecto

React Bits, Magic UI, Aceternity UI y similares entregan **código fuente** que pasa a ser nuestro. Este registro permite saber de dónde vino cada pieza, bajo qué licencia y si hay que revisarla al actualizar. Reglas: [`.claude/rules/animaciones-y-efectos.md`](../../.claude/rules/animaciones-y-efectos.md) y [ADR-0008](../06-decisiones/0008-fuentes-visuales-y-motores.md).

Los componentes marcados como **inspirados** son reimplementaciones propias: se leyó el código original ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)) pero no se copió, así que la licencia no se arrastra; se anota la fuente por trazabilidad.

Antes de añadir una fila: leer el código instalado, adaptarlo (tokens, i18n, `motion/react`, tema claro, movimiento reducido) y anotar las dependencias nuevas en [stack.md](../02-arquitectura/stack.md).

| Fecha | Componente | Origen y comando | Licencia | Dónde está | Adaptaciones | Dependencias nuevas |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-01 | `GridBackground` | **Adaptado** de `grid-pattern` (Magic UI), descargado de `https://magicui.design/r/grid-pattern.json` | MIT | `src/shared/components/animations/grid-background/grid-background.tsx` | Sin props de cuadrados; tokens (`stroke-foreground/10`); máscara radial | ninguna |
| 2026-12-01 | `Reveal` | Propio, **inspirado** en `blur-fade` (Magic UI) | — | `animations/reveal/reveal.tsx` | `IntersectionObserver` + CSS en lugar de Motion | ninguna |
| 2026-12-01 | `HeroTerminal` (`.typed`) | Propio, **inspirado** en `terminal` y `typing-animation` (Magic UI) | — | `modules/home/presentation/sections/hero/components/hero-terminal/hero-terminal.tsx` | Solo CSS (`steps()`); texto siempre en el DOM; movimiento reducido | ninguna |
| 2026-12-01 | `SpotlightCard` | Propio, **inspirado** en `SpotlightCard` (React Bits) | — | `ui/spotlight-card/spotlight-card.tsx` | Variables CSS `--x/--y`; solo con ratón | ninguna |
| 2026-12-01 | `Magnetic` | Propio, **inspirado** en `Magnet` (React Bits) | — | `animations/magnetic/magnetic.tsx` | Sin solucionador de muelles; transición CSS | ninguna |
| 2026-12-01 | `.btn-shimmer` | Propio, **inspirado** en `shimmer-button` (Magic UI) | — | `src/styles/animations.css` | Barrido lineal en CSS, sin gradientes cónicos | ninguna |
| 2026-12-01 | `.hero-glow` | Propio, **inspirado** en `Spotlight` (Aceternity) | — | `src/styles/animations.css` | Gradiente radial en vez del filtro SVG de 3787×2842 px | ninguna |
| 2026-12-01 | `CodeParticles` | **Propio** (sin equivalente en las librerías) | — | `animations/code-particles/` (componente + motor) | Canvas 2D, motor puro probado | ninguna |

## Licencias a tener presentes

| Fuente | Licencia | Nota |
| --- | --- | --- |
| React Bits | MIT + Commons Clause | Uso permitido dentro de una aplicación, sitio o producto; no se revenden los componentes sueltos |
| Magic UI | MIT | — |
| Aceternity UI | Componentes gratuitos; bloques **Pro** de pago | No copiar bloques Pro sin licencia |
| GSAP | Licencia propia gratuita | Revisar términos en gsap.com antes de producción |
