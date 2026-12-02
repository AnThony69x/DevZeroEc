// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactMessage } from "@/modules/contact/domain";
import {
  buildEmailText,
  buildSubject,
  createResendContactMessageSender,
  ResendContactMessageSender,
} from "./resend-contact-message-sender";

afterEach(() => vi.unstubAllEnvs());

function message(overrides: Record<string, string> = {}) {
  const result = ContactMessage.create(
    {
      name: "Ana Pérez",
      email: "ana@example.com",
      message: "<script>alert(1)</script> Necesito una app móvil.",
      locale: "en",
      ...overrides,
    },
    { services: ["web"] },
  );
  if (!result.ok) throw new Error("mensaje de prueba inválido");
  return result.message;
}

const config = {
  apiKey: "re_test",
  from: "web@devzeroec.com",
  to: "equipo@devzeroec.com",
};

describe("ResendContactMessageSender", () => {
  it("el correo del visitante va en replyTo y nunca en from", async () => {
    const send = vi.fn(async () => ({ error: null }));
    await new ResendContactMessageSender(config, { emails: { send } }).send(
      message(),
    );
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "web@devzeroec.com",
        to: ["equipo@devzeroec.com"],
        replyTo: "ana@example.com",
      }),
    );
  });

  it("envía texto plano (sin html) con el idioma del visitante", async () => {
    const send = vi.fn(async (payload: { text: string }) => {
      void payload;
      return { error: null };
    });
    await new ResendContactMessageSender(config, { emails: { send } }).send(
      message(),
    );
    const payload = send.mock.calls[0][0];
    expect(payload).not.toHaveProperty("html");
    expect(payload.text).toContain("idioma del visitante: en");
    expect(payload.text).toContain("<script>alert(1)</script>"); // se envía como texto, no se interpreta
  });

  it("si Resend devuelve error, lanza (y no filtra la clave)", async () => {
    const send = async () => ({ error: { message: "domain not verified" } });
    await expect(
      new ResendContactMessageSender(config, { emails: { send } }).send(
        message(),
      ),
    ).rejects.toThrow("domain not verified");
  });

  it("el asunto no contiene saltos de línea", () => {
    expect(buildSubject(message({ name: "Ana\nBcc: x@y.z" }))).not.toMatch(
      /[\r\n]/,
    );
    expect(buildEmailText(message())).toContain("Servicio: —");
  });

  it("sin variables de entorno lanza un error claro", () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(() => createResendContactMessageSender()).toThrow(/RESEND_API_KEY/);
  });
});
