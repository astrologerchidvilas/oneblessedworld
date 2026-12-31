import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    pubDate: z.coerce.date(),
    readTime: z.string().default('5 min read'),
    image: z.string().default('/images/spiritual-tea.jpg'),
    excerpt: z.string(),
  }),
});

const discourses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/discourses' }),
  schema: z.object({
    title: z.string(),
    format: z.enum(['Audio', 'PDF']),
    speaker: z.string().default('Gunjan Thakur'),
    duration: z.string().default('25 mins'),
    pubDate: z.coerce.date(),
    audioUrl: z.string().optional(),
    pdfUrl: z.string().optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    duration: z.string(),
    price: z.string().optional(),
    image: z.string().default('/images/holistic-healing.jpg'),
    bookingUrl: z.string().default('https://cal.com'),
    order: z.number().default(1),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    level: z.string(),
    modules: z.string(),
    price: z.string(),
    image: z.string().default('/images/hero-yoga.jpg'),
    enrollUrl: z.string().default('#'),
    order: z.number().default(1),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    price: z.string(),
    image: z.string().default('/images/ayurveda-oil.jpg'),
    checkoutUrl: z.string().default('#'),
    order: z.number().default(1),
  }),
});

export const collections = { journal, discourses, services, courses, products };
