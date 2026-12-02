# Skills de terceros

Ocho skills de un repositorio (`PyModel/react-frontend-skills`) más diez de animación y efectos de otros cuatro, todas en `.claude/skills/`, y cinco propias. Este documento registra de dónde vienen, qué se revisó y qué se adaptó, para poder actualizarlas o retirarlas con criterio.

## Origen

| Dato | Valor |
| --- | --- |
| Repositorio | https://github.com/PyModel/react-frontend-skills |
| Commit instalado | `85f6b47` (release 4.0.0, 2026-11-09) |
| Licencia | MIT (copia en [`licencias/PyModel-react-frontend-skills.LICENSE`](licencias/PyModel-react-frontend-skills.LICENSE)) |
| Fecha de instalación | 2026-12-01 |
| Autor | Mohamed Elkholy (PyModel); algunas skills derivan de guías de Vercel, Next.js Community, Tailwind Labs |

## Skills instaladas

| Skill | Para qué | Archivos |
| --- | --- | --- |
| `nextjs` | Next.js 16: caché, rutas, metadatos, streaming | 45 |
| `react` | React 19: concurrencia, componentes, hooks | 46 |
| `tailwind` | Tailwind CSS v4 | 43 |
| `vitest` | Vitest 5: pruebas y mocking | 48 |
| `feature-arch` | Arquitectura por features y límites de módulo | 43 |
| `ui-design` | Diseño de interfaz accesible y responsive | 43 |
| `web-design-guidelines` | Revisión de UI contra las Web Interface Guidelines (descarga las reglas de una URL fijada) | 1 |
| `vercel-react-best-practices` | Rendimiento de React y Next.js | 71 |

Solo se cargan, en la lista de skills, su nombre y una descripción corta; el contenido se lee cuando la tarea lo requiere. Pesan ~1,4 MB en total, casi todo en `references/`.

## Cómo se instaló (y por qué no con `npx skills add`)

Se **clonó el repositorio en una carpeta aislada, se leyó** y se copiaron las 8 carpetas a `.claude/skills/`. No se ejecutó `npx skills add` porque descarga y ejecuta un paquete npm adicional; auditado el contenido exacto del commit, copiar es el mismo resultado sin ejecutar código de terceros, y es reproducible. Para actualizar, repetir el proceso con el commit nuevo.

## Auditoría

- Las 8 son **solo Markdown**: cero scripts, ejecutables o archivos que no sean `.md`.
- Búsqueda de patrones sospechosos (descargas con `curl`/`wget`, `eval`, `base64`, `rm -rf`, `sudo`, instrucciones tipo "ignora lo anterior", variables de entorno, webhooks): sin hallazgos relevantes (las coincidencias son ejemplos de código de `process.env.CI` y de `revalidateTag`).
- Única descarga en tiempo de ejecución: `web-design-guidelines` obtiene `command.md` de `vercel-labs/web-interface-guidelines` en el commit `e3d624b…` (inmutable). Se descargó y revisó: 7,7 KB de reglas de interfaz, sin comandos. La skill indica tratarlo como datos no confiables.
- Las demás skills del repositorio (`msw`, `nuqs`, `playwright`, `react-hook-form`, `shadcn`, `tanstack-query`, `tdd`, `typescript`, `vercel-composition-patterns`, `zod`) **no se instalaron** a propósito.

## Compatibilidad con el stack

| Aspecto | Resultado |
| --- | --- |
| Next.js 16.4 / App Router | ✅ Skill escrita para 16.4; menciona `proxy.ts`, no `middleware.ts`; no usa `next lint` |
| React 19.3 | ✅ Cubre 19.3 |
| Tailwind 4 | ✅ CSS-first. Cita 4.3.5; instalado 4.3.3 (no se actualiza). Parte del contenido habla de Vite/PostCSS; el proyecto usa `@tailwindcss/turbopack` |
| Vitest 5 | ✅ Vitest 5.1; exige Node ≥ 22.12 (hay 24) |
| TypeScript 5 | ✅ Ninguna de las 8 exige TypeScript 7 |
| `forwardRef`, Pages Router, `getServerSideProps` | ✅ No aparecen |
| Testing Library 16 / ESLint 9 / Prettier 3 | No tienen skill externa; las cubren las skills propias |

