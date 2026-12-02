# Setup

> **Estado:** la fase 1 (proyecto base, lint, formato, Vitest) está ejecutada y verificada. Los comandos de las fases 2 en adelante **siguen sin ejecutarse**: verificar cada uno contra la documentación oficial (next-intl, shadcn/ui…) al usarlo; las opciones cambian entre versiones.
>
> `create-next-app` genera un `AGENTS.md` con una advertencia de que esta versión de Next.js tiene cambios respecto a lo que los modelos conocen. **Se conserva**: antes de escribir código de Next.js, consultar `node_modules/next/dist/docs/` o la documentación oficial.

## Requisitos

- Node.js LTS
- pnpm (`corepack enable`)
- Cuenta de Resend (fase 6) y de Vercel (fase 8)

## Crear el proyecto (solo una vez, fase 1)

La carpeta ya contiene `docs/`, `CLAUDE.md`, `README.md`, `BITACORA.md` y `.git`. `create-next-app` aborta si hay archivos que chocan (p. ej. `README.md`), así que se genera **en una carpeta temporal** y se copia el resultado, **conservando nuestros** `README.md` y la carpeta `.git`:

```bash
cd <carpeta-temporal>
pnpm create next-app@latest devzeroec --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --yes
rsync -a --exclude=.git --exclude=node_modules --exclude=.next --exclude=README.md --exclude=next-env.d.ts devzeroec/ <repo>/
cd <repo> && pnpm install
```

Después (hecho en la fase 1):

1. `tsconfig.json` ya viene con `strict: true`.
2. Herramientas de desarrollo: `pnpm add -D prettier prettier-plugin-tailwindcss eslint-plugin-boundaries eslint-import-resolver-typescript vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`.
3. `@types/node` alineado con la versión de Node (`pnpm add -D @types/node@24`); si no, Vitest avisa de un *peer* sin cumplir.
4. `eslint.config.mjs` con las fronteras de capas ([calidad.md](calidad.md)); `vitest.config.ts`; `.prettierrc.json`; `.prettierignore`.
5. Scripts de `package.json` según [calidad.md](calidad.md).
6. `.github/workflows/ci.yml` ([ci-y-despliegue.md](ci-y-despliegue.md)).
7. `.env.example` (el `.gitignore` generado ignora `.env*`: se añadió la excepción `!.env.example`).
8. Las carpetas de [estructura-de-carpetas.md](../02-arquitectura/estructura-de-carpetas.md) se crean **a medida que se usen**.

## Dependencias por fase

```bash
# Fase 2 — idiomas, temas y design system (HECHO: next-intl 4.16.2, next-themes 0.4.6,
# lucide-react 1.84.0, clsx 2.1.1, tailwind-merge 3.7.2)
pnpm add next-intl next-themes lucide-react clsx tailwind-merge
# shadcn init NO se ejecuta aquí: se pospone a la fase 4 (ADR-0009)

# Fase 4 — animaciones
pnpm add motion

# Fase 6 — contacto
pnpm add zod react-hook-form @hookform/resolvers resend
pnpm dlx shadcn@latest add input textarea label

# Fase 8 — e2e y accesibilidad
pnpm add -D @playwright/test @axe-core/playwright

# Solo si hace falta (ver stack.md)
pnpm add gsap
pnpm add @upstash/ratelimit @upstash/redis
```

Cada paquete instalado se anota en [stack.md](../02-arquitectura/stack.md).

## Scripts de instalación bloqueados (pnpm 12)

pnpm 12 **no ejecuta scripts de instalación** de dependencias sin aprobación explícita y `pnpm add` falla con `ERR_PNPM_IGNORED_BUILDS` si aparece uno nuevo. La decisión se registra en `pnpm-workspace.yaml` (`allowBuilds`): `sharp`, `unrs-resolver`, `@parcel/watcher` y `@swc/core` están en `false` (traen binarios precompilados y todo funciona sin sus scripts, verificado con `build` y las pruebas). Un paquete nuevo con script se evalúa uno a uno; no se usa `pnpm approve-builds` a ciegas.

## Variables de entorno

`.env.example` (se versiona) — `.env.local` (no se versiona):

```bash
# Resend — solo servidor, NUNCA con prefijo NEXT_PUBLIC_
RESEND_API_KEY=
CONTACT_TO_EMAIL=          # quién recibe los mensajes
CONTACT_FROM_EMAIL=        # remitente verificado en Resend

# Opcional: límite de envíos (no implementado; solo si aparece spam y se decide usar Upstash)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Público
NEXT_PUBLIC_SITE_URL=http://localhost:3000   # en producción: la URL real (canónicos, sitemap, Open Graph)
```

En Vercel se configuran las mismas variables por entorno (Production / Preview).
