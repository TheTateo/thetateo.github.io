import { useState } from "react";
import { useLocation } from "react-router-dom";
import BackLink from "../BackLink";
import SectionIndex from "../SectionIndex";
import { Mark } from "../Icons";
import { useSkills } from "../../context/SkillsContext";
import { formatIndex } from "../../lib/utils";
import { toolLogo } from "../../lib/tool-logos";

const UNCATEGORIZED = "Sans catégorie";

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
                  {toolLogo(tool) ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="skill-tool-glyph"
                    >
                      <path d={toolLogo(tool) as string} />
                    </svg>
                  ) : null}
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
