---
name: pnpm-workflow
description: Instala dependencias, ejecuta scripts y administra paquetes con pnpm 12 en este proyecto, respetando las reglas de dependencias y el registro de stack. Úsala al añadir, quitar o actualizar paquetes, o al ejecutar scripts.
---

# Flujo de trabajo con pnpm 12

## Hechos del proyecto

- Gestor fijado en `package.json` (`"packageManager": "pnpm@12.3.4"`). No uses `npm` ni `yarn`: generarían otro lockfile.
- `pnpm-workspace.yaml` controla qué paquetes pueden ejecutar scripts de instalación (`allowBuilds`): `sharp` y `unrs-resolver` están en `false`. No lo cambies sin motivo.
- Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `format`.

## Procedimiento para añadir una dependencia

1. **Justifica** que hace falta (`docs/02-arquitectura/stack.md`: "se instala cuando existe una necesidad concreta"). Consulta su documentación oficial para la versión actual; no fijes versiones de memoria.
2. `pnpm add <paquete>` (o `-D` para desarrollo). Revisa el aviso de *peer dependencies*; si aparece, resuélvelo: `pnpm peers check`.
3. Anota paquete, versión y motivo en el registro de `docs/02-arquitectura/stack.md`.
4. Ejecuta `pnpm lint`, `pnpm typecheck`, `pnpm test` y `pnpm build`.
5. `pnpm audit --audit-level=high` debe quedar sin hallazgos.

## Ejemplos

```bash
pnpm install --frozen-lockfile      # instalación reproducible (CI)
pnpm add next-intl                  # dependencia de producción
pnpm add -D @types/node@24          # alinear tipos con Node 24
pnpm exec prettier --check src      # ejecutar un binario del proyecto
pnpm dlx shadcn@latest add button   # ejecutar un paquete sin instalarlo
```

## Restricciones

- No edites `pnpm-lock.yaml` a mano; cambia solo con comandos de pnpm.
- No actualices versiones mayores (Next, React, Tailwind, ESLint, Vitest) sin un ADR y sin comprobar la compatibilidad con el resto.
- No instales paquetes "por si acaso" ni añadas dos librerías que hagan lo mismo.
- `pnpm dlx` ejecuta código de internet: úsalo solo con paquetes conocidos y confirma con el usuario si no lo son.
- Si un comando de pnpm 12 no se comporta como esperas, consulta `pnpm help <comando>` antes de repetirlo.

## Referencias

- https://pnpm.io/cli/add
- https://pnpm.io/cli/install
- https://pnpm.io/cli/audit
