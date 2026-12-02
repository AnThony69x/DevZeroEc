# Calidad y reglas automáticas

Una regla que solo está escrita se rompe. Estas se **verifican con herramientas**.

## ESLint

- Configuración base de Next.js (`eslint-config-next`) + TypeScript.
- **Fronteras de arquitectura** con `eslint-plugin-boundaries` (regla `boundaries/dependencies`, política por defecto `disallow`, resolver TypeScript para el alias `@/*`). Verificado con importaciones prohibidas de prueba: las cuatro fallan y las válidas pasan. Tabla de lo permitido:

| Elemento | Ruta | Puede importar |
| --- | --- | --- |
| `domain` | `src/modules/*/domain` | nada (ni de otros módulos) |
| `application` | `src/modules/*/application` | `domain` del mismo módulo |
| `infrastructure` | `src/modules/*/infrastructure` | `domain`, `application` del mismo módulo |
| `presentation` | `src/modules/*/presentation` | `application` del mismo módulo, `shared`, `content`, `i18n` |
| `shared` | `src/shared` | `shared`, `i18n` |
| `content` | `src/content` | nada |
| `app` | `src/app` | `modules` (las cuatro capas, es la composición), `shared`, `content`, `i18n` |
| `i18n` | `src/i18n` | nada |

- Dentro de `domain/` además: `no-restricted-imports` bloquea `react`, `next*`, `zod` y cualquier paquete externo.
- `presentation` no puede importar `infrastructure` (regla de las fronteras).
- Un módulo no puede importar el interior de otro.
- Prohibido `console.log` (permitido `console.error` en servidor).
- `@typescript-eslint/no-explicit-any` como error.
- Accesibilidad estática: `eslint-plugin-jsx-a11y` (incluida en la config de Next.js).

## Textos y claves de traducción

Script `scripts/check-messages.ts` (se crea en la fase 2, junto con `messages/`; se añade a CI entonces):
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
| `pnpm typecheck` | `next typegen && tsc --noEmit` (Next 16 genera tipos globales como `LayoutProps`; sin `typegen`, el typecheck falla en un checkout limpio) |
| `pnpm test` | Vitest (`--passWithNoTests` hasta que existan pruebas) |
| `pnpm test:e2e` | Playwright |
| `pnpm check:i18n` | Compara `es.json` y `en.json` (fase 2) |
| `pnpm format` | Prettier |

## Dependencias

- `pnpm audit` en CI (nivel `high`).
- Dependabot o Renovate para actualizaciones, agrupadas, revisadas por PR.
- Cada dependencia nueva se anota en [stack.md](../02-arquitectura/stack.md).
