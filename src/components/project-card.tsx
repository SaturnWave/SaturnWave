import Link from "next/link";
import type { Project } from "@/lib/types";
import { projectStatusLabels } from "@/lib/labels";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent/60"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium tracking-tight group-hover:text-accent">
          {project.title}
        </h3>
        <span className="shrink-0 text-xs text-muted-foreground">
          {project.year}
        </span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {projectStatusLabels[project.status]}
        </span>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
