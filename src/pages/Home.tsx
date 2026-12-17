import ProfileSection from "../components/sections/ProfileSection";
import GamingSection from "../components/sections/GamingSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import SkillsSection from "../components/sections/SkillsSection";
import CertificationsSection from "../components/sections/CertificationsSection";
import RecruiterBand from "../components/RecruiterBand";
import { siteConfig } from "../data/site";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    const showAll = () => sections.forEach((section) => section.classList.add("scroll-revealed"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("scroll-revealed", entry.isIntersecting);
      });
    }, { threshold: 0 });

    sections.forEach((section) => {
      section.classList.add("scroll-reveal-pending");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-image" />
          <div className="hero-overlay" />
        </div>

        <div className="hero-halo" aria-hidden="true" />

        <div className="relative z-10 w-full px-5 md:px-10 2xl:px-[clamp(4rem,7vw,9rem)]">
          <p className="hero-index">PORTFOLIO</p>

          <h1 className="hero-title">
            {siteConfig.firstName} {siteConfig.lastName}
          </h1>

          <RecruiterBand />
        </div>

        <a href="#profil" className="hero-explore">
          <span className="text-[9px] font-bold tracking-[0.3em] text-white/55">
            EXPLORER
          </span>
          <span className="flex h-11 w-11 items-center justify-center border border-white/20">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 animate-bounce"
              aria-hidden="true"
            >
              <path d="M12 4v15m-5-5 5 5 5-5" fill="none" stroke="currentColor" />
            </svg>
          </span>
        </a>
      </section>

      <ProfileSection />
      <GamingSection />
      <ProjectsSection featuredOnly />
      <SkillsSection />
      <CertificationsSection />
    </>
  );
}
