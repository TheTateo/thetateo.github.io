type SectionIndexProps = {
  /** Libellé affiché à gauche, par exemple « 01 / IDENTITÉ ». */
  label: string;
};

/**
 * Bandeau d'index de section : libellé à gauche, liseré balayé par une lumière
 * à l'entrée en vue. Rien d'autre : pas de statut décoratif.
 */
export default function SectionIndex({ label }: SectionIndexProps) {
  return (
    <div className="section-index">
      <span className="section-index-label">{label}</span>
      <span className="section-index-scan" aria-hidden="true" />
    </div>
  );
}
