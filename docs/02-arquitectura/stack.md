# Stack tecnológico

Principio: **se instala una librería cuando existe una necesidad concreta**, no antes.

> Las versiones **no se fijan en este documento**: se anotan en el registro de abajo al instalar, tras consultar la documentación oficial. Varias librerías cambian de API entre versiones mayores (Next.js, Tailwind, next-intl).

## Base (fase 1)

| Tecnología | Responsabilidad |
| --- | --- |
| Next.js (App Router) | Framework, rutas, renderizado, Server Actions |
| TypeScript (strict) | Tipado estático |
| Tailwind CSS | Estilos; tokens en CSS (`@theme`) |
| ESLint + Prettier | Análisis estático y formato |
| `eslint-plugin-boundaries` | Hace cumplir las reglas de capas ([calidad.md](../04-desarrollo/calidad.md)) |
| pnpm | Gestor de paquetes |

## Se añade cuando se necesite

| Tecnología | Para qué | Fase |
| --- | --- | --- |
| `next-intl` | Idiomas es/en ([i18n.md](i18n.md)) | 2 |
| `next-themes` | Tema claro/oscuro/sistema ([temas](../03-diseno/temas-claro-oscuro.md)) | 2 |
| Lucide React | Iconos | 2 |
| shadcn/ui | Componentes base copiados al repo | 2, uno a uno |
| `clsx` + `tailwind-merge` | Utilidad `cn()` | 2 |
| Motion | Animaciones de componentes | 4 |
| Zod 4 | Validar en el servidor la forma y el tamaño de lo que recibe la Server Action de contacto (`application/dto`) | 6 (instalado) |
| Resend 6 | Enviar el correo del formulario (`infrastructure`, solo servidor) | 6 (instalado) |
| Anime.js 4.5 (`animejs`) | Motor de animación para cuando CSS no baste; **aún sin uso** ([ADR-0015](../06-decisiones/0015-anime-js.md)) | Instalado |
| ~~React Hook Form, `@hookform/resolvers`~~ | **No se instalan**: el formulario usa `useActionState` de React 19 y validación en el servidor ([ADR-0005](../06-decisiones/0005-server-action-para-contacto.md)); evita ~10 kB de JavaScript de cliente | — |
| Upstash Ratelimit (+ Redis) | Límite de envíos por IP, **si** el volumen lo justifica | 6 |
| Vitest + Testing Library | Pruebas unitarias | 1 (config) |
| Playwright | Pruebas e2e | 7 |
| GSAP + `@gsap/react` | Secuencias y scroll complejos (ScrollTrigger). Nunca sobre el mismo elemento que Motion | 4, condicional |
| Lenis | Scroll suave. **No por defecto**: ver [ADR-0008](../06-decisiones/0008-fuentes-visuales-y-motores.md) | Solo con necesidad medida |
| Vercel | Despliegue | 7 |

## Decisiones

- **Motion hoy no está instalado.** Los efectos de la fase 4 son CSS y JavaScript propio ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)); se instalará, con `LazyMotion`, cuando haya un uso real (transiciones entre páginas, *layout*).
- **Motion vs GSAP:** Motion por defecto. GSAP solo si un efecto concreto no se resuelve con Motion. Nunca ambos sobre el mismo elemento. Ver [ADR-0006](../06-decisiones/0006-motion-por-defecto.md).
- **shadcn/ui, React Bits, Magic UI, Aceternity:** son código copiado en `src/shared/components/`, no dependencias. Al copiarlos se adaptan a los tokens, a i18n y a ambos temas, y se registran en [componentes-de-terceros.md](../03-diseno/componentes-de-terceros.md). Sus dependencias (three, ogl, matter-js…) se evalúan una a una: no se instalan por un efecto decorativo.
- **Rate limit:** empezar con honeypot + límite de tamaño; Upstash solo si aparece spam real.

## Registro de dependencias añadidas

| Fecha | Paquete | Versión | Motivo |
| --- | --- | --- | --- |
| 2026-12-01 | `next` / `react` / `react-dom` | 16.4.6 / 19.3.0 / 19.3.0 | Base (create-next-app) |
| 2026-12-01 | `tailwindcss` / `@tailwindcss/turbopack` | 4.3.3 | Estilos (base) |
| 2026-12-01 | `typescript`, `eslint` (9), `eslint-config-next` | 5.9.3 / 9.39.5 / 16.4.6 | Base |
| 2026-12-01 | `@types/node` | 24.x | Alinear con Node 24 y con el peer de Vitest (create-next-app instalaba 20) |
| 2026-12-01 | `prettier`, `prettier-plugin-tailwindcss` | 3.10.1 / 0.8.1 | Formato |
| 2026-12-01 | `eslint-plugin-boundaries`, `eslint-import-resolver-typescript` | 7.4.5 / 4.4.5 | Reglas de capas; el resolver permite entender el alias `@/*` |
| 2026-12-01 | `next-intl` | 4.16.2 | Idiomas es/en, rutas `[locale]`, claves tipadas (fase 2). Sus scripts `@parcel/watcher` y `@swc/core` no se ejecutan |
| 2026-12-01 | `next-themes` | 0.4.6 | Tema claro/oscuro/sistema con clase `dark` y sin parpadeo (fase 2) |
| 2026-12-01 | `lucide-react` | 1.84.0 | Única familia de iconos (fase 2) |
| 2026-12-01 | `clsx`, `tailwind-merge` | 2.1.1 / 3.7.2 | Utilidad `cn()` (fase 2). Sin `class-variance-authority`: [ADR-0009](../06-decisiones/0009-componentes-base-propios.md) |
| 2026-12-01 | `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` | 5.1.2 / 6.3.0 / 31.0.1 / 16.3.3 / 8.0.0 | Pruebas unitarias y de componentes |
| 2026-12-02 | `@playwright/test`, `@axe-core/playwright` (desarrollo) | 1.65.2 / 4.14.1 | e2e y accesibilidad sobre el build (fase 8). Lighthouse CI no se instala: la CI lo ejecuta con `pnpm dlx @lhci/cli@0.16.1` |
