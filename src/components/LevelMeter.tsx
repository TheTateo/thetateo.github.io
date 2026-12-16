import { useEffect, useRef, useState } from "react";

type LevelMeterProps = {
  /** Niveau de départ. */
  from?: number;
  /** Niveau maximum à atteindre. */
  to: number;
  /** Pause minimale entre deux coups d'EXP, en millisecondes. */
  pauseMin?: number;
  /** Pause maximale entre deux coups d'EXP, en millisecondes. */
  pauseMax?: number;
};

/** Un coup d'EXP, découpé en paliers : un palier par barre à remplir. */
type Gain = {
  start: number;
  end: number;
  steps: Array<{ level: number; from: number; to: number }>;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

/** Découpe un gain de `bars` barres en remplissages successifs, niveau par niveau. */
function splitIntoSteps(level: number, xp: number, bars: number, maxLevel: number) {
  const steps: Array<{ level: number; from: number; to: number }> = [];
  let currentLevel = level;
  let currentXp = xp;
  let remaining = bars;

  while (remaining > 0.0001) {
    const capacity = 1 - currentXp;

    if (remaining >= capacity) {
      steps.push({ level: currentLevel, from: currentXp, to: 1 });
      remaining -= capacity;
      currentXp = 0;

      if (currentLevel < maxLevel) currentLevel += 1;
      if (currentLevel >= maxLevel) {
        // Dernière barre : elle doit finir pleine.
        steps.push({ level: maxLevel, from: 0, to: 1 });
        return steps;
      }
    } else {
      steps.push({ level: currentLevel, from: currentXp, to: currentXp + remaining });
      remaining = 0;
    }
  }

  return steps;
}

/**
 * Construit la liste des coups d'EXP : des paquets irréguliers de plusieurs
 * barres, séparés par des pauses pendant lesquelles plus rien ne bouge.
 */
function buildGains(from: number, to: number, pauseMin: number, pauseMax: number): Gain[] {
  const gains: Gain[] = [];
  let level = from;
  let xp = 0;
  let clock = 0;

  while (level < to || xp < 1) {
    clock += randomBetween(pauseMin, pauseMax);

    // Coup irrégulier : de 1,5 à 2,7 barres d'EXP d'un seul tenant.
    const bars = randomBetween(1.2, 2.2);
    const steps = splitIntoSteps(level, xp, bars, to);
    const last = steps[steps.length - 1];

    const duration = Math.max(110, steps.length * 75);
    gains.push({ start: clock, end: clock + duration, steps });

    clock += duration;
    level = last.level;
    xp = last.to;

    if (level >= to && xp >= 1) break;
  }

  return gains;
}

function readState(gains: Gain[], elapsed: number, from: number) {
  if (!gains.length) return { level: from, xp: 0 };

  const first = gains[0];
  if (elapsed < first.start) return { level: from, xp: 0 };

  for (const gain of gains) {
    if (elapsed < gain.start) {
      const previous = gain.steps[0];
      return { level: previous.level, xp: previous.from };
    }

    if (elapsed < gain.end) {
      const progress = (elapsed - gain.start) / (gain.end - gain.start);
      const position = Math.min(progress * gain.steps.length, gain.steps.length - 0.0001);
      const index = Math.floor(position);
      const inner = easeOut(position - index);
      const step = gain.steps[index];
      return { level: step.level, xp: step.from + (step.to - step.from) * inner };
    }

    const done = gain.steps[gain.steps.length - 1];
    if (elapsed >= gain.end && gain === gains[gains.length - 1]) {
      return { level: done.level, xp: done.to };
    }
  }

  const last = gains[gains.length - 1].steps.at(-1)!;
  return { level: last.level, xp: last.to };
}

/**
 * Niveau + barre d'EXP : l'EXP tombe par gros paquets irréguliers, séparés par
 * de vraies pauses. Chaque barre pleine fait gagner un niveau, et la barre du
 * niveau maximum se termine pleine.
 */
export default function LevelMeter({
  from = 1,
  to,
  pauseMin = 140,
  pauseMax = 240,
}: LevelMeterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState(() =>
    prefersReducedMotion() ? { level: to, xp: 1 } : { level: from, xp: 0 },
  );

  useEffect(() => {
    if (prefersReducedMotion() || to <= from) {
      setState({ level: to, xp: 1 });
      return;
    }

    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let startedAt = 0;
    const gains = buildGains(from, to, pauseMin, pauseMax);
    const total = gains[gains.length - 1].end;

    const step = (now: number) => {
      if (!startedAt) startedAt = now;
      const elapsed = now - startedAt;
      setState(readState(gains, elapsed, from));
      if (elapsed < total) frame = window.requestAnimationFrame(step);
      else setState({ level: to, xp: 1 });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = window.requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [from, to, pauseMin, pauseMax]);

  return (
    <div ref={ref} role="img" aria-label={`Niveau ${to}`}>
      <div className="font-display text-3xl tabular-nums text-acid" aria-hidden="true">
        LVL. {state.level}
      </div>
      <div className="level-xp" aria-hidden="true">
        <span
          className="level-xp-fill"
          style={{ transform: `scaleX(${state.xp.toFixed(4)})` }}
        />
      </div>
    </div>
  );
}
