---
paths:
  - "src/modules/**"
  - "src/app/**"
---

Antes de editar aquí, aplica `docs/02-arquitectura/capas.md`:

- `domain/` es TypeScript puro: sin React, Next, Zod ni librerías externas.
- Dependencias hacia dentro: `presentation → application → domain ← infrastructure`. `presentation` nunca importa `infrastructure`.
- Un módulo no importa a otro. Lo común va a `shared/` o `content/`.
- `src/app/` solo rutas y puntos de entrada (Server Actions); sin lógica propia.
- No crees carpetas de capa vacías.
- El lint (`pnpm lint`) hace cumplir estas reglas: si falla, corrige el código, no desactives la regla.
