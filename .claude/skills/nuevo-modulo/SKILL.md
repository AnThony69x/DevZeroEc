---
name: nuevo-modulo
description: Crea un módulo funcional nuevo (o separa uno de home) con la estructura modular del proyecto: capas necesarias, carpeta por componente e index.ts como API pública. Úsala al añadir un módulo como contact o projects, o una sección con varios componentes.
argument-hint: nombre del módulo (p. ej. contact)
---

Crear el módulo: $ARGUMENTS

1. Lee `docs/02-arquitectura/modularidad.md`, `capas.md` y `docs/05-modulos/README.md`. Si es una decisión nueva, `nuevo-adr`.
2. **Capas:** crea solo las que tienen contenido (tabla de `modularidad.md`). Contacto con lógica: `domain` (TS puro) → `application` (casos de uso, DTO) ← `infrastructure`; `presentation` llama a `application`. Sin carpetas vacías.
3. **Presentación:** `presentation/components/<x>/` (o `presentation/sections/<s>/` con su `components/`), cada pieza con `<x>.tsx`, su prueba e `index.ts`. `<x>.types.ts` y `<x>.constants.ts` solo si hay contenido.
4. **Datos:** estructura no traducible en `modules/<m>/data/` (+ `index.ts`); texto en `messages/es.json` **y** `en.json`, con claves tipadas.
5. **API pública:** `modules/<m>/index.ts` exporta únicamente lo que usa `app/`. La ruta en `src/app/[locale]/…` importa de `@/modules/<m>`, sin lógica propia.
6. Un módulo no importa a otro; lo común va a `shared/`. Componentes de cliente: `cx()`, `'use client'` en la hoja.
7. Registra el módulo en `docs/05-modulos/` y `eslint.config.mjs` (fronteras) si hace falta. Ejecuta `/verificar`, luego `/bitacora`.

No hagas commit sin permiso.
