# Calidad y reglas automáticas

Una regla que solo está escrita se rompe. Estas se **verifican con herramientas**.

## ESLint

- Configuración base de Next.js (`eslint-config-next`) + TypeScript.
- **Fronteras de arquitectura** con `eslint-plugin-boundaries`:

| Elemento | Ruta | Puede importar |
| --- | --- | --- |
| `domain` | `src/modules/*/domain` | nada (ni de otros módulos) |
| `application` | `src/modules/*/application` | `domain` del mismo módulo |
| `infrastructure` | `src/modules/*/infrastructure` | `domain`, `application` del mismo módulo |
| `presentation` | `src/modules/*/presentation` | `application` del mismo módulo, `shared`, `content` |
| `shared` | `src/shared` | solo `shared` |
| `content` | `src/content` | nada |
| `app` | `src/app`, `src/i18n` | `modules`, `shared`, `content` |

- Dentro de `domain/` además: `no-restricted-imports` bloquea `react`, `next*`, `zod` y cualquier paquete externo.
- `presentation` no puede importar `infrastructure` (regla de las fronteras).
- Un módulo no puede importar el interior de otro.
- Prohibido `console.log` (permitido `console.error` en servidor).
- `@typescript-eslint/no-explicit-any` como error.
- Accesibilidad estática: `eslint-plugin-jsx-a11y` (incluida en la config de Next.js).

## Textos y claves de traducción

Script `scripts/check-messages.ts` (ejecutado en CI y con `pnpm check:i18n`):
- Mismas claves en `messages/es.json` y `messages/en.json`.
- Ninguna cadena vacía.

## Formato

Prettier con `prettier-plugin-tailwindcss` (ordena clases). Se ejecuta en pre-commit con `lint-staged` + `husky` (opcional, ver ADR cuando se decida).

## Scripts de `package.json`

| Script | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm lint` | ESLint (incluye fronteras) |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Vitest |
| `pnpm test:e2e` | Playwright |
| `pnpm check:i18n` | Compara `es.json` y `en.json` |
| `pnpm format` | Prettier |

## Dependencias

- `pnpm audit` en CI (nivel `high`).
- Dependabot o Renovate para actualizaciones, agrupadas, revisadas por PR.
- Cada dependencia nueva se anota en [stack.md](../02-arquitectura/stack.md).
