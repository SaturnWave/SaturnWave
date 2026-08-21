import type { Project, ProjectLink } from "./types";

/**
 * Optional GitHub integration.
 *
 * Nothing here runs by default — the /projects page uses your curated list in
 * src/content/projects.ts. When you're ready to surface repositories directly,
 * call `fetchPublicRepos(username)` from a Server Component and map the results
 * with `repoToProject`.
 *
 * The public REST API needs no auth for public repos, but is rate-limited to
 * ~60 requests/hour per IP. For heavier use, add a token and an Authorization
 * header.
 */

/** The subset of GitHub's repo shape we actually use. */
export type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  pushed_at: string;
};

/**
 * Fetches a user's public repositories, most-recently-pushed first.
 * Throws if the request fails so the caller can decide how to handle it.
 */
export async function fetchPublicRepos(username: string): Promise<GitHubRepo[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(
    username,
  )}/repos?sort=pushed&per_page=100`;

  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
    // Cache for an hour so a page render doesn't hit the rate limit repeatedly.
    next: { revalidate: 60 * 60 },
  });

  if (!response.ok) {
    throw new Error(
      `GitHub API returned ${response.status} for user "${username}".`,
    );
  }

  return (await response.json()) as GitHubRepo[];
}

/** Adapts a GitHub repository into the site's `Project` shape. */
export function repoToProject(repo: GitHubRepo): Project {
  const links: ProjectLink[] = [{ kind: "repo", url: repo.html_url }];
  if (repo.homepage) {
    links.push({ kind: "demo", url: repo.homepage });
  }

  const tags = repo.topics?.length
    ? repo.topics
    : repo.language
      ? [repo.language]
      : [];

  return {
    slug: repo.name,
    title: repo.name,
    summary: repo.description ?? "",
    description: repo.description ?? "",
    tags,
    status: repo.archived ? "archived" : "active",
    year: new Date(repo.pushed_at).getFullYear(),
    featured: false,
    links,
  };
}
