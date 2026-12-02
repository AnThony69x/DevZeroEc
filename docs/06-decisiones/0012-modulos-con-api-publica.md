# ADR-0012 · Módulos con API pública y un componente por carpeta

- **Estado:** Aceptada (matiza [ADR-0006](0006-contenido-estructura-vs-texto.md): los datos estructurales exclusivos de un módulo viven en el módulo)
- **Fecha:** 2026-12-01

## Contexto
Tras la fase 4, `modules/home/presentation/{components,sections}` y `shared/presentation/components/*` son carpetas planas con todos los archivos juntos, y cualquier archivo puede importar el interior de cualquier otro. Con más módulos (contacto, proyectos) y varias personas o agentes trabajando a la vez, eso permite acoplamientos que luego cuesta deshacer.

## Decisión
Organizar el código como **módulos encapsulados con `index.ts` como API pública** (detalle y árbol en [modularidad.md](../02-arquitectura/modularidad.md)):

- Un componente = una carpeta (`<x>/<x>.tsx`, su prueba y `index.ts`).
- Una sección = una carpeta con `<x>-section.tsx`, `components/`, `<x>.constants.ts` / `<x>.types.ts` solo si hay contenido, e `index.ts`.
- Cada módulo expone `index.ts` en su raíz; `app/` importa solo de ahí (`@/modules/home`).
- Los datos estructurales de la landing pasan de `src/content/` a `modules/home/data/`; en `src/content/` queda solo lo transversal (`site.ts`).
- `shared/presentation/components` → `shared/components`; `shared/presentation/providers` → `shared/providers`.
- **Se hace cumplir con el lint** (`no-restricted-imports`): no se importa el interior de un módulo ni de un componente de `shared`.
- Se aplica con criterio: sin carpetas vacías, sin `index.ts` por archivo suelto, `lib/` y `hooks/` planos mientras tengan pocos archivos.

## Alternativas descartadas
- **Mantener carpetas planas:** más simple, pero sin límites que el lint pueda vigilar.
- **Barril global por categoría (`ui/index.ts`) y por `shared`:** un componente de cliente que lo importe arrastraría `cn()` (`tailwind-merge`, ~10 kB) al navegador ([ADR-0011](0011-efectos-del-paquete-b-sin-motor.md)). Se importa la carpeta del componente.
- **Un módulo por sección desde ya (`about`, `services`…):** carpetas casi idénticas sin lógica propia. Se separan cuando tengan página o lógica propia.

## Consecuencias
- Importaciones más cortas y estables; mover algo interno no rompe a quien lo usa.
- Más archivos (`index.ts`) y más profundidad de carpetas.
- Las pruebas de contenido se dividen: lo de `home` junto a `data/`, lo transversal junto a `content/site.ts`.
- Las skills `nuevo-modulo`, `nueva-seccion` y `nuevo-componente-ui` y la regla `.claude/rules/modularidad.md` obligan a seguir esta estructura al construir.
