import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { site } from "@/content/site";
import { Brand } from "@/components/layout/brand";
import { ReplayIntro } from "@/components/layout/replay-intro";
import { BackToTop } from "@/components/layout/back-to-top";

export function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div><Brand footer /><p>Espaços para viver.<br />Histórias para pertencer.</p><ReplayIntro /></div>
        <div className="footer-column"><span className="eyebrow">Explore</span><Link href="/projetos">Projetos</Link><Link href="/estudio">O estúdio</Link><Link href="/contato">Contato</Link></div>
        <div className="footer-column"><span className="eyebrow">Encontre a gente</span><a href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} /> Instagram <ArrowUpRight size={16} /></a><a href={site.links} target="_blank" rel="noopener noreferrer">Canais oficiais <ArrowUpRight size={16} /></a><span>Natal, Rio Grande do Norte</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} We Do Arch</span><Link href="/privacidade">Privacidade</Link><span>Feito para acolher.</span><BackToTop /></div>
      {site.demonstration && <p className="demo-footer">Edição de apresentação · Títulos e textos das coleções aguardam revisão.</p>}
    </div>
  </footer>;
}
