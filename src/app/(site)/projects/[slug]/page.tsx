import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/content/projects";
import { projectStatusLabels } from "@/lib/labels";
import type { ProjectLink } from "@/lib/types";

// Only the slugs we know about are valid; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }
  return { title: project.title, description: project.summary };
}

/** The call-to-action label for each kind of link. Exhaustive over the union. */
function linkLabel(link: ProjectLink): string {
  switch (link.kind) {
    case "repo":
      return "Source";
    case "demo":
      return "Live demo";
    case "article":
      return "Write-up";
    case "other":
      return link.label;
  }
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <Container>
      <article className="py-16">
        <Link
          href="/projects"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to projects
        </Link>

        <header className="mt-6 max-w-2xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{project.year}</span>
            <span aria-hidden>·</span>
            <span>{projectStatusLabels[project.status]}</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{project.summary}</p>
        </header>

        {project.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/90">
          <p>{project.description}</p>
        </div>

        {project.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                {linkLabel(link)}
                <ArrowUpRightIcon />
              </a>
            ))}
          </div>
        )}
      </article>
    </Container>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
