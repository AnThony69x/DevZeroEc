# ADR-0014 · Rediseño visual: estudio de software, oscuro y minimalista

- **Estado:** Aceptada (matiza [ADR-0011](0011-efectos-del-paquete-b-sin-motor.md): la terminal y las partículas se retiran)
- **Fecha:** 2026-12-02

## Contexto
El usuario pidió un rediseño con aspecto de estudio de software consolidado: sin la ventana de terminal ni elementos de «código flotante», con maquetas de producto y una paleta más sobria.

## Decisión
- **Paleta oscura:** fondo `#0a0a0a`, superficie `#111411`, acento `#35f58a`, texto `#f5f5f5`, secundario `#929292` (contraste AA probado). El tema claro se mantiene.
- **Tipografía:** Inter también en los títulos; se retira Space Grotesk (una fuente menos que descargar). JetBrains Mono queda para etiquetas.
- **Hero centrado** con una composición de panel web y app móvil dibujada con tokens (`HeroVisual`): sin texto, cifras ni clientes, decorativa (`aria-hidden`) y sin JavaScript.
- **Retirados:** terminal animada, partículas de código (`CodeParticles`) y la cuadrícula del Hero (sigue en las cabeceras interiores).
- **Proyectos** con captura **real** del producto (`public/images/projects/`) mediante `next/image`.
- **Sin Motion:** entrada con CSS (`.rise`), `Reveal` y transiciones, todo con su regla de movimiento reducido.
- Orden del inicio: Hero, Tecnologías, Servicios, Proyectos, Nosotros, Proceso, Por qué nosotros, Preguntas, CTA.

## Alternativas descartadas
- **Instalar Motion** para entradas y hover: CSS basta.
- **Maquetas con datos de ejemplo:** parecerían métricas reales.

## Consecuencias
- La captura del proyecto propio hay que rehacerla cuando cambie el diseño.
- `next/image` añade ~5 kB de JavaScript (198,2 → 203,5 kB gzip; presupuesto 215).
