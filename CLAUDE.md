# CLAUDE.md

Guidance for AI assistants editing this repo (Erik's portfolio, https://erikdas.ca).

## Stack

- Astro 7, static output (`output: 'static'`), deployed by Cloudflare Workers Builds from `main` (`npm run build` → `dist/`, then `wrangler deploy`
  serves `dist/` as static assets per `wrangler.jsonc`).
- Content: Astro content collections with the `glob` loader. Schemas in `src/content.config.ts` (Zod from `astro/zod`).
- Design: dark, SpaceX-style. Full-bleed photo cover on the home page, Barlow / Barlow Condensed (self-hosted via
  `@fontsource`), uppercase condensed display type for names and titles only. Tokens in `src/styles/global.css`.
- `.astro` components for everything static. React is used **only** for interactive islands (currently the 3D viewer).
- 3D: `src/components/ModelViewer.tsx` (React Three Fiber + drei). Plain CSS with variables, no Tailwind.

## Layout

```
src/
  consts.ts              site name, tagline, socials, nav (edit here, not in components)
  content.config.ts      collection schemas: blog, projects
  content/blog/          posts (.md / .mdx); file name = URL slug
  content/projects/      projects (.md / .mdx); file name = URL slug
  data/resume.ts         experience, education, skills, certifications, awards (home + About pages)
  assets/photos/         photos, optimized by astro:assets at build (strip EXIF/GPS before adding)
  components/            Header, Footer, ProjectCard, ExperienceList, PostList, FormattedDate, ModelViewer.tsx
  layouts/BaseLayout.astro  <head>/SEO, header, footer; every page uses it
  pages/                 routes: index, about, projects/, blog/, rss.xml, 404
  styles/global.css      design tokens (CSS variables) + shared classes
  utils.ts               getPosts() / getProjects(): filter drafts, sort newest first
public/
  models/                .glb files for the 3D viewer
scripts/make-placeholder-model.mjs   regenerates public/models/placeholder.glb
```

## Common tasks

- **New post**: add `src/content/blog/<slug>.md` with `title`, `description`, `pubDate` (YYYY-MM-DD), optional `tags`,
  `updatedDate`, `draft`.
- **New project**: add `src/content/projects/<slug>.md` with `title`, `summary`, `date`, optional `context`, `period`,
  `tags`, `featured`, `cover` (relative path to `src/assets/photos/...`), `coverAlt`, `stats [{value, label}]`,
  `gallery [{src, alt, caption}]`, `links {repo, demo, writeup}`, `model {src, alt, caption, autoRotate, camera, background}`.
- **Experience / skills**: edit `src/data/resume.ts`.
- **Photos**: put them in `src/assets/photos/` with EXIF stripped (phone photos carry GPS) and use `<Image>` from
  `astro:assets`, never `public/`.
  Use `.mdx` only when the body needs components (e.g. an inline `<ModelViewer client:visible ... />`).
- **3D model**: put the `.glb` in `public/models/`, reference as `/models/<file>.glb`. Always give a meaningful `alt`.
- **Site details / links**: `src/consts.ts`. **Restyle**: CSS variables at the top of `src/styles/global.css`.

## Rules

- Always use `client:visible` (not `client:load`) for `ModelViewer`, so three.js stays lazy-loaded.
- Don't add `Html` from drei inside a `Suspense` fallback in the viewer: it caused a React hydration `removeChild`
  error. The loader is plain DOM outside the `<Canvas>`.
- Don't load remote HDRIs / CDN assets in the viewer (`<Environment preset=...>` fetches from a CDN). Use local
  lighting (`Lightformer`) as now.
- Keep it a static site. Don't add an SSR adapter unless Erik asks for server features.
- Placeholder content is marked `TODO(Erik)` or "Placeholder". Never invent facts about Erik (jobs, schools, dates,
  results); ask, or leave a clearly marked placeholder.
- Before opening a PR run `npm run build` and `npm run check` (both must pass) and `npm run format`.
- Work on a branch and open a PR; Cloudflare Workers preview builds give each PR a preview URL. Don't push to `main` directly.
