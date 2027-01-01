import { Link } from "react-router-dom";
import SectionIndex from "../SectionIndex";
import { Arrow } from "../Icons";
import { siteConfig } from "../../data/site";
import photo from "../../assets/photo-1408.webp";
import photoSmall from "../../assets/photo-704.webp";

export default function ProfileSection() {
  return (
    <section
      id="profil"
      data-scroll-reveal
      className="relative w-full overflow-hidden px-5 pb-28 pt-28 md:px-10 md:pb-40 md:pt-36 2xl:px-[clamp(4rem,7vw,9rem)]"
    >
      <div
        className="profile-symbol-mask absolute inset-y-[-8%] right-[-12%] w-[86%]"
        aria-hidden="true"
      />

      <SectionIndex label="02 / IDENTITÉ" />

      <div className="mt-12 grid gap-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <div className="relative">
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <img
                src={photo}
                srcSet={`${photoSmall} 704w, ${photo} 1408w`}
                sizes="(min-width: 1024px) 34vw, 92vw"
                alt={`Portrait de ${siteConfig.firstName}`}
                width={1408}
                height={1117}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
              <div className="portrait-plates">
                <span className="portrait-plate">ARCHIVE PERSONNELLE</span>
              </div>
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

          <p className="body-copy mt-8">
            Je m&apos;appelle Tateo, étudiant à Epitech Strasbourg après un BTS
            CIEL option informatique et réseaux. Je cherche une alternance en
            cybersécurité à partir de janvier 2027, avec un intérêt marqué pour
            le développement, l&apos;IA et le cloud.
          </p>
          <p className="body-copy mt-5">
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
