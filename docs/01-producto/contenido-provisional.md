# Contenido provisional

La fase 3 se construyó con **textos y datos provisionales** para poder ver y validar la estructura. Nada de esto está decidido por DevZeroEc. **No se publica en producción sin revisarlo** (fase 7).

## Qué es provisional y dónde está

| Pieza | Dónde vive | Qué es provisional | Qué lo desbloquea |
| --- | --- | --- | --- |
| Lema del Hero | `messages/*.json` → `Hero.title` | Está en inglés ("We build what's next.") en los dos idiomas. Falta decidir si se traduce | Decisión de marca |
| Descripción del Hero | `Hero.text` | Es la descripción de `README.md`/metadatos | Revisión |
| Botones del Hero y CTA | `Hero.primary/secondary`, `Cta.*` | Los textos; ambos llevan a `/contact`, que **no existe hasta la fase 6** | Fase 6 |
| Quiénes somos | `About.*`, `src/modules/home/data/about.ts` | Párrafo y tres principios genéricos | Historia, misión y valores reales |
| **Servicios** | `Services.items.*`, `src/modules/home/data/services.ts` | **Los 6 servicios son un supuesto razonable de software factory** (web, apps, a medida, integraciones, UI/UX, consultoría) | **Lista real de servicios** |
| Tecnologías | `src/modules/home/data/technologies.ts` | Por ahora, el stack de este mismo sitio (Next.js, React, TypeScript, Tailwind CSS, Node.js, Vercel) | Tecnologías que se ofrecen a clientes |
| Proceso | `Process.steps.*`, `src/modules/home/data/process.ts` | Cuatro pasos genéricos (descubrimiento, diseño, desarrollo, lanzamiento) | Proceso real de trabajo |
| Terminal del Hero | `src/modules/home/data/terminal.ts` | Líneas decorativas | Se animará en la fase 4 |
| Proyectos | `src/modules/home/data/projects.ts` | **Vacío a propósito**: la sección no se muestra y su enlace no aparece en la navegación | Proyectos reales |

## Cómo se sustituye

1. Cambia el texto en **`messages/es.json` y `messages/en.json`** a la vez (las pruebas exigen la misma estructura en ambos).
2. Si cambia la estructura (otro servicio, otro paso), edita `src/content/*.ts` **y** los textos. Añadir un servicio sin sus textos falla en `pnpm typecheck` y en `pnpm test`.
3. Quita la fila de esta tabla cuando una pieza quede validada.
4. Para añadir un proyecto real, ver el encabezado de `src/modules/home/data/projects.ts`.

## Regla

Cuando el contenido sea definitivo, este documento se vacía y se elimina del roadmap (fase 0). Hasta entonces, cualquier texto nuevo que no venga del cliente se añade aquí.
