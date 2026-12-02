# DevZeroEc — Guía para agentes de IA

Landing page de **DevZeroEc**, software factory ecuatoriana. Estética *dark tech*.
Stack: Next.js (App Router) + TypeScript estricto + Tailwind CSS + Motion. Gestor: **pnpm**.

**Bitácora:** [BITACORA.md](BITACORA.md) (raíz). Cada avance se anota ahí; ver reglas abajo.

## Antes de tocar código, lee el documento que aplique

| Carpeta | Documento | Tema |
| --- | --- | --- |
| `01-producto/` | [vision-y-marca.md](docs/01-producto/vision-y-marca.md) | Qué es el producto, marca, mensaje, servicios |
| | [roadmap.md](docs/01-producto/roadmap.md) | Fases y estado del trabajo |
| `02-arquitectura/` | [capas.md](docs/02-arquitectura/capas.md) | Capas y reglas de dependencia |
| | [estructura-de-carpetas.md](docs/02-arquitectura/estructura-de-carpetas.md) | Dónde va cada archivo |
| | [stack.md](docs/02-arquitectura/stack.md) | Tecnologías y cuándo añadir cada una |
| `03-diseno/` | [design-system.md](docs/03-diseno/design-system.md) | Colores, tipografía, tokens |
| | [componentes-y-efectos.md](docs/03-diseno/componentes-y-efectos.md) | Componentes UI y efectos visuales |
| `04-desarrollo/` | [convenciones.md](docs/04-desarrollo/convenciones.md) | Nombres, Git, calidad |
| | [setup.md](docs/04-desarrollo/setup.md) | Instalación y variables de entorno |
| `05-modulos/` | [README.md](docs/05-modulos/README.md) | home, about, services, projects, contact |

## Reglas que no se rompen

1. `domain/` no importa React, Next.js, Zod ni ninguna librería externa.
2. Dependencias hacia dentro: `presentation → application → domain ← infrastructure`.
3. No crear capas vacías: un módulo solo tiene las capas que necesita (`home` = solo `presentation`).
4. `'use client'` solo en el componente hoja que lo necesita (animación, estado, eventos), nunca en una `page.tsx` o sección entera sin motivo.
5. Colores, fuentes y espaciados salen de los tokens ([design-system.md](docs/03-diseno/design-system.md)); nada de hex sueltos en componentes.
6. No instalar librerías visuales "por si acaso": cada dependencia nueva se justifica y se anota en [stack.md](docs/02-arquitectura/stack.md).
7. Secretos (`RESEND_API_KEY`, etc.) solo en servidor; nunca con prefijo `NEXT_PUBLIC_`.
8. Toda animación respeta `prefers-reduced-motion`.
9. Todo input externo (formulario, API) se valida en el servidor, aunque ya se valide en el cliente.
10. Commits y push: sigue la sección siguiente.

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
- Ejecuta `pnpm lint` y `pnpm build` antes de declarar algo terminado.
