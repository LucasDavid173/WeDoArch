"use client";

import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { categories, type Project } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/effects/reveal";

const filterKey = "__wdaProjectCategory";
const filterEvent = "wda:project-filter-change";
const ease = [0.16, 1, 0.3, 1] as const;
function currentCategory(): string {
  const value = window.history.state?.[filterKey];
  return categories.some((category) => category === value) ? value : "Todos";
}
function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(filterEvent, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(filterEvent, listener);
  };
}
function selectCategory(category: string) {
  window.history.replaceState({ ...window.history.state, [filterKey]: category }, "");
  window.dispatchEvent(new Event(filterEvent));
}

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const selected = useSyncExternalStore(subscribe, currentCategory, () => "Todos");
  const available = categories.filter((category) => category === "Todos" || projects.some((project) => project.category === category));
  const filtered = projects.filter((project) => selected === "Todos" || project.category === selected);
  // Movimento reduzido: o motion mantém apenas as transições de opacidade.
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease }}>
    <div className="portfolio-toolbar"><LayoutGroup id="project-filters"><div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">{available.map((category) => <button key={category} aria-pressed={selected === category} onClick={() => selectCategory(category)}>
      {selected === category && <motion.span layoutId="filter-pill" className="filter-pill" aria-hidden="true" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
      <span className="filter-label">{category}</span><span className="filter-count">{category === "Todos" ? projects.length : projects.filter((p) => p.category === category).length}</span>
    </button>)}</div></LayoutGroup><p className="result-count" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "seleção" : "seleções"}</p></div>
    <motion.div className="portfolio-grid" layout>
      <AnimatePresence initial={false} mode="popLayout">
        {filtered.map((project, index) => <motion.div key={project.slug} layout initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}>
          <Reveal delay={(index % 2) * 0.1}><ProjectCard project={project} /></Reveal>
        </motion.div>)}
      </AnimatePresence>
    </motion.div>
  </MotionConfig>;
}
