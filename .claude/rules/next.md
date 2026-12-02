---
paths:
  - "src/app/**"
  - "next.config.ts"
---

Esta versión de Next.js (16.x) difiere de lo que muchos modelos conocen. Lee `AGENTS.md` y consulta `node_modules/next/dist/docs/` o la documentación oficial antes de escribir código de rutas, metadatos, Server Actions o proxy/middleware. No asumas APIs de memoria.

`node_modules/` no es legible desde Claude Code en este entorno: consulta la documentación oficial con Context7 (`/vercel/next.js`, versión 16). Con `cacheComponents` activo, lee `docs/02-arquitectura/cache-components.md` antes de usar `new Date()`, `params`, `usePathname` o `notFound()`: ahí están las trampas ya encontradas.
