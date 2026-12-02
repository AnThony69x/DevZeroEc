# Catálogo de efectos visuales (fase 4)

**Estado: decidido. Se eligió el paquete B y se implementó en la fase 4, con código propio y sin Motion ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)).** El resto de este documento es la propuesta original, que se conserva como referencia y para futuras decisiones. Resultado real: **198,1 kB de JS crítico (+1,7 kB con todos los efectos)**, frente a los ~17 kB que estimaba el paquete B. Este documento reúne los candidatos de React Bits, Magic UI y Aceternity UI con su coste **medido**, para elegir qué entra en cada sección antes de programar. Marco: [ADR-0008](../06-decisiones/0008-fuentes-visuales-y-motores.md), [rendimiento-y-accesibilidad.md](rendimiento-y-accesibilidad.md), regla `.claude/rules/animaciones-y-efectos.md`.

## 1. Lo que se midió (y lo que cambia)

Todas las cifras son **gzip**, medidas el 2026-12-01 (método en el apartado 8).

| Qué | Peso | Nota |
| --- | ---: | --- |
| Next 16.4.6 **vacío** (suelo del framework) | **180,1 kB** | No se puede bajar de aquí |
| DevZeroEc hoy (`/es`) | **196,4 kB** | next-intl, next-themes e íconos suman ~16 kB |
| Motion: núcleo `LazyMotion` + `m` | +5,5 kB | Va en la ruta crítica |
| Motion: funciones `domAnimation` | +29,1 kB | **Se carga diferida** (`LazyMotion` asíncrono) |
| Motion: `domMax` (gestos y layout) | +45,1 kB | No hace falta |
| Motion completo (`motion.div`) | +47,8 kB | Evitar: usar `m` |
| Motion: solo hooks (`useInView`, `useScroll`) | +8,7 kB | Para revelados al hacer scroll |
| GSAP núcleo / + ScrollTrigger | +27,7 / +45,3 kB | **No se necesita** |
| Lenis | +6,1 kB | No por defecto |

**Corrección del presupuesto.** El objetivo de "≤ 170 kB de JS inicial" de `rendimiento-y-accesibilidad.md` era imposible: el framework vacío ya pesa 180 kB. Se sustituye por un presupuesto **sobre el suelo** (ver ese documento): ruta crítica **≤ 215 kB** y efectos diferidos **≤ 80 kB** adicionales. Quedan **~19 kB** en la ruta crítica y **~80 kB** diferidos.

**Hallazgos que condicionan la elección**

1. **El código de cada efecto pesa poco** (0,4–9 kB). Lo caro es el motor (Motion, GSAP): elegir bien el motor importa más que elegir el efecto.
2. **GSAP no es necesario.** Solo lo exigen `TextType`, `AnimatedContent`, `FadeContent`, `ScrollReveal` y `ScrambledText` de React Bits, y todos tienen alternativa.
3. **Movimiento reducido:** React Bits lo declara en todos sus componentes (a verificar en cada copia); **Magic UI y Aceternity no lo tratan** (salvo `retro-grid`). `MotionConfig reducedMotion="user"` cubre las animaciones de transformación de Motion, **no** el texto que se escribe solo ni los canvas: esos se protegen a mano.
4. **`card-spotlight` de Aceternity arrastra `three` + `@react-three/fiber`** (cientos de kB) para un brillo que se hace con CSS. Descartado.
5. **El `<h1>` del Hero es el elemento LCP.** Ninguna animación puede dejarlo invisible hasta que cargue JavaScript.
6. Algunos componentes de Aceternity devuelven **401** en su registro (p. ej. `grid-and-dot-backgrounds`): no son gratuitos. Comprobar cada uno antes de usarlo.

## 2. Registros verificados

Responden y entregan el código (resuelve el pendiente de [skills-externas.md](../04-desarrollo/skills-externas.md)):

