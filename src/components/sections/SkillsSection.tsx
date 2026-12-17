import { useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import BackLink from "../BackLink";
import SectionIndex from "../SectionIndex";
import { Mark } from "../Icons";
import { useSkills } from "../../context/SkillsContext";
import { formatIndex } from "../../lib/utils";

const UNCATEGORIZED = "Sans catégorie";

/** Pictogramme d'inventaire : un glyphe générique par famille d'outil,
    pour que la grille ne soit pas qu'une suite de cadres vides. */
function toolGlyph(name: string): ReactNode {
  const key = name.toLowerCase();

  if (/(git|github|gitlab|bitbucket)/.test(key)) {
    return (
      <>
        <circle cx="7" cy="6" r="2.2" />
        <circle cx="7" cy="18" r="2.2" />
        <circle cx="17" cy="9" r="2.2" />
        <path d="M7 8.2v7.6M9.2 6.4c3.2 0 5.6.8 5.8 2.4" />
      </>
    );
  }

  if (/(blender|maya|zbrush|3ds|unity|unreal|3d)/.test(key)) {
    return (
      <>
        <path d="M12 3.4 19.4 7.6v8.8L12 20.6 4.6 16.4V7.6z" />
        <path d="M4.6 7.6 12 11.8l7.4-4.2M12 11.8v8.8" />
        <path d="M8.3 5.5 15.7 9.7v8.6" opacity=".55" />
      </>
    );
  }

  if (/(tiled|gimp|krita|paint|inkscape|sprite|2d|photo)/.test(key)) {
    return (
      <>
        <rect x="3.4" y="5" width="17.2" height="14" rx="1.4" />
        <path d="m4.4 16.4 4.6-4.6 3.4 3.4 3-3 4.2 4.2" />
        <circle cx="9" cy="9.4" r="1.3" />
      </>
    );
  }

  if (/(figma|xd|design|illustrator|canva)/.test(key)) {
    return (
      <>
        <path d="M4 20h4l10-10-4-4L4 16z" />
        <path d="m14 6 4 4" />
      </>
    );
  }

  if (/(docker|kubernetes|container|podman)/.test(key)) {
    return (
      <>
        <path d="M12 3.2 19.6 7.6v8.8L12 20.8 4.4 16.4V7.6z" />
        <path d="M4.4 7.6 12 12l7.6-4.4M12 12v8.8" />
      </>
    );
  }

  if (/(kali|burp|wireshark|nmap|security|sécurité|cyber)/.test(key)) {
    return (
      <>
        <path d="M12 3 19 6v5.6c0 4.1-2.9 7.2-7 9.4-4.1-2.2-7-5.3-7-9.4V6z" />
        <path d="m9 12 2.2 2.2L15.4 10" />
      </>
    );
  }

  if (/(notion|obsidian|docs|office|word|excel|notes)/.test(key)) {
    return (
      <>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M9.5 10h5M9.5 13.5h5M9.5 17h3" />
      </>
    );
  }

  if (/(linux|bash|shell|terminal|powershell|wsl)/.test(key)) {
    return (
      <>
        <rect x="3" y="4.5" width="18" height="15" rx="1.6" />
        <path d="m7.5 10.5 2.4 2-2.4 2M13 14.5h3.5" />
      </>
    );
  }

  if (/(vscode|vs code|code|idea|studio|editor)/.test(key)) {
    return (
      <>
        <path d="M9 7.5 4.5 12 9 16.5M15 7.5 19.5 12 15 16.5" />
        <path d="M13 5.5 11 18.5" />
      </>
    );
  }

  return (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.2" />
      <path d="M12 3.5v3.5M12 17v3.5M3.5 12H7M17 12h3.5" />
    </>
  );
}


/** Six emplacements de contact fixes sur le radar. */
const CONTACTS = [
  "contact-one",
  "contact-two",
  "contact-three",
  "contact-four",
  "contact-five",
  "contact-six",
];

export default function SkillsSection() {
  const { skills, tools, aiNames } = useSkills();
  const visibleSkills = skills.filter((skill) => skill.name.trim() !== "");

  const groups = Array.from(
    new Set(visibleSkills.map((skill) => skill.category.trim() || UNCATEGORIZED)),
  ).map((category) => ({
    category,
    items: visibleSkills.filter(
      (skill) => (skill.category.trim() || UNCATEGORIZED) === category,
    ),
  }));

  const [activeAI, setActiveAI] = useState<string | null>(null);
  const { pathname } = useLocation();
  // Sur l'accueil, la section suit une autre section : pas besoin de la marge
  // haute prévue pour la page /competences, qui décolle le titre du header fixe.
  const isStandalone = pathname !== "/";

  return (
    <section
      id="competences"
      data-scroll-reveal
      className={`relative isolate w-full overflow-hidden px-5 pb-28 md:px-10 md:pb-40 2xl:px-[clamp(4rem,7vw,9rem)] ${
        isStandalone ? "pt-36 md:pt-48" : "pt-24 md:pt-32"
      }`}
    >
      <BackLink to="/#competences" label="RETOUR À L'ACCUEIL" />

      <SectionIndex label="05 / COMPÉTENCES" />

      <div className="skills-head">
        <header>
          <p className="eyebrow">MON ARSENAL DE</p>
          <h2 className="section-title mt-4">COMPÉTENCES.</h2>
          <p className="body-copy mt-6 max-w-xl">
            Ce que je sais faire aujourd'hui, classé par domaine : chaque
            compétence listée a été utilisée en cours, en stage ou sur un projet.
          </p>
        </header>

        <div className="skill-radar">
          <div className="radar-ring ring-one" aria-hidden="true" />
          <div className="radar-ring ring-two" aria-hidden="true" />
          <div className="radar-ring ring-three" aria-hidden="true" />
          <div className="radar-sweep" aria-hidden="true" />

          {aiNames.map((aiName, index) => (
            <button
              key={`${aiName}-${index}`}
              type="button"
              className={`radar-contact ${CONTACTS[index] ?? ""}`}
              aria-label={`Afficher ${aiName}`}
              onMouseEnter={() => setActiveAI(aiName)}
              onMouseLeave={() => setActiveAI(null)}
              onFocus={() => setActiveAI(aiName)}
              onBlur={() => setActiveAI(null)}
            />
          ))}

          {activeAI ? (
            <div className="radar-contact-label" aria-live="polite">
              IA DÉTECTÉE <span>{activeAI}</span>
            </div>
          ) : (
            <div className="radar-alert">HOSTILITÉ DÉTECTÉE</div>
          )}

          <Mark />
        </div>
      </div>

      {groups.length > 0 ? (
        <div className="skill-bands">
          {groups.map((group, index) => (
            <section key={group.category} className="skill-band">
              <div className="skill-band-id">
                <span className="skill-band-index">{formatIndex(index)}</span>
                <h3 className="skill-band-name">{group.category}</h3>
              </div>

              <ul className="skill-band-chips">
                {group.items.map((skill) => (
                  <li key={skill.id} className="skill-chip">
                    {skill.name}
                  </li>
                ))}
              </ul>

              <span className="skill-band-count">
                {String(group.items.length).padStart(2, "0")} COMPÉTENCE
                {group.items.length > 1 ? "S" : ""}
              </span>
            </section>
          ))}
        </div>
      ) : (
        <p className="mt-12 text-sm text-white/50">
          Les compétences seront affichées ici.
        </p>
      )}

      {tools.length > 0 && (
        <div className="skill-tools">
          <div className="skill-tools-head">
            <span>LOGICIELS UTILISÉS</span>
            <span>{String(tools.length).padStart(2, "0")} OUTILS</span>
          </div>

          <ul className="skill-tool-grid">
            {tools.map((tool, index) => (
              <li key={tool} className="skill-tool">
                <span className="skill-tool-top">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="skill-tool-glyph"
                  >
                    {toolGlyph(tool)}
                  </svg>
                  <span className="skill-tool-index">{formatIndex(index)}</span>
                </span>
                <span className="skill-tool-name">{tool}</span>
                <span className="skill-tool-bar" aria-hidden="true" />
              </li>
            ))}

            {/* Emplacements libres : la rangée garde son rythme quand la base
                ne contient que deux ou trois logiciels. */}
            {Array.from({
              length: tools.length < 6 ? Math.min(6 - tools.length, 3) : 0,
            }).map((_, index) => (
              <li
                key={`empty-${index}`}
                className="skill-tool is-empty"
                aria-hidden="true"
              />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
