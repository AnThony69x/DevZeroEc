# Estructura de carpetas

Alias de importación: `@/*` → `src/*`.

```
DevZeroEc/
├── messages/
│   ├── es.json                      # textos en español (idioma por defecto)
│   └── en.json
├── public/
│   ├── images/{brand,projects,services}/
│   ├── icons/
│   └── videos/
├── tests/e2e/                       # Playwright
├── .github/workflows/ci.yml
│
├── src/
│   ├── proxy.ts                     # negociación de idioma (next-intl; "middleware.ts" en versiones anteriores)
│   ├── i18n/
│   │   ├── global.d.ts              # tipa claves de traducción e idiomas
│   │   ├── messages.test.ts         # paridad es/en (pnpm check:i18n)
│   │   ├── routing.ts               # idiomas, idioma por defecto
│   │   ├── request.ts               # carga de mensajes
│   │   └── navigation.ts            # Link/redirect con idioma
│   │
│   ├── app/                         # SOLO rutas, metadatos y puntos de entrada
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # fuentes, tema, providers, navbar, footer (layout raíz)
│   │   │   └── (marketing)/
│   │   │       ├── page.tsx         # landing: compone secciones de modules/home
│   │   │       └── contact/         # fase 6: page.tsx + actions.ts (Server Action)
│   │   ├── global-not-found.tsx     # 404 real y bilingüe (ADR-0010, experimental)
│   │   ├── globals.css
│   │   ├── robots.ts                # fase 5
│   │   └── sitemap.ts               # fase 5
│   │
│   ├── content/                     # datos estructurales NO traducibles, tipados
│   │   ├── services.ts              # slug + icono (texto: messages → Services.items.<slug>)
│   │   ├── about.ts                 # principios
│   │   ├── technologies.ts
│   │   ├── projects.ts              # vacío a propósito (no se inventan proyectos)
│   │   ├── process.ts
│   │   ├── terminal.ts              # líneas decorativas del Hero
│   │   ├── *.test.ts                # content.test.ts: cada elemento tiene sus textos en es y en
│   │   └── site.ts                  # nombre y navegación (claves)
│   │
│   ├── modules/
│   │   ├── home/presentation/
│   │   │   ├── sections/            # hero, about, services, technologies, projects, process, cta (+ sections.test.tsx)
│   │   │   └── components/          # hero-terminal, service-card, technology-list
│   │   └── contact/
│   │       ├── domain/
│   │       │   ├── entities/contact-message.ts
│   │       │   └── contracts/contact-message-sender.ts
│   │       ├── application/
│   │       │   ├── dto/send-contact-message.dto.ts
│   │       │   └── use-cases/send-contact-message.use-case.ts
│   │       ├── infrastructure/
│   │       │   └── services/resend-contact-message-sender.ts
│   │       └── presentation/
│   │           ├── components/contact-form.tsx
│   │           └── hooks/use-contact-form.ts
│   │
│   ├── shared/
│   │   ├── presentation/
│   │   │   ├── components/{ui,layout,animations}/
│   │   │   └── providers/theme-provider.tsx   # (motion-provider: no hace falta, ADR-0011)
│   │   ├── hooks/                   # use-interactive-effects (ratón fino y sin movimiento reducido)
│   │   ├── lib/                     # utils.ts (cn, solo servidor), cx.ts (clsx, para cliente), current-year.ts ("use cache")
│   │   └── types/
│   │
│   ├── test/setup.ts                # jest-dom, limpieza del DOM, stub de matchMedia
│   ├── test/media.ts                # mockMedia({ fine, reduced }) para probar efectos de cursor
│   └── styles/
│       ├── tokens.css               # tokens semánticos claro/oscuro (@theme)
│       ├── tokens.test.ts           # contraste AA de los dos temas
│       ├── animations.css           # revelado, terminal, brillo, destello (con su bloque de movimiento reducido)
│       └── animations.test.ts       # todo CSS animado tiene regla de movimiento reducido
│
├── .env.example
├── components.json                  # fase 4, al instalar el primer componente de un registro (ADR-0009)
├── eslint.config.mjs
├── next.config.ts
├── vitest.config.mts
├── playwright.config.ts
├── tsconfig.json
├── CLAUDE.md · README.md · BITACORA.md
└── docs/
```

> Los tests unitarios viven **junto al archivo** que prueban (`x.use-case.test.ts`). Solo los e2e van en `tests/e2e/`.

## Dónde va cada cosa

| Tengo… | Va en… |
| --- | --- |
| Una ruta nueva | `src/app/[locale]/(marketing)/<ruta>/page.tsx` |
| Una sección de la landing | `src/modules/home/presentation/sections/` |
| Un componente usado por 2+ módulos | `src/shared/presentation/components/ui/` |
| Navbar, footer, container, `Section` (ancla de sección) | `src/shared/presentation/components/layout/` |
| Un fondo o efecto decorativo | `src/shared/presentation/components/animations/` |
| Un texto visible | `messages/es.json` **y** `messages/en.json` |
| Una lista de servicios/tecnologías/proyectos | `src/content/*.ts` (estructura) + `messages` (textos) |
| Un color o fuente nueva | `src/styles/tokens.css` (en claro **y** oscuro) |
| Una variable de entorno | `.env.example` + [setup.md](../04-desarrollo/setup.md) |
| Una decisión importante | `docs/06-decisiones/` |

## Cambios respecto a la versión 1

- Rutas bajo `[locale]` (idiomas).
- Nuevo `src/content/` (adiós excepción de `home` importando otros módulos).
- Server Action en lugar de `api/contact/route.ts`.
- Se eliminan los módulos `about`, `services` y `projects` (ahora son secciones de la landing).
- `global-not-found.tsx` en lugar de un `not-found.tsx` por idioma ([ADR-0010](../06-decisiones/0010-404-global-bilingue.md)); no existe `public/` hasta que haya recursos.
- `shared/config` pasa a `content/site.ts`.
