import { Resend } from "resend";
import type {
  ContactMessage,
  ContactMessageSender,
} from "@/modules/contact/domain";

interface EmailClient {
  emails: {
    send(payload: {
      from: string;
      to: string[];
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ error: { message: string } | null }>;
  };
}

export interface ResendConfig {
  apiKey: string;
  /** Remitente verificado en Resend. NUNCA el correo del visitante. */
  from: string;
  /** Correo del equipo que recibe las solicitudes. */
  to: string;
}

/** Texto plano (sin HTML): lo que escribe el visitante nunca se interpreta como marcado. */
export function buildEmailText(message: ContactMessage): string {
  return [
    `Nueva solicitud de contacto (idioma del visitante: ${message.locale})`,
    "",
    `Nombre: ${message.name}`,
    `Email: ${message.email}`,
    `Empresa: ${message.company ?? "—"}`,
    `Servicio: ${message.service ?? "—"}`,
    "",
    "Mensaje:",
    message.message,
  ].join("\n");
}

/** Sin saltos de línea en la cabecera del asunto (evita inyectar cabeceras). */
export function buildSubject(message: ContactMessage): string {
  const name = message.name.replace(/[\r\n]+/g, " ").slice(0, 100);
  return `Nueva solicitud de cotización · ${name}`;
}

export class ResendContactMessageSender implements ContactMessageSender {
  constructor(
    private readonly config: ResendConfig,
    private readonly client: EmailClient = new Resend(config.apiKey),
  ) {}

  async send(message: ContactMessage): Promise<void> {
    const { error } = await this.client.emails.send({
      from: this.config.from,
      to: [this.config.to],
      replyTo: message.email,
      subject: buildSubject(message),
      text: buildEmailText(message),
    });
    if (error) throw new Error(`Resend: ${error.message}`);
  }
}

/** Crea el sender con las variables de entorno del servidor. Lanza si falta alguna. */
export function createResendContactMessageSender(): ResendContactMessageSender {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    throw new Error(
      "Faltan RESEND_API_KEY, CONTACT_FROM_EMAIL o CONTACT_TO_EMAIL (docs/04-desarrollo/setup.md)",
    );
  }
  return new ResendContactMessageSender({
    apiKey: RESEND_API_KEY,
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
  });
}
