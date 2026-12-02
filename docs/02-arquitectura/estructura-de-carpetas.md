# Estructura de carpetas

Alias de importación: `@/*` → `src/*`. Reglas de modularidad (un componente por carpeta, `index.ts` público): [modularidad.md](modularidad.md).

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
│   │   ├── routing/                 # idiomas, idioma por defecto (routing.ts + index.ts)
│   │   ├── request.ts               # carga de mensajes (lo exige el plugin de next-intl)
│   │   └── navigation/              # Link/redirect con idioma (navigation.ts + index.ts)
│   │
│   ├── app/                         # SOLO rutas, metadatos y puntos de entrada
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # fuentes, tema, providers, navbar, footer (layout raíz)
│   │   │   └── (marketing)/
│   │   │       ├── page.tsx         # landing: compone secciones de modules/home
│   │   │       └── contact/         # page.tsx + actions.ts (Server Action)
│   │   ├── fonts.ts                 # Inter, Space Grotesk y JetBrains Mono (layout y 404 global)
│   │   ├── [locale]/opengraph-image.tsx   # imagen 1200×630 por idioma
│   │   ├── global-not-found.tsx     # 404 real y bilingüe (ADR-0010, experimental)
│   │   ├── globals.css
│   │   ├── robots.ts                # fase 5
│   │   └── sitemap.ts               # fase 5
│   │
│   ├── content/                     # solo lo transversal
│   │   ├── services/                # lista de servicios (home, services y contact)
│   │   └── site/                    # site.ts (nombre y navegación; navItems(hasProjects)) + site.test.ts + index.ts
│   │
│   ├── modules/                     # cada módulo expone un index.ts (modularidad.md, ADR-0012)
│   │   ├── services/                # detalle de servicios (/services)
│   │   ├── legal/                   # privacidad (/privacy)
│   │   ├── home/
│   │   │   ├── presentation/sections/<sección>/    # hero, about, services, technologies, projects, process, cta
│   │   │   │   ├── <x>-section.tsx · index.ts
│   │   │   │   └── components/<pieza>/<pieza>.tsx · <pieza>.test.tsx · index.ts
│   │   │   ├── data/                # estructura no traducible de la landing + data.test.ts
│   │   │   │   └── about/ faq/ process/ projects/ technologies/ terminal/ why-us/   # cada una: <x>.ts + index.ts; más index.ts
│   │   │   └── index.ts             # API pública: secciones y HAS_PROJECTS
│   │   └── contact/                 # fase 6 (hecha)
│   │       ├── domain/
│   │       │   ├── entities/contact-message/      (carpeta por pieza, con index.ts)
│   │       │   └── contracts/contact-message-sender/
│   │       ├── application/
│   │       │   ├── dto/send-contact-message/
│   │       │   └── use-cases/send-contact-message/
│   │       ├── infrastructure/
│   │       │   └── services/resend-contact-message-sender/
│   │       ├── presentation/
│   │       │   └── components/contact-form/
│   │       └── index.ts
│   │
│   ├── shared/
│   │   ├── components/{ui,layout,animations}/<componente>/   # <x>.tsx + prueba + index.ts
│   │   ├── providers/theme-provider/                         # (motion-provider: no hace falta, ADR-0011)
│   │   ├── hooks/                   # use-interactive-effects (ratón fino y sin movimiento reducido)
│   │   ├── lib/                     # una carpeta por pieza: seo (URL del sitio, hreflang, JSON-LD), cn (tailwind-merge, solo servidor), cx (clsx, para cliente), card-class, current-year ("use cache")
│   │   └── types/
│   │
│   ├── test/client-bundle.test.ts   # ningún componente de cliente arrastra cn() (tailwind-merge)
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
| Una sección de la landing | `src/modules/home/presentation/sections/<sección>/` (skill `nueva-seccion`) |
| Un módulo nuevo | `src/modules/<módulo>/` con `index.ts` (skill `nuevo-modulo`) |
| Un componente usado por 2+ módulos | `src/shared/components/ui/<x>/` |
| Navbar, footer, container, `Section` (ancla de sección) | `src/shared/components/layout/` |
| Un fondo o efecto decorativo | `src/shared/components/animations/` |
| Un texto visible | `messages/es.json` **y** `messages/en.json` |
| Una lista de servicios/tecnologías/proyectos | `src/modules/<módulo>/data/*.ts` (estructura) + `messages` (textos) |
| Un color o fuente nueva | `src/styles/tokens.css` (en claro **y** oscuro) |
| Una variable de entorno | `.env.example` + [setup.md](../04-desarrollo/setup.md) |
| Una decisión importante | `docs/06-decisiones/` |

## Cambios respecto a la versión 1

- Rutas bajo `[locale]` (idiomas).
- `src/content/` pasó a `modules/<m>/data/` salvo `site.ts` ([ADR-0012](../06-decisiones/0012-modulos-con-api-publica.md)); antes: nuevo `src/content/` (adiós excepción de `home` importando otros módulos).
- Server Action en lugar de `api/contact/route.ts`.
- Se eliminan los módulos `about`, `services` y `projects` (ahora son secciones de la landing).
- `global-not-found.tsx` en lugar de un `not-found.tsx` por idioma ([ADR-0010](../06-decisiones/0010-404-global-bilingue.md)); no existe `public/` hasta que haya recursos.
- `shared/config` pasa a `content/site/`.
