import SectionIndex from "../components/SectionIndex";
import { useTimeline } from "../context/TimelineContext";
import type { TimelineEntry } from "../types";

/** Les stages sont nommés « STAGE … » : c'est la seule hiérarchie disponible. */
const isInternship = (entry: TimelineEntry) => /^stage/i.test(entry.title.trim());

/** Objectifs et alternance visée : affichés en or, avec un nœud cerclé. */
const isGoal = (entry: TimelineEntry) => /objectif|alternance/i.test(entry.title);

type Step = {
  main: TimelineEntry;
  internships: TimelineEntry[];
};

/**
 * Les entrées arrivent à plat depuis Supabase. On regroupe : une étape
 * principale, puis les stages qui la suivent. Un stage en tête de liste reste
 * une étape principale, sinon son contenu serait perdu.
 */
function groupSteps(entries: TimelineEntry[]): Step[] {
  return entries.reduce<Step[]>((steps, entry) => {
    if (isInternship(entry) && steps.length > 0) {
      steps[steps.length - 1].internships.push(entry);
      return steps;
    }

    steps.push({ main: entry, internships: [] });
    return steps;
  }, []);
}

export default function Timeline() {
  const { entries } = useTimeline();
  const steps = groupSteps(entries);

  return (
    <section className="relative min-h-screen w-full overflow-hidden px-4 pb-28 pt-28 sm:px-6 sm:pt-36 md:px-10 md:pb-40 md:pt-48 2xl:px-[clamp(4rem,7vw,9rem)]">
      <SectionIndex label="PARCOURS / FORMATION & EXPÉRIENCES" />

      <header className="mt-12 max-w-3xl">
        <p className="eyebrow">LES ÉTAPES QUI M'ONT CONSTRUIT</p>
        <h1 className="section-title mt-4">MON PARCOURS.</h1>
        <p className="body-copy mt-6">
          Formations, expériences et moments importants : voici les étapes de
          mon parcours.
        </p>
      </header>

      {entries.length === 0 ? (
        <p className="mt-16 text-sm text-white/50">
          Le parcours sera bientôt renseigné.
        </p>
      ) : (
        <ol className="relative mt-14 w-full pl-7 sm:mt-16 md:mt-24 md:pl-12">
          {steps.map(({ main, internships }) => (
            <li
              key={main.id}
              className={`timeline-entry relative pb-12 last:pb-0 md:pb-16${
                isGoal(main) ? " timeline-entry-goal" : ""
              }`}
            >
              <span className="timeline-node" aria-hidden="true" />

              <p className="timeline-period">{main.period}</p>

              <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-y-2 lg:grid-cols-[minmax(0,1fr)_minmax(10rem,13rem)_minmax(8rem,9rem)] lg:gap-y-0">
                <h2 className="min-w-0 font-display break-words text-[clamp(1.75rem,3.2vw,3rem)] leading-tight md:col-span-2 md:row-start-1 lg:col-span-1 lg:col-start-1">
                  {main.title}
                </h2>

                {main.organization && (
                  <p className="text-[clamp(1rem,1.4vw,1.25rem)] font-semibold text-white/65 md:col-start-1 md:row-start-2 md:mt-2 lg:mt-8">
                    {main.organization}
                  </p>
                )}

                {main.diploma && (
                  <aside className="min-w-0 border-l border-white/15 py-1 pl-4 md:col-start-1 md:row-start-3 md:pl-5 lg:col-start-2 lg:row-start-1">
                    <p className="data-label">DIPLÔME</p>
                    <p className="mt-1 font-display break-words text-[clamp(1rem,1.6vw,1.5rem)] leading-snug text-white/85">
                      {main.diploma}
                    </p>
                  </aside>
                )}

                {main.location && (
                  <aside className="min-w-0 border-l border-white/15 py-1 pl-4 md:col-start-2 md:row-start-3 md:pl-5 lg:col-start-3 lg:row-start-1">
                    <p className="data-label">LIEU</p>
                    <p className="mt-1 break-words text-[clamp(.875rem,1.2vw,1.125rem)] leading-snug text-white/55">
                      {main.location}
                    </p>
                  </aside>
                )}
              </div>

              {main.description && (
                <p className="body-copy mt-4 break-words text-[15px] leading-7">
                  {main.description}
                </p>
              )}

              {internships.length > 0 && (
                <div className="timeline-subs">
                  <p className="timeline-caption pl-[2.5rem]">
                    STAGES PENDANT LE CURSUS
                  </p>

                  <ol className="timeline-subs-list">
                    {internships.map((internship) => (
                      <li key={internship.id} className="timeline-sub">
                        <span className="timeline-node timeline-node-sub" aria-hidden="true" />

                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                          <h3 className="timeline-sub-title">{internship.title}</h3>
                          <span className="timeline-sub-tag">EXPÉRIENCE</span>
                        </div>

                        <p className="timeline-sub-meta">
                          {[internship.period, internship.organization, internship.location]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>

                        {internship.description && (
                          <p className="timeline-sub-meta">{internship.description}</p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
