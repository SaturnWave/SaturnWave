import Link from "next/link";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { profile } from "@/content/profile";
import { getFeaturedProjects } from "@/content/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="border-b border-border">
        <Container>
          <div className="py-20 sm:py-28">
            <p className="text-sm font-medium text-accent">{profile.role}</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {profile.shortBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                View projects
              </Link>
              <Link
                href="/story"
                className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                Read my story
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {featured.length > 0 && (
        <section>
          <Container>
            <div className="py-16">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-tight">
                  Featured projects
                </h2>
                <Link
                  href="/projects"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  All projects →
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {featured.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
