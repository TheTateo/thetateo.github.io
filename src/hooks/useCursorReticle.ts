import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, label, [role='button'], [role='link']";

/**
 * Réticule qui suit le curseur avec une légère inertie et se resserre sur les
 * éléments interactifs. Réservé aux pointeurs fins : rien sur mobile.
 */
export function useCursorReticle() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const reticle = document.querySelector<HTMLElement>(".cursor-reticle");
    if (!reticle) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      const target = event.target as Element | null;
      const interactive = target?.closest?.(INTERACTIVE_SELECTOR);
      reticle.classList.toggle("is-locked", Boolean(interactive));
      reticle.classList.add("is-visible");
    };

    const leave = () => reticle.classList.remove("is-visible");

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      reticle.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.cancelAnimationFrame(frame);
    };
  }, []);
}
