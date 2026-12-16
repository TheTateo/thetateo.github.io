import { Link, useLocation } from "react-router-dom";

type BackLinkProps = {
  /** Destination, avec ancre : « /#projets ». */
  to: string;
  label?: string;
};

/**
 * Retour vers une section de la page d'accueil.
 * Ne s'affiche que sur les pages intérieures, jamais sur l'accueil.
 */
export default function BackLink({ to, label = "RETOUR À L'ACCUEIL" }: BackLinkProps) {
  const { pathname } = useLocation();

  if (pathname === "/") return null;

  return (
    <Link to={to} className="back-link">
      <span className="back-link-arrow" aria-hidden="true" />
      {label}
    </Link>
  );
}
