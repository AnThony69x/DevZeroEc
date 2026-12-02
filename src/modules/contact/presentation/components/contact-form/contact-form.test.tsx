import { act, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import en from "../../../../../../messages/en.json";
import es from "../../../../../../messages/es.json";
import { ContactForm } from "./contact-form";
import type { ContactAction } from "./contact-form.types";

const services = [{ value: "web", label: "Web development" }];

function renderForm(action: ContactAction, locale: "es" | "en" = "en") {
  return render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === "es" ? es : en}
    >
      <ContactForm action={action} locale={locale} services={services} />
    </NextIntlClientProvider>,
  );
}

const failing: ContactAction = async (_previous, formData) => ({
  status: "error",
  errors: {
    name: "name.required",
    email: "email.invalid",
    form: "form.sendFailed",
  },
  values: {
    name: "",
    email: String(formData.get("email")),
    company: "",
    service: "",
    message: String(formData.get("message")),
  },
});

describe("ContactForm", () => {
  it("cada campo tiene su etiqueta y el honeypot no se anuncia ni se alcanza con Tab", () => {
    const { container } = renderForm(failing);
    for (const name of [
      "Name",
      "Email",
      "Company",
      "Service of interest",
      "Message",
    ]) {
      expect(screen.getByLabelText(new RegExp(name))).toBeInTheDocument();
    }
    const honeypot = container.querySelector<HTMLInputElement>(
      'input[name="website"]',
    );
    expect(honeypot?.tabIndex).toBe(-1);
    expect(honeypot?.closest("[aria-hidden]")).not.toBeNull();
  });

  it("muestra los errores traducidos, asociados al campo, y conserva lo escrito", async () => {
    renderForm(failing);
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "x" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "hola" },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Send request" }));
    });

    const name = await screen.findByLabelText("Name");
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Enter your name.");
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Enter a valid email, for example name@company.com.",
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "We could not send your request. Please try again in a few minutes.",
    );
    expect(screen.getByLabelText("Email")).toHaveValue("x");
    expect(screen.getByLabelText("Message")).toHaveValue("hola");
    expect(name).toHaveFocus();
  });

  it("los errores salen en español con el idioma es", async () => {
    renderForm(failing, "es");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Enviar solicitud" }));
    });
    expect(await screen.findByText("Escribe tu nombre.")).toBeInTheDocument();
  });

  it("al enviar con éxito muestra el agradecimiento", async () => {
    const action = vi.fn<ContactAction>(async () => ({ status: "success" }));
    renderForm(action);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Send request" }));
    });
    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thank you! We received your request",
    );
    expect(action).toHaveBeenCalled();
  });

  it("el idioma viaja al servidor en un campo oculto", async () => {
    const action = vi.fn<ContactAction>(async () => ({ status: "success" }));
    renderForm(action, "es");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Enviar solicitud" }));
    });
    const formData = action.mock.calls[0][1];
    expect(formData.get("locale")).toBe("es");
  });
});
