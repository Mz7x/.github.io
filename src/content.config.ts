/**
 * Content schemas. A missing title or a bad date fails the build, so a broken
 * essay never ships. See README.md for how to add each kind of entry.
 */
import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";

/** A labelled link button: PDF, Code, Data, Slides, DOI… */
const linkList = z
  .array(z.object({ label: z.string(), url: z.string() }))
  .default([]);

/**
 * Essays and articles. One Markdown file per essay in src/content/essays/,
 * or a folder (src/content/essays/my-essay/index.md) when it has figures.
 */
const essays = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/essays" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences. Used in lists, RSS and search results. */
      summary: z.string().max(320),
      published: z.coerce.date(),
      /** Set when you revise an essay in a meaningful way. */
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      /** Optional cover image, relative to the Markdown file. */
      cover: image().optional(),
      coverAlt: z.string().default(""),
      /** Featured essays are listed first on the home page. */
      featured: z.boolean().default(false),
      /** Drafts show up in `npm run dev` only, never on the live site. */
      draft: z.boolean().default(false),
    }),
});

/** Projects. Same idea as essays: one Markdown file (or folder) each. */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(320),
      status: z.enum(["active", "shipped", "paused", "archived"]).default("active"),
      /** When the project began. Projects are listed newest first. */
      started: z.coerce.date(),
      links: linkList,
      cover: image().optional(),
      coverAlt: z.string().default(""),
      /** Featured projects appear on the home page. */
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/** Papers, reports, talks and posters: a list in one YAML file. */
const publications = defineCollection({
  loader: file("./src/content/publications.yaml"),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    /** Journal, conference, workshop, "Preprint", "Technical report"… */
    venue: z.string(),
    year: z.number().int(),
    /** Where the title links to (DOI, arXiv, PDF…). Optional. */
    url: z.string().optional(),
    summary: z.string().optional(),
    links: linkList,
    draft: z.boolean().default(false),
  }),
});

export const collections = { essays, projects, publications };
