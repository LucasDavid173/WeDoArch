import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectFilters } from "@/components/projects/project-filters";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/effects/reveal";

export const metadata: Metadata = { title: "Projetos e atmosferas", description: "Explore arquitetura e interiores em uma galeria de atmosferas. Coleções de ambientes com imagens fornecidas pela We Do Arch, organizadas por categoria.", alternates: { canonical: "/projetos" } };

export default function ProjectsPage() {
  return <><section className="container page-intro portfolio-intro"><Reveal><span className="eyebrow">Arquitetura · Interiores · Possibilidades</span><div className="page-title-row"><h1>Um olhar.<br /><em>Muitas formas de viver.</em></h1><p>Uma pausa para observar a luz,{" "}<br />sentir as texturas e imaginar{" "}<br />novas maneiras de habitar.</p></div><div className="collection-note"><span className="eyebrow">Coleção de apresentação</span><p>Imagens fornecidas pela We Do Arch, reunidas por categoria. As coleções não indicam que todos os ambientes pertencem ao mesmo projeto. Conheça o trabalho do escritório no <a href="https://www.instagram.com/we.do.arch/" target="_blank" rel="noopener noreferrer">Instagram oficial ↗</a>.</p></div></Reveal></section><section className="container portfolio-section" aria-label="Galeria de projetos e referências"><ProjectFilters projects={projects} /></section><ContactCTA /></>;
}