| Fuente | URL de registro | Estado |
| --- | --- | --- |
| React Bits | `https://reactbits.dev/r/{name}.json` (variante `-TS-TW`) | ✅ |
| Magic UI | `https://magicui.design/r/{name}.json` | ✅ |
| Aceternity UI | `https://ui.aceternity.com/registry/{name}.json` | ✅ (solo gratuitos) |

## 3. Candidatos por sección

Peso = código propio del componente (gzip, sin su motor). **Motor**: lo que arrastra. ⭐ = recomendado.

### Hero · fondo

| Opción | Fuente | Técnica | Peso | Motor | Notas |
| --- | --- | --- | ---: | --- | --- |
| ⭐ Cuadrícula estática | Magic UI `grid-pattern` | SVG | 0,5 kB | — | Base segura; encaja con la estética |
| ⭐ Foco de luz | Aceternity `spotlight` | SVG + CSS | 0,6 kB | — | Requiere `@keyframes` en `@theme` (v4) |
| Cuadrícula parpadeante | Magic UI `animated-grid-pattern` | SVG | 1,0 kB | Motion | Ligera, algo repetitiva |
| Rayos de luz | Magic UI `light-rays` | CSS/SVG | 1,0 kB | Motion | |
| Haces | Aceternity `background-beams` | SVG animado | 2,6 kB | Motion | Vistoso; muchas rutas SVG animadas |
| Partículas con cursor | Magic UI `particles` | canvas 2D | 1,6 kB | — | Mucho más barato que el de React Bits |
| Puntos reactivos | React Bits `DotGrid` | canvas/WebGL | 5,1 kB | — | "Cuadrícula con luz dinámica" |
| **Alto impacto** (WebGL) | React Bits `FaultyTerminal` 7,8 · `LetterGlitch` 7,3 · `Beams` 6,0 · `Aurora` 4,9 · `GridScan` 9,4 · `Particles` 7,6 | WebGL | 5–9 kB | — | GPU y batería; solo escritorio, diferido, con alternativa estática |

### Hero · terminal y titular

| Opción | Fuente | Técnica | Peso | Motor | Notas |
| --- | --- | --- | ---: | --- | --- |
| ⭐ Terminal que escribe | Magic UI `terminal` + `typing-animation` | DOM | 2,3 kB | Motion | Hay que añadir la rama de movimiento reducido (mostrar el texto entero) |
| Terminal propia | Código nuestro | DOM + temporizador | ~1 kB | — | Sin motor; más trabajo |
| `TextType` | React Bits | GSAP | 3,0 kB | **GSAP** | ✗ por GSAP |
| Titular con desenfoque | Magic UI `text-animate` · React Bits `BlurText` | DOM | 1,1 · 2,8 kB | Motion | **No ocultar el `<h1>` hasta cargar JS** (LCP) |
| Titular con glitch | React Bits `GlitchText` | CSS + JS | 3,2 kB | — | Mejor al pasar el cursor que al cargar |
| Texto descifrándose | React Bits `DecryptedText` | DOM | 3,8 kB | Motion | Muy "dev"; usar en detalles, no en el LCP |

### Hero · cursor

| Opción | Fuente | Peso | Notas |
| --- | --- | ---: | --- |
| ⭐ **Fragmentos de código al mover el cursor** | **Propio** (`animations/code-particles.tsx`) | ~1,5 kB | Canvas 2D, solo `(hover: hover) and (pointer: fine)`, sin motor, frecuencia y colores a medida (como pedía la guía) |
| Chispas al hacer clic | React Bits `ClickSpark` | 3,4 kB | |
| Cursor personalizado | React Bits `TargetCursor` | 3,0 kB | ✗ Oculta el cursor nativo: mala accesibilidad; no recomendado |

### Servicios · tarjetas

