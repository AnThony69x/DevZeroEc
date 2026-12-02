# Arquitectura

Clean Architecture **modular y pragmática**, adaptada a Next.js. Es una landing: casi todo es presentación. Las capas internas existen solo donde hay lógica real (hoy, solo `contact`). Justificación en [ADR-0001](../06-decisiones/0001-arquitectura-modular-pragmatica.md).

## Capas

| Capa | Contiene | Puede importar |
| --- | --- | --- |
| **domain** | Entidades, reglas de negocio, contratos (interfaces) | Nada externo. Solo TypeScript puro |
| **application** | Casos de uso y DTOs con su esquema de validación (Zod) | `domain`, Zod |
| **infrastructure** | Implementaciones de contratos: Resend, APIs, persistencia | `domain`, `application`, SDKs externos |
| **presentation** | Componentes, secciones, hooks, formularios | `application`, `shared`, `content` |

## Flujo de dependencias

```
presentation ──► application ──► domain ◄── infrastructure
```

La infraestructura **implementa** los contratos del dominio; el dominio no la conoce. La conexión (composición) se hace en el punto de entrada: la Server Action, dentro de `src/app/`.

## Reglas

1. `domain` nunca importa Next.js, React, Zod ni librerías externas.
2. `application` depende solo de `domain` (y Zod para los DTOs).
3. `infrastructure` implementa los contratos del dominio.
4. `presentation` nunca importa `infrastructure`.
5. `shared/` no importa de `modules/`. Los componentes compartidos no conocen reglas de negocio.
6. **Un módulo no importa el interior de otro módulo.** Lo común va a `shared/` o `content/`.
7. `src/app/` solo contiene rutas, metadatos y puntos de entrada (Server Actions, route handlers). Cada `page.tsx` compone secciones, sin lógica propia.
8. `'use client'` solo en el componente hoja que lo necesita.
9. **Cero texto visible escrito en el código**: todo pasa por i18n ([i18n.md](i18n.md)). Dominio y aplicación devuelven **códigos de error**, no mensajes.
10. Cero colores sueltos: solo tokens semánticos ([temas-claro-oscuro.md](../03-diseno/temas-claro-oscuro.md)).

### Cómo se hacen cumplir (no basta con documentarlas)

Las reglas 1–6 se verifican con ESLint y **rompen el lint** si se violan. Detalle en [calidad.md](../04-desarrollo/calidad.md). El CI rechaza el PR si falla ([ci-y-despliegue.md](../04-desarrollo/ci-y-despliegue.md)).

## Datos y contenido

- **Textos traducibles** (títulos, descripciones, etiquetas): `messages/{es,en}.json`.
- **Datos estructurales no traducibles** (slugs, iconos, rutas de imagen, lista de tecnologías, URLs): `src/modules/<módulo>/data/*.ts` (y `src/content/site.ts` para lo transversal), tipados. Referencian los textos por clave de traducción.
- `home` lee de su `data/`, de `content/` y de i18n. **No importa de otros módulos.** Ver [contenido.md](contenido.md).

## Qué capas tiene cada módulo

| Módulo | domain | application | infrastructure | presentation |
| --- | :-: | :-: | :-: | :-: |
| home | — | — | — | ✅ |
| contact | ✅ | ✅ | ✅ | ✅ |

`about`, `services` y `projects` ya no son módulos: son secciones de la home ([ADR-0002](../06-decisiones/0002-una-sola-pagina.md)). Si una crece hasta tener su propia página, se promueve a módulo.

> Antes de crear una carpeta de capa, pregúntate qué archivo concreto va dentro. Si no hay respuesta, no se crea.

## Ejemplo completo: formulario de contacto

1. **Presentation** — `contact-form.tsx` (React Hook Form + esquema Zod) valida en el cliente y llama a la Server Action.
2. **Entrada** — `app/[locale]/(marketing)/contact/actions.ts` revalida con el mismo esquema, aplica honeypot y límite de envíos, construye `ResendContactMessageSender` y ejecuta el caso de uso (composición).
3. **Application** — `SendContactMessageUseCase` crea la entidad y llama al contrato `ContactMessageSender`.
4. **Domain** — `ContactMessage` aplica las reglas y define el contrato.
5. **Infrastructure** — `ResendContactMessageSender` implementa el contrato con Resend.
6. **Resultado** — la acción devuelve `{ ok: true }` o `{ ok: false, errors: { campo: 'codigo' } }`; el formulario traduce los códigos.

Cambiar de proveedor de correo = una clase nueva en `infrastructure/` y una línea en la acción. Detalle en [contact](../05-modulos/contact/README.md) y [ADR-0005](../06-decisiones/0005-server-action-para-contacto.md).
