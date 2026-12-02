# Modularidad: módulos con API pública

Cómo se organiza el código para que cada pieza se pueda cambiar sin tocar el resto. Decisión: [ADR-0012](../06-decisiones/0012-modulos-con-api-publica.md). Complementa [capas.md](capas.md) (qué capa depende de cuál) y [estructura-de-carpetas.md](estructura-de-carpetas.md) (dónde va cada archivo).

## Principios
1. **Cada módulo es independiente** (`home`, y luego `contact`, `projects`…). Un módulo no importa a otro.
2. **Cada componente complejo tiene su propia carpeta**, con su prueba al lado. No se acumulan decenas de archivos en una carpeta.
3. **Cada carpeta que ofrece algo a otros expone un `index.ts`** (API pública). Quien importa no conoce la estructura interna.
4. **La arquitectura se adapta a la complejidad real.** Un módulo solo tiene las capas que necesita, y **no se crean carpetas vacías**: el árbol de abajo es el destino, no una plantilla.

## Árbol objetivo (adaptado a este proyecto)

```
src/
├── app/[locale]/                     # solo rutas y puntos de entrada; compone módulos
│   ├── layout.tsx
│   └── (marketing)/page.tsx          # importa SOLO de "@/modules/home"
│
├── modules/
│   ├── home/                         # landing: solo presentation + data
│   │   ├── presentation/sections/
│   │   │   ├── hero/
│   │   │   │   ├── components/
│   │   │   │   │   ├── hero-terminal/   (hero-terminal.tsx, .constants.ts, .test.tsx, index.ts)
│   │   │   │   │   ├── hero-effects/
│   │   │   │   │   └── index.ts
│   │   │   │   ├── hero-section.tsx
│   │   │   │   └── index.ts
│   │   │   ├── about/  services/  technologies/  projects/  process/  cta/   (misma forma)
│   │   │   └── sections.test.tsx
│   │   ├── data/                     # estructura de la landing (el texto va en messages/)
│   │   │   ├── about.ts  process.ts  projects.ts  services.ts  technologies.ts  terminal.ts
│   │   │   └── index.ts
│   │   └── index.ts                  # API pública: las secciones
│   └── contact/                      # fase 6: las cuatro capas
│       ├── domain/{entities,repositories}
│       ├── application/{dto,use-cases}
│       ├── infrastructure/services
│       ├── presentation/{components,schemas,hooks}
│       └── index.ts
│
├── shared/
│   ├── components/{ui,layout,animations}/<componente>/<componente>.tsx + index.ts
│   ├── providers/<proveedor>/…
│   ├── hooks/<hook>/<hook>.ts + index.ts
│   ├── lib/<utilidad>/<utilidad>.ts + index.ts   # cn, cx, current-year, card-class
│   └── types/
├── content/site/                     # lo transversal: marca y navegación (site.ts + prueba + index.ts)
├── i18n/{routing,navigation}/        # una carpeta por pieza; request.ts y global.d.ts quedan sueltos (los exige next-intl)
└── styles/
```

Diferencias a propósito con el esquema de referencia: las rutas llevan `[locale]` (next-intl); `services`, `legal` y `contact` son módulos y la página Nosotros compone secciones de `home` ([ADR-0013](../06-decisiones/0013-sitio-multipagina.md)); no hay módulos `about` ni `projects`; se separan cuando tengan página propia); no hay `shared/animations/{motion,gsap,lenis}` porque no hay motor de animación ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)); `lib/` y `hooks/` también llevan una carpeta por pieza (con `index.ts`).

## Un componente por carpeta

```
hero/components/hero-terminal/
├── hero-terminal.tsx
├── hero-terminal.test.tsx
└── index.ts                  → export { HeroTerminal } from "./hero-terminal";
```

| Archivo | Responsabilidad |
| --- | --- |
| `<x>-section.tsx` | Compone la sección (no contiene lógica de efectos) |
| `components/<y>/` | Una pieza de la sección (contenido, visual, acciones) |
| `<x>.types.ts` | Tipos propios de la sección (solo si existen) |
| `<x>.constants.ts` | Valores constantes de la sección o, si solo los usa una pieza, de esa pieza (`hero-terminal.constants.ts`); no se importan hacia arriba con `../` |
| `index.ts` | Lo único que otros pueden importar |

## Reglas de importación
| Regla | Cómo se cumple |
| --- | --- |
| Encapsulamiento | Desde fuera de un módulo solo `@/modules/<módulo>`; desde fuera de un componente de `shared`, solo la carpeta del componente. **El lint falla** con importaciones profundas |
| Public API | `index.ts` en: componente, `components/`, sección, `data/` y raíz del módulo. No se crea uno por archivo suelto |
| Dentro de una carpeta | Rutas relativas al mismo nivel (`./x`) o a un hijo; nunca `../`. Hacia otra parte, alias `@/…` |
| Server por defecto | `'use client'` solo en el componente hoja |
| Cliente sin `cn()` | Un componente de cliente usa `cx()`. Importa **la carpeta del componente**, no un barril de categoría que arrastre `cn()` ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)) |
| Sin ciclos | Un módulo no importa a otro; lo común va a `shared/` |
| Tipos | Cada módulo y cada sección guardan los suyos |
| Estilos | Tokens y utilidades de Tailwind; CSS global solo en `styles/` |
| Animación | La lógica de un efecto vive en `shared/components/animations/` o `hooks/`; la sección solo lo coloca |

## Cuándo un módulo lleva capas
| Módulo | domain | application | infrastructure | presentation |
| --- | --- | --- | --- | --- |
| home | — | — | — | sí (+ `data/`) |
| contact (fase 6) | sí | sí | sí | sí |
| projects (si hay datos reales) | si hay reglas | si hay operaciones | si consume algo externo | sí |

Flujo de `contact`: el formulario (presentation) llama al caso de uso `SendContactMessage` (application), que usa el contrato del repositorio o servicio definido en domain; infrastructure lo implementa (Resend). Dependencias: `presentation → application → domain ← infrastructure`.

## Cómo construir con esta estructura
Usa la skill que corresponda; todas leen esta página:

| Quiero… | Skill |
| --- | --- |
| Un módulo nuevo (o separar uno de `home`) | `nuevo-modulo` |
| Una sección nueva de la landing | `nueva-seccion` |
| Un componente de `shared` o un efecto | `nuevo-componente-ui` |
| Entender o arreglar un fallo de fronteras | `architecture-boundaries` |
| Registrar la decisión | `nuevo-adr` |
