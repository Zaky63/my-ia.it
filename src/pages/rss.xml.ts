import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITO } from '../config';
import { ultimiContenuti } from '../lib/contenuti';

export async function GET(contesto: APIContext) {
  const contenuti = await ultimiContenuti();
  return rss({
    title: SITO.nome,
    description: SITO.descrizione,
    site: contesto.site!,
    customData: '<language>it-it</language>',
    items: contenuti.map((c) => ({
      title: c.titolo,
      pubDate: c.data,
      description: c.sommario,
      link: c.url,
    })),
  });
}
