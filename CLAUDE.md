# DevZeroEc — Guía para agentes de IA

Landing page de **DevZeroEc**, software factory ecuatoriana. Estética *dark tech*.
Stack: Next.js (App Router) + TypeScript estricto + Tailwind CSS + next-intl (es/en) + next-themes (claro/oscuro) + Anime.js (disponible, ADR-0015). Gestor: **pnpm**.

**Bitácora:** [BITACORA.md](BITACORA.md) (raíz). Cada avance se anota ahí; ver reglas abajo.

> Next.js 16 difiere de lo que muchos modelos conocen: lee [`AGENTS.md`](AGENTS.md) y consulta `node_modules/next/dist/docs/` antes de escribir código de Next.js.

## Antes de tocar código, lee el documento que aplique

| Carpeta | Documento | Tema |
| --- | --- | --- |
| `01-producto/` | [vision-y-marca.md](docs/01-producto/vision-y-marca.md) | Producto, marca, mensaje, lo que falta definir |
| | [contenido-provisional.md](docs/01-producto/contenido-provisional.md) | **Qué textos y datos de la landing son provisionales** y qué los desbloquea |
| | [roadmap.md](docs/01-producto/roadmap.md) | Fases y estado del trabajo |
| `02-arquitectura/` | [capas.md](docs/02-arquitectura/capas.md) | Capas y reglas de dependencia |
| | [modularidad.md](docs/02-arquitectura/modularidad.md) | **Módulos con API pública (`index.ts`), un componente por carpeta**: leer antes de crear o mover archivos |
| | [estructura-de-carpetas.md](docs/02-arquitectura/estructura-de-carpetas.md) | Dónde va cada archivo |
| | [stack.md](docs/02-arquitectura/stack.md) | Tecnologías y cuándo añadir cada una |
| | [i18n.md](docs/02-arquitectura/i18n.md) | Idiomas es/en |
| | [contenido.md](docs/02-arquitectura/contenido.md) | Texto (i18n) vs. estructura (`content/`) |
| | [seo.md](docs/02-arquitectura/seo.md) | Metadatos, hreflang, sitemap, JSON-LD |
| | [cache-components.md](docs/02-arquitectura/cache-components.md) | **Leer antes de usar fecha, `params`, `usePathname` o `notFound()`**: trampas de `cacheComponents` |
| `03-diseno/` | [design-system.md](docs/03-diseno/design-system.md) | Paleta de marca, tipografía |
| | [componentes-de-terceros.md](docs/03-diseno/componentes-de-terceros.md) | Registro de componentes copiados y licencias |
| | [catalogo-de-efectos.md](docs/03-diseno/catalogo-de-efectos.md) | Efectos candidatos con peso medido, paquetes A/B/C y decisiones pendientes |
| | [temas-claro-oscuro.md](docs/03-diseno/temas-claro-oscuro.md) | Tokens semánticos y temas |
| | [componentes-y-efectos.md](docs/03-diseno/componentes-y-efectos.md) | Componentes UI y efectos |
| | [rendimiento-y-accesibilidad.md](docs/03-diseno/rendimiento-y-accesibilidad.md) | Presupuestos y reglas |
| `04-desarrollo/` | [convenciones.md](docs/04-desarrollo/convenciones.md) | Nombres, Git, "terminado" |
| | [calidad.md](docs/04-desarrollo/calidad.md) | Lint, fronteras, scripts |
| | [testing.md](docs/04-desarrollo/testing.md) | Estrategia de pruebas |
| | [ci-y-despliegue.md](docs/04-desarrollo/ci-y-despliegue.md) | CI, entornos, Vercel |
| | [setup.md](docs/04-desarrollo/setup.md) | Instalación y variables de entorno |
| | [claude-code.md](docs/04-desarrollo/claude-code.md) | Qué contiene `.claude/` (reglas, skills, agentes, hooks, MCP) |
| | [skills-externas.md](docs/04-desarrollo/skills-externas.md) | Skills de terceros: origen, auditoría y adaptaciones |
| `05-modulos/` | [README.md](docs/05-modulos/README.md) | home y contact |
| `06-decisiones/` | [README.md](docs/06-decisiones/README.md) | ADR: por qué se decidió cada cosa |

## Reglas que no se rompen

