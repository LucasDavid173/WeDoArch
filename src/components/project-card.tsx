import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <Link href={`/projetos/${project.slug}`} className="project-card-link" aria-label={`Explorar ${project.title}${project.demo ? " — demonstração" : ""}`}>
      <div className="project-card-image">
        <Image src={project.photos[0].src} alt={project.photos[0].alt} fill quality={90} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1400px) calc((100vw - 104px) / 2), 596px" />
        {project.demo && <span className="photo-label">Imagem ilustrativa</span>}
        <span className="project-image-arrow"><ArrowUpRight size={24} strokeWidth={1} /></span>
      </div>
      <div className="project-card-info"><div><span className="eyebrow">{project.category}{project.location && ` · ${project.location}`}</span><h3>{project.title}</h3></div></div>
    </Link>
  </article>;
}
