import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { projects } from "@/content/projects";
import { journey, testimonials } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { ContactCTA } from "@/components/contact-cta";
import { FounderPortrait } from "@/components/founder-portrait";
import { HeroShowcase } from "@/components/hero-showcase";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-content">
        <span className="eyebrow hero-eyebrow">Arquitetura & interiores · Natal, RN</span>
        <h1 id="hero-title">O espaço de viver<br /><em>do seu jeito.</em></h1>
        <p>Seu cotidiano, suas escolhas, sua história.<br />Um olhar sensível para criar espaços que fazem sentido para você.</p>
        <div className="hero-links"><Button asChild><Link href="/projetos">Explore os projetos <ArrowUpRight size={18} /></Link></Button><Link href="/contato" className="text-link">Inicie seu projeto <ArrowUpRight size={16} /></Link></div>
        <a className="hero-discover" href="#introducao"><span>Conheça a We Do Arch</span><ArrowDown size={16} /></a>
      </div>
      <HeroShowcase />
    </section>

    <section id="introducao" className="container section intro-section">
      <div className="intro-grid">
        <Reveal><span className="eyebrow">A essência do nosso olhar</span><h2>Projetar é entender<br /><em>como você vive.</em></h2></Reveal>
        <Reveal className="intro-copy" delay={0.12}><p>Um lugar ganha sentido quando reflete quem vive nele.</p><p>Em Natal, a We Do Arch aproxima arquitetura e interiores com atenção às pessoas, à funcionalidade e aos detalhes que tornam um espaço seu.</p><Link href="/estudio" className="text-link">Conheça o estúdio <ArrowUpRight size={17} /></Link></Reveal>
      </div>
    </section>

    <section className="container section featured-section">
      <Reveal><SectionHeading label="Espaços & atmosferas" aside={<Link href="/projetos" className="text-link">Veja a coleção completa <ArrowUpRight size={17} /></Link>}>Luz, matéria e<br /><em>novas possibilidades.</em></SectionHeading><p className="demo-note"><span className="note-dot" /> Seleção ilustrativa para apresentação. Os ambientes não são projetos da We Do Arch.</p></Reveal>
      <div className="featured-grid">{projects.filter((project) => project.featured).map((project, index) => <Reveal key={project.slug} delay={index * 0.12}><ProjectCard project={project} /></Reveal>)}</div>
    </section>

    <section className="studio-band container">
      <Reveal className="studio-portrait-reveal"><FounderPortrait /></Reveal>
      <Reveal className="studio-band-copy" delay={0.12}><span className="eyebrow">Pessoas por trás dos espaços</span><h2>Antes do desenho,<br /><em>a conexão.</em></h2><p>Antes de escolher materiais e traçar caminhos, queremos entender a sua maneira de viver.</p><p>Nosso olhar para arquitetura e interiores parte dessa proximidade: conhecer a vida para pensar o espaço.</p><Link href="/estudio" className="text-link">Conheça quem está por trás <ArrowUpRight size={18} /></Link></Reveal>
    </section>

    <section id="nosso-olhar" className="container section services-section">
      <Reveal><SectionHeading label="O que podemos criar juntos" aside={<p>Do espaço ao detalhe,<br />um olhar para o todo.</p>}>Diferentes escalas.<br /><em>A mesma atenção.</em></SectionHeading></Reveal>
      <Services />
    </section>

    <section className="journey-section"><div className="container">
      <Reveal><SectionHeading label="A experiência We Do Arch" aside={<p>Uma jornada construída<br />em conjunto, desde o início.</p>}>Da primeira conversa<br /><em>ao seu lugar no mundo.</em></SectionHeading></Reveal>
      <ol className="journey-list">{journey.map((step, index) => <li key={step.title}><Reveal delay={index * 0.1}><div className="journey-index" aria-hidden="true"><Plus size={16} strokeWidth={1} /></div><h3>{step.title}</h3><p>{step.text}</p></Reveal></li>)}</ol>
    </div></section>
    <Testimonials items={testimonials} />
    <ContactCTA />
  </>;
}
