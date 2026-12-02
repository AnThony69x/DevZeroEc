---
paths:
  - "src/shared/presentation/**"
  - "src/modules/*/presentation/**"
  - "src/styles/**"
---

Antes de editar aquí, aplica `docs/03-diseno/` y `docs/02-arquitectura/i18n.md`:

- Ningún texto visible en el código: todo por i18n, en `messages/es.json` **y** `messages/en.json` en el mismo cambio.
- Ningún color suelto: solo tokens semánticos (`bg-background`, `text-accent`…), definidos en claro y oscuro. Prueba ambos temas.
- `'use client'` solo en el componente hoja que lo necesite.
- Respeta `prefers-reduced-motion` y el presupuesto de rendimiento.
- Accesible por teclado, con foco visible y HTML semántico.
