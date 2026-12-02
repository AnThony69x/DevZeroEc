---
name: nueva-seccion
description: Crea una sección nueva de la landing (componente, textos es/en, datos y ancla) siguiendo la arquitectura del proyecto. Úsala al añadir o rehacer una sección de la home.
argument-hint: nombre de la sección (p. ej. testimonios)
---

Crear la sección: $ARGUMENTS

1. Lee `docs/05-modulos/home/README.md` y `docs/02-arquitectura/contenido.md`. Comprueba que la sección está prevista; si no, propón añadirla a esa tabla antes de seguir.
Antes: lee `docs/02-arquitectura/modularidad.md` (y usa `nuevo-modulo` si la pieza es un módulo nuevo).
2. **Datos:** si tiene elementos repetidos (tarjetas, pasos), define la estructura no traducible en `src/modules/home/data/<nombre>.ts` y expórtala desde `data/index.ts` (slug, icono…).
3. **Textos:** añade el namespace en `messages/es.json` **y** `messages/en.json` con las mismas claves. Sin texto fijo en el componente.
4. **Componente:** carpeta `src/modules/home/presentation/sections/<nombre>/` con `<nombre>-section.tsx` (Server Component), `components/<pieza>/` (cada una con su `index.ts`), `<nombre>.constants.ts`/`.types.ts` solo si hay contenido e `index.ts`. Lo reutilizable por otros módulos, en `src/shared/components/ui/<x>/`. `'use client'` solo en la pieza animada o interactiva.
5. **Página:** expórtala en `src/modules/home/index.ts` y regístrala en `src/app/[locale]/(marketing)/page.tsx` (importa solo de `@/modules/home`) con su ancla y, si procede, en la navegación (`content/site.ts`).
6. **Calidad:** solo tokens semánticos (claro y oscuro), un solo `<h1>` en la página, encabezado de sección, foco visible, `prefers-reduced-motion` respetado.
7. Ejecuta `/verificar`, revisa la sección en `es` y `en`, y en claro y oscuro. Luego `/bitacora`.

No hagas commit sin permiso.