| Opción | Fuente | Técnica | Peso | Motor | Notas |
| --- | --- | --- | ---: | --- | --- |
| ⭐ Foco que sigue al cursor | React Bits `SpotlightCard` | CSS + puntero | 2,8 kB | — | Sin motor; declara movimiento reducido |
| Foco + borde luminoso | Magic UI `magic-card` | gradiente | 1,3 kB | Motion | Muy cercano a lo pedido |
| Borde que recorre la tarjeta | Magic UI `border-beam` | CSS | 0,6 kB | Motion | Para destacar una sola tarjeta |
| Brillo en el borde con el cursor | Aceternity `glowing-effect` | gradiente | 1,5 kB | Motion | Depende de `lucide-react` (ya instalado) |
| Inclinación 3D | Aceternity `3d-card` | JS de puntero | 0,8 kB | — | Efectista; cuidado en móvil |
| Borde en movimiento | Aceternity `moving-border` · `hover-border-gradient` | gradiente | 0,9 kB | Motion | |

### CTA y botones

| Opción | Fuente | Peso | Motor | Notas |
| --- | --- | ---: | --- | --- |
| ⭐ Botón con destello | Magic UI `shimmer-button` | 0,8 kB | — | Solo CSS |
| ⭐ Botón magnético | React Bits `Magnet` | 2,0 kB | — | Para el botón del CTA final; solo con puntero fino |
| Borde de estrella | React Bits `StarBorder` | 4,8 kB | — | Más pesado que su aportación |

### Tecnologías y proceso

| Opción | Fuente | Peso | Motor | Notas |
| --- | --- | ---: | --- | --- |
| Cinta continua | Magic UI `marquee` | 0,4 kB | — | CSS. **WCAG 2.2.2:** contenido que se mueve más de 5 s necesita poder pausarse; con 6 etiquetas, mejor dejarlo estático |
| ⭐ Entrada al hacer scroll | Magic UI `blur-fade` | 0,5 kB | Motion | Una sola técnica de revelado para todas las secciones, **menos el Hero** |
| Línea que se dibuja en el proceso | CSS `animation-timeline: view()` | 0 kB | — | Mejora progresiva: el soporte de navegadores es desigual y **no está verificado** |
| Contador | Magic UI `number-ticker` | 0,6 kB | Motion | Solo si hay cifras reales (hoy no las hay) |

## 4. Paquetes de combinación

El peso crítico es lo que se suma a los 196,4 kB actuales; lo diferido carga después de pintar.

| | **A · Mínimo** | **B · Recomendado** | **C · Alto impacto** |
| --- | --- | --- | --- |
| Hero fondo | `grid-pattern` + `spotlight` | A | B + un fondo WebGL (p. ej. `FaultyTerminal`), solo escritorio |
| Terminal | Propia, sin motor | Magic UI `terminal` | B |
| Cursor | Fragmentos de código (propio) | A | A |
| Tarjetas | `SpotlightCard` | A | A |
| CTA | `shimmer-button` | + `Magnet` | B |
| Revelado | CSS (`@starting-style` / IntersectionObserver propio) | `blur-fade` | B |
| Motor | **ninguno** | Motion `LazyMotion` | Motion `LazyMotion` |
| **JS crítico** | **≈ +8 kB** (≈ 204) | **≈ +17 kB** (≈ 213) | ≈ +17 kB (≈ 213) |
| **JS diferido** | ≈ 0 | ≈ +29 kB (Motion) | ≈ +37 kB (Motion + WebGL) |
| Riesgo | Muy bajo | Bajo | Medio: GPU, batería, móvil |
| Sensación | Sobria, técnica | **Equilibrada** | Cinematográfica |

> Cómo se suma. **A**: `grid-pattern` 0,5 + `spotlight` 0,6 + terminal propia ~1 + fragmentos de código ~1,5 + `SpotlightCard` 2,8 + `shimmer-button` 0,8 + revelado CSS ~0,5 ≈ 7,7 kB. **B**: lo anterior con `terminal` + `typing-animation` (2,3) y `blur-fade` (0,5), más `Magnet` (2,0) y el núcleo de Motion (5,5) ≈ 17 kB; las funciones de Motion (29,1) van diferidas. **C**: B + `FaultyTerminal` (7,8, diferido). En B quedan unos 2 kB de margen en la ruta crítica, así que **cualquier efecto adicional debe ir diferido**. Son aproximaciones: el número que decide es **Lighthouse en móvil** (fase 7).

