---
paths:
  - "src/**"
---

Estructura modular con API pública. Detalle: `docs/02-arquitectura/modularidad.md` y ADR-0012.

- **Un componente = una carpeta** (`<x>/<x>.tsx`, `<x>.test.tsx`, `index.ts`). Una sección = carpeta con `<x>-section.tsx`, `components/`, `<x>.constants.ts`/`<x>.types.ts` solo si hay contenido, e `index.ts`.
- **API pública:** desde fuera de un módulo se importa solo `@/modules/<módulo>`; desde fuera de un componente de `shared`, solo la carpeta del componente (`@/shared/components/ui/button`). Nunca archivos internos ni `../`. El lint falla si no.
- `index.ts` solo en: componente, `components/`, sección, `data/` y raíz del módulo. No por archivo suelto.
- **Sin carpetas ni capas vacías.** Un módulo tiene solo las capas que usa (home: presentation + data; contact: las cuatro).
- Los datos estructurales de un módulo van en `modules/<m>/data/`; en `src/content/` solo lo transversal (`site.ts`). El texto, siempre en `messages/`.
- Un componente de cliente usa `cx()` e importa la carpeta del componente; **no** un barril de categoría que arrastre `cn()`.
- **Al construir usa la skill que toque:** `nuevo-modulo`, `nueva-seccion`, `nuevo-componente-ui`; ante un fallo de fronteras, `architecture-boundaries`.
