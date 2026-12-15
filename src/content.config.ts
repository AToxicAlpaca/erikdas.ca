// Content collections: the schema for every blog post and project.
// Add a Markdown (.md) or MDX (.mdx) file to src/content/<collection>/ and it
// shows up on the site automatically. Frontmatter is validated at build time.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts are hidden from listings, RSS, and the build.
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Shown on cards and project pages, e.g. 'Arbalest Rocketry' or 'Personal project'.
      context: z.string().optional(),
      // Human-readable time span, e.g. 'Oct 2025 to Aug 2026'. `date` is still used for sorting.
      period: z.string().optional(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      // Featured projects appear on the home page.
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Optional cover photo, relative to this file (e.g. ../../assets/photos/x.jpg).
      // Astro resizes and converts it to modern formats at build time.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Key figures shown in a row under the hero, e.g. { value: '20,000 ft', label: 'Apogee' }.
      stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      // Extra photos shown below the write-up.
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      links: z
        .object({
          repo: z.url().optional(),
          demo: z.url().optional(),
          writeup: z.string().optional(),
        })
        .default({}),
      // Optional interactive 3D model shown at the top of the project page.
      // Put .glb/.gltf files in public/models/ and reference them as /models/<file>.glb.
      model: z
        .object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
          autoRotate: z.boolean().default(true),
          // Camera position [x, y, z]; tweak if the model is framed badly.
          camera: z.tuple([z.number(), z.number(), z.number()]).optional(),
          // Background colour of the viewer, or omit for transparent.
          background: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = { blog, projects };
