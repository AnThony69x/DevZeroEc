---
paths:
  - "src/**/*.{ts,tsx}"
  - "*.{ts,mjs}"
---

Convenciones de código (detalle en `docs/04-desarrollo/convenciones.md`):

- TypeScript `strict`. Sin `any` salvo justificado con un comentario.
- Exports con nombre; `export default` solo donde Next.js lo exige (`page.tsx`, `layout.tsx`…).
- Un componente por archivo. Archivos y carpetas en `kebab-case`; componentes en `PascalCase`.
- Importa con el alias `@/…`, nunca con rutas relativas que suban de carpeta (`../../`).
- Sin `console.log` (el lint lo prohíbe; `console.error` solo en servidor).
- Comentarios solo para el *porqué*, no para el *qué*.
- Reutiliza antes de crear: busca un componente o utilidad existente.
