import { useEffect, useRef } from "react";

/**
 * Pose la classe `is-live` sur l'élément tant qu'il touche la fenêtre.
 *
 * Le CSS s'en sert pour figer les animations d'un décor hors écran : un
 * ciel étoilé qui respire ou vingt astéroïdes qui dérivent ne coûtent plus
 * rien quand on est trois sections plus bas, et le navigateur n'a plus à
 * calculer ces frames au moment où l'on arrive dessus.
 */
export function useLiveInView<T extends HTMLElement>(rootMargin = "25% 0px") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-live");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        element.classList.toggle("is-live", entry.isIntersecting);
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("is-live");
    };
  }, [rootMargin]);

  return ref;
}
