// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn(async () => {});
const createSender = vi.fn(() => ({ send }));

vi.mock("@/modules/contact", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/modules/contact")>()),
  createResendContactMessageSender: () => createSender(),
}));

import { sendContactMessage } from "./actions";

const idle = { status: "idle" } as const;

function form(fields: Record<string, string | Blob>) {
  const data = new FormData();
  data.set("name", "Ana Pérez");
  data.set("email", "ana@example.com");
  data.set("message", "Necesitamos una tienda en línea para nuestro negocio.");
  data.set("locale", "en");
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

beforeEach(() => {
  send.mockClear();
  createSender.mockClear();
  createSender.mockImplementation(() => ({ send }));
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("Server Action sendContactMessage", () => {
  it("con datos válidos envía y responde éxito", async () => {
    expect(await sendContactMessage(idle, form({}))).toEqual({
      status: "success",
    });
    expect(send).toHaveBeenCalledOnce();
  });

  it("invocada directamente con datos inválidos responde error y conserva lo escrito (sin enviar)", async () => {
    const result = await sendContactMessage(
      idle,
      form({ name: "A", email: "x", message: "" }),
    );
    expect(result).toMatchObject({
      status: "error",
      errors: {
        name: "name.tooShort",
        email: "email.invalid",
        message: "message.required",
      },
      values: { name: "A", email: "x", message: "" },
    });
    expect(send).not.toHaveBeenCalled();
  });

  it("honeypot relleno: responde éxito sin enviar", async () => {
    expect(
      await sendContactMessage(idle, form({ website: "http://spam.example" })),
    ).toEqual({ status: "success" });
    expect(send).not.toHaveBeenCalled();
  });

  it("servicio que no existe: service.invalid", async () => {
    const result = await sendContactMessage(idle, form({ service: "hacking" }));
    expect(result).toMatchObject({
      status: "error",
      errors: { service: "service.invalid" },
    });
  });

  it("un archivo en un campo de texto cuenta como vacío (no revienta)", async () => {
    const result = await sendContactMessage(
      idle,
      form({ name: new Blob(["x"]) }),
    );
    expect(result).toMatchObject({
      status: "error",
      errors: { name: "name.required" },
    });
  });

  it("idioma desconocido: se usa el idioma por defecto", async () => {
    await sendContactMessage(idle, form({ locale: "xx\r\nBcc: a@b.c" }));
    const message = (send.mock.calls[0] as unknown as [{ locale: string }])[0];
    expect(message.locale).toBe("es");
  });

  it("sin configuración de correo: error genérico, sin detalle", async () => {
    createSender.mockImplementation(() => {
      throw new Error("Faltan RESEND_API_KEY");
    });
    const result = await sendContactMessage(idle, form({}));
    expect(result).toMatchObject({
      status: "error",
      errors: { form: "form.sendFailed" },
    });
    expect(JSON.stringify(result)).not.toContain("RESEND_API_KEY");
  });

  it("sin configuración de correo, los errores de validación se devuelven igualmente", async () => {
    createSender.mockImplementation(() => {
      throw new Error("Faltan RESEND_API_KEY");
    });
    const result = await sendContactMessage(idle, form({ name: "" }));
    expect(result).toMatchObject({ errors: { name: "name.required" } });
  });

  it("si el envío falla: form.sendFailed", async () => {
    send.mockRejectedValueOnce(new Error("boom"));
    expect(await sendContactMessage(idle, form({}))).toMatchObject({
      errors: { form: "form.sendFailed" },
    });
  });
});
