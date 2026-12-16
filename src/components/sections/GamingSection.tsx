import SectionIndex from "../SectionIndex";

export default function GamingSection() {
  return (
    <section
      id="jeux"
      data-scroll-reveal
      className="relative w-full overflow-hidden scroll-mt-24 px-5 pb-28 pt-4 md:scroll-mt-28 md:px-10 md:pb-36 md:pt-8 2xl:px-[clamp(4rem,7vw,9rem)]"
    >
      <SectionIndex label="LOISIRS / JEU VIDÉO" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <div>
          <p className="eyebrow">CE QUI M&apos;OCCUPE LE SOIR</p>
          <h2 className="section-title mt-5">
            LE JEU
            <br />
            VIDÉO<span className="text-acid">.</span>
          </h2>
        </div>

        <div className="self-center">
          <p className="max-w-2xl text-base leading-8 text-white/55 md:text-lg">
            Le jeu vidéo est mon loisir principal, celui qui occupe la plupart
            de mes soirées. Ce qui m&apos;y attire n&apos;est pas seulement
            l&apos;histoire : c&apos;est le système derrière, la façon dont les
            règles, l&apos;interface et le son travaillent ensemble pour donner
            envie de continuer.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/55">
            Ce site lui doit beaucoup. Sa direction artistique vient de
            l&apos;un de mes jeux préférés, Destiny 2 : la palette sombre, les
            symboles de classe en filigrane, le Voyageur derrière le titre
            d&apos;accueil, et l&apos;idée de présenter un profil comme une
            fiche de personnage — niveau, statut, archives.
          </p>

          <p className="mt-8 max-w-2xl border-l border-acid/40 pl-5 text-sm leading-7 text-white/40">
            Je n&apos;ai pas cherché à copier l&apos;interface du jeu : juste à
            retrouver sa manière de rendre l&apos;information lisible, un peu
            solennelle, et de donner envie d&apos;explorer.
          </p>
        </div>
      </div>
    </section>
  );
}
