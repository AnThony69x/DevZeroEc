# Claude Code en este proyecto

La configuración compartida vive en `.claude/` (se versiona). Lo personal va en `.claude/settings.local.json` (ignorado por Git).

| Archivo | Para qué |
| --- | --- |
| `CLAUDE.md` (raíz) | Índice de documentación y reglas que no se rompen. Se carga siempre |
| `AGENTS.md` (raíz) | Aviso generado por Next.js sobre cambios de versión |
| `.claude/settings.json` | Permisos del proyecto (ver abajo) |
| `.claude/rules/*.md` | Reglas que solo se cargan al tocar ciertas rutas (`paths:`): arquitectura, interfaz, Next.js |
| `.claude/commands/verificar.md` | `/verificar`: lint + typecheck + test + build |
| `.claude/commands/bitacora.md` | `/bitacora <título>`: añade la entrada a `BITACORA.md` |

## Permisos (`settings.json`)

- **Permitido sin preguntar:** `pnpm lint/typecheck/test/build/format` y lectura de Git (`status`, `diff`, `log`).
- **Pregunta siempre:** `git commit`, `git push`, `git merge` (refuerza la regla de [`CLAUDE.md`](../../CLAUDE.md): nada de commit ni push sin autorización).
- **Prohibido:** `push --force`, `reset --hard` y leer los archivos de variables de entorno locales y de producción.

## Reglas de trabajo

- Lo específico del proyecto va aquí, no en la configuración global de cada persona.
- Un cambio en `.claude/` se anota en la bitácora como cualquier otro.
- Las reglas de `rules/` resumen y apuntan a `docs/`; no duplican su contenido. Si cambia una decisión, se actualiza el documento y la regla solo si cambia su resumen.

> **Sin verificar:** la sintaxis de permisos y de `paths:` está escrita de memoria. Reabre Claude Code en el proyecto y revisa con `/permissions` y `/memory` que se cargan; si algo no aparece, corrige aquí y en los archivos.
