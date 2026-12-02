# ADR-0009 · Componentes base propios; shadcn solo como cliente de registros

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
La documentación inicial planteaba `shadcn init` y `shadcn add button card`. Los componentes de shadcn se escriben contra su propio vocabulario de color (`primary`, `card`, `muted-foreground`, `input`, `ring`) y, sobre todo, su token **`accent` significa un fondo suave de hover**, mientras que en DevZeroEc `accent` es el **verde neón de la marca**. Instalarlos tal cual produciría botones y tarjetas con los colores equivocados, y obligaría a reescribirlos igualmente.

## Decisión
- `Button` y `Card` se escriben a mano en `src/shared/presentation/components/ui/` con nuestros tokens semánticos (`bg-accent text-accent-foreground`, `border-border`, `bg-surface`…). Sin `class-variance-authority`: tres variantes y tres tamaños caben en dos mapas.
- **No se ejecuta `shadcn init` ahora.** `components.json` (con los `aliases` hacia `src/shared/…` y los `registries` verificados) se crea en la fase 4, al instalar el primer componente de React Bits, Magic UI o Aceternity.
- Los componentes de registros externos se adaptan a nuestros tokens al copiarlos (regla `.claude/rules/animaciones-y-efectos.md`).

## Alternativas descartadas
- **`shadcn init` + `add button card`:** colores equivocados y trabajo de reescritura.
- **Duplicar los tokens de shadcn como alias:** dos vocabularios de color en el mismo proyecto, con un nombre (`accent`) que significa cosas opuestas.

## Consecuencias
- Se instalan menos dependencias (`clsx` y `tailwind-merge` para `cn()`).
- Cada componente nuevo de un registro requiere un paso de adaptación (ya previsto).
- Si el catálogo de componentes base crece mucho, se revisa esta decisión.
