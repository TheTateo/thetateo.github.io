import { siteConfig } from "../data/site";

/**
 * Bandeau recruteur du hero : quatre cellules à lire dans l'ordre
 * recherche → spécialité → base → dossier. Les libellés portent la couleur,
 * les valeurs restent en blanc cassé pour rester lisibles.
 */
export default function RecruiterBand() {
  return (
    <div className="recruiter-band">
      <dl className="recruiter-grid">
        <div className="recruiter-cell">
          <dt className="recruiter-label recruiter-label-accent">RECHERCHE</dt>
          <dd className="recruiter-value">Alternance dès janv. 2027</dd>
        </div>

        <div className="recruiter-cell">
          <dt className="recruiter-label">SPÉCIALITÉ</dt>
          <dd className="recruiter-value">Cybersécurité · IA · Développement fullstack</dd>
        </div>

        <div className="recruiter-cell">
          <dt className="recruiter-label">BASÉ À</dt>
          <dd className="recruiter-value">Strasbourg · France</dd>
        </div>

        <div className="recruiter-cell">
          <dt className="recruiter-label recruiter-label-legendary">DOSSIER</dt>
          <dd className="recruiter-value">
            <a className="recruiter-link" href={siteConfig.cvUrl} download>
              CV
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
