import { useLocation } from "react-router-dom";

/**
 * Flash de « transmat » au changement de page.
 * La couche est remontée à chaque route (clé = pathname) pour rejouer l'animation.
 */
export default function PageTransmat() {
  const { pathname } = useLocation();

  return <div key={pathname} className="transmat-overlay" aria-hidden="true" />;
}
