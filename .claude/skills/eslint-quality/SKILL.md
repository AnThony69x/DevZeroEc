---
name: eslint-quality
description: Analiza y corrige errores de ESLint 9 (flat config) en este proyecto, incluidas las reglas de fronteras de arquitectura. Úsala cuando `pnpm lint` falle, al revisar calidad del código o al tocar `eslint.config.mjs`.
---

# Calidad con ESLint 9

## Cómo está configurado aquí

- `eslint.config.mjs` (flat config, `defineConfig` de `eslint/config`): `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` + fronteras de capas (`boundaries/dependencies`) + `no-restricted-imports` en `domain/` + `no-console` (solo `console.error`).
- Se ejecuta con `pnpm lint` (que llama a `eslint` directamente; `next lint` no existe en Next 16).
- Tabla de lo permitido entre capas: `docs/04-desarrollo/calidad.md`. No se repite aquí.

## Procedimiento

1. Ejecuta `pnpm lint` y lee la salida completa. Agrupa los errores por regla.
2. Diagnostica la **causa** antes de tocar nada. Un error de `boundaries/dependencies` significa que un import cruza una frontera: mueve el código o el import, no la regla (ver skill `architecture-boundaries`).
3. Corrige en la raíz. Si el mismo patrón aparece en varios archivos, arréglalo en todos.
4. Vuelve a ejecutar `pnpm lint` hasta que salga limpio. Ejecuta también `pnpm typecheck`.

## Ejemplos

```text
error  'react' import is restricted ...        no-restricted-imports
→ domain/ no puede importar React: saca ese código a presentation/.

error  There is no policy allowing dependencies from elements of type "presentation" ... to "infrastructure"
→ presentation nunca importa infrastructure: pasa por application.
```

## Restricciones

- No uses `// eslint-disable` para pasar. Si una regla es realmente errónea para un caso, explícalo en una línea (`-- motivo`) y avisa al usuario; si la regla debe cambiar, es un ADR (`nuevo-adr`).
- No añadas plugins o reglas nuevas sin justificarlo en `docs/02-arquitectura/stack.md`.
- ESLint 9.39 aparece como *deprecated* en npm: actualizar a una versión mayor es una decisión aparte, no parte de un arreglo de lint.
- Reglas de accesibilidad (`jsx-a11y`) vienen de la config de Next: tómalas como errores reales.

## Referencias

- Configuración flat: https://eslint.org/docs/latest/use/configure/configuration-files
- Plugin de fronteras: https://github.com/javierbrea/eslint-plugin-boundaries
