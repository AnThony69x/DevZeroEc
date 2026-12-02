# ADR-0005 · Server Action para el formulario de contacto

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
La v1 usaba `POST /api/contact`. En App Router, las Server Actions son el mecanismo previsto para formularios y evitan escribir la capa fetch/JSON a mano.

## Decisión
`actions.ts` junto a la página de contacto es el **punto de composición**: revalida con el esquema Zod, aplica honeypot y límite, construye el sender de Resend y ejecuta el caso de uso. Devuelve códigos de error traducibles.

## Implementación (fase 6)
- El formulario usa `useActionState` de React 19 y la Server Action devuelve el estado (códigos de error y lo escrito): **sin React Hook Form** ni `@hookform/resolvers`. Se prefirió no enviar al navegador una librería de formularios cuando el servidor ya valida todo; el formulario lleva `noValidate` para que los errores salgan siempre traducidos.
- Zod (`application/dto`) acota la forma y el tamaño de lo recibido; las reglas de negocio (longitudes, email, servicio) están en la entidad del dominio, que devuelve códigos.
- El sender de Resend se crea **al enviar**, no antes: los errores de validación se devuelven aunque falte la configuración del correo.
- **Sin límite de envíos por IP** por ahora: honeypot + topes de tamaño (decisión del módulo; Upstash solo si aparece spam real).

## Alternativas descartadas
- **Route handler:** válido, más código; se elegiría si otro cliente (app móvil) consumiera el endpoint.

## Consecuencias
- Una Server Action es un endpoint público: **se valida y limita como tal**.
- Probar la acción directamente en tests.
