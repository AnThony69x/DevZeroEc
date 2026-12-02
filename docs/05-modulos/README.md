# Módulos

Cada módulo vive en `src/modules/<nombre>/` y solo tiene las capas que necesita ([capas.md](../02-arquitectura/capas.md)).

| Módulo | Ruta | Capas | Documento |
| --- | --- | --- | --- |
| home | `/` | presentation | [home.md](home/README.md) |
| about | `/about` | presentation | [about.md](about/README.md) |
| services | `/services` | domain, presentation | [services.md](services/README.md) |
| projects | `/projects` | domain, presentation | [projects.md](projects/README.md) |
| contact | `/contact`, `POST /api/contact` | las cuatro | [contact.md](contact/README.md) |

Plantilla para documentar un módulo nuevo: propósito · ruta · capas · archivos · datos · dependencias · criterios de aceptación.
