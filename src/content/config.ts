import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string().transform((val) => new Date(val)),
    updatedDate: z.string().transform((val) => new Date(val)).optional(),
    tags: z.array(z.enum(['technology', 'general', 'ai', 'business', 'privacy', 'case-study'])),
    lang: z.enum(['en', 'fr']).default('en'),
    translationKey: z.string().optional(),
    noindex: z.boolean().default(false),
    heroImage: z.string().optional()
  })
});

export const collections = { blog };
