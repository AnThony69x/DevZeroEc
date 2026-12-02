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
| Zod, React Hook Form, `@hookform/resolvers` | Formulario y validación | 6 |
| Resend | Correo del formulario | 6 |
| Upstash Ratelimit (+ Redis) | Límite de envíos por IP, **si** el volumen lo justifica | 6 |
| Vitest + Testing Library | Pruebas unitarias | 1 (config) |
| Playwright | Pruebas e2e | 7 |
| GSAP | Scroll avanzado, solo si Motion no alcanza | 4, condicional |
| Vercel | Despliegue | 7 |

## Decisiones

- **Motion vs GSAP:** Motion por defecto. GSAP solo si un efecto concreto no se resuelve con Motion. Nunca ambos sobre el mismo elemento. Ver [ADR-0006](../06-decisiones/0006-motion-por-defecto.md).
- **shadcn/ui, React Bits, Aceternity:** son código copiado en `src/shared/presentation/components/`, no dependencias. Al copiarlos se adaptan a los tokens, a i18n y a ambos temas.
- **Rate limit:** empezar con honeypot + límite de tamaño; Upstash solo si aparece spam real.

## Registro de dependencias añadidas

| Fecha | Paquete | Versión | Motivo |
| --- | --- | --- | --- |
| — | — | — | — |
