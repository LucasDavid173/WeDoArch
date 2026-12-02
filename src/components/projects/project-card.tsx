import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

const sizes = "(max-width: 600px) calc(100vw - 40px), (max-width: 1400px) calc((100vw - 104px) / 2), 604px";

export function ProjectCard({ project }: { project: Project }) {
  const [cover, second] = project.photos;
  return <article className="project-card">
    <Link href={`/projetos/${project.slug}`} className="project-card-link" data-cursor="Ver" aria-label={`Explorar ${project.title}${project.demo ? " — demonstração" : ""}`}>
      {/* A capa se transforma na capa da página da coleção durante a navegação. */}
      <ViewTransition name={`project-cover-${project.slug}`} share="morph" default="none">
        <div className="project-card-image media-reveal">
          <div className="media-reveal-inner">
            <Image src={cover.src} alt={cover.alt} fill quality={90} sizes={sizes} placeholder="blur" blurDataURL={cover.blurDataURL} style={{ objectPosition: cover.position }} />
            {second && <Image src={second.src} alt="" aria-hidden="true" fill quality={90} sizes={sizes} className="project-card-alt" style={{ objectPosition: second.position }} />}
          </div>
          {project.demo && <span className="photo-label">Imagem ilustrativa</span>}
          <span className="project-card-count">{project.photos.length} {project.photos.length === 1 ? "foto" : "fotos"}</span>
          <span className="project-image-arrow"><ArrowUpRight size={24} strokeWidth={1} /></span>
        </div>
      </ViewTransition>
      <div className="project-card-info">
        <div><span className="eyebrow">{project.category}{project.location && ` · ${project.location}`}</span><h3>{project.title}</h3></div>
        <p className="project-card-subtitle">{project.subtitle}</p>
      </div>
    </Link>
  </article>;
}
