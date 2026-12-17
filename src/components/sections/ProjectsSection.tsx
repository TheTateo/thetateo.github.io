import { Link } from "react-router-dom";
import { Arrow } from "../Icons";
import ProjectsShowcase from "../ProjectsShowcase";
import BackLink from "../BackLink";
import SectionIndex from "../SectionIndex";
import { useProjects } from "../../context/ProjectsContext";

const FEATURED_COUNT = 3;

type ProjectsSectionProps = {
  featuredOnly?: boolean;
};

export default function ProjectsSection({ featuredOnly = false }: ProjectsSectionProps) {
  const { projects } = useProjects();
  const displayedProjects = featuredOnly
    ? projects.slice(0, FEATURED_COUNT)
    : projects;

  return (
    <section
      id="projets"
      data-scroll-reveal
      className="relative isolate py-28 md:py-40"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="projects-symbol-mask absolute inset-y-[-8%] right-[-12%] w-[86%]"
        />
      </div>

      <div className="relative z-10 w-full px-5 md:px-10 2xl:px-[clamp(4rem,7vw,9rem)]">
        <BackLink to="/#projets" label="RETOUR À L'ACCUEIL" />

        <SectionIndex label="04 / PROJETS" />

        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="section-title">PROJETS.</h2>
          <p className="max-w-sm text-sm leading-6 text-white/50">
            Une sélection de projets scolaires et personnels
          </p>
        </div>

        <ProjectsShowcase
          projects={displayedProjects}
          action={
            featuredOnly ? (
              <Link to="/projets" className="text-link inline-flex items-center gap-4">
                VOIR TOUS LES PROJETS <Arrow />
              </Link>
            ) : null
          }
        />
      </div>
    </section>
  );
}
