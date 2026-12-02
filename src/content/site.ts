import { hd, type MediaPhoto } from "./media";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  || (process.env.NODE_ENV === "production" ? "https://wedoarch.netlify.app" : "http://localhost:3000");

if (process.env.NODE_ENV === "production") {
  const url = new URL(siteUrl);
  const hostname = url.hostname.replace(/\.$/, "");
  const local = ["localhost", "0.0.0.0", "[::1]"].includes(hostname)
    || hostname.startsWith("127.") || hostname.endsWith(".localhost");
  if (url.protocol !== "https:" || local) {
    throw new Error("NEXT_PUBLIC_SITE_URL deve ser uma URL pública HTTPS em produção.");
  }
}

export const site = {
  name: "WE DO ARCH",
  descriptor: "Arquitetura e interiores",
  city: "Natal, Rio Grande do Norte",
  url: siteUrl,
  description: "Arquitetura e interiores em Natal/RN. Espaços pensados para acolher a vida, com equilíbrio entre estética, funcionalidade e identidade.",
  instagram: "https://www.instagram.com/we.do.arch/",
  links: "https://bio.site/wedoarch",
  // Verificados em bio.site/wedoarch -> linktr.ee/we.do.arch em 13/11/2026.
  // O número do briefing (84 99922-8644) diverge do canal oficial e não é utilizado.
  whatsapp: { number: "5584994583940", display: "(84) 99458-3940", verified: true },
  email: { address: "wedoarchi@gmail.com", verified: true },
  // Edição editorial provisória: mantém a indexação bloqueada até revisão dos textos.
  demonstration: true,
  foundersPhoto: hd("socias") as MediaPhoto | null,
  logo: "/images/marca-referencia.png",
};

export const contactHref = site.whatsapp.verified
  ? `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent("Olá! Gostaria de conversar sobre um projeto com a We Do Arch.")}`
  : site.instagram;

export const services = [
  { title: "Arquitetura", description: "A relação entre espaço, luz e cotidiano. Uma arquitetura que parte de quem vai viver nela.", detail: "Residências · Espaços para viver", icon: "architecture", preview: hd("residencial-fachada-diurna") },
  { title: "Interiores", description: "Texturas, proporções e escolhas que se encontram para dar identidade e sentido a cada ambiente.", detail: "Ambientes · Materialidade · Identidade", icon: "interiors", preview: hd("interiores-jantar") },
];

export const journey = [
  { title: "Uma primeira conversa", text: "Conte o que você imagina, onde deseja chegar e como o espaço faz parte da sua vida." },
  { title: "Um olhar para você", text: "Necessidades, referências e prioridades ajudam a dar direção à conversa sobre o projeto." },
  { title: "Uma proposta com clareza", text: "Escopo, etapas, prazos e condições são definidos em conjunto, antes de começar." },
  { title: "Ideias que ganham espaço", text: "O desenvolvimento e as entregas seguem o escopo acordado na proposta. Cada etapa aproxima a ideia do seu lugar." },
];

export type Testimonial = { id: string; name: string; quote: string; project?: string; authorized: boolean };
export const testimonials: Testimonial[] = [];
