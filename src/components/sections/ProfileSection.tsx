import { Link } from "react-router-dom";
import { Arrow } from "../Icons";
import { siteConfig } from "../../data/site";
import CountUp from "../CountUp";
import photo from "../../assets/photo.png";

export default function ProfileSection() {
  return (
    <section
      id="profil"
      data-scroll-reveal
      className="relative w-full overflow-hidden px-5 pb-28 pt-36 md:px-10 md:pb-40 md:pt-48 2xl:px-[clamp(4rem,7vw,9rem)]"
    >
      <div
        className="profile-symbol-mask absolute inset-y-[-8%] right-[-12%] w-[86%] bg-acid opacity-[0.055]"
        aria-hidden="true"
      />

      <div className="section-index">01 / IDENTITÉ</div>

      <div className="mt-12 grid gap-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <div className="relative">
          <div className="portrait-frame">
            <div className="portrait-placeholder relative">
              <img
                src={photo}
                alt={`Portrait de ${siteConfig.firstName}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
              <span className="absolute bottom-5 left-5 z-10">
                ARCHIVE PERSONNELLE
              </span>
            </div>
          </div>

          <div className="level-badge absolute -bottom-7 -right-3 border border-white/15 bg-ink p-4 md:right-8">
            <div
              className="font-display text-3xl tabular-nums text-acid"
              aria-label="Niveau 40"
            >
              LVL. <CountUp to={40} duration={1100} />
            </div>
            <div className="data-label">ETUDIANT EPITECH</div>
            <div className="level-xp" aria-hidden="true">
              <span className="level-xp-fill" />
            </div>
          </div>
        </div>

        <div className="self-center">
          <p className="eyebrow">À PROPOS DU JOUEUR</p>
          <h2 className="section-title mt-5">
            CRÉER, C&apos;EST
            <br />
            EXPLORER.
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
            Je m&apos;appelle Tateo, étudiant à Epitech Strasbourg après un BTS
            CIEL option informatique et réseaux. Je cherche une alternance en
            cybersécurité à partir de janvier 2027, avec un intérêt marqué pour
            le développement, l&apos;IA et le cloud.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/55">
            Deux stages m&apos;ont donné de la pratique : l&apos;analyse de logs
            dans un centre opérationnel de sécurité à Rennes, puis le
            développement en Python d&apos;un outil de détection sur images IRM
            chez Fujimune.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <a
              href={siteConfig.cvUrl}
              download
              className="text-link inline-flex items-center gap-4"
            >
              TÉLÉCHARGER MON CV <Arrow diagonal />
            </a>
            <Link
              to="/competences"
              className="text-link inline-flex items-center gap-4"
            >
              VOIR MES COMPÉTENCES <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
