import { resolve } from 'node:path';

export const REPO_STUDIO = 'https://github.com/Zaky63/ippocrate-ai-postmortem';
export const CARTELLA_STUDIO = resolve(process.cwd(), 'esterni/postmortem');

/** "01_perche_abbiamo_spento" -> { numero: 1, slug: "1-perche-abbiamo-spento" } */
export function daNomeCapitolo(nome) {
  const m = /^(\d+)_(.+?)(\.md)?$/.exec(nome);
  if (!m) throw new Error(`Capitolo senza prefisso numerico: ${nome}`);
  return { numero: Number(m[1]), slug: `${Number(m[1])}-${m[2].replaceAll('_', '-')}` };
}
