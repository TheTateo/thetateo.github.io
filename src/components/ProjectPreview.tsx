import type { Project } from "../types";

const formatProjectDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
};

type Rarity = { label: string; className: string };

const NEUTRAL_RARITY: Rarity = {
  label: "PROJET",
  className: "preview-rarity preview-rarity-neutral",
};

/**
 * La rareté n'existe pas en base : elle se lit dans la couleur déjà portée par
 * le projet (Project.color). Couleur inconnue = libellé neutre.
 */
const RARITY_BY_COLOR: Record<string, Rarity> = {
  "#4f3663": { label: "LÉGENDAIRE", className: "preview-rarity" },
  "#567e9d": { label: "RARE", className: "preview-rarity preview-rarity-rare" },
  "#cdad36": { label: "EXOTIQUE", className: "preview-rarity preview-rarity-exotic" },
};

function getRarity(color: string): Rarity {
  return RARITY_BY_COLOR[color.trim().toLowerCase()] ?? NEUTRAL_RARITY;
}

type ProjectPreviewProps = {
  project: Project;
  onClose: () => void;
};

/**
 * Aperçu du projet sélectionné : il occupe la colonne de droite de la section
 * et reste collé sous le header pendant qu'on parcourt la liste.
 */
export default function ProjectPreview({ project, onClose }: ProjectPreviewProps) {
  const rarity = getRarity(project.color);

  const rows: Array<{ label: string; value: string }> = [];

  if (project.contributorCount) {
    rows.push({
      label: "CONTRIBUTEURS",
      value: `${project.contributorCount} personne${project.contributorCount > 1 ? "s" : ""}`,
    });
  }

  if (project.startDate || project.endDate) {
    rows.push({
      label: "PÉRIODE",
      value: `${project.startDate ? formatProjectDate(project.startDate) : ""}${
        project.startDate && project.endDate ? " — " : ""
      }${project.endDate ? formatProjectDate(project.endDate) : ""}`,
    });
  }

  return (
    <article
      key={project.id}
      className="project-preview-inner"
      aria-label={`Aperçu du projet ${project.title}`}
    >
      <div className="project-preview-head">
        <p className="data-label">APERÇU</p>
        <p className={rarity.className}>{rarity.label}</p>
        <button
          type="button"
          className="project-preview-close"
          onClick={onClose}
          aria-label="Fermer l'aperçu"
        >
          <span />
          <span />
        </button>
      </div>

      <h3 className="project-preview-title">{project.title}</h3>

      {project.technologies.length > 0 && (
        <p className="data-label project-preview-tech">
          {project.technologies.join(" · ")}
        </p>
      )}

      {project.image && (
        <img
          className="project-preview-visual"
          src={project.image}
          alt={`Visuel du projet ${project.title}`}
        />
      )}

      {rows.length > 0 && (
        <dl className="project-preview-rows">
          {rows.map((row) => (
            <div key={row.label} className="project-preview-row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.description && (
        <p className="project-preview-description">{project.description}</p>
      )}
    </article>
  );
}
