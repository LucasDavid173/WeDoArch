import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { Magnetic } from "@/components/effects/magnetic";

export function ContactCTA() {
  return <section className="contact-cta grain"><div className="container"><Reveal><span className="eyebrow">Todo projeto começa com uma conversa</span><div className="contact-cta-row"><h2>Vamos dar forma<br />ao seu <em>próximo capítulo.</em></h2>
    <Magnetic className="circle-cta-magnet">
      <Link href="/contato" className="circle-cta" aria-label="Inicie seu projeto — entre em contato">
        <svg className="circle-cta-ring" viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="circle-cta-path" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
          <text><textPath href="#circle-cta-path" textLength="292" lengthAdjust="spacing">Inicie seu projeto · Inicie seu projeto · </textPath></text>
        </svg>
        <span className="circle-cta-core"><ArrowUpRight strokeWidth={1} /></span>
      </Link>
    </Magnetic>
  </div><div className="contact-cta-bottom"><span>O seu jeito de viver é o nosso ponto de partida.</span><span>Natal · RN</span></div></Reveal></div></section>;
}
