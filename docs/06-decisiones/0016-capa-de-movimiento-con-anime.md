# ADR-0016 · Capa de movimiento de la landing con Anime.js

- **Estado:** Aceptada (sustituye la parte de [ADR-0011](0011-efectos-del-paquete-b-sin-motor.md) y [ADR-0015](0015-anime-js.md) sobre no usar motor)
- **Fecha:** 2026-12-02

## Contexto
El usuario pidió una experiencia de movimiento en toda la página con Anime.js (4.5.0).

## Decisión
- Un único componente hoja, `shared/components/animations/page-motion/`: `PageMotion` (cliente) descarga el motor **después de montar** y nunca con movimiento reducido. Las secciones siguen siendo Server Components y solo declaran `data-motion="…"`.
- Atributos: `stagger` (entrada escalonada de los hijos), `draw` (iconos que se dibujan, `createDrawable`), `tilt` (profundidad con el cursor, `createAnimatable` + `spring`), `bars` y `float` (maqueta del Hero, solo en pantalla, `onScroll`), `parallax` y `timeline` (sincronizados con el desplazamiento).
- La sección que se lee se marca en la barra con un único subrayado que se desliza (`indicator`) hasta ella o hasta el enlace bajo el cursor.
- `story`: línea de tiempo de la maqueta del Hero (entra un pedido y llega el aviso al teléfono, sin datos).
- El proceso es una línea de tiempo vertical: `createDrawable` + `onScroll` con `sync` rellenan la línea hasta la mitad de la pantalla y cada `data-step` queda `pending`, `current` o `done`; sin estado (sin JS o movimiento reducido) se ve completada. No fija ni altera el scroll.
- Al cambiar de página (no en la primera carga) `<main>` hace un fundido corto.
- Formulario: sacudida del campo con error y confirmación dibujada, solo CSS.
- **CSS** para lo que CSS resuelve: entrada del Hero y de la barra, subrayado de enlaces, menú móvil y preguntas (`::details-content`).
- Se retira `Reveal` (sustituido por `stagger`).
- Reglas: nada visible se oculta (solo lo que está bajo el pliegue); sin JavaScript todo se ve; el `<h1>` (LCP) no se anima; un solo mecanismo por elemento.

## Alternativas descartadas
- **`splitText` en títulos:** reescribe nodos de texto que React actualiza al cambiar de idioma, y animar el `<h1>` retrasaría el LCP.
- **Draggable, partículas de fondo:** no hay un elemento que lo justifique; las partículas se habían retirado a petición del usuario.

## Consecuencias
- JavaScript inicial sin cambios (203,5 kB gzip); el motor son ~23 kB adicionales diferidos (presupuesto de diferidos: 80 kB).
- `::details-content` e `interpolate-size` no están en todos los navegadores: sin soporte, abren sin transición.
- La capa se verifica en navegador real (jsdom no tiene `onScroll`/`IntersectionObserver` completos).

## Cambio posterior (2026-12-02)

`tilt` y `parallax` se eliminaron por no usarse en ninguna sección.
