import type { Metadata } from "next";
import { Container } from "@/components/container";
import { cv } from "@/content/cv";
import { profile } from "@/content/profile";
import type { CvEntry } from "@/lib/types";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae of ${profile.name}.`,
};

function formatPeriod(period: CvEntry["period"]): string {
  const end = period.end === "present" ? "Present" : period.end;
  return `${period.start} — ${end}`;
}

function EntryList({ entries }: { entries: readonly CvEntry[] }) {
  return (
    <ol className="space-y-8">
      {entries.map((entry, index) => (
        <li key={`${entry.organization}-${index}`}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-medium tracking-tight">
              {entry.title}{" "}
              <span className="text-muted-foreground">· {entry.organization}</span>
            </h3>
            <span className="shrink-0 text-sm text-muted-foreground">
              {formatPeriod(entry.period)}
            </span>
          </div>
          {entry.location && (
            <p className="mt-1 text-sm text-muted-foreground">{entry.location}</p>
          )}
          {entry.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-foreground/90">
              {entry.highlights.map((highlight, highlightIndex) => (
                <li key={highlightIndex} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <Container>
      <div className="py-16">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {profile.role}
            {profile.location ? ` · ${profile.location}` : ""}
            {profile.email ? ` · ${profile.email}` : ""}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/90">
            {cv.summary}
          </p>
        </header>

        <Section title="Experience">
          <EntryList entries={cv.experience} />
        </Section>

        <Section title="Education">
          <EntryList entries={cv.education} />
        </Section>

        <Section title="Skills">
          <dl className="grid gap-6 sm:grid-cols-2">
            {cv.skills.map((group) => (
              <div key={group.category}>
                <dt className="text-sm font-medium">{group.category}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    </Container>
  );
}
