import { useEffect, useState } from "react";

/**
 * Mode spectre : rendu inversé façon vision du Spectre.
 * Basculé par le bouton du footer (`spectre:toggle`), quitté par Échap.
 */
export default function SpectreMode() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const toggle = () => setActive((current) => !current);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(false);
    };

    window.addEventListener("spectre:toggle", toggle);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("spectre:toggle", toggle);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("spectre-mode", active);
    return () => document.body.classList.remove("spectre-mode");
  }, [active]);

  return (
    <>
      <div className="spectre-layer" aria-hidden="true" />
      <div className="spectre-scan" aria-hidden="true" />
      {active && (
        <p className="spectre-badge" role="status">
          MODE SPECTRE — ÉCHAP POUR QUITTER
        </p>
      )}
    </>
  );
}
