# ADR-0005 · Server Action para el formulario de contacto

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
La v1 usaba `POST /api/contact`. En App Router, las Server Actions son el mecanismo previsto para formularios y evitan escribir la capa fetch/JSON a mano.

## Decisión
`actions.ts` junto a la página de contacto es el **punto de composición**: revalida con el esquema Zod, aplica honeypot y límite, construye el sender de Resend y ejecuta el caso de uso. Devuelve códigos de error traducibles.

## Alternativas descartadas
- **Route handler:** válido, más código; se elegiría si otro cliente (app móvil) consumiera el endpoint.

## Consecuencias
- Una Server Action es un endpoint público: **se valida y limita como tal**.
- Probar la acción directamente en tests.
