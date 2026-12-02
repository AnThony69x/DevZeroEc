# Módulos

Cada módulo vive en `src/modules/<nombre>/` y solo tiene las capas que necesita ([capas.md](../02-arquitectura/capas.md)).

| Módulo | Ruta | Capas | Documento |
| --- | --- | --- | --- |
| home | `/[locale]` | presentation | [home](home/README.md) |
| contact | `/[locale]/contact` | las cuatro | [contact](contact/README.md) |

`services` (detalle en `/services`) y `legal` (`/privacy`) son módulos de solo presentación; `about` y `projects` **no** lo son: `/about` compone secciones de `home` ([ADR-0013](../06-decisiones/0013-sitio-multipagina.md)). La lista de servicios está en `src/content/services/`.

Plantilla para documentar un módulo nuevo: propósito · ruta · capas · archivos · datos · dependencias · textos (i18n) · criterios de aceptación.
