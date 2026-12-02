import type { ContactErrors } from "@/modules/contact/application";

export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

/** Estado que devuelve la Server Action y consume el formulario. */
export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; errors: ContactErrors; values: ContactFormValues };

export type ContactAction = (
  previous: ContactFormState,
  formData: FormData,
) => Promise<ContactFormState>;
