# Contenido provisional

La fase 3 se construyó con **textos y datos provisionales** para poder ver y validar la estructura. Nada de esto está decidido por DevZeroEc. **No se publica en producción sin revisarlo** (fase 8).

## Qué es provisional y dónde está

| Pieza | Dónde vive | Estado | Qué falta confirmar |
| --- | --- | --- | --- |
| Hero, Nosotros, proceso, «Por qué nosotros», CTA | `Hero.*`, `About.*`, `Process.*`, `WhyUs.*`, `Cta.*` | Texto comercial entregado por el equipo | **Compromisos publicados**: «Respuesta personalizada · Sin compromiso inicial» y «acompañamiento continuo» |
| Misión, visión y enfoque | `About.principles.*` | **Redacción propuesta**, no entregada | Aprobar o reescribir |
| Servicios y stack | `src/content/services/`, `src/modules/home/data/technologies/` | Confirmados por el equipo (los 6 servicios y todas las tecnologías) | Retirar lo que no se pueda entregar |
| Detalle de servicios | `ServicesPage.items.*` | Puntos redactados a partir de la propuesta | Revisar |
| Preguntas frecuentes | `Faq.*` | Respuestas redactadas | **Son compromisos**: soporte tras el lanzamiento y trabajo remoto con otras ciudades o países |
| Proyectos | `src/modules/home/data/projects/` | Solo este sitio, como «Proyecto propio» | Añadir proyectos reales (propios, académicos o experimentales, indicando cuál) |
| Contacto directo | `CONTACT_CHANNELS` en `src/content/site/` | **Vacío**: no se muestra | WhatsApp, correo y LinkedIn |
| Privacidad | `Privacy.*` | **Borrador**; plazo de conservación sin definir | Revisión legal |
| TableOS (destacado) | `data/projects`, `Projects.items.tableos` | Textos resumidos de tableos.lat; captura de su portada | **Confirmar que es proyecto propio** (su web no nombra a DevZeroEc), el stack, y que la captura (muestra un restaurante, un usuario y cifras) puede publicarse |
| Capturas de proyectos | `public/images/projects/` | Reales: TableOS (portada de tableos.lat) y este sitio en claro y oscuro, en español | Rehacerlas si cambia el diseño. Falta captura móvil real del menú QR de TableOS |
| Nosotros: hábitos del enfoque y bloque de equipo | `About.steps`, `data/about` | Redacción propuesta (implica compromisos); **equipo omitido** | Confirmar los tres textos; para el equipo: foto, nombre, rol y enlaces reales de cada persona |
| Logo | — | No existe | Logotipo y favicon (claro y oscuro) |

No se publican (no hay datos): cifras, testimonios, clientes, equipo, sectores ni precios.

## Cómo se sustituye

1. Cambia el texto en **`messages/es.json` y `messages/en.json`** a la vez (las pruebas exigen la misma estructura en ambos).
2. Si cambia la estructura (otro servicio, otro paso), edita `src/content/*.ts` **y** los textos. Añadir un servicio sin sus textos falla en `pnpm typecheck` y en `pnpm test`.
3. Quita la fila de esta tabla cuando una pieza quede validada.
4. Para añadir un proyecto real, ver el encabezado de `src/modules/home/data/projects/`.

## Regla

Cuando el contenido sea definitivo, este documento se vacía y se elimina del roadmap (fase 0). Hasta entonces, cualquier texto nuevo que no venga del cliente se añade aquí.
