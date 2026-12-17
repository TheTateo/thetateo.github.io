import SectionIndex from "../SectionIndex";

/** Trois attentes de joueur : chacune porte sa couleur d'élément. */
const expectations = [
  {
    title: "SYSTÈMES",
    text: "Des règles lisibles, qui récompensent la compréhension plutôt que le temps passé.",
    modifier: "gaming-entry-arc",
  },
  {
    title: "INTERFACE",
    text: "Une information dense, rangée, jamais décorative pour elle-même.",
    modifier: "gaming-entry-void",
  },
  {
    title: "SON",
    text: "Une ambiance qui porte l'exploration sans jamais couvrir l'essentiel.",
    modifier: "gaming-entry-strand",
  },
];

const inheritedTraits = [
  "PALETTE SOMBRE",
  "SYMBOLES DE CLASSE",
  "FICHE DE PERSONNAGE",
  "HEXAGONES ET CIRCUIT",
];

export default function GamingSection() {
  return (
    <section
      id="jeux"
      data-scroll-reveal
      className="relative w-full overflow-hidden scroll-mt-24 px-5 pb-28 pt-4 md:scroll-mt-28 md:px-10 md:pb-36 md:pt-8 2xl:px-[clamp(4rem,7vw,9rem)]"
    >
      <SectionIndex label="03 / LOISIRS — JEU VIDÉO" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
        <div>
          <p className="eyebrow">CE QUI M&apos;OCCUPE LE SOIR</p>
          <h2 className="section-title mt-5">LE JEU VIDÉO.</h2>

          <p className="body-copy mt-8">
            Le jeu vidéo est mon loisir principal, celui qui occupe la plupart
            de mes soirées. Ce qui m&apos;y attire n&apos;est pas seulement
            l&apos;histoire : c&apos;est le système derrière, la façon dont les
            règles, l&apos;interface et le son travaillent ensemble pour donner
            envie de continuer.
          </p>
          <p className="body-copy mt-5">
            Ce site lui doit beaucoup. Sa direction artistique vient de
            l&apos;un de mes jeux préférés, Destiny 2 : la palette sombre, les
            symboles de classe en filigrane, et l&apos;idée de présenter un
            profil comme une fiche de personnage — archives, statut, parcours.
          </p>

          <p className="mt-8 max-w-[52ch] border-l border-legendary-text/40 pl-5 text-sm leading-7 text-white/50">
            Je n&apos;ai pas cherché à copier l&apos;interface du jeu : juste à
            retrouver sa manière de rendre l&apos;information lisible, un peu
            solennelle, et de donner envie d&apos;explorer.
          </p>
        </div>

        <div className="self-center gaming-entries">
          <p className="data-label">CE QUE JE CHERCHE DANS UN JEU</p>

          <div className="mt-6">
            {expectations.map((expectation) => (
              <div
                key={expectation.title}
                className={`gaming-entry ${expectation.modifier}`}
              >
                <span className="gaming-entry-tick" aria-hidden="true" />
                <div>
                  <p className="gaming-entry-title">{expectation.title}</p>
                  <p className="gaming-entry-text">{expectation.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gaming-panel">
        <p className="data-label">CE QUE CE SITE LUI DOIT</p>
        <ul className="gaming-chips">
          {inheritedTraits.map((trait) => (
            <li key={trait} className="gaming-chip">
              {trait}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