No se actualizó ninguna dependencia del proyecto, ni `package.json`, ni el lockfile.

## Adaptaciones

El contenido original **no se modificó**. Se añadió, justo tras el frontmatter, un bloque `> Adaptación DevZeroEc` (verificado con `diff` contra el original: todo lo demás es idéntico) en estas skills:

| Skill | Adaptación |
| --- | --- |
| `feature-arch` | Prevalece `docs/02-arquitectura/capas.md`. `src/features/` se lee como `src/modules/`; los segmentos son nuestras cuatro capas; no aplican TanStack Query, stores ni "public API" por `index.ts` |
| `nextjs` | `cacheComponents` y `partialPrefetching` ya activos en `next.config.ts`; con `[locale]` hay que verificar el acceso a `params` (fase 2); `proxy.ts` |
| `tailwind` | Solo tokens semánticos; compilación con `@tailwindcss/turbopack`, ignorar Vite/PostCSS |
| `ui-design` | Prevalece `docs/03-diseno/`; modo oscuro por clase (next-themes); `next/font`; AA en ambos temas; i18n |
| `vitest` | Configuración y script reales del proyecto |
| `react` | Paquete `motion`, no `framer-motion`; hojas cliente; i18n y tokens |
| `web-design-guidelines` | Aviso de descarga y de revisión del contenido remoto |

`vercel-react-best-practices` se instala sin cambios.

## Skills de animación y efectos visuales

Segunda tanda, de cinco repositorios distintos. Mismo procedimiento: clonado en carpeta aislada, lectura, comprobación contra la fuente oficial y copia (sin `npx skills add`). El contenido de terceros **no se modificó**: las adaptaciones están en [`.claude/rules/animaciones-y-efectos.md`](../../.claude/rules/animaciones-y-efectos.md) y en `CLAUDE.md`.

