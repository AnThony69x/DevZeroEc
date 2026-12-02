# Arquitectura

Clean Architecture **modular y pragmática**, adaptada a Next.js. Es una landing: la mayor parte es presentación. Las capas internas se crean solo donde hay lógica real (hoy, solo `contact`).

## Capas

| Capa | Contiene | Puede importar |
| --- | --- | --- |
| **domain** | Entidades, reglas de negocio, contratos (interfaces) | Nada externo. Solo TypeScript puro |
| **application** | Casos de uso, DTOs y sus esquemas de validación (Zod) | `domain` |
| **infrastructure** | Implementaciones de contratos: Resend, APIs, persistencia | `domain`, `application`, SDKs externos |
| **presentation** | Componentes, secciones, hooks, formularios | `application`, `shared` |

## Flujo de dependencias

```
presentation ──► application ──► domain ◄── infrastructure
```

La infraestructura **implementa** los contratos del dominio; el dominio nunca conoce la infraestructura. La conexión (inyección) se hace en el punto de entrada: la API route o el server action.

## Reglas

1. `domain` nunca importa Next.js, React, Zod ni librerías externas.
2. `application` depende solo de contratos y entidades del dominio.
3. `infrastructure` implementa los contratos del dominio.
4. `presentation` consume casos de uso o servicios de aplicación (vía API route / server action), nunca la infraestructura directamente.
5. Los componentes compartidos (`shared/presentation`) no conocen reglas de negocio.
6. Un módulo no importa el interior de otro módulo. Lo común va a `shared/`.
7. `src/app/` solo contiene rutas: cada `page.tsx` compone secciones importadas de `modules/*/presentation`, sin lógica propia.
8. `'use client'` solo donde haga falta.

## Qué capas tiene cada módulo

| Módulo | domain | application | infrastructure | presentation |
| --- | :-: | :-: | :-: | :-: |
| home | — | — | — | ✅ |
| about | — | — | — | ✅ |
| services | ✅ (datos tipados) | — | — | ✅ |
| projects | ✅ (datos tipados) | — | — | ✅ |
| contact | ✅ | ✅ | ✅ | ✅ |

`services` y `projects` usan `domain/` solo para definir el tipo (`Service`, `Project`) y una constante con los datos. Si algún día vienen de un CMS, se añade `infrastructure/` sin tocar la presentación.

> Antes de crear una carpeta de capa, pregúntate qué archivo concreto va dentro. Si no hay respuesta, no se crea.

## Ejemplo completo: formulario de contacto

1. **Presentation** — `contact-form.tsx` (React Hook Form + esquema Zod) valida en el cliente y hace `POST /api/contact`.
2. **Entrada** — `app/api/contact/route.ts` vuelve a validar con el mismo esquema, crea el servicio de Resend y ejecuta el caso de uso.
3. **Application** — `SendContactMessageUseCase` construye la entidad y llama al contrato `ContactMessageSender`.
4. **Domain** — `ContactMessage` aplica las reglas (campos obligatorios, longitudes) y define el contrato.
5. **Infrastructure** — `ResendContactMessageSender` implementa el contrato con Resend.
6. **Resultado** — la API devuelve `{ ok: true }` o un error que el formulario muestra.

Cambiar Resend por otro proveedor = escribir otra clase en `infrastructure/` y cambiar una línea en la route.

Detalle del módulo en [contact.md](../05-modulos/contact/README.md).
