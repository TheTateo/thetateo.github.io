import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./Icons";
import { siteConfig } from "../data/site";
import { useLiveInView } from "../hooks/useLiveInView";

type Planet = {
  /** Nom de la destination Destiny 2, affiché au-dessus de la planète. */
  destination: string;
  name: string;
  to: string;
  /** Rayon en pixels : c'est lui qui donne la hiérarchie visuelle. */
  radius: number;
  /** Destination de Destiny 2 dont la planète reprend l'aspect. */
  surface: "europa" | "nessus" | "titan" | "luna";
  fill: string;
  ring: string;
  /** État survol montré au repos, comme une planète déjà visée. */
  active?: boolean;
};

const planets: Planet[] = [
  {
    destination: "EUROPE",
    name: "PROFIL",
    to: "/#profil",
    radius: 52,
    fill: "#8FB2D9",
    ring: "#D6E6F5",
    surface: "europa",
    active: true,
  },
  {
    destination: "NESSOS",
    name: "PROJETS",
    to: "/#projets",
    radius: 40,
    fill: "#C2613F",
    ring: "#E8A07A",
    surface: "nessus",
  },
  {
    destination: "TITAN",
    name: "COMPÉTENCES",
    to: "/#competences",
    radius: 46,
    fill: "#2F6F7D",
    ring: "#7FC8D4",
    surface: "titan",
  },
  {
    destination: "LA LUNE",
    name: "PARCOURS",
    to: "/parcours",
    radius: 36,
    fill: "#96938A",
    ring: "#D6D2C6",
    surface: "luna",
  },
];

export default function Footer() {
  // Le ciel du pied de page s'anime seulement quand on le regarde.
  const footer = useLiveInView<HTMLElement>();

  return (
    <footer className="site-footer" ref={footer}>
      <div className="footer-stars" aria-hidden="true" />
      <span className="footer-shooting-star-field" aria-hidden="true">
        <span className="footer-shooting-star">
          <span className="footer-shooting-star-streak" />
        </span>
      </span>

      <div className="relative z-10 w-full px-5 py-12 md:px-10 md:py-12 2xl:px-[clamp(4rem,7vw,9rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="footer-label">ORBITE</p>
          <p className="footer-signal">SIGNAL ÉTABLI · STRASBOURG, FR</p>
        </div>

        <h2 className="footer-title">CHOISIR UNE DESTINATION</h2>

        <div className="footer-orbit">
          <span className="footer-orbit-path" aria-hidden="true" />

          <ul className="footer-planets">
            {planets.map((planet) => (
              <li
                key={planet.name}
                className={`footer-planet${planet.active ? " footer-planet-active" : ""}`}
                style={
                  {
                    "--planet-size": `${planet.radius * 2}px`,
                    "--planet-fill": planet.fill,
                    "--planet-ring": planet.ring,
                  } as CSSProperties
                }
              >
                <span className="footer-planet-destination">{planet.destination}</span>

                <Link
                  to={planet.to}
                  className={`footer-planet-link footer-planet-${planet.surface}`}
                >
                  <span className="footer-planet-slot">
                    <span className="footer-planet-halo" aria-hidden="true" />
                    <span className="footer-planet-body" />
                  </span>
                  <span className="footer-planet-name">{planet.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Le cercle de l'horizon occupe toute la largeur : il sort du bloc
          centré, et les mentions légales vivent à l'intérieur. */}
      <div className="footer-horizon">
        <div className="footer-limb" aria-hidden="true">
          <div className="footer-horizon-planet" />
          <div className="footer-rim">
            <span />
          </div>
        </div>

        <div className="footer-horizon-inner relative z-10 w-full px-5 md:px-10 2xl:px-[clamp(4rem,7vw,9rem)]">
          <h2 className="footer-mission">
            LA PROCHAINE
            <br />
            MISSION COMMENCE ICI.
            <Link
              to="/admin"
              aria-label="Administration"
              className="ml-1 inline-flex size-8 items-center justify-center align-middle text-[0.2em] leading-none text-white/[0.12] transition-colors duration-300 hover:text-white/25 focus-visible:text-exotic focus-visible:outline focus-visible:outline-1 focus-visible:outline-exotic"
            >
              .
            </Link>
          </h2>

          <div className="footer-actions">
            <Link to="/contact" className="footer-contact">
              <span className="footer-contact-label">ME CONTACTER</span>
              <span className="footer-contact-arrow" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <a href="#top" className="footer-back">
              ↑ REVENIR EN ORBITE
            </a>
          </div>

          <div className="footer-meta flex w-full flex-col gap-5 pt-6 text-[10px] font-bold tracking-[0.16em] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span>{siteConfig.firstName} {siteConfig.lastName} · PORTFOLIO</span>
              <Link to="/mentions-legales" className="footer-meta-link">
                MENTIONS LÉGALES
              </Link>
            </div>

            <div className="footer-meta-right flex flex-wrap items-center gap-x-6 gap-y-4 md:justify-end md:gap-x-8">
              <div className="flex items-center gap-6">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-meta-link"
                  >
                    {social.label}
                  </a>
                ))}
              </div>

              <span className="footer-location">FRANCE</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
