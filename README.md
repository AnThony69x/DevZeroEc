# DevZeroEc

> We build what's next.

Landing page de DevZeroEc, software factory. Diseñamos y desarrollamos soluciones tecnológicas para convertir ideas en productos digitales.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · next-intl (es/en) · next-themes (claro/oscuro) · Motion · Zod · React Hook Form · Resend · Vercel

## Empezar

```bash
# (el proyecto Next.js se crea en la fase 1; ver docs/04-desarrollo/setup.md)
pnpm install
cp .env.example .env.local   # completa las variables
pnpm dev                     # http://localhost:3000
```

| Script | Uso |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build |
| `pnpm lint` | ESLint (incluye fronteras de arquitectura) |
| `pnpm typecheck` | Tipos |
| `pnpm test` | Pruebas unitarias |

## Documentación

Toda la documentación del proyecto está en [`docs/`](docs/). Empieza por [`CLAUDE.md`](CLAUDE.md), que es el índice y resume las reglas obligatorias.

## Flujo de trabajo

Ramas `main` (producción), `develop` (integración) y `feature/*`. Detalle en [docs/04-desarrollo/convenciones.md](docs/04-desarrollo/convenciones.md).
