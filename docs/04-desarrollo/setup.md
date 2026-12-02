# Setup

## Requisitos

- Node.js LTS
- pnpm (`corepack enable`)

## Crear el proyecto (solo una vez)

Se crea **dentro de esta carpeta**, que ya contiene la documentación:

```bash
pnpm create next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm
```

> Si el asistente se queja de que la carpeta no está vacía, crear el proyecto en una carpeta temporal y mover `docs/`, `CLAUDE.md` y `README.md` al resultado.

Después:

1. Activar `strict: true` en `tsconfig.json` (viene activado por defecto; verificar).
2. Instalar Prettier: `pnpm add -D prettier prettier-plugin-tailwindcss`.
3. Crear `src/styles/tokens.css` e importarlo en `globals.css` ([design-system.md](../03-diseno/design-system.md)).
4. Crear la estructura de carpetas de [estructura-de-carpetas.md](../02-arquitectura/estructura-de-carpetas.md) a medida que se use (no carpetas vacías).

## Dependencias por fase

```bash
# Fase 2 — design system
pnpm add lucide-react
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card

# Fase 3 — animaciones
pnpm add motion

# Módulo contact
pnpm add zod react-hook-form @hookform/resolvers resend
pnpm dlx shadcn@latest add input textarea

# Solo si se necesita (ver docs/02-arquitectura/stack.md)
pnpm add gsap
```

## Variables de entorno

`.env.example` (se versiona) — `.env.local` (no se versiona):

```bash
# Resend — solo servidor, NUNCA con prefijo NEXT_PUBLIC_
RESEND_API_KEY=
CONTACT_TO_EMAIL=          # quién recibe los mensajes
CONTACT_FROM_EMAIL=        # remitente verificado en Resend

# Público
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

En Vercel se configuran las mismas variables en *Project Settings → Environment Variables*.
