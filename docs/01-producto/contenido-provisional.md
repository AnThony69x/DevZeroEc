# Contenido provisional

La fase 3 se construyó con **textos y datos provisionales** para poder ver y validar la estructura. Nada de esto está decidido por DevZeroEc. **No se publica en producción sin revisarlo** (fase 8).

## Qué es provisional y dónde está

| Pieza | Dónde vive | Qué es provisional | Qué lo desbloquea |
| --- | --- | --- | --- |
| Lema del Hero | `messages/*.json` → `Hero.title` | Traducido: "We build what's next." (en) y "Construimos lo que viene." (es), igual que `Hero.eyebrow`. Texto provisional | Lema de marca definitivo |
| Descripción del Hero | `Hero.text` | Es la descripción de `README.md`/metadatos | Revisión |
| Botones del Hero y CTA | `Hero.primary/secondary`, `Cta.*` | Los textos; ambos llevan a `/contact`, que **no existe hasta la fase 6** | Fase 6 |
| Quiénes somos | `About.*`, `src/modules/home/data/about/` | Párrafo y tres principios genéricos | Historia, misión y valores reales |
| **Servicios** | `Services.items.*`, `src/content/services/` | **Los 6 servicios son un supuesto razonable de software factory** (web, apps, a medida, integraciones, UI/UX, consultoría) | **Lista real de servicios** |
| Páginas nuevas | `WhyUs.*`, `Faq.*`, `ServicesPage.*`, `AboutPage.*` | Motivos, preguntas y respuestas, detalle de cada servicio (incluye Android/iOS y publicación en tiendas) e introducción de Nosotros: **textos supuestos** | Confirmar o reescribir; las respuestas del FAQ son compromisos comerciales |
| Privacidad | `Privacy.*` | **Borrador**; el plazo de conservación está sin definir | Revisión legal (la web recoge datos personales) |
| Tecnologías | `Technologies.*`, `src/modules/home/data/technologies/` | **Siete categorías (Frontend, Backend, Bases de datos, Móvil, Cloud y DevOps, IA y datos, Herramientas) con una selección inicial propuesta**: no está confirmado qué dominan o usan de verdad. No mostrar nada que no trabajen; si se quiere, distinguir «dominamos» de «usamos» | Lista real por categoría (y qué se muestra) |
| Proceso | `Process.steps.*`, `src/modules/home/data/process/` | Cuatro pasos genéricos (descubrimiento, diseño, desarrollo, lanzamiento) | Proceso real de trabajo |
| Terminal del Hero | `src/modules/home/data/terminal/` | Líneas decorativas | Se animará en la fase 4 |
| Proyectos | `src/modules/home/data/projects/` | **Vacío a propósito**: la sección no se muestra y su enlace no aparece en la navegación | Proyectos reales |

## Cómo se sustituye

1. Cambia el texto en **`messages/es.json` y `messages/en.json`** a la vez (las pruebas exigen la misma estructura en ambos).
2. Si cambia la estructura (otro servicio, otro paso), edita `src/content/*.ts` **y** los textos. Añadir un servicio sin sus textos falla en `pnpm typecheck` y en `pnpm test`.
3. Quita la fila de esta tabla cuando una pieza quede validada.
4. Para añadir un proyecto real, ver el encabezado de `src/modules/home/data/projects/`.

## Regla

Cuando el contenido sea definitivo, este documento se vacía y se elimina del roadmap (fase 0). Hasta entonces, cualquier texto nuevo que no venga del cliente se añade aquí.
