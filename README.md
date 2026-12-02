# Mohan Karki · Portfolio

Personal portfolio for internship applications: about me, skills, featured projects with case studies, education, learning journey and contact.

**Live site:** https://mo10han25karki-oss.github.io/portfolio/

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · shadcn/ui on Base UI · React Router · Lucide · Vitest + Testing Library · oxlint · Prettier

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/ and write the 404.html fallback
npm run preview    # serve the production build
npm run lint       # oxlint
npm test           # Vitest
npm run format     # Prettier
```

## Editing content

All text lives in typed data files, so content changes never touch components:

| File | Content |
| --- | --- |
| `src/data/profile.ts` | name, intro, about, facts, languages, contact links |
| `src/data/skills.ts` | skill groups |
| `src/data/projects.ts` | projects, features, screenshots, links |
| `src/data/education.ts` | education |
| `src/data/journey.ts` | learning journey steps |

Project screenshots are in `src/assets/projects/`, each in a 1440px and a 720px WebP. Add both sizes and reference them in `projects.ts`.

## Structure

```
src/
├─ components/
│  ├─ ui/          shadcn/ui components (Base UI)
│  ├─ common/      Section, Reveal, ButtonLink, TechList, ResponsiveImage, …
│  ├─ layout/      header, mobile nav, footer, scroll manager, error boundary
│  ├─ sections/    one component per home page section
│  └─ projects/    project card, links, screenshot gallery
├─ data/           all site content
├─ hooks/          theme, active section, clipboard
├─ pages/          home, project case study, 404
├─ providers/      theme context
├─ test/           Vitest setup and tests
└─ routes.tsx      router
```

## Deployment

`.github/workflows/deploy.yml` builds, lints, tests and publishes to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** once.

The build uses `BASE_PATH` so assets and routes work under `/portfolio/`. Because GitHub Pages has no SPA rewrites, the build copies `index.html` to `404.html` so deep links like `/portfolio/projects/house-for-all` still load.
