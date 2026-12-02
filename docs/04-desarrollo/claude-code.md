# Claude Code en este proyecto

Configuración **específica del proyecto**, compartida con el equipo y versionada. Lo personal va en `.claude/settings.local.json` (ignorado por Git); lo general de cada persona, en su configuración global. Nada de aquí va a la global.

## Mapa

```
CLAUDE.md                  índice de documentación y reglas que no se rompen (se carga siempre)
AGENTS.md                  aviso generado por Next.js sobre cambios de versión
.mcp.json                  servidores MCP del proyecto
.claude/
├── settings.json          permisos y hooks
├── rules/                 reglas que se cargan solo al tocar ciertas rutas
├── skills/                procedimientos reutilizables (/nombre)
├── agents/                subagentes del proyecto
└── hooks/                 scripts que ejecutan los hooks
```

## `CLAUDE.md`: el cerebro, corto

Contexto, índice a `docs/` y las reglas innegociables. **Se mantiene por debajo de ~200 líneas**; lo específico va a `rules/` o a `docs/`, no se añade aquí.

## Rules (`.claude/rules/`)

Cada una se carga solo cuando se lee o edita un archivo que encaja con su `paths:`. Resumen y enlace a `docs/`, sin duplicar.

| Regla | Se carga al tocar | Contenido |
| --- | --- | --- |
| `arquitectura.md` | `src/modules/**`, `src/app/**` | Capas, dependencias, composición |
| `interfaz.md` | presentación compartida y de módulos, estilos | i18n, tokens, accesibilidad, movimiento |
| `next.md` | `src/app/**`, `next.config.ts` | Next 16: leer `AGENTS.md` y la documentación, no asumir APIs |
| `typescript.md` | `src/**/*.{ts,tsx}` | Convenciones de código |
| `seguridad.md` | rutas, aplicación, infraestructura | Secretos, Server Action, correos, cabeceras |
| `testing.md` | pruebas | Qué probar, dobles, bugs |
| `idiomas-y-contenido.md` | `messages/`, `content/`, `i18n/` | Claves es/en, códigos de error |
| `modularidad.md` | `src/**` | Un componente por carpeta, `index.ts` como API pública, sin carpetas vacías, qué skill usar al construir |
| `animaciones-y-efectos.md` | presentación, estilos, `components.json` | Motores, destino de componentes copiados, rendimiento, iconos, licencias. **Prevalece sobre las skills de terceros** |

## Skills (`.claude/skills/`)

