import type { Route } from "next";

/**
 * Site-wide configuration: identity, metadata defaults, and navigation.
 * Edit these values to make the site yours.
 */
export const siteConfig = {
  name: "Arcan Caglayan",
  role: "Backend Software Developer",
  description:
    "Backend software developer building secure, production web applications with " +
    "ASP.NET Core, Node.js, and PostgreSQL. Projects, CV, and a bit of my story.",
  /** Used to build absolute URLs for metadata. Set NEXT_PUBLIC_SITE_URL in prod. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type NavItem = {
  href: Route;
  label: string;
};

/** Primary navigation shown in the public site header. */
export const mainNav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/story", label: "Story" },
  { href: "/cv", label: "CV" },
];
