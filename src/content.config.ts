import { glob } from "astro/loaders"
import { defineCollection, reference } from "astro:content"
import { z } from "astro/zod"

const authors = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/authors",
  }),
  schema: z.object({
    name: z.string(),
    avatar: z.url().or(z.string().startsWith("/")),
    bio: z.string().optional(),
    mail: z.email().optional(),
    socials: z.record(z.string(), z.url()).optional(),
  }),
})

const blog = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/blog",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** Last meaningful revision; shown as "Updated" and sent as dateModified. */
      updated: z.coerce.date().optional(),
      order: z.number().optional(),
      tags: z.array(z.string()).optional(),
      authors: z.array(reference("authors")),
      image: image().optional(),
      pinned: z.boolean().optional(),
      draft: z.boolean().optional(),
    }),
})

const projects = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/projects",
  }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    link: z.url(),
    /** Up to three short results, listed under the description. */
    results: z.array(z.string()).max(3).optional(),
    tags: z.array(z.string()).optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    draft: z.boolean().optional(),
  }),
})

const gallery = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/gallery",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      cover: image(),
      /** Search result title. The page heading stays `title`. */
      seoTitle: z.string().optional(),
      /** A path, or a path with the text that says what the photo shows. */
      photos: z.array(
        z.union([
          image(),
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        ]),
      ),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
    }),
})

export const collections = { blog, authors, projects, gallery }
