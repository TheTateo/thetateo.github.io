// Données de démonstration — APERÇU LOCAL UNIQUEMENT.
// Ce fichier n'est pas destiné à être commité : il sert à voir le rendu de la v2
// sans connexion Supabase. Remplacer par les vraies données de production.

import type {
  CertificationBadge,
  Project,
  Skill,
  TimelineEntry,
} from "../types";

export const defaultProjects: Project[] = [
  {
    id: "demo-1",
    title: "Job Board",
    technologies: ["API REST", "Express.js"],
    description:
      "Le but du projet est de créer un site web local d'offres d'emploi et de stages, sur lequel les utilisateurs peuvent consulter les annonces, postuler et gérer leur compte. Un administrateur peut gérer l'ensemble des annonces et des utilisateurs.",
    contributorCount: 2,
    startDate: "2026-10-05",
    endDate: "2026-10-18",
    image:
      "https://images.unsplash.com/photo-1723039914210-a6f13a6931af?auto=format&fit=crop&w=1400&q=85",
    color: "#567E9D",
  },
  {
    id: "demo-2",
    title: "Portfolio",
    technologies: ["React", "TypeScript", "UI/UX", "Supabase"],
    description:
      "Portfolio personnel : thème sombre inspiré des interfaces de jeu, données gérées dans Supabase, administration protégée, déploiement continu sur GitHub Pages.",
    contributorCount: 1,
    startDate: "2026-09-01",
    endDate: "2026-11-30",
    image:
      "https://images.unsplash.com/photo-1566410824233-a8011929225c?auto=format&fit=crop&w=1400&q=85",
    color: "#4F3663",
  },
  {
    id: "demo-3",
    title: "Hors du tombeau",
    technologies: ["Java", "LibGDX", "Tiled"],
    description:
      "Jeu d'exploration en 2D construit avec LibGDX : niveaux dessinés dans Tiled, système de combat et sauvegarde.",
    contributorCount: 3,
    startDate: "2025-11-03",
    endDate: "2026-01-16",
    image:
      "https://images.unsplash.com/photo-1712508818674-1eac0c173733?auto=format&fit=crop&w=1400&q=85",
    color: "#567E9D",
  },
  {
    id: "demo-4",
    title: "Popeye",
    technologies: ["Docker"],
    description:
      "Environnement conteneurisé reproductible : images maison, orchestration des services et vérifications automatiques.",
    contributorCount: 1,
    startDate: "2026-03-02",
    endDate: "2026-03-08",
    image: "",
    color: "#CDAD36",
  },
];

export const defaultSkills: Skill[] = [
  { id: "s1", name: "Réseaux", category: "Stage" },
  { id: "s2", name: "Python", category: "Stage" },
  { id: "s3", name: "Linux", category: "École" },
  { id: "s4", name: "Docker", category: "Projet" },
  { id: "s5", name: "Cybersécurité", category: "École" },
  { id: "s6", name: "Git / CI", category: "Projet" },
];

export const defaultSkillCategories: string[] = ["Stage", "École", "Projet"];

export const defaultTools: string[] = [
  "VS Code",
  "Figma",
  "Git",
  "Kali",
  "Docker",
  "Notion",
];

export const defaultTimeline: TimelineEntry[] = [
  {
    id: "t1",
    period: "2022 — 2024",
    title: "BTS CIEL",
    organization: "Lycée — Strasbourg",
    location: "Strasbourg",
    diploma: "BTS CIEL, option informatique et réseaux",
    description:
      "Première approche des réseaux, de l'électronique et de l'informatique industrielle.",
  },
  {
    id: "t2",
    period: "2023 · 6 semaines",
    title: "Stage — Centre opérationnel de sécurité",
    organization: "SOC · Rennes",
    location: "Rennes",
    diploma: "6 semaines",
    description:
      "Analyse de logs, tri d'alertes, lecture de tableaux de bord de supervision.",
  },
  {
    id: "t3",
    period: "2024 · Projet outillé",
    title: "Stage — Fujimune",
    organization: "Développement Python",
    location: "Strasbourg",
    diploma: "Projet outillé",
    description:
      "Développement d'un outil de détection sur images IRM, de l'analyse au rendu.",
  },
  {
    id: "t4",
    period: "2024 — en cours",
    title: "Epitech Strasbourg",
    organization: "Cursus expert informatique",
    location: "Strasbourg",
    diploma: "Cursus expert, bac+5",
    description:
      "Pédagogie par projets : C, Python, systèmes et réseaux, puis spécialisation cybersécurité.",
  },
  {
    id: "t5",
    period: "2027 — janvier",
    title: "Objectif — Alternance cybersécurité",
    organization: "24 mois, dès janvier 2027",
    location: "France",
    diploma: "Alternance",
    description:
      "Recherche d'une alternance en cybersécurité : SOC, analyse, réponse à incident.",
  },
];

export const defaultCertifications: CertificationBadge[] = [
  {
    id: "c1",
    type: "certification",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "2025",
    description: "Fondamentaux de la sécurité, menaces et bonnes pratiques.",
    credentialUrl: "#",
  },
  {
    id: "c2",
    type: "badge",
    title: "Epitech — année 2",
    issuer: "Epitech Strasbourg",
    date: "2026",
    description: "Validation du cursus par projets.",
    credentialUrl: "#",
  },
  {
    id: "c3",
    type: "badge",
    title: "TOEIC 850",
    issuer: "ETS",
    date: "2026",
    description: "Anglais professionnel.",
    credentialUrl: "#",
  },
];
