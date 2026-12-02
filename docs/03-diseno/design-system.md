# Design System

> **Vigente desde [ADR-0017](../06-decisiones/0017-paleta-primary-y-demo-interactiva.md):** los colores viven en `src/styles/tokens.css` (`primary`, `primary-hover`, `on-primary`, `accent` solo decorativo, `glow`, además de fondo, superficie, borde y texto). Inter en texto y títulos y JetBrains Mono en etiquetas, desde `src/app/_fonts/`. Los valores de este documento son históricos.

Estética: **dark tech** (fondo casi negro, acento verde neón, detalles de terminal y código), con un tema claro equivalente. Los **tokens semánticos y los valores de cada tema** están en [temas-claro-oscuro.md](temas-claro-oscuro.md); este documento define la paleta de marca, la tipografía y el uso.

## Paleta de marca (tema oscuro)

| Color | Valor | Rol semántico |
| --- | --- | --- |
| Obsidian | `#050505` | `background` |
| Surface | `#0D0D0D` | `surface` |
| Elevated | `#171717` | `elevated` |
| Neon Green | `#39FF88` | `accent` |
| White | `#FFFFFF` | `foreground` |
| Muted | `#A1A1AA` | `muted` |

Los nombres de marca solo existen en este documento. **En código se usan los roles** (`bg-background`, `text-accent`…), nunca los nombres de marca ni hex.

## Reglas de uso

- El acento es **acento**, no fondo de bloques grandes de texto.
- Texto sobre `accent` → `accent-foreground`.
- Contraste WCAG AA en ambos temas ([detalle](temas-claro-oscuro.md#contraste-mínimo-wcag-aa)).
- Foco visible siempre.

## Tipografía

| Token | Fuente | Uso |
| --- | --- | --- |
| `font-sans` | Inter | Texto general |
| `font-display` | Space Grotesk | Encabezados |
| `font-mono` | JetBrains Mono | Código, terminal, etiquetas técnicas |

Se cargan con `next/font/google` (autohospedadas en build) y se exponen como variables CSS. Subconjuntos `latin` y `latin-ext` (acentos del español). `display: swap`.

## Espaciado, radios y sombras

Escala por defecto de Tailwind. Radios propios a definir al construir el primer componente. En tema claro las sombras sustituyen al brillo (*glow*) del tema oscuro.

## Por definir

- Variantes de botón (primary, ghost, outline) en ambos temas.
- Logotipo y favicon, con variante clara y oscura.
