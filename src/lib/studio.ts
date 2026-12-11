import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { getCollection } from 'astro:content';
import { CARTELLA_STUDIO, REPO_STUDIO, daNomeCapitolo } from './repo-studio.mjs';
import remarkStudio from './remark-studio.mjs';

export { REPO_STUDIO };
export const STUDIO = {
  titolo: 'ippocrate.ai, un post-mortem',
  url: '/studi/ippocrate/',
  sommario:
    "Cosa ho imparato costruendo da solo un software con l'IA: gli errori da non ripetere e ciò che ha funzionato.",
};

const README = join(CARTELLA_STUDIO, 'README.md');

function leggiReadme(): string {
  if (!existsSync(README)) {
    throw new Error('Studio non trovato in esterni/postmortem: esegui "npm run studio".');
  }
  return readFileSync(README, 'utf8');
}

export async function capitoli() {
  leggiReadme();
  const voci = await getCollection('studio');
  if (voci.length === 0) throw new Error('Nessun capitolo in esterni/postmortem/studio.');
  return voci
    .map((voce) => {
      const file = voce.filePath!.split('/').pop()!;
      const { numero, slug } = daNomeCapitolo(file);
      const intestazione = /^# +(.+)$/m.exec(voce.body ?? '')?.[1];
      if (!intestazione) throw new Error(`Capitolo senza titolo: ${file}`);
      return {
        voce,
        numero,
        slug,
        // "1. Perché abbiamo spento" -> il numero è già mostrato a parte.
        titolo: intestazione.replace(new RegExp(`^${numero}\\.\\s+`), '').trim(),
        url: `${STUDIO.url}${slug}/`,
        sorgente: `${REPO_STUDIO}/blob/main/studio/${file}`,
      };
    })
    .sort((a, b) => a.numero - b.numero);
}

/** I paragrafi di apertura del README, prima di "## Lo studio", senza la firma in corsivo. */
export async function presentazione(): Promise<string> {
  const paragrafi = leggiReadme()
    .split(/^## Lo studio\s*$/m)[0]
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith('#') && !p.startsWith('*'))
    .slice(0, 2);
  if (paragrafi.length === 0) throw new Error('Presentazione non trovata nel README dello studio.');
  const processore = await createMarkdownProcessor({ smartypants: false, remarkPlugins: [remarkStudio] });
  const { code } = await processore.render(paragrafi.join('\n\n'), { fileURL: pathToFileURL(README) });
  return code;
}

/** Le righe di aggancio del README, una per capitolo; chi manca resta senza. */
export function agganci(): Map<number, string> {
  const elenco = leggiReadme().split(/^## Lo studio\s*$/m)[1]?.split(/^## /m)[0] ?? '';
  const mappa = new Map<number, string>();
  for (const voce of elenco.split(/\n(?=\d+\. )/)) {
    // La voce finisce alla prima riga vuota: dopo l'ultima il README continua.
    const m = /\]\(studio\/(\d+)_[^)]*\):\s*([\s\S]+)/.exec(voce.split(/\r?\n\s*\r?\n/)[0]);
    if (m) mappa.set(Number(m[1]), m[2].replace(/\s+/g, ' ').trim());
  }
  return mappa;
}
