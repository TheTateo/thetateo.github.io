import { useEffect, useRef, useState } from "react";

type LevelMeterProps = {
  /** Niveau de départ. */
  from?: number;
  /** Niveau maximum à atteindre. */
  to: number;
  /** Durée totale de la montée, en millisecondes. */
  duration?: number;
};

type Segment = {
  duration: number;
  /** Points de passage [progression 0-1 du segment, remplissage 0-1 de la barre]. */
  keyframes: Array<[number, number]>;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

/** Profils de remplissage : irréguliers à dessein (sauts, paliers, envolées). */
const FILL_PATTERNS: Array<Array<[number, number]>> = [
  [[0, 0], [1, 1]],
  [[0, 0], [0.55, 0.4], [1, 1]],
  [[0, 0], [0.3, 0.66], [0.78, 0.74], [1, 1]],
  [[0, 0], [0.68, 0.22], [1, 1]],
  [[0, 0], [0.2, 0.5], [0.45, 0.52], [0.8, 0.9], [1, 1]],
];

/**
 * Construit un palier de niveau par gain d'EXP : chacun a une durée différente
 * et un profil de remplissage différent, pour un gain irrégulier.
 */
function buildSegments(count: number, totalDuration: number, lastDuration: number): Segment[] {
  const gains = count - 1;
  // Fourchette resserrée : aucun palier plus court que ~2 images, sinon la
  // montée devient un scintillement illisible.
  const weights = Array.from({ length: gains }, () => randomBetween(0.75, 1.5));
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  const remaining = Math.max(300, totalDuration - lastDuration);

  const segments: Segment[] = weights.map((weight) => ({
    duration: (weight / weightSum) * remaining,
    keyframes: FILL_PATTERNS[Math.floor(Math.random() * FILL_PATTERNS.length)],
  }));

  // Dernier palier : le niveau maximum, dont la barre doit finir pleine.
  segments.push({ duration: lastDuration, keyframes: [[0, 0], [0.35, 0.58], [1, 1]] });
  return segments;
}

function interpolate(keyframes: Array<[number, number]>, progress: number): number {
  for (let i = 1; i < keyframes.length; i += 1) {
    const [previousAt, previousValue] = keyframes[i - 1];
    const [currentAt, currentValue] = keyframes[i];
    if (progress <= currentAt) {
      const span = currentAt - previousAt || 1;
      const ratio = Math.min(Math.max((progress - previousAt) / span, 0), 1);
      return previousValue + (currentValue - previousValue) * ratio;
    }
  }
  return 1;
}

function sample(segments: Segment[], elapsed: number, from: number, to: number) {
  let remaining = elapsed;
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    if (remaining <= segment.duration) {
      const progress = segment.duration === 0 ? 1 : remaining / segment.duration;
      return { level: Math.min(from + index + 1, to), xp: interpolate(segment.keyframes, progress) };
    }
    remaining -= segment.duration;
  }
  return { level: to, xp: 1 };
}

/**
 * Niveau + barre d'EXP : l'EXP grimpe par à-coups, chaque barre pleine fait
 * gagner un niveau, et la dernière barre s'achève pleine.
 */
export default function LevelMeter({ from = 1, to, duration = 3200 }: LevelMeterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState(() =>
    prefersReducedMotion() ? { level: to, xp: 1 } : { level: from, xp: 0 },
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      setState({ level: to, xp: 1 });
      return;
    }

    const element = ref.current;
    if (!element || to <= from) {
      setState({ level: to, xp: 1 });
      return;
    }

    let frame = 0;
    let startedAt = 0;
    const segments = buildSegments(to - from, duration, 560);

    const step = (now: number) => {
      if (!startedAt) startedAt = now;
      const elapsed = now - startedAt;
      setState(sample(segments, elapsed, from, to));
      if (elapsed < duration) frame = window.requestAnimationFrame(step);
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
  }, [from, to, duration]);

  return (
    <div ref={ref} role="img" aria-label={`Niveau ${to}`}>
      <div
        className="font-display text-3xl tabular-nums text-acid"
        aria-hidden="true"
      >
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
