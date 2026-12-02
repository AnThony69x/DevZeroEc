# Módulo: contact

**Propósito:** que un visitante solicite una cotización; el mensaje llega por correo al equipo.
**Ruta:** `/[locale]/contact` (formulario) y la Server Action `actions.ts` como punto de entrada ([ADR-0005](../../06-decisiones/0005-server-action-para-contacto.md)).
**Capas:** las cuatro. Es el único módulo con lógica de negocio real.

## Campos

| Campo | Tipo | Regla (código de error) |
| --- | --- | --- |
| `name` | string | obligatorio, 2–100 caracteres (`name.required`, `name.tooShort`, `name.tooLong`) |
| `email` | string | obligatorio, email válido (`email.required`, `email.invalid`) |
| `company` | string | opcional, ≤ 100 |
| `service` | string | opcional, uno de los `slug` de `content/services.ts` (`service.invalid`) |
| `message` | string | obligatorio, 10–2000 caracteres (`message.required`, `message.tooShort`, `message.tooLong`) |
| `website` | string | **honeypot**: oculto; si viene relleno, se descarta en silencio |

> **Los errores son códigos, no frases.** Dominio y aplicación devuelven `campo.motivo`; el formulario los traduce con `Contact.errors.<código>` ([i18n.md](../../02-arquitectura/i18n.md)).

## Archivos y responsabilidades

```
contact/
├── domain/
│   ├── entities/contact-message.ts
│   │     ContactMessage: crea y valida la entidad (reglas de la tabla, TS puro)
│   └── contracts/contact-message-sender.ts
│         interface ContactMessageSender { send(msg: ContactMessage): Promise<void> }
├── application/
│   ├── dto/send-contact-message.dto.ts
│   │     esquema Zod + tipo inferido. Lo usan el formulario Y la Server Action
│   └── use-cases/send-contact-message.use-case.ts
│         recibe un ContactMessageSender por constructor; crea la entidad y la envía
├── infrastructure/
│   └── services/resend-contact-message-sender.ts
│         implementa ContactMessageSender con Resend (lee env vars)
└── presentation/
    ├── components/contact-form.tsx   ('use client', React Hook Form + zodResolver)
    └── hooks/use-contact-form.ts     (estado de envío: idle / sending / success / error)
```

## Flujo

```
contact-form ──Server Action──► app/[locale]/(marketing)/contact/actions.ts
                                  │ 1. revalidar con el DTO (Zod)
                                  │ 2. honeypot + límite de envíos
                                  │ 3. new SendContactMessageUseCase(new ResendContactMessageSender())
                                  ▼
                          SendContactMessageUseCase ──► ContactMessage (domain)
                                  │
                                  ▼
                          ResendContactMessageSender ──► Resend API
```

## Seguridad (obligatorio)

- Validación en el **servidor** siempre; la del cliente es solo UX.
- `RESEND_API_KEY` solo en servidor.
- Escapar los datos del usuario al construir el HTML del correo (o enviar texto plano). Nunca interpolar HTML del usuario.
- El `email` del visitante va en `replyTo`, **no** en `from` (el `from` es el remitente verificado).
- Una Server Action es un **endpoint público**: se trata como tal (validación, límites, sin confiar en el cliente).
- Límite de envíos por IP (ej. 5/hora). En Vercel no hay memoria compartida entre instancias: usar Upstash Ratelimit solo si aparece spam real; de inicio, honeypot + límite de tamaño.
- Respuestas de error genéricas al cliente; el detalle solo en logs del servidor.

## Resultado de la acción

| Caso | Valor devuelto |
| --- | --- |
| OK | `{ ok: true }` |
| Validación | `{ ok: false, errors: { campo: 'codigo' } }` |
| Límite excedido | `{ ok: false, errors: { form: 'rateLimited' } }` |
| Fallo de envío | `{ ok: false, errors: { form: 'sendFailed' } }` |

## Criterios de aceptación

- Con datos válidos llega el correo a `CONTACT_TO_EMAIL` y la UI muestra éxito.
- Con datos inválidos la acción responde `ok: false` aunque se salte el formulario (prueba automatizada que la invoca directamente).
- Cambiar de proveedor de correo solo requiere una nueva clase en `infrastructure/` y cambiar la acción.
- Formulario accesible: `<label>` por campo, errores asociados con `aria-describedby`, navegable con teclado.
- Pruebas según [testing.md](../../04-desarrollo/testing.md): caso de uso con `ContactMessageSender` falso, y la acción.
- Formulario y errores traducidos en `es` y `en`; correcto en claro y oscuro.
- El correo al equipo indica el idioma desde el que escribió el visitante.
