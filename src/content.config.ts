import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const projects = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema: z.object({ title: z.string(), description: z.string(), category: z.string(), technologies: z.array(z.string()), status: z.enum(['Planned','In Progress','Completed','Archived']), featured: z.boolean().default(false), github: z.string().default(''), demo: z.string().default(''), image: z.string().default(''), order: z.number().default(99) }) });
const articles = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/articles' }), schema: z.object({ title: z.string(), description: z.string(), category: z.string(), published: z.coerce.date(), tags: z.array(z.string()).default([]) }) });
const journey = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/journey' }), schema: z.object({ title: z.string(), phase: z.number(), status: z.enum(['Planned','In Progress','Completed']), objectives: z.array(z.string()), topics: z.array(z.string()), projects: z.array(z.string()).default([]), completedAt: z.string().default('') }) });
export const collections = { projects, articles, journey };
