# Módulo: home

**Propósito:** página principal. Presenta la empresa y lleva al visitante al contacto.
**Ruta:** `/[locale]` → `src/app/[locale]/(marketing)/page.tsx`
**Capas:** solo `presentation` (+ `data/`). API pública: `modules/home/index.ts` ([modularidad](../../02-arquitectura/modularidad.md)).

## Secciones (en orden, cada una con ancla)

| # | Sección | Ancla | Contenido | Efecto (implementado, fase 4) |
| --- | --- | --- | --- | --- |
| 1 | `hero-section` | — (es el `<h1>`) | Lema, descripción, CTA a `/contact` y a `#services`, terminal decorativa | Terminal que escribe (CSS), cuadrícula, foco de luz, fragmentos de código con el cursor, destello en el botón |
| 2 | `about-section` | `#about` | Quiénes somos + 3 principios (`data/about/`) | Revelado al hacer scroll |
| 3 | `services-section` | `#services` | Tarjetas de `content/services/` | `SpotlightCard` (foco con el cursor) + revelado escalonado |
| 4 | `technologies-section` | `#technologies` | Categorías de `data/technologies/` (`TechnologyGroup`: icono, título, descripción y etiquetas) | Revelado escalonado; etiquetas con borde de acento al pasar el cursor |
| 5 | `projects-section` | `#projects` | `data/projects/`. **No se muestra mientras esté vacío** (y su enlace tampoco) | — |
| 6 | `process-section` | `#process` | `data/process/`, lista ordenada | Revelado escalonado |
| 7 | `cta-section` | `#contact` | Llamada final a `/contact` | Botón magnético y destello |

Piezas: `hero-terminal`, `service-card`, `technology-list` en `modules/home/presentation/sections/<sección>/components/<pieza>/`; `Section` (ancla + `aria-labelledby`) y `SectionHeading` son compartidas. Cada sección es un Server Component síncrono con `useTranslations`, sin texto escrito a mano.

Los anclas son **iguales en ambos idiomas** (`#services`, `#technologies`…, definidos en `src/content/site/`); lo que se traduce es el texto del enlace. La navbar los enlaza. `/contact` no existe hasta la fase 6: los botones de contacto llevan a una 404 hasta entonces.

## Datos y textos

- Estructura: `src/modules/home/data/*.ts`. Textos: namespaces `Hero`, `About`, `Services`, `Technologies`, `Projects`, `Process`, `Cta` en `messages/{es,en}.json`.
- **No importa de ningún otro módulo.**

## Criterios de aceptación

- `page.tsx` solo compone secciones; sin lógica.
- Un único `<h1>` (en el hero).
- Secciones como Server Components; solo los efectos son cliente.
- Se lee y funciona sin JavaScript, con reduced motion, en claro y oscuro, en `es` y `en`.
- Presupuesto de [rendimiento-y-accesibilidad.md](../../03-diseno/rendimiento-y-accesibilidad.md) cumplido.

**Orden actual del inicio** ([ADR-0014](../../06-decisiones/0014-rediseno-estudio-de-software.md)): Hero, Tecnologías, Servicios, Proyectos, Nosotros, Proceso, Por qué nosotros, Preguntas, CTA. El Hero compone `hero-content`, `hero-actions` y `hero-visual` (maqueta decorativa); la terminal y las partículas se retiraron. Las tecnologías son un panel de filas, las tarjetas de servicio enlazan a `/services#slug` y cada proyecto lleva una captura real. La tabla de arriba describe el plan original.
