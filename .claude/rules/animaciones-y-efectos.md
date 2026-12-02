---
paths:
  - "src/shared/**"
  - "src/modules/*/presentation/**"
  - "src/styles/**"
  - "components.json"
---

Efectos visuales y animación. **Esta regla prevalece sobre las skills de terceros** (`gsap-*`, `magic-ui`, `aceternity-ui`, `react-bits`), que son material de consulta y no se modifican. Decisión: `docs/06-decisiones/0008-fuentes-visuales-y-motores.md`; procedencia: `docs/04-desarrollo/skills-externas.md`.

**Comandos y destino**
- Solo pnpm: `pnpm dlx shadcn@latest add …` (no `npx`), `pnpm add …` (no `npm i`). Lo que instala un registro es código de terceros que pasa a ser nuestro: léelo antes de aceptarlo.
- Los componentes copiados no van a `components/ui`: en `components.json` los `aliases` apuntan a nuestra arquitectura (`ui` → `@/shared/components/ui`, `utils` → `@/shared/lib/utils`, `components` → `@/shared/components`, `lib` → `@/shared/lib`, `hooks` → `@/shared/hooks`). Fondos y efectos de cursor se mueven a `.../components/animations/`.
- Registros **verificados** (responden y entregan el código): `@react-bits` = `https://reactbits.dev/r/{name}.json` (variante `TS-TW`); `@magicui` = `https://magicui.design/r/{name}.json`; `@aceternity` = `https://ui.aceternity.com/registry/{name}.json` (solo componentes gratuitos: algunos devuelven 401). Si `shadcn` no los trae preconfigurados, se declaran en `registries`.
- Cada componente copiado se anota en `docs/03-diseno/componentes-de-terceros.md`.

**Adaptar al instalar**
- Colores fijos (`white`, `black`, `neutral-950`, hex) → tokens semánticos. Aceternity y React Bits son *dark-first*: prueba también el tema claro.
- Textos por i18n o props; `'use client'` solo si hace falta.
- Una animación copiada que use Motion o GSAP se reescribe en CSS o, si no basta, con Anime.js. El `<h1>` del Hero no espera a ningún efecto (es el LCP).
- Elige los efectos del [catálogo](../../docs/03-diseno/catalogo-de-efectos.md) (peso medido de cada uno); no añadas uno fuera de él sin medirlo.

**Estado (ADR-0016):** el movimiento de la página lo hace `PageMotion` (Anime.js 4.5.0, diferido): para animar una sección, declara `data-motion="stagger|draw|tilt|parallax|timeline|indicator"` (`<PageMotion />` va al final de cada página, nunca en el layout) en vez de crear otro mecanismo. Motion y GSAP no están instalados. Lo que CSS resuelve se queda en `animations.css`.
- **Componentes de cliente: `cx()` (`@/shared/lib/cx`), nunca `cn()`**: `cn()` envía `tailwind-merge` (~10 kB) al navegador.
- Todo CSS animado necesita su regla en el bloque `prefers-reduced-motion` de `src/styles/animations.css` (lo comprueba una prueba).

**Motores de animación**
- Motor: **Anime.js** (skill `animejs`): `createScope({ root })` dentro de `useEffect`, con `revert()` al desmontar, y movimiento reducido vía `mediaQueries`. GSAP o Motion solo con un ADR nuevo. Nunca dos animaciones sobre el mismo elemento.
- Lenis no se instala por defecto (ADR-0008). Si se justifica: una sola instancia y sincronizada con ScrollTrigger según la documentación oficial vigente (consúltala con Context7).
- Las skills no sustituyen a la documentación: antes de usar una API de Motion, GSAP, Lenis o Lucide, consulta la documentación oficial de la versión instalada o Context7.

**Rendimiento y accesibilidad**
- `prefers-reduced-motion` siempre (CSS `@media`, o `createScope` con `mediaQueries` en Anime.js). Efectos de cursor y partículas solo con `(hover: hover) and (pointer: fine)`.
- Canvas/WebGL con `next/dynamic` y `ssr: false`, tras el contenido principal. Un solo fondo pesado por pantalla; por sección, un componente principal y uno de apoyo.
- No instales `three`, `@react-three/*`, `ogl`, `matter-js`, `postprocessing` ni similares por un componente decorativo sin medir el impacto y anotarlo en `docs/02-arquitectura/stack.md`.
- Limpia listeners, observadores y animaciones (`scope.revert()`, cleanup de efectos).

**Iconos**: solo `lucide-react`; nada de SVG dibujados a mano ni otras familias; mismo `strokeWidth` en todo el sitio. Excepción: logos de tecnologías (Devicon, `public/tech/`, ADR-0018).

**Código propio**: el efecto de fragmentos de código alrededor del cursor es un componente nuestro (`animations/`), no de ninguna librería.

**Licencias**: React Bits es MIT + Commons Clause (válido dentro de un sitio o producto; no se revenden los componentes sueltos). De Aceternity solo componentes gratuitos, nunca bloques Pro. GSAP tiene licencia propia gratuita: revisa sus términos antes de producción.
