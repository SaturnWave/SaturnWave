/**
 * Domain types for the site's content.
 *
 * Conventions used throughout:
 *   - Fixed sets of values are modeled as string-literal unions so the compiler
 *     can check exhaustiveness (e.g. `ProjectStatus`, `ProjectLink.kind`).
 *   - Optional fields use `?`, which surfaces `undefined` in the type; absence
 *     is never smuggled in as an empty string or a magic value.
 */

/** A URL-safe identifier for a project, used as the route segment. */
export type Slug = string;

/** Where a project link points. Discriminated by `kind` so UIs can branch. */
export type ProjectLink =
  | { kind: "repo"; url: string }
  | { kind: "demo"; url: string }
  | { kind: "article"; url: string }
  | { kind: "other"; label: string; url: string };

/** Lifecycle of a project. Closed set -> closed type. */
export type ProjectStatus = "active" | "in-progress" | "archived" | "concept";

export type Project = {
  slug: Slug;
  title: string;
  /** One line, shown on cards and listings. */
  summary: string;
  /** Longer prose, shown on the project's own page. */
  description: string;
  tags: readonly string[];
  status: ProjectStatus;
  year: number;
  /** Surfaced on the home page when true. */
  featured: boolean;
  links: readonly ProjectLink[];
  /** Path to a cover image under /public, if any. */
  cover?: string;
};

export type SocialLink = {
  label: string;
  href: string;
  handle?: string;
};

export type Profile = {
  name: string;
  /** e.g. "Software Developer". */
  role: string;
  location?: string;
  /** One or two sentences for the hero section. */
  shortBio: string;
  /** Paragraphs shown on the /story page. */
  story: readonly string[];
  email?: string;
  socials: readonly SocialLink[];
};

/**
 * A time span for a CV entry. `end` is either a formatted date or the literal
 * `"present"` for ongoing roles — again a closed set rather than a loose flag.
 */
export type CvPeriod = {
  start: string;
  end: string | "present";
};

export type CvEntry = {
  title: string;
  organization: string;
  period: CvPeriod;
  location?: string;
  highlights: readonly string[];
};

export type SkillGroup = {
  category: string;
  items: readonly string[];
};

export type Cv = {
  summary: string;
  experience: readonly CvEntry[];
  education: readonly CvEntry[];
  skills: readonly SkillGroup[];
};
