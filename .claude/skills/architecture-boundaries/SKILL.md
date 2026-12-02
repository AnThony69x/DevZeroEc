---
name: architecture-boundaries
description: Mantiene los límites de arquitectura del proyecto con eslint-plugin-boundaries: diagnosticar violaciones, añadir un módulo o capa nueva y probar que una regla funciona. Úsala cuando falle `boundaries/dependencies`, al crear un módulo o al cambiar las fronteras.
---

# Límites de arquitectura con eslint-plugin-boundaries

Las reglas de fondo están en `docs/02-arquitectura/capas.md` y la tabla de lo permitido en `docs/04-desarrollo/calidad.md`. Aquí solo el procedimiento.

## Cómo está montado

- `eslint.config.mjs`: `boundaries/elements` define los tipos (`domain`, `application`, `infrastructure`, `presentation` por módulo, más `shared`, `content`, `i18n`, `app`) con `partialMatch: false` y rutas completas desde la raíz.
- `boundaries/dependencies` con política `default: "disallow"`: lo que no está permitido explícitamente falla. `capture: ["module"]` permite exigir "mismo módulo".
- `eslint-import-resolver-typescript` hace que el alias `@/*` se entienda; sin él, los imports con alias no se comprueban.

## Diagnosticar una violación

El mensaje dice: `no policy allowing dependencies from <tipo> (module=X) to <tipo> (module=Y)`.

1. Identifica origen y destino. ¿Cruzan módulos? → lo común va a `shared/` o `content/`.
2. ¿Es `presentation → infrastructure`? → pasa por `application` (caso de uso) y la composición va en `src/app/`.
3. ¿`domain` importa algo? → `domain` no importa nada; mueve la dependencia hacia fuera.
4. Corrige el **código**. Cambiar una política es un cambio de arquitectura: ADR (`nuevo-adr`) y actualizar `calidad.md`.

## Añadir un módulo nuevo

Si usa los patrones `src/modules/<nombre>/<capa>`, ya está cubierto por `src/modules/*/<capa>`. Crea solo las capas que necesites. Si introduces un directorio de primer nivel nuevo bajo `src/`, añádelo como elemento y define sus políticas.

## Probar que una regla funciona

1. Crea un archivo temporal que viole la regla (por ejemplo, `presentation` importando `infrastructure` con alias `@/`).
2. `pnpm lint` debe **fallar** con el mensaje esperado.
3. Borra el archivo temporal y comprueba que `pnpm lint` queda limpio.
4. Prueba también un import **válido** para descartar que la política sea demasiado estricta.

## Restricciones

- Nunca desactives la regla con comentarios para que pase.
- No dejes carpetas de capa vacías para "cumplir" la estructura.
- No añadas barrels (`index.ts`) para saltarte una frontera.

## Referencias

- https://github.com/javierbrea/eslint-plugin-boundaries
- Documentación del proyecto: `docs/02-arquitectura/capas.md`, `docs/06-decisiones/0007-reglas-con-lint.md`
