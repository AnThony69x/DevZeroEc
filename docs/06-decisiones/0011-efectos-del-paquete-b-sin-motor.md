# ADR-0011 · Efectos del paquete B, con código propio y sin motor de animación

- **Estado:** Aceptada (matiza [ADR-0008](0008-fuentes-visuales-y-motores.md): Motion sigue siendo el motor por defecto **si hace falta uno**, pero hoy no hace falta)
- **Fecha:** 2026-12-01

## Contexto
Se eligió el **paquete B** del [catálogo de efectos](../03-diseno/catalogo-de-efectos.md): cuadrícula y foco de luz en el Hero, terminal que escribe sola, fragmentos de código con el cursor, tarjetas con foco, botón con destello y magnético, y revelado al hacer scroll. El catálogo suponía copiar componentes de Magic UI, Aceternity y React Bits y usar Motion (`LazyMotion`).

Al **leer el código real** de esos componentes antes de copiarlos:

- `terminal` (Magic UI): ~270 líneas de maquinaria genérica; importa `motion` completo (47,8 kB), actualiza el estado de React **por cada carácter** y no tiene movimiento reducido.
- `Spotlight` (Aceternity): filtro SVG de desenfoque enorme (`stdDeviation=151` sobre 3787×2842 px), caro en móviles modestos.
- `SpotlightCard` y `Magnet` (React Bits): paletas fijas, ruido, haz, destello, y un solucionador de muelles con arbitraje entre varios imanes. Para un degradado que sigue al cursor y un botón que se inclina.
- `shimmer-button` (Magic UI): gradientes cónicos y colores fijos; su CSS lo inyectaría la CLI de shadcn en `globals.css`.
- El **único** consumidor de Motion habría sido el revelado (`blur-fade`): 20 líneas con `IntersectionObserver` y CSS.

## Decisión
Implementar **los mismos efectos del paquete B** con código propio, ligero y nativo del proyecto (tokens, tema claro/oscuro, i18n, movimiento reducido), **sin instalar Motion**:

| Efecto | Implementación | Origen |
| --- | --- | --- |
| Cuadrícula del Hero | `GridBackground` (SVG) | **Adaptada** de `grid-pattern` de Magic UI (MIT) |
| Foco de luz del Hero | `.hero-glow` (gradiente radial CSS) | Propia, inspirada en `Spotlight` de Aceternity |
| Terminal que escribe | `HeroTerminal` + `.typed` (**solo CSS**, `steps()`) | Propia, inspirada en `terminal` de Magic UI |
| Fragmentos de código con el cursor | `CodeParticles` (canvas 2D) + motor puro probado | Propia (como recomendaba la guía) |
| Tarjeta con foco | `SpotlightCard` (variables CSS `--x/--y`) | Propia, inspirada en `SpotlightCard` de React Bits |
| Botón con destello | `.btn-shimmer` (CSS) | Propia, inspirada en `shimmer-button` de Magic UI |
| Botón magnético | `Magnetic` | Propia, inspirada en `Magnet` de React Bits |
| Revelado al hacer scroll | `Reveal` (`IntersectionObserver` + CSS) | Propia, inspirada en `blur-fade` de Magic UI |

Reglas que se cumplen y están **probadas**:

1. **El contenido es visible por defecto.** `Reveal` solo oculta tras montar y únicamente lo que está bajo el pliegue; sin JavaScript, buscadores y lectores de pantalla lo ven. Con movimiento reducido nunca oculta.
2. **El `<h1>` del Hero (LCP) no espera a ningún efecto.**
3. Los efectos de cursor existen solo con `(hover: hover) and (pointer: fine)` y sin movimiento reducido (`useInteractiveEffects`). El código de las partículas **se descarga únicamente en ese caso**.
4. Todo CSS animado tiene su regla de movimiento reducido (prueba automática).
5. **Los componentes de cliente no importan `cn()`** sino `cx()`: `cn()` incluye `tailwind-merge`, que añadió ~10 kB gzip al JavaScript del navegador al aparecer los primeros componentes de cliente de la landing. Prueba automática sobre todo `src/`.

## Alternativas descartadas
- **Copiar los componentes tal cual:** cada uno exigía recortes casi totales (tokens, tema claro, movimiento reducido) y traía peso muerto.
- **Instalar Motion (`LazyMotion`) para el revelado:** +5,5 kB críticos y +29 kB diferidos por 20 líneas de código. Se reconsiderará con un uso real (transiciones entre páginas, animaciones de *layout*).
- **`next/dynamic` para el canvas:** añade su propio código al JavaScript inicial; se usa `import()` directo, condicionado a `useInteractiveEffects`.

## Consecuencias
- **JS de la ruta crítica: 198,1 kB gzip** (fase 3: 196,4), es decir **+1,7 kB con todos los efectos**, frente a los ~17 kB estimados para el paquete B. Quedan ~17 kB bajo el presupuesto de 215 kB.
- Hay más código propio que mantener y probar (109 pruebas en total, y la verificación en navegador del apartado siguiente).
- Un efecto nuevo debe cumplir las cinco reglas anteriores; las pruebas lo exigen.
- **No se creó `components.json`** (no se usó la CLI de shadcn): se hará cuando se copie el primer componente de un registro.

## Verificación
Servidor de producción y Chrome real (protocolo de depuración): **37 comprobaciones, 0 fallos**: la terminal escribe y no recorta ninguna línea, el `<h1>` es visible, el revelado oculta y revela al hacer scroll, aparecen y se desvanecen los fragmentos de código, la tarjeta y el botón siguen al cursor, clic real en el selector de tema (clase `dark`, `localStorage`, persistencia tras recargar), cambio de idioma que mantiene el tema, orden y anillo de foco del teclado, movimiento reducido (todo estático y sin descargar el canvas), móvil a 390 px (sin desbordamiento, menú, controles ≥ 24 px, sin descargar el canvas).
