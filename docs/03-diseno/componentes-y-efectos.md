# Componentes y efectos visuales

## Componentes compartidos (`src/shared/presentation/`)

```
components/
├── ui/
│   ├── button.tsx            # shadcn, adaptado a tokens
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
│   └── page-transition.tsx
└── animations/
    ├── code-particles.tsx    # caracteres de código que reaccionan al cursor
    ├── cursor-effect.tsx
    ├── grid-background.tsx   # cuadrícula con iluminación dinámica
    ├── noise-background.tsx
    └── floating-elements.tsx
providers/
└── motion-provider.tsx       # MotionConfig con reducedMotion="user"
```

Estos componentes son **genéricos**: reciben props, no conocen servicios ni textos de negocio.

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

Las secciones son Server Components por defecto; solo las piezas animadas dentro llevan `'use client'`.

## Efectos visuales planificados

| Efecto | Componente | Dónde |
| --- | --- | --- |
| Code Cursor — caracteres que reaccionan al cursor | `code-particles.tsx` | Hero |
| Spotlight — foco que sigue al mouse | `spotlight.tsx` | Hero / tarjetas |
| Terminal Animation — código escribiéndose | `terminal.tsx` | Hero |
| Interactive Grid — cuadrícula con luz dinámica | `grid-background.tsx` | Fondo global o hero |

## Reglas de rendimiento y accesibilidad

- Con `prefers-reduced-motion: reduce` → efectos estáticos o desactivados.
- En táctil / móvil, desactivar efectos que dependen del cursor.
- Efectos pesados (canvas, partículas) se cargan con `next/dynamic` y `ssr: false`, y solo animan cuando están en pantalla.
- Animar solo `transform` y `opacity`.
- Elementos decorativos con `aria-hidden="true"`.
- Objetivo: Lighthouse ≥ 90 en Performance y Accessibility en móvil.
