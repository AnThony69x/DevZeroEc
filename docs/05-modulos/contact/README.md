# Módulo: contact

**Propósito:** que un visitante solicite una cotización; el mensaje llega por correo al equipo.
**Rutas:** `/contact` (formulario) y `POST /api/contact` (entrada).
**Capas:** las cuatro. Es el único módulo con lógica de negocio real.

## Campos

| Campo | Tipo | Regla |
| --- | --- | --- |
| `name` | string | obligatorio, 2–100 caracteres |
| `email` | string | obligatorio, email válido |
| `company` | string | opcional, ≤ 100 |
| `service` | string | opcional, uno de los `slug` de `SERVICES` |
| `message` | string | obligatorio, 10–2000 caracteres |
| `website` | string | **honeypot**: oculto; si viene relleno, se descarta en silencio |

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
│   │     esquema Zod + tipo inferido. Lo usan el formulario Y la API route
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
contact-form ──POST──► api/contact/route.ts
                         │ 1. parse JSON + validar con el DTO (Zod)
                         │ 2. honeypot / rate limit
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
- Límite de envíos por IP (ej. 5/hora). En Vercel no hay memoria compartida entre instancias: usar un servicio (Upstash Ratelimit / Vercel KV) o, como mínimo, honeypot + límite de tamaño del body.
- Respuestas de error genéricas al cliente; el detalle solo en logs del servidor.

## Respuestas de la API

| Caso | Status | Body |
| --- | --- | --- |
| OK | 200 | `{ "ok": true }` |
| Validación | 400 | `{ "ok": false, "errors": { campo: mensaje } }` |
| Rate limit | 429 | `{ "ok": false }` |
| Fallo de envío | 500 | `{ "ok": false }` |

## Criterios de aceptación

- Con datos válidos llega el correo a `CONTACT_TO_EMAIL` y la UI muestra éxito.
- Con datos inválidos la API responde 400 aunque se salte el formulario (probar con `curl`).
- Cambiar de proveedor de correo solo requiere una nueva clase en `infrastructure/` y cambiar la route.
- Formulario accesible: `<label>` por campo, errores asociados con `aria-describedby`, navegable con teclado.
- Prueba unitaria del caso de uso con un `ContactMessageSender` falso.
