import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const testo = z.string().trim().min(1);

const lezioni = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lezioni' }),
  schema: z.strictObject({
    numero: z.number().int().min(1).max(30),
    titolo: testo,
    blocco: z.number().int().min(1).max(5),
    nomeBlocco: testo,
    // Solo una data YAML senza virgolette (AAAA-MM-GG): z.date() rifiuta stringhe, numeri e campi vuoti.
    data: z.date(),
    gancio: testo,
    ricordare: testo,
    prossima: testo.optional(),
  }),
});

// I capitoli non hanno intestazione: ordine dal nome del file, titolo dal primo titolo del testo.
const studio = defineCollection({
  // Solo i file con il prefisso numerico: un README o un appunto aggiunto a studio/ non deve fermare il build.
  loader: glob({ pattern: '[0-9]*_*.md', base: './esterni/postmortem/studio' }),
});

const articoli = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articoli' }),
  schema: z.strictObject({
    titolo: testo,
    data: z.date(),
    sommario: testo,
  }),
});

export const collections = { lezioni, studio, articoli };
