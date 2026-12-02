---
name: nuevo-componente-ui
description: Crea un componente de interfaz reutilizable en shared (botón, tarjeta, efecto visual…) accesible, con tokens y compatible con ambos temas e idiomas. Úsala al crear o adaptar componentes de shadcn, React Bits o Aceternity.
argument-hint: nombre del componente (p. ej. glow-card)
---

Crear el componente: $ARGUMENTS

1. Busca primero si ya existe algo reutilizable en `src/shared/components/` y en `docs/03-diseno/componentes-y-efectos.md`. No dupliques.
2. Ubicación: `ui/` (genérico), `layout/` (estructura de página) o `animations/` (fondos y efectos), **una carpeta por componente**: `<x>/<x>.tsx`, su prueba e `index.ts` (`kebab-case`). Se importa la carpeta (`@/shared/components/ui/<x>`), nunca un archivo interno. Estructura en `docs/02-arquitectura/modularidad.md`.
3. Debe ser **genérico**: recibe props y `children`; no conoce reglas de negocio ni textos fijos (los textos llegan por props o i18n).
4. **Estilos:** solo tokens semánticos (`bg-surface`, `text-foreground`, `text-accent`…). Cero hex. Si necesita un token nuevo, defínelo en `src/styles/tokens.css` **en claro y oscuro**. Une clases con `cn()` en servidor y con `cx()` en componentes de cliente.
5. **Accesibilidad:** elemento semántico correcto, operable con teclado, foco visible, `aria-*` donde haga falta, decorativos con `aria-hidden`.
6. **Movimiento:** respeta `prefers-reduced-motion`; anima solo `transform` y `opacity`; los efectos que dependen del cursor se desactivan en táctil; los pesados se cargan con `import()` condicionado (ver `hero-effects`).
7. `'use client'` solo si usa estado, efectos o eventos.
8. Si copias código de shadcn/React Bits/Aceternity, adáptalo a los tokens, a i18n y a ambos temas, y anótalo en `docs/02-arquitectura/stack.md` si añade una dependencia.
9. Ejecuta `/verificar`, pruébalo en claro y oscuro y con teclado. Luego `/bitacora`.

No hagas commit sin permiso.
