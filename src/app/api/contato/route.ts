import { NextResponse } from "next/server";
import { isContactEnabled, validateContact } from "@/lib/contact";
import { sendContact } from "@/lib/send-contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isContactEnabled()) return NextResponse.json({ error: "O formulário está indisponível. Entre em contato pelos canais oficiais." }, { status: 503 });
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return NextResponse.json({ error: "Origem não permitida." }, { status: 403 });
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "Formato não aceito." }, { status: 415 });
  // Leitura limitada também para transferências sem Content-Length.
  let raw = "";
  try {
    if (!request.body) throw new Error("Empty body");
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24_000) { await reader.cancel(); return NextResponse.json({ error: "Mensagem muito longa." }, { status: 413 }); }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch { return NextResponse.json({ error: "Não foi possível ler a mensagem." }, { status: 400 }); }
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: "Mensagem inválida." }, { status: 400 }); }
  const { data, errors } = validateContact(body);
  if (!data) return NextResponse.json({ error: "Revise os campos indicados.", errors }, { status: 422 });
  if (data.website) return NextResponse.json({ error: "Não foi possível enviar. Utilize os canais oficiais." }, { status: 422 });
  try {
    if (!await sendContact(data)) return NextResponse.json({ error: "O serviço não confirmou o envio. Tente novamente ou fale conosco pelo WhatsApp." }, { status: 502 });
    return NextResponse.json({ message: "Sua mensagem foi aceita pelo serviço de e-mail. Obrigada pelo contato!" });
  } catch { return NextResponse.json({ error: "Não foi possível confirmar o envio. Você pode falar conosco pelo WhatsApp." }, { status: 502 }); }
}
