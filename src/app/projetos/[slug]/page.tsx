import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects, type Project } from "@/content/projects";
import { isPortrait } from "@/content/media";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { GalleryTrigger } from "@/components/projects/gallery-trigger";
import { Reveal } from "@/components/effects/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Seleção não encontrada" };
  return { title: `${project.title}${project.demo ? " — coleção ilustrativa" : ""}`, description: project.description, ...(project.demo ? { robots: { index: false, follow: false } } : {}), alternates: { canonical: `/projetos/${project.slug}` }, openGraph: { title: `${project.title} | We Do Arch`, description: project.description, images: [{ url: project.photos[0].source, alt: `${project.demo ? "Referência ilustrativa: " : ""}${project.photos[0].alt}` }] } };
}

// Capas verticais viram um tríptico sem recorte; capas horizontais ocupam a faixa larga.
function coverPhotos(project: Project) {
  const portraits = project.photos.filter(isPortrait);
  return isPortrait(project.photos[0]) && portraits.length > 1 ? portraits.slice(0, 3) : [project.photos[0]];
}

function PaginationLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const photo = project.photos[0];
  return <Link href={`/projetos/${project.slug}`} className={`pagination-link pagination-link--${direction}`} data-cursor={direction === "next" ? "Próxima" : "Anterior"}>
    <span className="pagination-thumb"><Image src={photo.src} alt="" fill sizes="120px" quality={75} placeholder="blur" blurDataURL={photo.blurDataURL} style={{ objectPosition: photo.position }} /></span>
    <span className="pagination-text">
      <span className="pagination-label">{direction === "previous" ? <><ArrowLeft size={16} /> Anterior</> : <>Próxima <ArrowRight size={16} /></>}</span>
      <h2>{project.title}</h2>
    </span>
  </Link>;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const cover = coverPhotos(project);
  const split = cover.length > 1;
  // Quando a capa já mostra todas as fotos, a grade repetida é omitida; a capa abre a galeria.
  const coverShowsAll = cover.length === project.photos.length;
  return <>
    <section className="container detail-intro"><div className="detail-title-row"><div><span className="eyebrow">{project.category}{project.location && ` · ${project.location}`}</span><h1>{project.title}</h1></div><p>{project.subtitle}</p></div><p className="demo-note"><span className="note-dot" /> Coleção de ambientes · As imagens não indicam um único projeto. Título e textos em revisão.</p></section>
    <ViewTransition name={`project-cover-${project.slug}`} share="morph" default="none">
      <div className={`detail-cover${split ? " detail-cover--split" : ""}`} style={{ "--cover-count": cover.length } as CSSProperties}>
        {cover.map((photo, i) => <GalleryTrigger className="detail-cover-cell" key={photo.src} index={project.photos.indexOf(photo)} label={`Ampliar foto ${project.photos.indexOf(photo) + 1}: ${photo.alt}`}>
          <Image src={photo.src} alt={photo.alt} fill preload={i === 0} quality={90} placeholder="blur" blurDataURL={photo.blurDataURL} sizes={split ? `(max-width: 600px) 78vw, (max-width: 800px) calc((100vw - 24px) / ${cover.length}), min(calc((100vw - 48px) / ${cover.length}), ${Math.round(1440 / cover.length)}px)` : "(max-width: 800px) calc(100vw - 24px), min(calc(100vw - 48px), 1440px)"} style={{ objectPosition: photo.position }} />
        </GalleryTrigger>)}
        {project.demo && <span className="photo-label">Imagem ilustrativa · Unsplash</span>}
      </div>
    </ViewTransition>
    <section className="container section detail-story"><Reveal className="detail-story-grid"><div><span className="eyebrow">O conceito da seleção</span><h2>{project.concept}</h2></div><div><p>{project.description}</p>{project.status && <p>Status: {project.status}</p>}<div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link className="text-link" href="/contato">Vamos pensar o seu espaço? <ArrowUpRight size={17} /></Link></div></Reveal></section>
    <section className="container detail-gallery" aria-label="Fotografias da seleção">{!coverShowsAll && <div className="gallery-heading"><span className="eyebrow">Um olhar mais de perto</span><span>{project.photos.length} fotografias · clique para ampliar</span></div>}<ProjectGallery photos={project.photos} title={project.title} grid={!coverShowsAll} /><div className="photo-credits">{project.demo && <p>Fotografias ilustrativas de banco de imagens. Os ambientes não são apresentados como um único projeto.</p>}<details><summary>Créditos das fotografias</summary><ul>{project.photos.map((photo, i) => <li key={photo.src}><a href={photo.source} target="_blank" rel="noopener noreferrer">{i + 1}. {photo.credit} ↗</a></li>)}</ul></details></div></section>
    <nav className="container project-pagination" aria-label="Navegação entre seleções"><PaginationLink project={previous} direction="previous" /><PaginationLink project={next} direction="next" /></nav>
    <ContactCTA />
  </>;
}
