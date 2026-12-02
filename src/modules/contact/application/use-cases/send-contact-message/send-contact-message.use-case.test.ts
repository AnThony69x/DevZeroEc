import { describe, expect, it, vi } from "vitest";
import type {
  ContactMessage,
  ContactMessageSender,
} from "@/modules/contact/domain";
import { SendContactMessageUseCase } from "./send-contact-message.use-case";

const services = ["web"];
const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  message: "Necesitamos una tienda en línea para nuestro negocio.",
  locale: "es",
};

function setup(send: ContactMessageSender["send"] = async () => {}) {
  const sent: ContactMessage[] = [];
  const sender: ContactMessageSender = {
    send: vi.fn(async (message) => {
      sent.push(message);
      await send(message);
    }),
  };
  return {
    sent,
    sender,
    useCase: new SendContactMessageUseCase(sender, { services }),
  };
}

describe("SendContactMessageUseCase", () => {
  it("envía el mensaje válido", async () => {
    const { useCase, sent } = setup();
    expect(await useCase.execute(valid)).toEqual({ ok: true });
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      name: "Ana Pérez",
      email: "ana@example.com",
    });
  });

  it("con datos inválidos devuelve códigos y no envía", async () => {
    const { useCase, sent } = setup();
    const result = await useCase.execute({ ...valid, email: "x", message: "" });
    expect(result).toEqual({
      ok: false,
      errors: { email: "email.invalid", message: "message.required" },
    });
    expect(sent).toHaveLength(0);
  });

  it("honeypot relleno: responde éxito pero no envía", async () => {
    const { useCase, sent } = setup();
    expect(
      await useCase.execute({ ...valid, website: "http://spam.example" }),
    ).toEqual({
      ok: true,
    });
    expect(sent).toHaveLength(0);
  });

  it.each([null, undefined, "texto", 42, { ...valid, name: 5 }, {}])(
    "entrada con forma inesperada (%j): form.invalid",
    async (raw) => {
      const { useCase, sent } = setup();
      expect(await useCase.execute(raw)).toEqual({
        ok: false,
        errors: { form: "form.invalid" },
      });
      expect(sent).toHaveLength(0);
    },
  );

  it("un idioma con forma extraña es form.invalid", async () => {
    const { useCase, sent } = setup();
    const result = await useCase.execute({ ...valid, locale: "es\r\nBcc: x" });
    expect(result).toEqual({ ok: false, errors: { form: "form.invalid" } });
    expect(sent).toHaveLength(0);
  });

  it("rechaza entradas gigantes sin intentar enviarlas", async () => {
    const { useCase, sent } = setup();
    const result = await useCase.execute({
      ...valid,
      message: "x".repeat(50_000),
    });
    expect(result).toEqual({ ok: false, errors: { form: "form.invalid" } });
    expect(sent).toHaveLength(0);
  });

  it("si el envío falla devuelve un código genérico, sin el detalle", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { useCase } = setup(async () => {
      throw new Error("secret-detail 401 re_abc");
    });
    const result = await useCase.execute(valid);
    expect(result).toEqual({ ok: false, errors: { form: "form.sendFailed" } });
    expect(JSON.stringify(result)).not.toContain("secret");
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
