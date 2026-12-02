# Módulo: home

**Propósito:** página principal. Presenta la empresa y lleva al visitante al contacto.
**Ruta:** `/[locale]` → `src/app/[locale]/(marketing)/page.tsx`
**Capas:** solo `presentation`.

## Secciones (en orden, cada una con ancla)

| # | Sección | Ancla | Contenido | Efecto |
| --- | --- | --- | --- | --- |
| 1 | `hero-section` | `#inicio` | Lema, subtítulo, CTA a contacto | Terminal, spotlight, grid, code particles |
| 2 | `about-section` | `#nosotros` | Quiénes somos | Text reveal |
| 3 | `services-section` | `#servicios` | Tarjetas de `content/services.ts` | Glow cards |
| 4 | `technologies-section` | `#tecnologias` | `content/technologies.ts` | — |
| 5 | `projects-section` | `#proyectos` | `content/projects.ts` (se oculta si está vacío) | — |
| 6 | `process-section` | `#proceso` | `content/process.ts` | Scroll reveal |
| 7 | `cta-section` | `#contacto` | Llamada final a `/contact` | Magnetic button |

Los anclas son **iguales en ambos idiomas** (`#services`, `#technologies`…, definidos en `src/content/site.ts`); lo que se traduce es el texto del enlace. La navbar ya los enlaza; los destinos llegan con las secciones (fase 3).

## Datos y textos

- Estructura: `src/content/*.ts`. Textos: namespaces `Hero`, `About`, `Services`, `Technologies`, `Projects`, `Process`, `Cta` en `messages/{es,en}.json`.
- **No importa de ningún otro módulo.**

## Criterios de aceptación

- `page.tsx` solo compone secciones; sin lógica.
- Un único `<h1>` (en el hero).
- Secciones como Server Components; solo los efectos son cliente.
- Se lee y funciona sin JavaScript, con reduced motion, en claro y oscuro, en `es` y `en`.
- Presupuesto de [rendimiento-y-accesibilidad.md](../../03-diseno/rendimiento-y-accesibilidad.md) cumplido.
