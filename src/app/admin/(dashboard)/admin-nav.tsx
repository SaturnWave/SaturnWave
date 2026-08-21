"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";

/**
 * A sidebar entry is either a real link to a built page, or a placeholder for a
 * section that's coming next. The union keeps the two cases explicit.
 */
type NavEntry =
  | { kind: "link"; href: Route; label: string }
  | { kind: "soon"; label: string };

const entries: readonly NavEntry[] = [
  { kind: "link", href: "/admin", label: "Overview" },
  { kind: "link", href: "/admin/tools", label: "Tools" },
  { kind: "soon", label: "Projects" },
  { kind: "soon", label: "Content" },
  { kind: "soon", label: "Settings" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1 overflow-x-auto md:flex-col"
      aria-label="Dashboard sections"
    >
      {entries.map((entry) => {
        if (entry.kind === "soon") {
          return (
            <span
              key={entry.label}
              className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground/50"
            >
              {entry.label}
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                Soon
              </span>
            </span>
          );
        }

        const active =
          entry.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(entry.href);

        return (
          <Link
            key={entry.href}
            href={entry.href}
            aria-current={active ? "page" : undefined}
            className={[
              "rounded-md px-3 py-2 text-sm transition-colors",
              active
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            ].join(" ")}
          >
            {entry.label}
          </Link>
        );
      })}
    </nav>
  );
}
