import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { ProjectGallery } from "@/components/project-gallery";
import { Reveal } from "@/components/reveal";
import { ContactCTA } from "@/components/contact-cta";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Seleção não encontrada" };
  return { title: `${project.title}${project.demo ? " — coleção ilustrativa" : ""}`, description: project.description, ...(project.demo ? { robots: { index: false, follow: false } } : {}), alternates: { canonical: `/projetos/${project.slug}` }, openGraph: { title: `${project.title} | We Do Arch`, description: project.description, images: [{ url: project.photos[0].src, alt: `${project.demo ? "Referência ilustrativa: " : ""}${project.photos[0].alt}` }] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return <><section className="container detail-intro"><Link className="back-link" href="/projetos"><ArrowLeft size={16} /> Todas as seleções</Link><div className="detail-title-row"><div><span className="eyebrow">{project.category}{project.location && ` · ${project.location}`}</span><h1>{project.title}</h1></div><p>{project.subtitle}</p></div>{project.demo && <p className="demo-note"><span className="note-dot" /> Coleção ilustrativa · Não representa projeto ou execução da We Do Arch.</p>}</section><div className="detail-cover"><Image src={project.photos[0].src} alt={project.photos[0].alt} fill priority sizes="100vw" />{project.demo && <span className="photo-label">Imagem ilustrativa · Unsplash</span>}</div><section className="container section detail-story"><Reveal className="detail-story-grid"><div><span className="eyebrow">O conceito da seleção</span><h2>{project.concept}</h2></div><div><p>{project.description}</p>{project.status && <p>Status: {project.status}</p>}<div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link className="text-link" href="/contato">Vamos pensar o seu espaço? <ArrowUpRight size={17} /></Link></div></Reveal></section><section className="container detail-gallery" aria-label="Fotografias da seleção"><div className="gallery-heading"><span className="eyebrow">Um olhar mais de perto</span><span>Clique para explorar</span></div><ProjectGallery photos={project.photos} title={project.title} /><div className="photo-credits">{project.demo && <p>Fotografias ilustrativas de banco de imagens. Os ambientes não são apresentados como um único projeto.</p>}<details><summary>Créditos das fotografias</summary><ul>{project.photos.map((photo, i) => <li key={photo.src}><a href={photo.source} target="_blank" rel="noopener noreferrer">{i + 1}. {photo.credit} ↗</a></li>)}</ul></details></div></section><nav className="container project-pagination" aria-label="Navegação entre seleções"><Link href={`/projetos/${previous.slug}`}><span><ArrowLeft size={16} /> Anterior</span><h2>{previous.title}</h2></Link><Link href={`/projetos/${next.slug}`}><span>Próxima <ArrowRight size={16} /></span><h2>{next.title}</h2></Link></nav><ContactCTA /></>;
}
