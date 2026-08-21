import type { Project, Slug } from "@/lib/types";

/**
 * Arcan Caglayan's projects. Each entry becomes a card on /projects and its own
 * page at /projects/[slug]. Keep `slug` unique and URL-safe.
 */
const projects: readonly Project[] = [
  {
    slug: "financial-document-processing",
    title: "AI-Powered Financial Document Processing",
    summary:
      "A pipeline that turns financial PDFs into structured JSON in about three seconds.",
    description:
      "A capstone system delivered for a confidential client (with Repsoft Ltd.), " +
      "combining AI pipelines with modular backend services. Documents are read with " +
      "docTR OCR and structured into JSON by Llama 3, then classified with LayoutLMv3, " +
      "Sentence Transformers, and FAISS. It cut average processing time to roughly 3 " +
      "seconds per document, down from 15–20 seconds on the legacy system, with quality " +
      "checks via DeepEval and difflib measuring hallucination, faithfulness, and output " +
      "similarity.",
    tags: ["Python", "OCR", "Llama 3", "LayoutLMv3", "FAISS", "DeepEval"],
    status: "archived",
    year: 2025,
    featured: true,
    links: [],
  },
  {
    slug: "nba-prediction-engine",
    title: "NBA Game Outcome Prediction Engine",
    summary:
      "A LightGBM system that predicts NBA game winners at roughly 75% test accuracy.",
    description:
      "An end-to-end analytics system that scrapes play-by-play, box-score, and " +
      "player-tracking data from the NBA stats API, computes custom player-impact scores " +
      "(normalised per 100 possessions, adjusted for clutch-time and shot difficulty), and " +
      "trains LightGBM models to predict home-team wins, point differentials, and totals. " +
      "The feature pipeline spans the 2019–2025 seasons — 90+ features including clutch-time " +
      "metrics and spatial shot analysis — reaching about 75% test accuracy validated " +
      "against season-long logs.",
    tags: ["Python", "LightGBM", "Feature Engineering", "Sports Analytics"],
    status: "active",
    year: 2025,
    featured: true,
    links: [
      { kind: "repo", url: "https://github.com/SaturnWave/nba_match_prediction" },
    ],
  },
  {
    slug: "arcan-script",
    title: "Arcan Script v3.0",
    summary:
      "A C11 interpreter for a small, English-like scripting language — tokenizer, parser, and runtime.",
    description:
      "A complete domain-specific language built from scratch in C11: a hand-written " +
      "tokenizer, parser, and runtime with English-like syntax. It supports variables, " +
      "arithmetic, conditionals, lists, key-value collections, and file/CSV I/O, all with " +
      "manual memory management, and runs in both interactive and file-execution modes.",
    tags: ["C", "Interpreter", "Parsing", "Systems"],
    status: "archived",
    year: 2024,
    featured: true,
    links: [],
  },
  {
    slug: "personal-website",
    title: "This Website",
    summary:
      "The site you're reading — a portfolio with a private, password-gated dashboard.",
    description:
      "A personal website built with Next.js 16 (App Router), TypeScript, and Tailwind " +
      "CSS v4. The public side shows projects, a CV, and my story; a password-protected " +
      "/admin area behind server-side authentication is the foundation for managing it all.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "in-progress",
    year: 2026,
    featured: false,
    links: [],
  },
  {
    slug: "library-mern",
    title: "Library Application (MERN)",
    summary:
      "A library management app on the MERN stack with a scalable MongoDB schema.",
    description:
      "A full-stack library application built on the MERN stack (MongoDB, Express.js, " +
      "React, Node.js). I designed the data model — ERD and class diagrams for a scalable " +
      "MongoDB schema — and implemented the Express/Node APIs behind it.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    status: "archived",
    year: 2023,
    featured: false,
    links: [],
  },
];

/** Featured first, then most recent — the default ordering for listings. */
function byFeaturedThenRecent(a: Project, b: Project): number {
  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }
  return b.year - a.year;
}

export function getAllProjects(): readonly Project[] {
  return [...projects].sort(byFeaturedThenRecent);
}

export function getFeaturedProjects(): readonly Project[] {
  return getAllProjects().filter((project) => project.featured);
}

/** Returns the matching project, or `undefined` if no project has that slug. */
export function getProjectBySlug(slug: Slug): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): readonly Slug[] {
  return projects.map((project) => project.slug);
}
