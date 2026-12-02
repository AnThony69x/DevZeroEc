# Componentes y efectos visuales

> **Desde [ADR-0016](../06-decisiones/0016-capa-de-movimiento-con-anime.md):** `animations/page-motion` (Anime.js) hace las entradas, iconos, profundidad y desplazamiento; `Reveal` ya no existe.

> **Desde [ADR-0014](../06-decisiones/0014-rediseno-estudio-de-software.md)** ya no existen la terminal, `code-particles` ni `.typed`; el Hero usa `.rise` (la maqueta interactiva se retiró después).

> **Implementado en la fase 4** ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)): `ui/spotlight-card`, `animations/{reveal,magnetic,grid-background,code-particles}`, `.typed`, `.hero-glow` y `.btn-shimmer` (CSS). Los nombres del árbol siguiente son el plan original; la tabla de [componentes de terceros](componentes-de-terceros.md) tiene la lista real.

## Componentes compartidos (`src/shared/components/`)

```
components/
├── ui/
│   ├── button.tsx            # propio (ADR-0009): primary/outline/ghost, sm/md/lg; buttonStyles() para enlaces
│   ├── card.tsx              # propio, con tokens
│   ├── magnetic-button.tsx   # botón que sigue levemente al cursor
│   ├── text-reveal.tsx       # texto que aparece al hacer scroll
│   ├── code-text.tsx         # texto estilo código (mono + resaltado)
│   ├── glow-card.tsx         # tarjeta con brillo que sigue al cursor
│   ├── spotlight.tsx         # foco de luz que sigue al mouse
│   └── terminal.tsx          # ventana de terminal que "escribe" código
├── layout/
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── container.tsx         # ancho máximo + padding horizontal
│   ├── theme-toggle.tsx      # sistema / claro / oscuro
│   ├── language-switcher.tsx # es / en
│   ├── skip-link.tsx         # "Saltar al contenido"
│   └── page-transition.tsx
└── animations/
    ├── code-particles.tsx    # caracteres de código que reaccionan al cursor
    ├── cursor-effect.tsx
    ├── grid-background.tsx   # cuadrícula con iluminación dinámica
    ├── noise-background.tsx
    └── floating-elements.tsx
providers/
├── theme-provider.tsx        # next-themes
└── motion-provider.tsx       # MotionConfig con reducedMotion="user"
```

Estos componentes son **genéricos**: reciben props, no conocen servicios ni textos de negocio. Reglas para todos:

- **Textos por i18n o por props**; nunca texto fijo en el componente ([i18n.md](../02-arquitectura/i18n.md)).
- **Solo tokens semánticos**, de modo que funcionen en claro y oscuro ([temas](temas-claro-oscuro.md)).
- Accesibles por teclado y con `prefers-reduced-motion` respetado.

## Secciones de la home (`src/modules/home/presentation/`)

```
sections/
├── hero-section.tsx          # título + terminal + CTA
├── about-section.tsx
├── services-section.tsx
├── technologies-section.tsx
├── projects-section.tsx
├── process-section.tsx
└── cta-section.tsx           # llamada final al contacto
components/
├── hero-title.tsx
├── hero-terminal.tsx
├── service-card.tsx
└── technology-list.tsx
```

Las secciones son Server Components por defecto; solo las piezas animadas dentro llevan `'use client'`. Las secciones `about`, `services` y `projects` son secciones de la landing, no módulos.

## Efectos visuales planificados

| Efecto | Componente | Dónde |
| --- | --- | --- |
| Code Cursor — caracteres que reaccionan al cursor | `code-particles.tsx` | Hero |
| Spotlight — foco que sigue al mouse | `spotlight.tsx` | Hero / tarjetas |
| Terminal Animation — código escribiéndose | `terminal.tsx` | Hero |
| Interactive Grid — cuadrícula con luz dinámica | `grid-background.tsx` | Fondo global o hero |

## Efectos y temas

Cada efecto se prueba en **claro y oscuro**. En claro, los brillos (*glow*) se sustituyen por sombras suaves y se reduce la opacidad del grid y del spotlight.

## Rendimiento y accesibilidad

Los límites y reglas están en [rendimiento-y-accesibilidad.md](rendimiento-y-accesibilidad.md).
