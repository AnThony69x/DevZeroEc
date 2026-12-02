# Módulo: home

**Propósito:** página principal. Presenta la empresa y lleva al visitante al contacto.
**Ruta:** `/` → `src/app/(marketing)/page.tsx`
**Capas:** solo `presentation`.

## Secciones (en orden)

| # | Sección | Contenido | Efecto |
| --- | --- | --- | --- |
| 1 | `hero-section` | Tagline "We build what's next.", subtítulo, CTA "Cotiza tu proyecto" | Terminal, spotlight, grid, code particles |
| 2 | `about-section` | Quiénes somos (resumen) + enlace a `/about` | Text reveal |
| 3 | `services-section` | Tarjetas con los servicios (datos de `modules/services/domain`) | Glow cards |
| 4 | `technologies-section` | Tecnologías que dominamos | — |
| 5 | `projects-section` | Proyectos destacados (datos de `modules/projects/domain`) | — |
| 6 | `process-section` | Pasos de cómo trabajamos | Scroll reveal |
| 7 | `cta-section` | Llamada final a `/contact` | Magnetic button |

> La home **lee datos** de `services` y `projects` a través de su `domain/` (tipos + constantes exportadas). Es la única importación entre módulos permitida: datos de solo lectura.

## Criterios de aceptación

- `page.tsx` solo compone secciones; sin lógica.
- Un único `<h1>` (en el hero).
- Todas las secciones son Server Components; solo los efectos son cliente.
- Funciona y se lee bien sin JavaScript y con reduced motion.
