import type { ContactInput } from "./contact";

// Função isolada para validar falhas sem enviar mensagens reais durante testes.
export async function sendContact(data: ContactInput, transport: typeof fetch = fetch): Promise<boolean> {
  const response = await transport("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(12_000),
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM,
      to: [process.env.CONTACT_TO],
      reply_to: data.email,
      subject: `Novo contato pelo site — ${data.projectType}`,
      text: `Nome: ${data.name}\nE-mail: ${data.email}\nTipo: ${data.projectType}\n\n${data.message}\n\nConcordância com a política de privacidade registrada no envio.`,
    }),
  });
  if (!response.ok) return false;
  const result: unknown = await response.json();
  return typeof result === "object" && result !== null && "id" in result && typeof result.id === "string" && result.id.length > 0;
}
