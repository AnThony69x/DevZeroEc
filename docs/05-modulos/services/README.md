# Módulo: services

**Propósito:** detallar los servicios que ofrece DevZeroEc.
**Ruta:** `/services`
**Capas:** `domain` (tipo + datos) y `presentation`.

## Domain

```ts
// src/modules/services/domain/service.ts
export interface Service {
  slug: string;
  title: string;
  summary: string;
  icon: string;        // nombre del icono de lucide
  features: string[];
}

// src/modules/services/domain/services.data.ts
export const SERVICES: Service[] = [ /* TBD */ ];
```

`SERVICES` también lo consume la `services-section` de la home.

## Criterios de aceptación

- Lista de servicios definida en un solo lugar.
- Cada servicio enlaza al contacto con su `slug` preseleccionado (`/contact?service=<slug>`).
