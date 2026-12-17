import { useCertifications } from "../../context/CertificationsContext";
import SectionIndex from "../SectionIndex";

export default function CertificationsSection() {
  const { certifications } = useCertifications();

  return (
    <section
      id="certifications"
      data-scroll-reveal
      className="relative isolate w-full overflow-hidden px-5 pb-28 pt-20 md:px-10 md:pb-40 md:pt-28 2xl:px-[clamp(4rem,7vw,9rem)]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div
          className="certifications-symbol-mask absolute inset-y-[-8%] right-[-12%] w-[86%]"
        />
      </div>

      <div className="relative z-10">
        <SectionIndex label="06 / DISTINCTIONS" />

        <header className="mt-10 max-w-3xl">
          <p className="eyebrow">APPRENDRE, PROGRESSER, VALIDER</p>
          <h2 className="section-title mt-4">
            BADGES ET<br />CERTIFICATIONS<span className="text-legendary-text">.</span>
          </h2>
        </header>

        {certifications.length === 0 ? (
          <p className="mt-12 text-sm text-white/50">
            Les certifications et badges obtenus seront affichés ici.
          </p>
        ) : (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <article
                key={certification.id}
                className="cert-card flex h-full flex-col border border-white/10 bg-[#0a0d12] p-6 hover:border-legendary-text/40 hover:bg-[#0e1219] md:p-7"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="border border-legendary-text/35 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-legendary-text">
                    {certification.type === "badge" ? "BADGE" : "CERTIFICATION"}
                  </span>
                  {certification.date && (
                    <span className="text-xs tracking-[0.12em] text-white/50">
                      {certification.date}
                    </span>
                  )}
                </div>

                {certification.image && (
                  <div className="mb-6 flex h-36 items-center justify-center overflow-hidden border border-white/10 bg-black/20 p-4">
                    <img src={certification.image} alt={certification.title} loading="lazy" className="h-full w-full object-contain" />
                  </div>
                )}

                <h3 className="font-display text-2xl leading-tight uppercase">
                  {certification.title}
                </h3>
                {certification.issuer && (
                  <p className="mt-2 text-sm font-semibold text-white/60">
                    {certification.issuer}
                  </p>
                )}
                {certification.description && (
                  <p className="mt-4 flex-1 text-sm leading-7 text-white/50">
                    {certification.description}
                  </p>
                )}
                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 border-b border-legendary-text/40 pb-1 text-xs font-bold tracking-[0.14em] text-legendary-text transition hover:border-legendary-text hover:text-white"
                  >
                    JUSTIFICATIF
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {certification.documentUrl && (
                  <a
                    href={certification.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 border-b border-legendary-text/40 pb-1 text-xs font-bold tracking-[0.14em] text-legendary-text transition hover:border-legendary-text hover:text-white"
                  >
                    PDF
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
