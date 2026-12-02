# ADR-0007 · Reglas de arquitectura verificadas con lint

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
Las reglas escritas se rompen, sobre todo con varias personas y asistentes de IA.

## Decisión
Las fronteras entre capas y módulos se hacen cumplir con `eslint-plugin-boundaries` y `no-restricted-imports`, y el CI bloquea los PR que las violen ([calidad.md](../04-desarrollo/calidad.md)).

## Alternativas descartadas
- **Solo documentación y revisión manual:** no escala.

## Consecuencias
- Configuración inicial adicional.
- Si una regla estorba, se discute y se cambia aquí (ADR nuevo), no se desactiva con comentarios.
