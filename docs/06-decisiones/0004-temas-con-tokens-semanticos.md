# ADR-0004 · Temas claro/oscuro con tokens semánticos

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
La marca es *dark tech*, pero los usuarios esperan respetar su preferencia del sistema. Los colores de marca (neón sobre negro) no funcionan al invertirse.

## Decisión
Tema oscuro, claro y sistema (por defecto) con `next-themes` y clase `dark`. Los componentes usan **roles** (`background`, `surface`, `accent`…) definidos como variables CSS por tema. Acento claro propio (verde más oscuro) por contraste.

## Alternativas descartadas
- **Solo oscuro:** más simple, pero ignora la preferencia del usuario.
- **Prefijos `dark:` en cada componente:** duplica estilos y se olvida fácil.

## Consecuencias
- Todo color nuevo se define en ambos temas.
- Cada efecto visual se prueba en ambos temas.
- Los valores claros son propuesta hasta medir el contraste real.