| Skill | Cuándo |
| --- | --- |
| `/verificar` | `lint` + `typecheck` + `test` + `build`, y resumen. Solo manual |
| `/bitacora <título>` | Añade la entrada a `BITACORA.md`. Solo manual |
| `nuevo-modulo` | Crear un módulo (capas necesarias, carpeta por componente, `index.ts` público) |
| `nueva-seccion` | Crear una sección de la landing (componente, textos es/en, datos, ancla) |
| `nuevo-componente-ui` | Crear un componente compartido accesible, con tokens y ambos temas |
| `nuevo-adr` | Registrar una decisión en `docs/06-decisiones/` |
| `revision-proyecto` | Revisar el diff contra las reglas del proyecto |
| `eslint-quality` | Diagnosticar y corregir errores de ESLint 9 y de fronteras |
| `prettier-formatting` | Formato con Prettier 3 y el plugin de Tailwind |
| `react-testing-library` | Pruebas de componentes con Testing Library + Vitest |
| `architecture-boundaries` | Diagnosticar violaciones y evolucionar `eslint-plugin-boundaries` |
| `pnpm-workflow` | Añadir paquetes y ejecutar scripts con pnpm 12 |
| `nextjs`, `react`, `tailwind`, `vitest`, `feature-arch`, `ui-design`, `web-design-guidelines`, `vercel-react-best-practices` | **De terceros** (PyModel/react-frontend-skills). Origen, auditoría y adaptaciones en [skills-externas.md](skills-externas.md) |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance` | **De terceros, oficiales de GreenSock.** Solo consulta: el motor por defecto es Motion |
| `magic-ui` | **De terceros, oficial de Magic UI** |
| `aceternity-ui`, `react-bits` | **De terceros, comunitarias.** Contenido verificado contra las fuentes oficiales |

## Agentes

- **Del proyecto:** `revisor-proyecto` (solo lectura): contrasta un cambio con las reglas de este proyecto.
- **Globales que se reutilizan** (en `~/.claude/agents/`, leen este `CLAUDE.md` al actuar): `code-explorer` (investigar código), `software-architect` (decisiones difíciles), `planner` / `implementer` (planificar e implementar), `test-engineer` (pruebas), `code-reviewer` (revisión general), `security-auditor` (obligatorio en cambios de secretos, permisos o dependencias sensibles).
- No se duplican agentes que ya existen globalmente.

## Hooks (`settings.json` + `.claude/hooks/`)

Para lo que debe ocurrir **siempre**, sin depender de que alguien lo recuerde:

| Evento | Script | Qué hace |
| --- | --- | --- |
| `PreToolUse` · `Bash` | `guardia-commit.mjs` | Bloquea `git commit` si el mensaje menciona a una IA o añade coautor, o si `BITACORA.md` no tiene cambios |
| `PostToolUse` · `Edit\|Write` | `formatear.mjs` | Formatea con Prettier el archivo editado (no bloquea nunca) |

Limitaciones conocidas: la guardia solo considera `git commit` cuando es un comando real (al inicio o tras `;`, `&`, `|`, `(` o salto de línea), así que un texto que solo lo menciona no se bloquea; inspecciona únicamente los argumentos del propio commit (hasta el primer `;`, `&`, `|` o salto de línea fuera de comillas), no lo que se encadene después, y exige cambios pendientes en la bitácora, no que sean correctos. No hay un hook `Stop` que ejecute `build` (es lento); para eso está `/verificar`.

## Permisos

- **Sin preguntar:** `pnpm lint/typecheck/test/build` y lectura de Git.
- **Pregunta siempre:** `pnpm format` (formatea todo el repositorio), `git commit`, `git push`, `git merge`.
- **Prohibido:** `push --force`, `reset --hard`, leer los archivos de entorno locales y de producción.

## MCP (`.mcp.json`)

Solo **Context7** (documentación actualizada de librerías), muy útil con Next.js 16, next-intl y Tailwind 4, cuyas APIs cambian. Claude Code pedirá aprobarlo la primera vez. Se añadirán cuando haga falta: **Playwright** (fase 7, e2e) y **GitHub** (si se pasa al flujo con PR). No se instala nada "por si acaso".

## Qué no se creó, a propósito

- `backend.md`, `database.md`, `database-design`: el proyecto no tiene base de datos ni backend propio.
- `output-styles/`: cambia el comportamiento base de las respuestas; no aporta aquí.
- Un agente por cada rol: ya existen globalmente.

## Flujo de trabajo esperado

1. Tarea nueva → `planner` o `software-architect` si es difícil; `code-explorer` para investigar.
2. Implementar con la skill que corresponda (`nueva-seccion`, `nuevo-componente-ui`…).
3. `/verificar`.
4. `revisor-proyecto` (o `revision-proyecto`) antes de proponer el commit.
5. `/bitacora`, y pedir permiso para el commit.

## Mantenimiento

- Un cambio en `.claude/` se anota en la bitácora como cualquier otro.
- Si cambia una decisión, se actualiza primero el documento de `docs/` y solo después la regla o skill que lo resume.
- Si una regla o skill no se usa, se borra: menos contexto es mejor.

## Estado de la verificación

- Probado: JSON válido; los dos hooks con 8 casos (incluido que no confunda la carpeta `.claude/` con una mención); el hook de commit ya bloqueó un comando real durante la configuración, y el de formato ya reformateó un archivo.
- **Sin probar todavía:** que las reglas con `paths:` y las skills nuevas aparezcan en una sesión recién abierta (revisar con `/memory` y `/skills`), y el arranque de Context7 vía `npx`.
