import {
  ContactMessage,
  type ContactFieldError,
  type ContactMessageSender,
} from "@/modules/contact/domain";
import { sendContactMessageSchema } from "../../dto";
import type { ContactField } from "@/modules/contact/domain";

export type ContactFormError = "form.invalid" | "form.sendFailed";

export type ContactErrors = Partial<Record<ContactField, ContactFieldError>> & {
  form?: ContactFormError;
};

export type SendContactMessageResult =
  { ok: true } | { ok: false; errors: ContactErrors };

export class SendContactMessageUseCase {
  constructor(
    private readonly sender: ContactMessageSender,
    private readonly options: { services: readonly string[] },
  ) {}

  /** `raw` es lo que llega del cliente: no se confía en su forma. */
  async execute(raw: unknown): Promise<SendContactMessageResult> {
    const parsed = sendContactMessageSchema.safeParse(raw);
    if (!parsed.success) return { ok: false, errors: { form: "form.invalid" } };

    const { website, ...input } = parsed.data;
    // Honeypot relleno: es un bot. Se responde «éxito» sin enviar nada para no darle pistas.
    if (website?.trim()) return { ok: true };

    const created = ContactMessage.create(input, this.options);
    if (!created.ok) return { ok: false, errors: created.errors };

    try {
      await this.sender.send(created.message);
    } catch (error) {
      // El detalle solo en el log del servidor; al cliente, un código genérico.
      console.error("No se pudo enviar el mensaje de contacto", error);
      return { ok: false, errors: { form: "form.sendFailed" } };
    }
    return { ok: true };
  }
}
