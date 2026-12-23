import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export const blogCategories = [
  'Банковские услуги',
  'Брокеры',
  'Мошенничество',
  'Судебная практика',
] as const

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Блог',
      schema: defaultSchema.extend({
        category: z.enum(blogCategories),
        featured: z.boolean().default(false),
      }),
    }),
  },
})
