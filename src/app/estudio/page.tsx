import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/effects/reveal";
import { Services } from "@/components/sections/services";
import { FounderPortrait } from "@/components/sections/founder-portrait";
import { ScrollWords } from "@/components/effects/scroll-words";

export const metadata: Metadata = { title: "O estúdio", description: "Conheça a We Do Arch, escritório de arquitetura e interiores em Natal/RN. Um olhar sensível para o espaço e para quem vive nele.", alternates: { canonical: "/estudio" } };

export default function StudioPage() {
  return <><section className="container page-intro"><Reveal><span className="eyebrow">We Do Arch · Natal, RN</span><h1>Arquitetura feita<br /><em>de perto.</em></h1><p className="page-intro-copy">Acreditamos nos encontros. Entre as pessoas, entre as ideias<br className="desktop-break" /> e entre o espaço que existe e aquele que pode existir.</p></Reveal></section><section className="container studio-profile"><FounderPortrait priority sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 800px) 280px, (max-width: 1100px) 330px, 400px" /><Reveal className="studio-profile-copy"><span className="eyebrow">As pessoas por trás do olhar</span><h2>Escutar.<br />Imaginar.<br /><em>Criar juntas.</em></h2><p>A We Do Arch atua com arquitetura residencial e interiores em Natal, Rio Grande do Norte.</p><p>Nosso ponto de partida é a relação entre as pessoas e os lugares que habitam. Um olhar para a estética que caminha junto com as necessidades do cotidiano.</p><a href={site.instagram} className="text-link" target="_blank" rel="noopener noreferrer">Acompanhe o escritório no Instagram ↗</a><p className="photo-source">Fotografia fornecida pela We Do Arch.</p></Reveal></section><section className="studio-manifesto grain"><div className="container"><span className="eyebrow">Uma ideia para o morar</span><ScrollWords lines={[{ text: "Que cada espaço tenha" }, { text: "um pouco de quem o vive." }, { text: "E tudo o que faz sentido.", em: true }]} /><span className="manifesto-signature">ESPAÇO, PESSOAS E POSSIBILIDADES</span></div></section><section className="container section"><Reveal><div className="section-heading"><div><span className="eyebrow">Do primeiro traço ao detalhe</span><h2>Um olhar <em>integrado.</em></h2></div><p className="section-aside">Arquitetura e interiores{" "}<br />em uma mesma conversa.</p></div><Services /></Reveal></section><ContactCTA /></>;
}
