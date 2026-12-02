# ADR-0017 · Paleta con `primary`/`accent` y maqueta interactiva en el Hero

- **Estado:** Aceptada (matiza [ADR-0014](0014-rediseno-estudio-de-software.md) en colores y maqueta; [ADR-0016](0016-capa-de-movimiento-con-anime.md) sigue vigente)
- **Fecha:** 2026-12-02

## Decisión: colores
Valores entregados por el usuario para claro y oscuro (fuente de verdad: `src/styles/tokens.css`). Cambio de nombres: el antiguo `accent` (verde principal) es ahora **`primary`** (con `primary-hover` y `on-primary`); **`accent`** pasa a ser un color **solo decorativo** (variedad en gráficos): sobre fondo claro no tiene contraste para texto. `elevated` y `danger` se conservan; `glow` es el color del degradado del Hero.
- `primary` relleno solo en el botón principal del Hero (y en el envío del formulario, la acción principal de esa página) y en «soluciones digitales»; en lo demás, detalles pequeños. Los botones de la barra y del cierre son de borde.

## Decisión: maqueta interactiva
`HeroVisual` pasa a ser un componente de cliente propio (vistas, gráfico con tooltip, lista seleccionable, teléfono con avisos), con datos **ficticios** en `hero-visual.data.ts` y un pie que lo dice. Sus animaciones viven con él (`createScope` + `revert()`, Anime.js diferido) y dejan de usar `PageMotion`. Sustituye las barras en bucle, la «historia» y el teléfono flotante de ADR-0016.
- Sus piezas esperan ocultas a la entrada solo con JavaScript y movimiento permitido (`data-entrance="pending"`), con aparición automática a los 4 s si el script no llega.
- Con movimiento reducido no se carga Anime.js y todo funciona.

## Corrección asociada
`PageMotion` estaba en el layout y escribía estilos antes de que React hidratara la página (aviso «1 Issue» en desarrollo). Ahora va al final de cada página.

## Consecuencias
- JavaScript inicial 207,9 kB gzip (antes 203,5; presupuesto 215).
- Una página nueva debe incluir `<PageMotion />` al final si quiere animaciones.
