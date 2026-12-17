import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { formatIndex } from "../lib/utils";
import type { Project } from "../types";
import ProjectPreview from "./ProjectPreview";

type ProjectsShowcaseProps = {
  projects: Project[];
  /** Rendu sous la liste des projets : il reste à sa place quand la fiche
      s'ouvre, au lieu d'être poussé vers le bas par la colonne de droite. */
  action?: ReactNode;
};

/**
 * Au repos, les projets occupent toute la largeur. Dès qu'on en sélectionne
 * un, la liste se resserre à gauche et l'aperçu s'ouvre dans une colonne de
 * droite : on garde la liste sous les yeux pendant qu'on lit la fiche.
 */
export default function ProjectsShowcase({ projects, action }: ProjectsShowcaseProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const selected = projects.find((project) => project.id === selectedId) ?? null;

  // Sous 1024 px la colonne de droite passe sous la liste : on y amène la vue.
  useEffect(() => {
    if (!selected) return;
    if (window.innerWidth >= 1024) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    previewRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "nearest",
    });
  }, [selected]);

  // Échap referme l'aperçu, comme la croix.
  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  if (projects.length === 0) {
    return (
      <p className="mt-16 text-sm text-white/50">
        Aucun projet pour le moment.
      </p>
    );
  }

  return (
    <div className={`projects-split${selected ? " projects-split-open" : ""}`}>
      <div className="projects-list">
        {projects.map((project, index) => {
          const isOpen = selected?.id === project.id;

          return (
            <button
              key={project.id}
              type="button"
              className="project"
              data-active={isOpen ? "true" : undefined}
              aria-expanded={isOpen}
              aria-controls={isOpen ? "project-preview" : undefined}
              onClick={() =>
                setSelectedId((current) =>
                  current === project.id ? null : project.id,
                )
              }
              style={{ "--project-color": project.color } as CSSProperties}
            >
              <span className="project-index">{formatIndex(index)}</span>

              <span>
                <span className="project-name block">{project.title}</span>
                {project.technologies.length > 0 && (
                  <span className="project-tech">
                    {project.technologies.join(" · ")}
                  </span>
                )}
              </span>

              <span className="project-chevron" aria-hidden="true" />
              <span className="project-sweep" aria-hidden="true" />
            </button>
          );
        })}

        {action && <div className="projects-action">{action}</div>}
      </div>

      <div className="projects-preview" ref={previewRef}>
        {selected && (
          <div id="project-preview" aria-live="polite">
            <ProjectPreview
              project={selected}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
