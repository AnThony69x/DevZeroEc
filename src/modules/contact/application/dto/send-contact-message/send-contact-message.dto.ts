import { z } from "zod";

// Forma y tamaño máximo de la entrada sin confiar en el cliente. Las reglas de negocio (longitudes mínimas,
// email, servicio) viven en la entidad del dominio. Los topes de aquí solo acotan el tamaño de lo recibido.
export const sendContactMessageSchema = z.object({
  name: z.string().max(500),
  email: z.string().max(500),
  company: z.string().max(500).optional(),
  service: z.string().max(100).optional(),
  message: z.string().max(10_000),
  /** Honeypot: campo oculto que una persona nunca rellena. */
  website: z.string().max(500).optional(),
  locale: z.string().regex(/^[a-z]{2}(-[A-Za-z]{2})?$/),
});

export type SendContactMessageDto = z.infer<typeof sendContactMessageSchema>;
