# Módulos

Cada módulo vive en `src/modules/<nombre>/` y solo tiene las capas que necesita ([capas.md](../02-arquitectura/capas.md)).

| Módulo | Ruta | Capas | Documento |
| --- | --- | --- | --- |
| home | `/[locale]` | presentation | [home](home/README.md) |
| contact | `/[locale]/contact` | las cuatro | [contact](contact/README.md) |

`about`, `services` y `projects` **no son módulos**: son secciones de `home` ([ADR-0002](../06-decisiones/0002-una-sola-pagina.md)). Su contenido sale de [`modules/home/data/`](../02-arquitectura/contenido.md) y de los mensajes i18n.

Plantilla para documentar un módulo nuevo: propósito · ruta · capas · archivos · datos · dependencias · textos (i18n) · criterios de aceptación.
