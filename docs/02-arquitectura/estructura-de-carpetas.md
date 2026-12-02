# Estructura de carpetas

Alias de importación: `@/*` → `src/*` (ej. `import { Button } from '@/shared/presentation/components/ui/button'`).

```
DevZeroEc/
├── public/
│   ├── images/{brand,projects,services}/
│   ├── icons/
│   ├── fonts/            # solo si una fuente no está en next/font/google
│   └── videos/
│
├── src/
│   ├── app/                              # SOLO rutas, metadatos y entrada de API
│   │   ├── (marketing)/
│   │   │   ├── page.tsx                  # Home: compone secciones de modules/home
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── api/contact/route.ts          # Punto de entrada del caso de uso
│   │   ├── layout.tsx                    # Fuentes, navbar, footer, providers
│   │   ├── globals.css                   # Importa tailwind + styles/*
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   │
│   ├── modules/
│   │   ├── home/presentation/{sections,components}/
│   │   ├── about/presentation/
│   │   ├── services/{domain,presentation}/
│   │   ├── projects/{domain,presentation}/
│   │   └── contact/
│   │       ├── domain/
│   │       │   ├── entities/contact-message.ts
│   │       │   └── contracts/contact-message-sender.ts
│   │       ├── application/
│   │       │   ├── dto/send-contact-message.dto.ts     # esquema Zod + tipo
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
│   │   │   └── providers/
│   │   ├── config/          # site.ts: nombre, URL, redes, navegación
│   │   ├── hooks/           # use-reduced-motion, use-mouse-position…
│   │   ├── lib/             # utilidades de terceros (cn = clsx + tailwind-merge)
│   │   └── types/
│   │
│   └── styles/
│       ├── tokens.css       # @theme: colores, fuentes, radios
│       └── animations.css   # keyframes reutilizables
│
├── .env.example
├── components.json          # config de shadcn/ui
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── CLAUDE.md
└── README.md
```

## Dónde va cada cosa

| Tengo… | Va en… |
| --- | --- |
| Una ruta nueva | `src/app/(marketing)/<ruta>/page.tsx` |
| Una sección de una página | `src/modules/<módulo>/presentation/sections/` |
| Un componente usado solo por un módulo | `src/modules/<módulo>/presentation/components/` |
| Un componente usado por 2+ módulos | `src/shared/presentation/components/ui/` |
| Navbar, footer, container | `src/shared/presentation/components/layout/` |
| Un fondo/efecto decorativo | `src/shared/presentation/components/animations/` |
| Datos del sitio (nombre, links, nav) | `src/shared/config/site.ts` |
| Un color o fuente nueva | `src/styles/tokens.css` |

## Cambios respecto a la propuesta original

- `contact/domain/repositories/` → `contact/domain/contracts/`: enviar un correo no es un repositorio.
- El esquema Zod vive en `application/dto/`, no en `presentation/schemas/`, porque lo usan **el formulario y la API route**. El dominio no puede usar Zod.
- Se eliminan `shared/{domain,application,infrastructure}`, `shared/constants` y `shared/utils` hasta que haya algo que poner dentro.
- Se añade `sitemap.ts` para SEO.
