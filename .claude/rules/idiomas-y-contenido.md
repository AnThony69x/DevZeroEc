---
paths:
  - "messages/**"
  - "src/content/**"
  - "src/i18n/**"
---

Idiomas y contenido (detalle en `docs/02-arquitectura/i18n.md` y `contenido.md`):

- `messages/es.json` y `messages/en.json` tienen **exactamente las mismas claves**, sin cadenas vacías. Todo cambio toca los dos.
- Claves por namespace = sección, en `PascalCase` (`Hero.title`). Códigos de error con la forma `campo.motivo` (`email.invalid`).
- `src/content/*.ts` guarda solo estructura no traducible (slug, icono, imagen, URL, orden); el texto va en `messages`.
- `src/content/` no importa nada del proyecto.
- No inventes contenido real (proyectos, clientes, cifras): si falta, déjalo vacío o marcado TBD en `docs/01-producto/vision-y-marca.md`.
- Navegación con `Link`/`redirect` de `src/i18n/navigation.ts`, nunca con los de `next/link`.
