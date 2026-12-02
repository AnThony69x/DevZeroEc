# ADR-0015 · Anime.js como motor de animación, con CSS primero

- **Estado:** Aceptada (sustituye a [ADR-0008](0008-fuentes-visuales-y-motores.md) en la elección de motor; mantiene [ADR-0011](0011-efectos-del-paquete-b-sin-motor.md): los efectos actuales siguen en CSS)
- **Fecha:** 2026-12-02

## Contexto
El usuario pidió migrar a Anime.js e instalar su skill. La auditoría no encontró **ninguna librería de animación instalada** (ni Motion, ni GSAP, ni Lenis) ni importaciones en `src/`: no había nada que desinstalar ni migrar.

## Decisión
- **Anime.js 4.5.0** (`animejs`) queda instalado y es **el motor a usar cuando CSS no baste** (en lugar de Motion). 
- No se migra ninguna animación: todas son CSS, `IntersectionObserver` o unas pocas líneas propias, y migrarlas añadiría JavaScript sin cambiar el aspecto.
- No se crea `src/shared/animations/` hasta que exista un primer uso real (sin carpetas vacías). Cuando exista: `src/shared/components/animations/<componente>/` para componentes; presets o líneas de tiempo compartidos, solo cuando dos componentes los usen.
- Skill `animejs` en `.claude/skills/`, copiada tras auditarla (solo Markdown; su `install.sh`, que instala en `$HOME`, no se ejecutó) y adaptada.

## Versión
`pnpm add animejs` resolvió **4.5.0** y no la 5.0.0, publicada el 2026-12-01: la protección de pnpm contra versiones recién publicadas la retiene. No se fuerza: la 5.0.0 trae cambios incompatibles y la skill es de la v4. Revisar antes de actualizar.

## Consecuencias
- Hoy es una dependencia **sin uso**: no añade nada al navegador (no se importa). Si en un tiempo razonable no se usa, conviene quitarla.
- Las skills `gsap-*` siguen como material de consulta; GSAP no está instalado.
