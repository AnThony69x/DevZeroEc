---
paths:
  - "**/*.test.{ts,tsx}"
  - "tests/**"
  - "vitest.config.ts"
---

Pruebas (detalle en `docs/04-desarrollo/testing.md`):

- Pocas pruebas, en lo que tiene riesgo: dominio, casos de uso, esquemas Zod, formulario, idiomas y accesibilidad. No pruebes secciones puramente visuales ni librerías de terceros.
- `domain` y `application` se prueban sin mocks de framework.
- Nunca envíes correos reales: sustituye Resend por un doble de prueba.
- Cada bug corregido añade una prueba que lo reproduce.
- El test unitario vive junto al archivo (`x.test.ts`); solo los e2e van en `tests/e2e/`.
- Ejecuta `pnpm test` y comprueba que **falla antes** de la corrección y **pasa después**. No declares una prueba exitosa sin ejecutarla.