## 5. Descartado y por qué

| Descartado | Motivo |
| --- | --- |
| GSAP y `@gsap/react` | No hay efecto recomendado que lo necesite; +28–45 kB |
| Lenis | Sustituye al scroll nativo, choca con ScrollTrigger y con accesibilidad; +6 kB para poco valor |
| `card-spotlight` (Aceternity) | Arrastra `three` y `@react-three/fiber` |
| `TargetCursor` | Oculta el cursor nativo |
| `TextType`, `AnimatedContent`, `FadeContent`, `ScrollReveal`, `ScrambledText` | Exigen GSAP |
| Componentes con 401 en Aceternity | No son gratuitos |
| `three`, `@react-three/*`, `ogl`, `matter-js` | Los efectos WebGL de React Bits ya llevan su código; no se añade ninguna librería 3D |

## 6. Reglas de adopción (valen para cualquier opción)

1. **Motion con `LazyMotion` y `m`**, no `motion.div`. Las funciones (`domAnimation`) se cargan de forma asíncrona.
2. Al copiar un componente: tokens en lugar de colores, textos por i18n, `motion/react` y `m`, tema claro, y **rama de movimiento reducido** si no la trae.
3. **El `<h1>` y el LCP nunca esperan a un efecto.** Los efectos del Hero entran después de pintar.
4. Efectos de cursor y de canvas solo con `(hover: hover) and (pointer: fine)`; con `prefers-reduced-motion` se muestran estáticos.
5. Canvas/WebGL con `next/dynamic` y `ssr: false`, fuera de la ruta crítica, pausados fuera de pantalla. Un solo fondo pesado por pantalla.
6. Todo componente copiado se registra en [componentes-de-terceros.md](componentes-de-terceros.md).
7. Se mide después de cada incorporación (`pnpm build` + el método del apartado 8) y se compara con el presupuesto.

## 7. Qué hay que decidir

| # | Decisión | Por defecto |
| --- | --- | --- |
| 1 | Paquete | **B · Recomendado** |
| 2 | Fondo del Hero | `grid-pattern` + `spotlight` (sobrio) o añadir un fondo WebGL (alto impacto) |
| 3 | Terminal | Magic UI `terminal`, o propia sin motor |
| 4 | Fragmentos de código con el cursor | **Sí**, componente propio, solo escritorio |
| 5 | Efecto del titular | Ninguno al cargar; `GlitchText` al pasar el cursor por el acento |
| 6 | Tecnologías | Estático (recomendado) o `marquee` con pausa |
| 7 | Lenis | **No** |
| 8 | Presupuesto | Ruta crítica ≤ 215 kB y diferido ≤ 80 kB |

## 8. Cómo se midió y qué no se midió

- **Suelo y sitio:** `pnpm build`, servidor de producción, y gzip -9 de cada `.js` que carga `/es` (y de una app vacía generada con `create-next-app` 16.4.6 en la fase 1).
- **Motores:** proyecto aparte con `motion` 14.14.0, `gsap` 3.15.1, `@gsap/react` 2.1.2 y `lenis` 1.3.29, empaquetados con esbuild (minificado, React como externo) y comprimidos con gzip -9.
- **Componentes:** definición descargada de cada registro, compilada con esbuild (minificada, dependencias externas) y comprimida con gzip -9: es el código propio, sin su motor.
- **No medido:** CPU y GPU en ejecución, batería, LCP/INP reales, Lighthouse, y el CSS adicional de cada efecto. Los componentes de React Bits traen `motion@^12`; el proyecto instalaría la 14: compatibilidad de importación (`motion/react`) esperada pero **no probada**.
