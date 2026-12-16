import { useEffect, useRef, useState } from "react";

type LevelMeterProps = {
  /** Niveau de départ. */
  from?: number;
  /** Niveau maximum à atteindre. */
  to: number;
  /** Pause au début de la montée, en millisecondes. */
  pauseMin?: number;
  /** Pause à l'approche du niveau maximum, en millisecondes. */
  pauseMax?: number;
};

type Gain = {
  start: number;
  end: number;
  fromLevel: number;
  fromXp: number;
  toLevel: number;
  toXp: number;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

/**
 * Construit la liste des coups d'EXP : chacun ajoute un nombre irrégulier de
 * barres, puis on marque une pause pendant laquelle plus rien ne bouge.
 */
function buildGains(from: number, to: number, pauseMin: number, pauseMax: number): Gain[] {
  const gains: Gain[] = [];
  let level = from;
  let xp = 0;
  let clock = 0;

  while (level < to || xp < 1) {
    // La pause s'allonge à mesure qu'on approche du niveau maximum : les
    // premiers paliers défilent, les derniers marquent un vrai temps d'arrêt.
    const climbed = (level - from) / Math.max(1, to - from);
    const pause = pauseMin + (pauseMax - pauseMin) * Math.pow(climbed, 2.2);
    clock += Math.max(30, pause * randomBetween(0.85, 1.15));

    // Coup irrégulier : entre 0,9 et 1,8 barre d'EXP.
    let targetXp = xp + randomBetween(0.9, 1.8);
    let targetLevel = level;

    while (targetXp >= 1 && targetLevel < to) {
      targetXp -= 1;
      targetLevel += 1;
    }

    // Au niveau maximum, la barre doit finir pleine.
    if (targetLevel >= to) {
      targetLevel = to;
      targetXp = 1;
    }

    const barsFilled = targetLevel - level + (targetXp - xp);
    const duration = Math.max(70, Math.abs(barsFilled) * 80);

    gains.push({
      start: clock,
      end: clock + duration,
      fromLevel: level,
      fromXp: xp,
      toLevel: targetLevel,
      toXp: targetXp,
    });

    clock += duration;
    level = targetLevel;
    xp = targetXp;

    if (level === to && xp === 1) break;
  }

  return gains;
}

function readState(gains: Gain[], elapsed: number, from: number) {
  if (!gains.length) return { level: from, xp: 0 };

  const last = gains[gains.length - 1];
  if (elapsed >= last.end) return { level: last.toLevel, xp: last.toXp };

  for (const gain of gains) {
    if (elapsed < gain.start) return { level: gain.fromLevel, xp: gain.fromXp };

    if (elapsed < gain.end) {
      const progress = (elapsed - gain.start) / (gain.end - gain.start);

      // Passage de niveau : la barre finit de se remplir, puis repart de zéro.
      if (gain.toLevel > gain.fromLevel) {
        if (progress < 0.5) {
          return { level: gain.fromLevel, xp: gain.fromXp + (1 - gain.fromXp) * easeOut(progress / 0.5) };
        }
        return { level: gain.toLevel, xp: gain.toXp * easeOut((progress - 0.5) / 0.5) };
      }

      return {
        level: gain.fromLevel,
        xp: gain.fromXp + (gain.toXp - gain.fromXp) * easeOut(progress),
      };
    }
  }

  return { level: last.toLevel, xp: last.toXp };
}

/**
 * Niveau + barre d'EXP : l'EXP tombe par coups irréguliers, séparés par de
 * vraies pauses immobiles. Chaque barre pleine fait gagner un niveau, et la
 * barre du niveau maximum se termine pleine.
 */
export default function LevelMeter({
  from = 1,
  to,
  pauseMin = 45,
  pauseMax = 300,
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
