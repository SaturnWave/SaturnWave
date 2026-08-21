import Link from "next/link";
import { getAllProjects, getFeaturedProjects } from "@/content/projects";

export default function DashboardOverview() {
  const total = getAllProjects().length;
  const featured = getFeaturedProjects().length;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome back. Here&apos;s your site at a glance.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Projects" value={total} />
        <Stat label="Featured" value={featured} />
        <Stat label="Draft tools" value={0} />
      </div>

      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Manage
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <ManageCard
            title="Tools"
            description="Your private toolbox. Scaffolded and ready to build on."
            href="/admin/tools"
          />
          <ManageCard
            title="Projects"
            description="Edit src/content/projects.ts. In-dashboard editing comes next."
          />
          <ManageCard
            title="Story & CV"
            description="Edit src/content/profile.ts and cv.ts for now."
          />
          <ManageCard
            title="Settings"
            description="Site name, links, and theme live in src/lib/site.ts."
          />
        </div>
      </section>

      <p className="mt-10 rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        This dashboard is the foundation. Content currently lives in typed files
        under <code className="font-mono text-xs">src/content/</code>; the tools
        here are placeholders to flesh out next.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function ManageCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href?: "/admin/tools";
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium tracking-tight">{title}</h3>
        {href ? (
          <span aria-hidden className="text-muted-foreground">
            →
          </span>
        ) : (
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
            Soon
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </>
  );

  const className =
    "block rounded-lg border border-border bg-card p-5 transition-colors";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:border-accent/60`}>
        {body}
      </Link>
    );
  }

  return <div className={className}>{body}</div>;
}
