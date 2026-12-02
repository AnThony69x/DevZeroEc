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
| Hooks | `use-` en archivo, `use` en código | `use-contact-form.ts` → `useContactForm` |
| Casos de uso | `<verbo>-<objeto>.use-case.ts` | `send-contact-message.use-case.ts` |
| DTOs | `<nombre>.dto.ts` | `send-contact-message.dto.ts` |

## Código

- TypeScript `strict`. Sin `any` salvo justificado con comentario.
- Exports con nombre (`export function`), no `export default`, excepto donde Next.js lo exige (`page.tsx`, `layout.tsx`, `route.ts`…).
- Un componente por archivo.
- Reutilizar componentes existentes antes de duplicar.
- Textos visibles centralizados por módulo (constante de datos) para facilitar futura traducción.
- Cada página exporta `metadata` (título, descripción, Open Graph).
- Imágenes con `next/image`, fuentes con `next/font`.
- HTML semántico: un `<h1>` por página, `<section>` con encabezado, `alt` en imágenes, formularios con `<label>`.

## Git

| Rama | Uso |
| --- | --- |
| `main` | Producción (lo que está en Vercel) |
| `develop` | Integración |
| `feature/<nombre>` | Una funcionalidad, sale de `develop` y vuelve por PR |
| `fix/<nombre>` | Corrección |

Commits con [Conventional Commits](https://www.conventionalcommits.org/es/): `feat: …`, `fix: …`, `docs: …`, `refactor: …`, `chore: …`, `style: …`.

Sin atribución a herramientas de IA en commits ni PRs.

## Antes de abrir un PR

- [ ] `pnpm lint` sin errores
- [ ] `pnpm build` sin errores
- [ ] Revisado en móvil y escritorio
- [ ] Probado con `prefers-reduced-motion`
- [ ] Docs actualizadas si cambió una decisión
