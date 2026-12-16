import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** Valeur finale affichée. */
  to: number;
  /** Durée de la montée, en millisecondes. */
  duration?: number;
  /** Nombre de décimales (0 par défaut). */
  decimals?: number;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Compteur qui monte de 0 à `to` la première fois qu'il entre dans l'écran.
 * Affiche directement la valeur finale si l'utilisateur réduit les animations.
 */
export default function CountUp({ to, duration = 900, decimals = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }

    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let startedAt = 0;

    const step = (now: number) => {
      if (!startedAt) startedAt = now;
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((eased * to).toFixed(decimals)));
      if (progress < 1) frame = window.requestAnimationFrame(step);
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
  }, [to, duration, decimals]);

  return <span ref={ref}>{value}</span>;
}
