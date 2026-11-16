"use client";

import { useState } from "react";
import { categories, type Project } from "@/content/projects";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<string>("Todos");
  const available = categories.filter((category) => category === "Todos" || projects.some((project) => project.category === category));
  const filtered = projects.filter((project) => selected === "Todos" || project.category === selected);
  return <>
    <div className="portfolio-toolbar"><div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">{available.map((category) => <button key={category} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}<span>{category === "Todos" ? projects.length : projects.filter((p) => p.category === category).length}</span></button>)}</div><p className="result-count" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "seleção" : "seleções"}</p></div>
    <div className="portfolio-grid" key={selected}>{filtered.map((project, index) => <Reveal key={project.slug} delay={(index % 2) * 0.1}><ProjectCard project={project} /></Reveal>)}</div>
  </>;
}
