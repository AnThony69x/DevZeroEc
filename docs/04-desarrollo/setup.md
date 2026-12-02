# Setup

> Los comandos de este documento **no se han ejecutado todavía**. Verificar cada uno contra la documentación oficial (Next.js, next-intl, shadcn/ui, Tailwind) al ejecutarlo; las opciones cambian entre versiones.

## Requisitos

- Node.js LTS
- pnpm (`corepack enable`)
- Cuenta de Resend (fase 6) y de Vercel (fase 7)

## Crear el proyecto (solo una vez, fase 1)

La carpeta ya contiene `docs/`, `CLAUDE.md`, `README.md`, `BITACORA.md` y `.git`. `create-next-app` aborta si hay archivos que chocan (p. ej. `README.md`), así que se genera **en una carpeta temporal** y se copia el resultado, **conservando nuestros** `README.md` y la carpeta `.git`:

```bash
cd <carpeta-temporal>
pnpm create next-app@latest devzeroec --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm
# copiar al repo todo excepto README.md y .git
```

Después:

1. Verificar `strict: true` en `tsconfig.json`.
2. Prettier: `pnpm add -D prettier prettier-plugin-tailwindcss`.
3. ESLint con fronteras: `pnpm add -D eslint-plugin-boundaries` ([calidad.md](calidad.md)).
4. Vitest: `pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`.
5. Scripts de `package.json` según [calidad.md](calidad.md) (`typecheck`, `test`, `check:i18n`, `format`).
6. Crear carpetas de [estructura-de-carpetas.md](../02-arquitectura/estructura-de-carpetas.md) **a medida que se usen**.
7. `.github/workflows/ci.yml` ([ci-y-despliegue.md](ci-y-despliegue.md)).

## Dependencias por fase

```bash
# Fase 2 — idiomas, temas y design system
pnpm add next-intl next-themes lucide-react clsx tailwind-merge
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card

# Fase 4 — animaciones
pnpm add motion

# Fase 6 — contacto
pnpm add zod react-hook-form @hookform/resolvers resend
pnpm dlx shadcn@latest add input textarea label

# Fase 7 — e2e y accesibilidad
pnpm add -D @playwright/test @axe-core/playwright

# Solo si hace falta (ver stack.md)
pnpm add gsap
pnpm add @upstash/ratelimit @upstash/redis
```

Cada paquete instalado se anota en [stack.md](../02-arquitectura/stack.md).

## Variables de entorno

`.env.example` (se versiona) — `.env.local` (no se versiona):

```bash
# Resend — solo servidor, NUNCA con prefijo NEXT_PUBLIC_
RESEND_API_KEY=
CONTACT_TO_EMAIL=          # quién recibe los mensajes
CONTACT_FROM_EMAIL=        # remitente verificado en Resend

# Opcional: límite de envíos (solo si se usa Upstash)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Público
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

En Vercel se configuran las mismas variables por entorno (Production / Preview).
