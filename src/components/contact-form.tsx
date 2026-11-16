"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { projectTypes, validateContact, type ContactErrors } from "@/lib/contact";
import { Button } from "@/components/ui/button";

export function ContactForm({ enabled, initialType = "" }: { enabled: boolean; initialType?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const statusMessage = useRef<HTMLParagraphElement>(null);
  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "sending") return;
    const fields = new FormData(event.currentTarget);
    const input = Object.fromEntries(fields.entries());
    const result = validateContact({ ...input, consent: fields.get("consent") === "on" });
    setErrors(result.errors);
    if (!result.data) {
      const first = Object.keys(result.errors)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result.data), signal: AbortSignal.timeout(18_000) });
      const payload = await response.json();
      if (!response.ok) { setErrors(payload.errors || {}); throw new Error(payload.error || "Não foi possível confirmar o envio."); }
      setStatus("success");
      setMessage(payload.message);
      form.current?.reset();
    } catch (error) { setStatus("error"); setMessage(error instanceof Error && error.name !== "TimeoutError" ? error.message : "Não foi possível confirmar o envio. Entre em contato pelo WhatsApp."); }
    requestAnimationFrame(() => statusMessage.current?.focus());
  }
  const fieldError = (name: keyof ContactErrors) => errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>;
  return <div className="contact-form-wrap"><span className="eyebrow">Conte sobre o seu projeto</span><h2>Comece por <em>uma ideia.</em></h2>{!enabled && <p className="form-unavailable" id="form-status">O atendimento por formulário ainda não está disponível. Fale com a gente pelo WhatsApp, Instagram ou e-mail ao lado.</p>}<form ref={form} noValidate onSubmit={submit} aria-describedby={!enabled ? "form-status" : undefined}>
    <fieldset disabled={!enabled || status === "sending"}>
      <legend className="sr-only">Seus dados e sua ideia de projeto</legend>
      <div className="form-row"><div className="form-field"><label htmlFor="name">Seu nome <span aria-hidden="true">*</span></label><input id="name" name="name" autoComplete="name" placeholder="Como podemos chamar você?" maxLength={100} required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />{fieldError("name")}</div><div className="form-field"><label htmlFor="email">E-mail <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" maxLength={254} required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />{fieldError("email")}</div></div>
      <div className="form-field"><label htmlFor="projectType">O que você tem em mente? <span aria-hidden="true">*</span></label><select id="projectType" name="projectType" required defaultValue={(projectTypes as readonly string[]).includes(initialType) ? initialType : ""} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "projectType-error" : undefined}><option value="" disabled>Selecione o tipo de projeto</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select>{fieldError("projectType")}</div>
      <div className="form-field"><label htmlFor="message">Sua ideia <span aria-hidden="true">*</span></label><textarea id="message" name="message" placeholder="Conte um pouco sobre o espaço e o que você imagina para ele…" minLength={20} maxLength={4000} rows={4} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : "message-hint"} /><span className="field-hint" id="message-hint">Entre 20 e 4.000 caracteres. Evite informações sensíveis.</span>{fieldError("message")}</div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="website">Deixe este campo vazio</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="consent-label"><input type="checkbox" name="consent" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} /><span>Li a <Link href="/privacidade">política de privacidade</Link> e concordo com o uso dos meus dados para responder a este contato.</span></label>{fieldError("consent")}
      <Button type="submit">{status === "sending" ? <><Loader2 size={17} className="spinner" /> Enviando…</> : <>Enviar mensagem <ArrowUpRight size={17} /></>}</Button>
    </fieldset>
    {message && <p className={`form-response ${status}`} ref={statusMessage} tabIndex={-1} role={status === "error" ? "alert" : "status"}>{status === "success" && <Check size={19} />}{message}</p>}
  </form></div>;
}
