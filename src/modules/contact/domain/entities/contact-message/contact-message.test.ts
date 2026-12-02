import { describe, expect, it } from "vitest";
import { ContactMessage } from "./contact-message";

const services = ["web", "mobile"];
const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  message: "Necesitamos una tienda en línea para nuestro negocio.",
  locale: "es",
};
const errorsOf = (input: Partial<typeof valid> & Record<string, string>) => {
  const result = ContactMessage.create({ ...valid, ...input }, { services });
  return result.ok ? null : result.errors;
};

describe("ContactMessage.create", () => {
  it("crea el mensaje con datos válidos y recorta espacios", () => {
    const result = ContactMessage.create(
      { ...valid, name: "  Ana Pérez  ", company: "  Acme ", service: "web" },
      { services },
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.message.name).toBe("Ana Pérez");
      expect(result.message.company).toBe("Acme");
      expect(result.message.service).toBe("web");
    }
  });

  it("name y company quedan en una sola línea (no se pueden forjar líneas del correo)", () => {
    const result = ContactMessage.create(
      {
        ...valid,
        name: "Ana\nEmail: otro@x.com",
        company: "Acme\r\nServicio: web",
      },
      { services },
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.message.name).toBe("Ana Email: otro@x.com");
      expect(result.message.company).toBe("Acme Servicio: web");
    }
  });

  it("empresa y servicio son opcionales", () => {
    expect(errorsOf({ company: "", service: "" })).toBeNull();
  });

  it.each([
    [{ name: "" }, { name: "name.required" }],
    [{ name: "A" }, { name: "name.tooShort" }],
    [{ name: "A".repeat(101) }, { name: "name.tooLong" }],
    [{ email: "" }, { email: "email.required" }],
    [{ email: "ana@" }, { email: "email.invalid" }],
    [{ email: "ana pérez@example.com" }, { email: "email.invalid" }],
    [{ email: "a@b.co\nBcc: x@y.z" }, { email: "email.invalid" }],
    [{ email: "a@b.co,victima@x.com" }, { email: "email.invalid" }],
    [{ email: '"X"<a@b.co>' }, { email: "email.invalid" }],
    [{ company: "A".repeat(101) }, { company: "company.tooLong" }],
    [{ service: "hacking" }, { service: "service.invalid" }],
    [{ message: "" }, { message: "message.required" }],
    [{ message: "corto" }, { message: "message.tooShort" }],
    [{ message: "x".repeat(2001) }, { message: "message.tooLong" }],
  ])("rechaza %j con %j", (input, expected) => {
    expect(errorsOf(input)).toEqual(expected);
  });

  it("devuelve todos los errores a la vez", () => {
    expect(errorsOf({ name: "", email: "x", message: "" })).toEqual({
      name: "name.required",
      email: "email.invalid",
      message: "message.required",
    });
  });
});
