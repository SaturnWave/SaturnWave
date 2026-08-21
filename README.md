# Personal Website

A personal website built with **Next.js 16 (App Router)**, **TypeScript**, and
**Tailwind CSS v4**. It has two sides:

- **Public site** — home, projects, story, and CV.
- **Private dashboard** (`/admin`) — a password-protected area to manage the
  site. This is a foundation with placeholders, ready to build on.

## Getting started

```bash
npm run dev
```

Open <http://localhost:3000>. The dashboard lives at
<http://localhost:3000/admin>.

### Scripts

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack)      |
| `npm run build` | Production build                      |
| `npm run start` | Serve the production build            |
| `npm run lint`  | Run ESLint                            |

## Configuring the dashboard

The dashboard is locked until you set two secrets. Copy the example env file and
fill it in:

```bash
cp .env.example .env.local
```

- `ADMIN_PASSWORD` — the password you type on `/admin/login`.
- `AUTH_SECRET` — signs the session cookie. Generate one with:

  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

Until both are set, `/admin` stays locked and the login form says so. Restart
the dev server after editing `.env.local`.

## Editing your content

All content is typed and lives in `src/content/`:

- `profile.ts` — your name, role, bio, story, and social links.
- `projects.ts` — your projects (each becomes a card and a `/projects/[slug]` page).
- `cv.ts` — experience, education, and skills.

Site-wide settings (name, description, navigation) are in `src/lib/site.ts`.

## Optional: pull projects from GitHub

`src/lib/github.ts` has a ready-to-use `fetchPublicRepos(username)` helper and a
`repoToProject` adapter. Nothing calls them by default — wire them into the
projects page when you want repositories listed automatically.

## Project structure

```
src/
  app/
    (site)/              Public site (shares header + footer)
      page.tsx           Home
      story/             /story
      projects/          /projects and /projects/[slug]
      cv/                /cv
    admin/
      login/             /admin/login (public)
      (dashboard)/       Authenticated dashboard (proxy + server re-check)
    layout.tsx           Root layout (fonts, metadata, theme)
    not-found.tsx        404
  components/            Shared UI (header, footer, cards, theme toggle)
  content/               Your editable content (profile, projects, cv)
  lib/                   Types, site config, auth, github helper
  proxy.ts               Gates /admin (Next 16's renamed middleware)
```

## Theming

Colors are CSS variables in `src/app/globals.css`, exposed to Tailwind as
utilities (`bg-background`, `text-muted-foreground`, `bg-accent`, …). The theme
follows the OS by default and can be toggled manually; change `--accent` to
recolor the site.

## Deploying

Any Node host works. On [Vercel](https://vercel.com/new), import the repo and
set `ADMIN_PASSWORD`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` as environment
variables.
