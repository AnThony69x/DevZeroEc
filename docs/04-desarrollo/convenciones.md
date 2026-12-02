# Convenciones

## Nombres

| Elemento | Convención | Ejemplo |
| --- | --- | --- |
| Carpetas | `kebab-case` | `use-cases/` |
| Archivos de componentes | `kebab-case.tsx` | `hero-section.tsx` |
| Componentes | `PascalCase` | `HeroSection` |
| Funciones y variables | `camelCase` | `sendMessage` |
| Interfaces y tipos | `PascalCase`, sin prefijo `I` | `ContactMessage` |
| Constantes globales | `UPPER_SNAKE_CASE` | `SITE_URL` |
| Variables de entorno | `UPPER_SNAKE_CASE` | `RESEND_API_KEY` |
| Hooks | archivo `use-*.ts`, función `use*` | `use-contact-form.ts` → `useContactForm` |
| Casos de uso | `<verbo>-<objeto>.use-case.ts` | `send-contact-message.use-case.ts` |
| DTOs | `<nombre>.dto.ts` | `send-contact-message.dto.ts` |
| Claves de traducción | `Namespace.clave.subclave`, namespace = sección en `PascalCase` | `Hero.title` |
| Códigos de error | `campo.motivo` en `camelCase` | `email.invalid` |
| Pruebas | junto al archivo: `<archivo>.test.ts(x)` | `contact-message.test.ts` |

## Código

- TypeScript `strict`. Sin `any` salvo justificado con comentario.
- Exports con nombre; `export default` solo donde Next.js lo exige (`page.tsx`, `layout.tsx`…).
- Un componente por archivo. Reutilizar antes de duplicar.
- **Ningún texto visible en el código** (i18n). **Ningún color suelto** (tokens).
- Cada página exporta `generateMetadata` (título, descripción, Open Graph, hreflang).
- Imágenes con `next/image`, fuentes con `next/font`.
- HTML semántico: un `<h1>` por página, `alt` en imágenes, formularios con `<label>`.
- Comentarios solo para explicar el *porqué*, no el *qué*.

## Git

| Rama | Uso |
| --- | --- |
| `main` | Producción (lo que está en Vercel) |
| `develop` | Integración |
| `feature/<nombre>` | Una funcionalidad. Sale de `develop` y vuelve por PR a `develop` |
| `fix/<nombre>` | Corrección. Igual que `feature/` |
| `docs/<nombre>` | Solo documentación |

- **Modo actual (desarrollo sin PR):** mientras el proyecto se construye entre pocas personas y no hay nada publicado, no se usan PR. Cada tarea va en su `feature/*`; al terminar y pasar `/verificar` se integra en `develop` con un merge local (con permiso). Nada se sube a GitHub hasta que se autorice. Al empezar a publicar o a trabajar en paralelo se vuelve al flujo con PR (y se activa la protección de ramas).
- **`main` solo se actualiza al terminar las fases** (versión estable), desde `develop` y con autorización explícita. Mientras tanto todo el desarrollo se integra en `develop`. Con el flujo de PR, `main` se actualiza por PR. Nada de push directo a `main`.
- Commits con [Conventional Commits](https://www.conventionalcommits.org/es/): `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `style:`, `perf:`.
- Un commit = un cambio coherente. Mensaje en español, imperativo o descriptivo, ≤ 72 caracteres en la primera línea.
- **Sin atribución a herramientas de IA** en commits ni PR.
- Reglas de commit y push con la bitácora: ver [`CLAUDE.md`](../../CLAUDE.md).

## Definición de "terminado"

- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `pnpm build` sin errores
- [ ] Textos en `es` y `en`; probado con ambos idiomas
- [ ] Probado en tema claro y oscuro, móvil y escritorio
- [ ] Probado con teclado y con `prefers-reduced-motion`
- [ ] Docs y ADR actualizados si cambió una decisión
- [ ] Entrada en [`BITACORA.md`](../../BITACORA.md)
