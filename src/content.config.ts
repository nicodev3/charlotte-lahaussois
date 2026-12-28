import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

/** Frontmatter commun aux pages Markdown (articles, pages pratique). */
const markdownPageSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  draft: z.boolean().default(false),
  updatedAt: z.string().optional(),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: markdownPageSchema,
});

const practicePages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/practice-pages" }),
  schema: markdownPageSchema,
});

/** Pages d’accompagnement (particuliers et entreprises) : structure dans `src/lib/offers.ts`. */
const offers = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/offres" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    /** Texte court des cartes (accueil, page Accompagnements). */
    summary: z.string().min(1),
  }),
});

const siteCopy = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/site-copy" }),
  schema: z.object({
    titre: z.string().optional(),
    citation: z.string().optional(),
    presentation: z.string().optional(),
    chapo: z.string().optional(),
    introduction: z.string().optional(),
    items: z
      .array(
        z.object({
          name: z.string().min(1),
          price: z.number().min(0),
          durationMinutes: z.number().int().min(20).max(180).default(60),
          note: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { pages, practicePages, offers, siteCopy };