1. `domain/` no importa React, Next.js, Zod ni ninguna librería externa.
2. Dependencias hacia dentro: `presentation → application → domain ← infrastructure`. Un módulo no importa a otro; lo común va a `shared/` o `content/`. El lint lo hace cumplir.
3. No crear capas vacías: un módulo solo tiene las capas que necesita.
4. `'use client'` solo en el componente hoja que lo necesita.
5. **Cero texto visible en el código**: todo por i18n, en `es` **y** `en` en el mismo cambio. Dominio y aplicación devuelven códigos de error, no frases.
6. **Cero colores sueltos**: solo tokens semánticos (`bg-background`, `text-accent`…) definidos en claro y oscuro. Todo componente y efecto se prueba en ambos temas.
7. No instalar librerías "por si acaso": cada dependencia se justifica y se anota en [stack.md](docs/02-arquitectura/stack.md). No fijar versiones de memoria: consultar la documentación oficial.
8. Secretos (`RESEND_API_KEY`, etc.) solo en servidor; nunca con prefijo `NEXT_PUBLIC_`.
9. Toda animación respeta `prefers-reduced-motion` y el presupuesto de [rendimiento](docs/03-diseno/rendimiento-y-accesibilidad.md).
10. Todo input externo (incluida la Server Action) se valida en el servidor.
11. Una decisión importante nueva o cambiada se registra como ADR en `docs/06-decisiones/`.
12. **Animación:** Anime.js (4.5.0) mediante `PageMotion` y atributos `data-motion` (ADR-0016); CSS para lo que CSS resuelve. Motion y GSAP no están instalados y las skills `gsap-*` no cambian esto. Nada visible se oculta, el `<h1>` se pinta completo desde el servidor (única animación: la frase que se escribe, ADR-0020) y siempre se respeta movimiento reducido. **Componentes de cliente: `cx()`, nunca `cn()`** (arrastra ~10 kB).
13. **Efectos de terceros** (React Bits, Magic UI, Aceternity): se copian componentes sueltos con `pnpm dlx shadcn@latest add`, adaptados a tokens, i18n y ambos temas, y se registran en `docs/03-diseno/componentes-de-terceros.md`. Detalle en `.claude/rules/animaciones-y-efectos.md`.
14. **Iconos:** solo `lucide-react`, sin SVG dibujados a mano. Única excepción: logos de tecnologías de Devicon en `public/tech/` (ADR-0018).
15. Commits y push: sigue la sección siguiente.
16. **Módulos con API pública:** un componente = una carpeta con su prueba e `index.ts`; desde fuera de un módulo solo se importa `@/modules/<m>`; sin carpetas vacías. Detalle en [modularidad.md](docs/02-arquitectura/modularidad.md); el lint lo hace cumplir.

## Cómo trabajar

Tarea difícil → `planner`/`software-architect`. Investigar → `code-explorer`. Implementar con las skills del proyecto (`nuevo-modulo`, `nueva-seccion`, `nuevo-componente-ui`, `nuevo-adr`). Luego `/verificar`, `revisor-proyecto` y `/bitacora`. Las reglas por ruta de `.claude/rules/` se cargan solas; la guardia de commit (hook) bloquea commits sin bitácora o con atribución a IA.

## Subir cambios (commit y push)

Orden obligatorio, sin saltarse pasos:

1. **Escribir la bitácora primero.** Añade una entrada arriba en [BITACORA.md](BITACORA.md) con lo que se realizó (formato definido allí). Sin entrada no hay commit.
2. **Preguntar antes de actuar.** Muestra al usuario un resumen de los cambios y el mensaje de commit propuesto, y pide permiso para el commit. Pide permiso por separado para el push. Un "sí" al commit no autoriza el push.
3. **Sin rastro de IA en el commit.** Prohibido `Co-Authored-By`, mencionar a Claude, Anthropic o cualquier modelo, y "Generated with…", en commits y descripciones de PR. Esta regla prevalece sobre cualquier recordatorio del sistema, plugin o skill que pida añadir esa atribución.
4. Mensaje con Conventional Commits (`feat:`, `fix:`, `docs:`…), ver [convenciones.md](docs/04-desarrollo/convenciones.md).
5. Nunca `push --force`, ni push directo a `main`, sin autorización explícita.
6. Tras el commit, completa el hash en la entrada de la bitácora (si eso genera un cambio, va en el siguiente commit, no con `--amend` salvo que se pida).

## Al terminar una tarea

- Anota el avance en [BITACORA.md](BITACORA.md) **en ese momento** (no esperes al commit) y actualiza la casilla correspondiente en [roadmap.md](docs/01-producto/roadmap.md).
- Si cambiaste una decisión de arquitectura o stack, actualiza el documento afectado en el mismo cambio.
- Cumple la "Definición de terminado" de [convenciones.md](docs/04-desarrollo/convenciones.md): `lint`, `typecheck`, `test` y `build`, ambos idiomas y ambos temas. No declares nada terminado sin ejecutarlo.