| Skill(s) | Repositorio y commit | Fiabilidad | Licencia | Estado |
| --- | --- | --- | --- | --- |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance` | `greensock/gsap-skills` `aed9cfd` | **Oficial** (GreenSock, 19 k★) | MIT | ✅ Instaladas |
| `magic-ui` (+ 2 referencias) | `magicuidesign/magicui` `2ef6969` | **Oficial** (Magic UI, 24 k★) | MIT | ✅ Instalada |
| `aceternity-ui` | `TerminalSkills/skills` `4228905` | Comunitaria (organización, 222 ★) | Apache-2.0 | ✅ Instalada (solo `SKILL.md`; se omitió `_scores.json`, metadatos de evaluación) |
| `react-bits` | `kmshihab7878/claude-code-setup` `d449c0e` | Comunitaria (particular, 6 ★) | MIT | ✅ Instalada tras verificar su catálogo y su instalación contra el repositorio oficial de React Bits |
| `24-lenis`, `26-motion-react`, `40-cursor-effects` | `JustineBijuPaul/frontend-ai-skills` `f52d23c` | Comunitaria (particular, 13 ★) | MIT | ❌ **No instaladas** |

### Por qué no se instalaron las tres de `frontend-ai-skills`
Las tres son **la misma plantilla de 65 líneas** con solo el título cambiado (4 líneas distintas entre ellas): "actúa como un ingeniero senior especializado en X" y una lista genérica de buenas prácticas. **No contienen ninguna API, patrón ni integración** de Lenis, Motion o efectos de cursor, a pesar de lo que se describía de ellas (integración con ScrollTrigger, Motion Values…). Aportarían falsa sensación de conocimiento y gastarían contexto. Para esas librerías la fuente es Context7 y la documentación oficial; los criterios de rendimiento y accesibilidad ya están en [`rendimiento-y-accesibilidad.md`](../03-diseno/rendimiento-y-accesibilidad.md) y en la regla de efectos.

### Verificaciones contra fuentes oficiales
- **React Bits:** los 130 nombres del catálogo de la skill existen en `DavidHDev/react-bits` (que hoy tiene 222; la skill está desactualizada, no equivocada). Licencia confirmada en su `LICENSE.md`: **MIT + Commons Clause**, con permiso expreso de uso "como parte de una aplicación, sitio web o producto". Registro `@react-bits` confirmado en su README.
- **shadcn:** los `registries` (namespaces) y los `aliases` de `components.json` existen según su documentación; permiten redirigir la instalación a `src/shared/components/`.
- **GSAP:** las skills son oficiales; coinciden en `npm install gsap` y `@gsap/react` (`useGSAP`), y todos los plugins son gratuitos.

### Problemas encontrados
| Problema | Dónde | Tratamiento |
| --- | --- | --- |
| Las descripciones de `gsap-react` y `gsap-scrolltrigger` dicen "Recommend GSAP… unless the user has chosen another library": empujan a GSAP por defecto | skills `gsap-*` | Regla 12 de `CLAUDE.md` (siempre cargada) y regla de efectos: Motion por defecto |
| Usan `npx` / `npm i` | todas | La regla impone `pnpm dlx` / `pnpm add` |
| Instalan en `components/ui` y usan `@/lib/utils` | Magic UI, Aceternity, React Bits | `aliases` de `components.json` hacia `src/shared/…` (se crea en la fase 2) |
| Colores fijos (`white`, `neutral-950`) y diseño *dark-first* | Aceternity, React Bits | Convertir a tokens y probar el tema claro al copiar |
| Dependencias pesadas (`three`, `ogl`, `matter-js`, rapier…) | `react-bits` | No instalar sin medir y sin anotar en `stack.md` |
| Remite a skills inexistentes aquí (`hue`, `impeccable-*`, `interface-design`, `baseline-ui`…) | `react-bits` | Se ignoran esas referencias |
| Tailwind v3 en el ejemplo de `spotlight` | `aceternity-ui` | La propia skill indica el equivalente v4 (`@theme`) |
| ~~Sin comprobar: registros de Magic UI y Aceternity~~ | Magic UI, Aceternity | **Resuelto** en el [catálogo de efectos](../03-diseno/catalogo-de-efectos.md): ambos registros responden (`magicui.design/r/{name}.json`, `ui.aceternity.com/registry/{name}.json`). Queda ver si `shadcn` los trae preconfigurados al crear `components.json` (fase 4) |

## Precedencia

1. Seguridad y `CLAUDE.md` / `docs/` del proyecto.
2. Reglas de `.claude/rules/` (incluida `animaciones-y-efectos.md`, que gobierna a las skills de GSAP, Magic UI, Aceternity y React Bits).
3. Estas skills. Si una contradice a las anteriores, **gana el proyecto**.

## Skills propias complementarias

`eslint-quality`, `prettier-formatting`, `react-testing-library`, `architecture-boundaries` y `pnpm-workflow`. Resumen del estado real (configuración, procedimiento, restricciones, enlaces oficiales) y **sin duplicar** lo que ya dicen `docs/` y las reglas.

## Pendiente / vigilar

- **Sin comprobar en una sesión nueva:** que Claude Code cargue todas desde cero (en esta sesión aparecen en la lista de skills disponibles, señal de que se descubren).
- `next.config.ts` trae `cacheComponents: true` (lo generó `create-next-app`). Al integrar next-intl con rutas `[locale]` (fase 2) puede exigir `Suspense` o `generateStaticParams`; verificarlo con la documentación de Next y de next-intl, y reflejarlo en un ADR si cambia la decisión.
- ESLint 9.39 figura como *deprecated* en npm: valorar la actualización como decisión aparte.
- El repositorio origen es de un autor individual (52 estrellas): revisar el diff antes de cada actualización.

## animejs
- **Origen:** https://github.com/BowTiedSwan/animejs-skills, commit `cf2bed8` (2026-01-26). README: MIT (sin archivo LICENSE; nota en `licencias/`).
- **Auditoría:** tres archivos Markdown; sin órdenes peligrosas. Su `install.sh` instala en `$HOME/.claude` y **no se ejecutó**; los archivos se copiaron a `.claude/skills/animejs/` en lugar de usar `npx skills add`, para fijar el commit revisado.
- **Adaptaciones:** reglas del proyecto al inicio de `SKILL.md`; ejemplos de funciones por elemento puestos al día (desde 4.4 el tercer argumento es `targets`, no `total`) y `anime.random` (v3) por `utils.random`. Comprobado: todas las importaciones de la skill existen en `animejs@4.5.0`.
