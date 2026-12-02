---
paths:
  - "messages/**"
  - "src/content/**"
  - "src/modules/*/data/**"
  - "src/i18n/**"
---

Idiomas y contenido (detalle en `docs/02-arquitectura/i18n.md` y `contenido.md`):

- `messages/es.json` y `messages/en.json` tienen **exactamente las mismas claves**, sin cadenas vacías. Todo cambio toca los dos.
- Claves por namespace = sección, en `PascalCase` (`Hero.title`). Códigos de error con la forma `campo.motivo` (`email.invalid`).
- `src/modules/<m>/data/*.ts` (y `src/content/site.ts`, lo transversal) guardan solo estructura no traducible (slug, icono, imagen, URL, orden); el texto va en `messages`.
- `data/` y `content/` no importan nada del proyecto.
- No inventes contenido real (proyectos, clientes, cifras): si falta, déjalo vacío o marcado TBD en `docs/01-producto/vision-y-marca.md`.
- Navegación con `Link`/`redirect` de `src/i18n/navigation.ts`, nunca con los de `next/link`.
