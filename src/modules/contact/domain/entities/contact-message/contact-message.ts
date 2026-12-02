// TypeScript puro: sin React, Next ni librerías (regla 1). Devuelve códigos de error, no frases.

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  companyMax: 100,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactField = "name" | "email" | "company" | "service" | "message";

export type ContactFieldError =
  | "name.required"
  | "name.tooShort"
  | "name.tooLong"
  | "email.required"
  | "email.invalid"
  | "company.tooLong"
  | "service.invalid"
  | "message.required"
  | "message.tooShort"
  | "message.tooLong";

export type ContactFieldErrors = Partial<
  Record<ContactField, ContactFieldError>
>;

export interface ContactMessageInput {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
  /** Idioma desde el que escribió el visitante (para el correo al equipo). */
  locale: string;
}

export type CreateContactMessageResult =
  | { ok: true; message: ContactMessage }
  | { ok: false; errors: ContactFieldErrors };

// Una sola dirección simple: algo@dominio.tld. Sin espacios (ni saltos de línea) y sin `,;<>"()`, para que
// «Responder» no pueda dirigirse a varias personas ni a un formato tipo `"Nombre" <otra@x.com>`.
const EMAIL = /^[^\s@,;<>"()]+@[^\s@,;<>"()]+\.[^\s@,;<>"()]+$/;

/** Una línea: los saltos de línea del texto libre se convierten en espacios (no se pueden forjar líneas del correo). */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export class ContactMessage {
  private constructor(
    readonly name: string,
    readonly email: string,
    readonly company: string | undefined,
    readonly service: string | undefined,
    readonly message: string,
    readonly locale: string,
  ) {}

  /** Valida y crea el mensaje. `services`: identificadores de servicio permitidos. */
  static create(
    input: ContactMessageInput,
    options: { services: readonly string[] },
  ): CreateContactMessageResult {
    const name = oneLine(input.name);
    const email = input.email.trim();
    const company = oneLine(input.company ?? "") || undefined;
    const service = input.service?.trim() || undefined;
    const message = input.message.trim();
    const errors: ContactFieldErrors = {};

    if (!name) errors.name = "name.required";
    else if (name.length < CONTACT_LIMITS.nameMin)
      errors.name = "name.tooShort";
    else if (name.length > CONTACT_LIMITS.nameMax) errors.name = "name.tooLong";

    if (!email) errors.email = "email.required";
    else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL.test(email))
      errors.email = "email.invalid";

    if (company && company.length > CONTACT_LIMITS.companyMax)
      errors.company = "company.tooLong";

    if (service && !options.services.includes(service))
      errors.service = "service.invalid";

    if (!message) errors.message = "message.required";
    else if (message.length < CONTACT_LIMITS.messageMin)
      errors.message = "message.tooShort";
    else if (message.length > CONTACT_LIMITS.messageMax)
      errors.message = "message.tooLong";

    if (Object.keys(errors).length > 0) return { ok: false, errors };
    return {
      ok: true,
      message: new ContactMessage(
        name,
        email,
        company,
        service,
        message,
        input.locale,
      ),
    };
  }
}
