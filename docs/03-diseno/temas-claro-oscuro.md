# Temas: claro y oscuro

> **Nombres vigentes (ADR-0017):** donde este documento diga `accent` como color principal, hoy es `primary`; `accent` es solo decorativo.

Decisión: [ADR-0004](../06-decisiones/0004-temas-con-tokens-semanticos.md).

## Comportamiento

- Dos opciones: **Claro** (por defecto) y **Oscuro**.
- La identidad de marca es *dark tech*; el oscuro es el tema "de marca" y el que se diseña primero. El claro debe verse igual de cuidado, no ser una inversión automática.
- La elección se guarda en `localStorage` y se aplica **antes del primer pintado** para evitar el parpadeo (flash) incorrecto.
- Librería: `next-themes` con estrategia de clase (`class="dark"` en `<html>`), `attribute="class"`, `defaultTheme="light"`, `enableSystem={false}` (el sitio empieza en claro; no hay opción «Sistema»).
- `suppressHydrationWarning` en `<html>` (lo exige `next-themes`).
- El interruptor (`theme-toggle`) está en la navbar: botón accesible con `aria-label` traducido y estado anunciado.

## Tokens semánticos (no de color)

Los componentes **nunca** usan colores de marca directamente: usan roles. Cada rol tiene valor claro y oscuro.

| Token | Rol | Oscuro | Claro (propuesto) |
| --- | --- | --- | --- |
| `background` | Fondo de página | `#050505` | `#FAFAFA` |
| `surface` | Tarjetas, secciones alternas | `#0D0D0D` | `#FFFFFF` |
| `elevated` | Inputs, hover, elementos elevados | `#171717` | `#F0F0F2` |
| `foreground` | Texto principal | `#FFFFFF` | `#0A0A0A` |
| `muted` | Texto secundario | `#A1A1AA` | `#52525B` |
| `border` | Bordes y separadores | `#FFFFFF1F` | `#0000001A` |
| `accent` | Acento de marca (CTAs, enlaces, foco) | `#39FF88` | `#007A3D` |
| `accent-foreground` | Texto sobre `accent` | `#050505` | `#FFFFFF` |

> **Valores medidos y confirmados en la fase 2.** `src/styles/tokens.test.ts` calcula el contraste WCAG de los 10 pares texto/fondo en cada tema y falla si alguno baja de 4.5:1 (el más ajustado: acento claro sobre `elevated`, 4.79:1; el resto, entre 5.2:1 y 20.4:1). El verde neón `#39FF88` **no** sirve como texto sobre fondo claro, por eso el acento claro es `#007A3D`. Si cambias un color, cambia el valor en `tokens.css` y la prueba te dice si sigue cumpliendo.

## Contraste mínimo (WCAG AA)

- Texto normal ≥ 4.5:1; texto grande y componentes UI ≥ 3:1. Verificar cada par `foreground/background`, `muted/background`, `muted/surface`, `accent/background`, `accent-foreground/accent` **en ambos temas**.
- Estado de foco siempre visible con `outline` en `accent`.

## Implementación (hecha en `src/styles/tokens.css`)

```css
/* src/styles/tokens.css */
:root {                       /* claro */
  --background: #fafafa;  --surface: #ffffff;  --elevated: #f0f0f2;
  --foreground: #0a0a0a;  --muted: #52525b;    --border: #0000001a;
  --accent: #007a3d;      --accent-foreground: #ffffff;
}
.dark {                       /* oscuro */
  --background: #050505;  --surface: #0d0d0d;  --elevated: #171717;
  --foreground: #ffffff;  --muted: #a1a1aa;    --border: #ffffff1f;
  --accent: #39ff88;      --accent-foreground: #050505;
}
@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-elevated: var(--elevated);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-border: var(--border);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
}
@custom-variant dark (&:where(.dark, .dark *));
```

Uso: `bg-background`, `text-foreground`, `bg-accent text-accent-foreground`. La clase `dark:` se usa solo cuando un componente necesita algo que **no** es un token.

## Efectos visuales y temas

Cada efecto ([componentes-y-efectos.md](componentes-y-efectos.md)) debe funcionar en ambos temas: usa `accent`/`foreground` con opacidad, nunca hex fijos. Spotlight y grid en claro usan menor opacidad. Probar cada efecto en los dos.

## Más allá del CSS

- Imágenes con versión por tema (logo claro/oscuro): usar `<picture>` con `prefers-color-scheme` o dos `<Image>` con `hidden dark:block` / `dark:hidden`.
- `meta theme-color` por tema; favicon con variante clara y oscura.
- Pruebas visuales y Lighthouse en ambos temas.
