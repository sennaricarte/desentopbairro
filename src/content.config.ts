import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(), // H1
    seoTitle: z.string().max(62), // <title>
    description: z.string().min(80).max(160),
    kind: z.enum(['hub', 'servico', 'local', 'institucional', 'guia']),
    group: z.enum(['desentupimento', 'esgotamento', 'hidraulica', 'local', 'institucional', 'guias']),
    order: z.number().default(100),
    intro: z.string(), // lead acima da dobra
    cardText: z.string().optional(),
    foto: z.enum(['cabo', 'ralo', 'escavacao', 'parede', 'maquina-cabo', 'maquina-rotativa', 'ralo-quintal', 'caixa-gordura', 'fossa']).optional(),
    related: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    areaServed: z.array(z.string()).default([]),
    noindex: z.boolean().default(false),
    updated: z.coerce.date().default(new Date('2026-10-20')),
  }),
});

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    title: z.string(), // H1
    seoTitle: z.string().max(62), // <title>
    description: z.string().min(80).max(160), // meta description
    excerpt: z.string(), // resumo na listagem do blog
    foto: z.enum(['cabo', 'ralo', 'escavacao', 'parede', 'maquina-cabo', 'maquina-rotativa', 'ralo-quintal', 'caixa-gordura', 'fossa']).optional(),
    autor: z.string().default('Desentop Bairro'),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(), // data de publicação
    servico: z.string().optional(), // slug do serviço relacionado
  }),
});

export const collections = { paginas, artigos };
