# ADR-0008 · Fuentes visuales y motores de animación

- **Estado:** Aceptada (complementa [ADR-0006](0006-motion-por-defecto.md); matizada por [ADR-0011](0011-efectos-del-paquete-b-sin-motor.md): hoy no se necesita ningún motor)
- **Fecha:** 2026-12-01

## Contexto
La identidad (*dark tech*, neón, código reaccionando al cursor, texto con glitch, fondos con partículas y grid, tarjetas con brillo) requiere muchos efectos. Se propusieron React Bits, Magic UI, Aceternity UI, Motion, GSAP y Lenis. Cada una suma peso de JavaScript y riesgo de rendimiento y accesibilidad; varias de las colecciones traen dependencias pesadas (three.js, OGL, física 2D/3D).

## Decisión
1. **Motion** es el motor principal (`motion/react`).
2. **GSAP** (con `@gsap/react`) solo para secuencias y scroll complejos. Nunca Motion y GSAP sobre el mismo elemento.
3. **React Bits, Magic UI y Aceternity UI son fuentes de código**, no dependencias: se copian componentes sueltos con el CLI de shadcn, adaptados a tokens, i18n y ambos temas, y quedan registrados en `docs/03-diseno/componentes-de-terceros.md`. Destino: `src/shared/presentation/components/` mediante los `aliases` de `components.json`.
4. **Lenis no se instala por defecto.** El scroll suave sustituye al scroll nativo, choca con ScrollTrigger si no se sincroniza, penaliza a quien usa teclado o reduce el movimiento y suma JavaScript. Se reabre solo con una necesidad concreta y medida.
5. **El efecto de código alrededor del cursor es un componente propio** (control de frecuencia, color, movimiento y rendimiento).
6. **Iconos**: solo `lucide-react`.
7. Se **instalan skills** de estas librerías como material de consulta (ver [skills-externas.md](../04-desarrollo/skills-externas.md)); la regla `.claude/rules/animaciones-y-efectos.md` prevalece sobre ellas. Se descartan las tres de `frontend-ai-skills` por ser plantillas vacías.

## Alternativas descartadas
- **Instalar las seis librerías desde el inicio:** peso y complejidad sin necesidad demostrada.
- **Lenis desde el principio:** ver punto 4.
- **Dependencias pesadas 3D por decoración:** solo con medición y justificación en `stack.md`.

## Consecuencias
- Cada efecto cuesta una revisión (colores, texto, tema, movimiento reducido) al incorporarlo.
- El presupuesto de [rendimiento-y-accesibilidad.md](../03-diseno/rendimiento-y-accesibilidad.md) manda sobre el deseo de más efectos.
- El código copiado hay que mantenerlo nosotros: no se actualiza solo.
- Licencias: React Bits es MIT + Commons Clause; Aceternity tiene bloques Pro de pago; GSAP tiene licencia propia gratuita. Verificar antes de producción.
