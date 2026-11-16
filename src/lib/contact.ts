export const projectTypes = ["Arquitetura", "Interiores", "Arquitetura e interiores", "Quero conversar"] as const;
export type ContactInput = { name: string; email: string; projectType: string; message: string; consent: boolean; website?: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export function validateContact(input: unknown): { data?: ContactInput; errors: ContactErrors } {
  if (!input || typeof input !== "object") return { errors: { name: "Preencha seu nome." } };
  const value = input as Record<string, unknown>;
  const data: ContactInput = {
    name: typeof value.name === "string" ? value.name.trim() : "",
    email: typeof value.email === "string" ? value.email.trim() : "",
    projectType: typeof value.projectType === "string" ? value.projectType.trim() : "",
    message: typeof value.message === "string" ? value.message.trim() : "",
    consent: value.consent === true,
    website: typeof value.website === "string" ? value.website : "",
  };
  const errors: ContactErrors = {};
  if (data.name.length < 2 || data.name.length > 100 || /[\r\n]/.test(data.name)) errors.name = "Informe seu nome, entre 2 e 100 caracteres.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254) errors.email = "Informe um e-mail válido.";
  if (!(projectTypes as readonly string[]).includes(data.projectType)) errors.projectType = "Selecione o tipo de projeto.";
  if (data.message.length < 20 || data.message.length > 4000) errors.message = "Conte um pouco mais: use entre 20 e 4.000 caracteres.";
  if (!data.consent) errors.consent = "É necessário concordar com a política de privacidade para enviar.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

export function isContactEnabled() {
  return process.env.CONTACT_FORM_ENABLED === "true" && !!process.env.RESEND_API_KEY && !!process.env.CONTACT_FROM && !!process.env.CONTACT_TO;
}
