# Stack tecnológico

Principio: **se instala una librería cuando existe una necesidad concreta**, no antes.

## Base (se instala en la fase 1)

| Tecnología | Responsabilidad |
| --- | --- |
| Next.js (App Router) | Framework, rutas, renderizado (SSG/SSR), API routes |
| TypeScript (strict) | Tipado estático |
| Tailwind CSS | Estilos; los tokens viven en CSS (`@theme`), ver [design-system.md](../03-diseno/design-system.md) |
| ESLint + Prettier | Análisis estático y formato |
| pnpm | Gestor de paquetes |

## Se añade cuando se necesite

| Tecnología | Para qué | Cuándo |
| --- | --- | --- |
| Motion | Animaciones de componentes e interacciones | Fase 3 (landing) |
| Lucide React | Iconos | Fase 2 |
| shadcn/ui | Componentes base copiados al repo (button, card, input…) | Fase 2, componente a componente |
| Zod | Validación de datos (cliente y servidor) | Módulo contact |
| React Hook Form + `@hookform/resolvers` | Formularios | Módulo contact |
| Resend | Envío de correos del formulario | Módulo contact |
| GSAP | Animaciones avanzadas ligadas al scroll (timelines, pin) | Solo si Motion no alcanza |
| React Bits / Aceternity UI | Efectos visuales | Copiar componentes sueltos y adaptarlos a los tokens; nunca importar la colección |
| Vercel | Despliegue | Fase 6 |

## Decisiones

- **Motion vs GSAP:** Motion es la opción por defecto. GSAP entra solo para un efecto que Motion no resuelva bien (ej. scroll-scrubbing complejo). Evitar tener ambos animando el mismo elemento.
- **shadcn/ui, React Bits, Aceternity:** son código copiado en `src/shared/presentation/components/`, no dependencias. Al copiarlos se adaptan a nuestros tokens y convenciones.

## Registro de dependencias añadidas

Cada vez que se agregue una dependencia, anótala aquí:

| Fecha | Paquete | Motivo |
| --- | --- | --- |
| — | — | — |
