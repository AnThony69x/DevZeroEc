"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { cx } from "@/shared/lib/cx";
import {
  CONTROL_CLASS,
  INITIAL_STATE,
  MAXLENGTH,
} from "./contact-form.constants";
import type { ContactAction, ContactFormValues } from "./contact-form.types";

interface ContactFormProps {
  /** Server Action que envía el mensaje (se pasa desde la página: presentation no importa app/). */
  action: ContactAction;
  /** Idioma actual; llega al servidor para indicarlo en el correo. */
  locale: string;
  /** Servicios que se pueden elegir: identificador y texto ya traducido (lo prepara la página). */
  services: readonly { value: string; label: string }[];
}

const EMPTY: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export function ContactForm({ action, locale, services }: ContactFormProps) {
  const t = useTranslations("Contact");
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : EMPTY;

  // Tras un error, lleva el foco al primer campo inválido (los lectores de pantalla lo anuncian).
  useEffect(() => {
    if (state.status === "error") {
      formRef.current
        ?.querySelector<HTMLElement>("[aria-invalid=true]")
        ?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="border-border bg-surface rounded-xl border p-8"
      >
        <CircleCheck
          aria-hidden
          className="draw-check text-primary mb-4 size-12"
        />
        <h2 className="font-display text-foreground text-2xl font-semibold">
          {t("success.title")}
        </h2>
        <p className="text-muted mt-3">{t("success.text")}</p>
      </div>
    );
  }

  const field = (name: keyof ContactFormValues) => {
    const code = errors[name];
    return {
      id: `contact-${name}`,
      name,
      defaultValue: values[name],
      "aria-invalid": code ? true : undefined,
      "aria-describedby": code ? `contact-${name}-error` : undefined,
      className: CONTROL_CLASS,
    } as const;
  };

  const label = (name: keyof ContactFormValues, optional = false) => (
    <label
      htmlFor={`contact-${name}`}
      className="text-foreground mb-1.5 block text-sm font-medium"
    >
      {t(`fields.${name}`)}
      {optional && (
        <span className="text-muted font-normal"> · {t("optional")}</span>
      )}
    </label>
  );

  const error = (name: keyof ContactFormValues) => {
    const code = errors[name];
    return code ? (
      <p id={`contact-${name}-error`} className="text-danger mt-1.5 text-sm">
        {t(`errors.${code}`)}
      </p>
    ) : null;
  };

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-busy={pending}
      className="grid gap-5"
    >
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: una persona no lo ve ni lo alcanza con el teclado; un bot sí lo rellena. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        {label("name")}
        <input
          {...field("name")}
          type="text"
          autoComplete="name"
          required
          aria-required
          maxLength={MAXLENGTH.name}
        />
        {error("name")}
      </div>

      <div>
        {label("email")}
        <input
          {...field("email")}
          type="email"
          autoComplete="email"
          required
          aria-required
          maxLength={MAXLENGTH.email}
        />
        {error("email")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("company", true)}
          <input
            {...field("company")}
            type="text"
            autoComplete="organization"
            maxLength={MAXLENGTH.company}
          />
          {error("company")}
        </div>
        <div>
          {label("service", true)}
          <select {...field("service")}>
            <option value="">{t("servicePlaceholder")}</option>
            {services.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {error("service")}
        </div>
      </div>

      <div>
        {label("message")}
        <textarea
          {...field("message")}
          rows={6}
          required
          aria-required
          maxLength={MAXLENGTH.message}
          className={cx(CONTROL_CLASS, "resize-y")}
        />
        {error("message")}
      </div>

      {errors.form && (
        <p role="alert" className="text-danger text-sm">
          {t(`errors.${errors.form}`)}
        </p>
      )}

      <div>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
