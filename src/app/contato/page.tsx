import type { Metadata } from "next";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { site, contactHref } from "@/content/site";
import { ContactForm } from "@/components/sections/contact-form";
import { isContactEnabled } from "@/lib/contact";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Vamos conversar", description: "Converse com a We Do Arch sobre seu projeto de arquitetura ou interiores em Natal/RN. Encontre nossos canais oficiais de atendimento.", alternates: { canonical: "/contato" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const type = (await searchParams).tipo;
  return <><section className="container page-intro contact-intro"><span className="eyebrow">O próximo espaço começa aqui</span><h1>O que você<br /><em>sonha em viver?</em></h1><p className="page-intro-copy">Uma casa, um ambiente, uma nova possibilidade.<br />Vamos conversar sobre o que faz sentido para você.</p></section><section className="container contact-layout"><div className="contact-channels"><span className="eyebrow">Vamos nos conectar</span><p className="contact-lead">Toda boa ideia merece<br />uma primeira conversa.</p>{site.whatsapp.verified && <a className="contact-channel" href={contactHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={23} strokeWidth={1.2} /><div><span>WhatsApp</span><p>{site.whatsapp.display}</p></div><ArrowUpRight size={19} /></a>}{site.email.verified && <a className="contact-channel" href={`mailto:${site.email.address}`}><Mail size={23} strokeWidth={1.2} /><div><span>E-mail</span><p>{site.email.address}</p></div><ArrowUpRight size={19} /></a>}<a className="contact-channel" href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={23} strokeWidth={1.2} /><div><span>Instagram</span><p>@we.do.arch</p></div><ArrowUpRight size={19} /></a><div className="contact-location"><span className="eyebrow">De Natal, para o seu espaço</span><p>Natal, Rio Grande do Norte · Brasil</p></div></div><ContactForm enabled={isContactEnabled()} initialType={type} /></section><section className="contact-closing grain"><span className="eyebrow">We Do Arch</span><p>O primeiro traço é <em>uma conversa.</em></p></section></>;
}
