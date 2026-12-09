# erikdas.ca

Personal engineering portfolio and blog for Erik Das, built with [Astro](https://astro.build) and deployed to
Cloudflare Pages. Interactive 3D models use React Three Fiber.

> Most of the content is still **placeholder**. Search for `TODO(Erik)` and "Placeholder" to find what to replace.

## Run it locally

Needs Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # production build into dist/
npm run preview  # serve the built site
npm run check    # type-check .astro / .ts files
npm run format   # Prettier
```

## Where things live

| What                                   | Where                                           |
| -------------------------------------- | ----------------------------------------------- |
| Your name, tagline, social links, nav  | `src/consts.ts`                                 |
| Home page                              | `src/pages/index.astro`                         |
| About page (bio, experience, skills)   | `src/pages/about.astro`                         |
| Blog posts                             | `src/content/blog/*.md` or `*.mdx`              |
| Projects                               | `src/content/projects/*.md` or `*.mdx`          |
| 3D models (`.glb`)                     | `public/models/`                                |
| Images, resume PDF, other static files | `public/`                                       |
| Colours, fonts, spacing                | CSS variables at top of `src/styles/global.css` |

## Add a blog post

Create `src/content/blog/my-post-slug.md`. The file name becomes the URL (`/blog/my-post-slug/`).

```md
---
title: My post title
description: One sentence shown in listings and link previews.
pubDate: 2026-12-10
tags: [robotics, notes]
# draft: true   # hides it until you're ready
---

Write in Markdown here.
```

## Add a project

Create `src/content/projects/my-project.md` (or `.mdx` if you want components inline).

```md
---
title: Line-following robot
summary: One sentence shown on the project card.
date: 2026-10-01
tags: [robotics, embedded]
featured: true # show on the home page
cover: /images/line-follower.jpg # optional, file in public/images/
coverAlt: The robot on a test track
links:
  repo: https://github.com/AToxicAlpaca/line-follower
  demo: https://youtu.be/...
model: # optional interactive 3D viewer at the top of the page
  src: /models/line-follower.glb
  alt: 3D model of the robot chassis
  caption: Chassis assembly, exported from Fusion 360
---

Write-up goes here.
```

The full list of allowed fields is in `src/content.config.ts`. The build fails with a clear message if a field is
wrong, so typos get caught.

### Adding a 3D model

1. Export from your CAD tool as **glTF binary (`.glb`)**. Fusion 360, Onshape, SolidWorks (via plugin), and Blender
   all support it. For STEP/STL, convert in Blender (`File → Import`, then `File → Export → glTF 2.0`).
2. Keep files small (ideally under ~10 MB). Decimate meshes in Blender, or run
   `npx @gltf-transform/cli optimize in.glb out.glb` to compress.
3. Put it in `public/models/` and set `model.src: /models/<file>.glb` in the project frontmatter.

The viewer auto-centres and scales any model, so units (mm vs m) don't matter. To put extra viewers inside a write-up,
use an `.mdx` file:

```mdx
import ModelViewer from '../../components/ModelViewer';

<ModelViewer client:visible src="/models/part.glb" alt="Bracket, rev B" caption="Rev B bracket" />
```

`client:visible` means the 3D code (three.js, ~1 MB) only downloads when the viewer scrolls into view, so pages
without models stay fast.

## Deploy on Cloudflare Pages

One-time setup (in the Cloudflare dashboard):

1. **Workers & Pages → Create → Pages → Connect to Git**, and pick `AToxicAlpaca/erikdas.ca`.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
   - Node version comes from `.nvmrc` (22). If needed, set env var `NODE_VERSION=22`.
3. Save and deploy. You'll get a `*.pages.dev` URL.
4. In the Pages project, **Custom domains → Set up a custom domain**: add `erikdas.ca` (and `www.erikdas.ca` if you
   want). Since DNS is already on Cloudflare, it creates the records for you.

After that, every push to `main` redeploys the site, and every pull request gets its own preview URL.

## Editing with Claude

See [`CLAUDE.md`](./CLAUDE.md) for the conventions an AI assistant should follow when editing this repo.
