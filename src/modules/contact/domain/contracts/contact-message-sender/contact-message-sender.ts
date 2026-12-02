import type { ContactMessage } from "@/modules/contact/domain/entities";

/** Contrato para entregar un mensaje al equipo. Falla lanzando un error; no devuelve códigos. */
export interface ContactMessageSender {
  send(message: ContactMessage): Promise<void>;
}
