---
name: prettier-formatting
description: Estándares y procedimiento de formato con Prettier 3 y prettier-plugin-tailwindcss en este proyecto. Úsala al formatear archivos, revisar diferencias de estilo o tocar la configuración de Prettier.
---

# Formato con Prettier 3

## Configuración real

- `.prettierrc.json`: solo el plugin `prettier-plugin-tailwindcss` (ordena las clases de Tailwind); el resto son valores por defecto de Prettier (comillas dobles, punto y coma).
- `.prettierignore`: `.next`, `coverage`, `pnpm-lock.yaml`, `docs` y `*.md`. La documentación no se formatea automáticamente.
- El hook `PostToolUse` (`.claude/hooks/formatear.mjs`) ya formatea cada archivo `.ts/.tsx/.js/.mjs/.css/.json` que se edita. No hace falta formatear a mano lo que acabas de editar.

## Procedimiento

1. Comprobar sin escribir: `pnpm exec prettier --check <archivos>`.
2. Formatear solo lo que corresponde: `pnpm exec prettier --write <archivos>`.
3. Si ves cambios de estilo en archivos que no tocaste, **no los incluyas** en el cambio.

## Ejemplos

```bash
pnpm exec prettier --check src/app/page.tsx src/modules/contact
pnpm exec prettier --write src/shared/presentation/components/ui/button.tsx
```

## Restricciones

- **No ejecutes `pnpm format` (formatea todo el repositorio) sin autorización del usuario**: genera un diff enorme y mezcla cambios. En `.claude/settings.json` está en "preguntar".
- No cambies reglas de Prettier ni añadas plugins sin un ADR; la consistencia importa más que el gusto.
- No formatees `docs/` ni `pnpm-lock.yaml`.
- Prettier no sustituye a ESLint: formato ≠ calidad (ver `eslint-quality`).

## Referencias

- https://prettier.io/docs/
- https://github.com/tailwindlabs/prettier-plugin-tailwindcss
