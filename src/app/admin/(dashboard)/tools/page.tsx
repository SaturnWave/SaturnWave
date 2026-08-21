import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tools" };

export default function ToolsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Tools</h1>
      <p className="mt-2 max-w-prose text-muted-foreground">
        This is where you&apos;ll manage your tools. It&apos;s a placeholder for
        now — the route, layout, and access control are wired up and ready for
        real functionality.
      </p>

      <div className="mt-8 rounded-lg border border-dashed border-border p-10 text-center">
        <p className="text-sm text-muted-foreground">No tools yet.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell me what you want to manage here, and we&apos;ll build it out.
        </p>
      </div>
    </div>
  );
}
