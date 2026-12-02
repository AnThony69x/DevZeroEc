# Design System

Estética: **dark tech** — fondo casi negro, acento verde neón, detalles de terminal y código.

## Colores

| Token | Valor | Uso |
| --- | --- | --- |
| `obsidian` | `#050505` | Fondo de página |
| `surface` | `#0D0D0D` | Tarjetas, secciones alternas |
| `elevated` | `#171717` | Elementos elevados, inputs, hover |
| `neon` | `#39FF88` | Acento: CTAs, enlaces, foco, resaltados |
| `foreground` | `#FFFFFF` | Texto principal |
| `muted` | `#A1A1AA` | Texto secundario |

Reglas:
- El neón es **acento**, no fondo de bloques grandes de texto.
- Texto sobre `neon` → usar `obsidian` (contraste alto).
- Contraste mínimo WCAG AA (4.5:1 en texto normal). `muted` sobre `obsidian` cumple; no usar `muted` sobre `elevated` en texto pequeño sin verificar.
- Estados de foco visibles siempre (`outline` neón).

## Tipografía

| Token | Fuente | Uso |
| --- | --- | --- |
| `font-sans` | Inter | Texto general |
| `font-display` | Space Grotesk | Encabezados |
| `font-mono` | JetBrains Mono | Código, terminal, etiquetas técnicas |

Se cargan con `next/font/google` en `app/layout.tsx` (sin peticiones a Google en runtime) y se exponen como variables CSS.

## Implementación (Tailwind v4)

Los tokens se definen en CSS, no en `tailwind.config`:

```css
/* src/styles/tokens.css */
@theme {
  --color-obsidian: #050505;
  --color-surface: #0d0d0d;
  --color-elevated: #171717;
  --color-neon: #39ff88;
  --color-foreground: #ffffff;
  --color-muted: #a1a1aa;

  --font-sans: var(--font-inter);
  --font-display: var(--font-space-grotesk);
  --font-mono: var(--font-jetbrains-mono);
}
```

Uso: `bg-obsidian`, `text-neon`, `font-display`, etc. **Nunca** hex sueltos en componentes.

## Por definir

- Escala de espaciados y radios (empezar con la de Tailwind por defecto).
- Variantes de botón (primary neón, ghost, outline).
- Logotipo y favicon.
