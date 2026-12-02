# Módulo: projects

**Propósito:** portafolio de proyectos realizados.
**Ruta:** `/projects`
**Capas:** `domain` (tipo + datos) y `presentation`.

## Domain

```ts
// src/modules/projects/domain/project.ts
export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;         // ruta en public/images/projects/
  technologies: string[];
  url?: string;
  featured: boolean;     // aparece en la home
}

// src/modules/projects/domain/projects.data.ts
export const PROJECTS: Project[] = [ /* TBD */ ];
```

## Notas

- Si aún no hay proyectos reales, ocultar la sección en la home en vez de mostrar proyectos inventados.
- Si en el futuro vienen de un CMS, se añade `infrastructure/` con un loader; la presentación no cambia.

## Criterios de aceptación

- Imágenes con `next/image`, `alt` descriptivo y tamaños definidos.
