---
paths:
  - "src/app/**"
  - "src/modules/*/application/**"
  - "src/modules/*/infrastructure/**"
  - "next.config.ts"
---

Seguridad (detalle en `docs/05-modulos/contact/README.md` y `docs/04-desarrollo/ci-y-despliegue.md`):

- Los secretos (clave de Resend, etc.) solo en servidor; nunca con prefijo `NEXT_PUBLIC_`, nunca en el cliente ni en el repositorio.
- Una Server Action es un endpoint público: valida siempre con Zod en el servidor, aunque el cliente ya valide.
- Formulario de contacto: campo honeypot, límite de tamaño, y límite de envíos si aparece spam.
- Correos: escapa los datos del visitante o envía texto plano; su email va en `replyTo`, nunca en `from`.
- Errores hacia el cliente: códigos genéricos; el detalle solo en logs del servidor.
- Prohibido `dangerouslySetInnerHTML` con contenido no controlado.
- Cabeceras de seguridad en `next.config.ts` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Dependencia nueva: justificarla en `docs/02-arquitectura/stack.md` y pasar `pnpm audit`.
