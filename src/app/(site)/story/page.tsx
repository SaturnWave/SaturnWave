import type { Metadata } from "next";
import { Container } from "@/components/container";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Story",
  description: `A little about who ${profile.name} is and how they got here.`,
};

export default function StoryPage() {
  return (
    <Container>
      <article className="py-16">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            My story
          </h1>
          <p className="mt-3 text-muted-foreground">
            A little about who I am and how I got here.
          </p>
        </header>

        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/90">
          {profile.story.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Container>
  );
}
