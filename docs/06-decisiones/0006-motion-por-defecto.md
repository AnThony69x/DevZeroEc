# ADR-0006 · Motion por defecto; GSAP condicional

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
Los efectos son clave para la identidad, pero cada librería de animación suma peso de JS y riesgo en Lighthouse.

## Decisión
Motion para animaciones de componentes. GSAP solo si un efecto concreto (scroll avanzado) no se resuelve con Motion. Efectos pesados con carga diferida y presupuesto de rendimiento ([rendimiento-y-accesibilidad.md](../03-diseno/rendimiento-y-accesibilidad.md)).

## Alternativas descartadas
- **Ambas librerías desde el inicio:** peso innecesario.

## Consecuencias
- Cada librería nueva requiere justificación y medición del bundle.
