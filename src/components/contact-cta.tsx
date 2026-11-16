import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

export function ContactCTA() {
  return <section className="contact-cta"><div className="container"><Reveal><span className="eyebrow">Todo projeto começa com uma conversa</span><div className="contact-cta-row"><h2>Vamos dar forma<br />ao seu <em>próximo capítulo.</em></h2><Link href="/contato" className="circle-cta" aria-label="Inicie seu projeto — entre em contato"><ArrowUpRight strokeWidth={0.8} /><span>Inicie seu projeto</span></Link></div><div className="contact-cta-bottom"><span>O seu jeito de viver é o nosso ponto de partida.</span><span>Natal · RN</span></div></Reveal></div></section>;
}
