# m-s-sat-portfolio

Personal portfolio site of **Mrinal Satyarthi** — built with Next.js 16, React 19,
Tailwind CSS 4 and Redux Toolkit.

> The GitHub profile README and the contribution-snake workflow live in a separate
> repository: [`m-s-sat/m-s-sat`](https://github.com/m-s-sat/m-s-sat).

## Getting started

```bash
bun install      # or: npm install
bun dev          # or: npm run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `dev` | Start the Next.js dev server |
| `build` | Production build |
| `start` | Serve the production build |
| `lint` | Run ESLint |

## Environment

Create a `.env` file in the project root:

```
RESUME_FILE_ID=<google-drive-file-id>
```

`src/app/resume/route.ts` uses it to redirect `/resume` to the hosted resume.

## Layout

```
src/
  app/                  routes, layout, global styles, /resume redirect
  components/portfolio/ section + interaction components
  data/portfolio.ts     all site content (nav, experience, projects, skills)
  lib/                  Redux store, slice, hooks, provider
public/                 images and project cover art
```

Content edits usually mean editing `src/data/portfolio.ts` only.
