import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ARGOMENTI } from './config';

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
    // Facoltativi: un articolo senza argomento esce lo stesso, e si trova sotto "Tutti".
    argomento: z.enum(ARGOMENTI).optional(),
    // In evidenza c'è sempre l'articolo più recente; con "true" ci resta questo.
    inEvidenza: z.boolean().optional(),
  }),
});

const colore = z.string().regex(/^#[0-9a-f]{6}$/i);
const indirizzo = z.url({ protocol: /^https$/ });

// Una canzone per file. Copertine in public/immagini/musicia: <nome del file>.webp e <nome del file>-320.webp.
const canzoni = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/canzoni' }),
  schema: z.strictObject({
    titolo: testo,
    data: z.date(),
    ordine: z.number().int().min(1),
    durata: z.string().regex(/^\d+:\d{2}$/),
    // Fondo della pagina (con testo bianco) e tinta chiara dei ritornelli.
    colore,
    coloreTenue: colore,
    spotify: indirizzo,
    appleMusic: indirizzo,
    amazonMusic: indirizzo,
    video: z.strictObject({
      url: indirizzo,
      durata: z.string().regex(/^\d+:\d{2}$/),
      immagine: testo,
      descrizioneImmagine: testo,
      presentazione: testo,
    }).optional(),
    // Senza testo la pagina della canzone esce senza la parte "Il testo".
    testo: z.array(z.strictObject({
      nomeEn: testo,
      nomeIt: testo,
      ritornello: z.boolean().optional(),
      en: z.array(testo).min(1),
      it: z.array(testo).min(1),
    })).min(1).optional(),
  }),
});

export const collections = { lezioni, studio, articoli, canzoni };
