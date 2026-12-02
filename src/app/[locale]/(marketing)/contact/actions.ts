"use server";

import { hasLocale } from "next-intl";
import { SERVICES } from "@/content/services";
import { routing } from "@/i18n/routing";
import {
  createResendContactMessageSender,
  SendContactMessageUseCase,
  type ContactFormState,
} from "@/modules/contact";

/** Lee un campo de texto del formulario; cualquier otra cosa (archivos, ausente) cuenta como vacío. */
function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Punto de entrada público del formulario de contacto (ADR-0005). Es un endpoint: todo lo que llega
 * se valida otra vez en el servidor, aunque el formulario ya lo haya hecho.
 */
export async function sendContactMessage(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const rawLocale = text(formData, "locale");
  const raw = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    company: text(formData, "company"),
    service: text(formData, "service"),
    message: text(formData, "message"),
    website: text(formData, "website"),
    locale: hasLocale(routing.locales, rawLocale)
      ? rawLocale
      : routing.defaultLocale,
  };
  const { website: _website, locale: _locale, ...values } = raw;
  void _website;
  void _locale;

  // El sender se crea al enviar (no antes): así los errores de validación se devuelven aunque falte la
  // configuración del correo; si falta, el caso de uso lo registra y responde `form.sendFailed`.
  const useCase = new SendContactMessageUseCase(
    { send: (message) => createResendContactMessageSender().send(message) },
    { services: SERVICES.map((service) => service.slug) },
  );

  const result = await useCase.execute(raw);
  return result.ok
    ? { status: "success" }
    : { status: "error", errors: result.errors, values };
}
