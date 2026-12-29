import { getCollection, type CollectionEntry } from 'astro:content';
import { readFileSync } from 'node:fs';
import { iso, uscita } from './date';

export type Lezione = CollectionEntry<'lezioni'> & { uscita: boolean };

// Il parser YAML accetta il 30 febbraio e lo sposta a marzo senza dire niente:
// la data letta deve coincidere con quella scritta nel file.
function controllaData(voce: { id: string; filePath?: string; data: { data: Date } }) {
  const scritta = /^data:[ \t]*([^\s#]+)/m.exec(readFileSync(voce.filePath!, 'utf8'))?.[1];
  if (scritta !== iso(voce.data.data)) {
    throw new Error(`Data non valida in ${voce.filePath}: "${scritta}" (formato atteso AAAA-MM-GG)`);
  }
}

export const urlLezione = (l: { id: string }) => `/lezioni/${l.id}/`;
export const urlArticolo = (a: { id: string }) => `/articoli/${a.id}/`;

/** Tutte le lezioni in ordine di numero, uscite e non. Una lezione non uscita non va mai collegata. */
export async function tutteLeLezioni(): Promise<Lezione[]> {
  const voci = await getCollection('lezioni');
  const ordinate = voci.sort((a, b) => a.data.numero - b.data.numero);
  ordinate.forEach((l, i) => {
    controllaData(l);
    if (l.data.numero !== i + 1) {
      throw new Error(`Numerazione delle lezioni non continua: attesa la ${i + 1}, trovata la ${l.data.numero} (${l.id})`);
    }
  });
  return ordinate.map((l) => ({ ...l, uscita: uscita(l.data.data) }));
}

export const urlCanzone = (c: { id: string }) => `/musicia/${c.id}/`;

/** Canzoni già uscite, dalla più recente. */
export async function canzoniUscite() {
  const voci = await getCollection('canzoni');
  voci.forEach(controllaData);
  return voci.filter((c) => uscita(c.data.data)).sort((a, b) => b.data.ordine - a.data.ordine);
}

const NUMERI = ['zero', 'una', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci'];
/** "Cinque canzoni", "Una canzone", "12 canzoni". */
export const quanteCanzoni = (n: number): string => {
  const parola = NUMERI[n] ?? String(n);
  return `${parola[0].toUpperCase()}${parola.slice(1)} ${n === 1 ? 'canzone' : 'canzoni'}`;
};

/** Articoli già usciti: prima quello in evidenza, poi gli altri dal più recente. */
export async function articoliConEvidenza() {
  const articoli = await articoliUsciti();
  const scelto = articoli.find((a) => a.data.inEvidenza) ?? articoli[0];
  return scelto ? [scelto, ...articoli.filter((a) => a !== scelto)] : [];
}

/** Articoli già usciti, dal più recente. */
export async function articoliUsciti() {
  // Con la cartella vuota getCollection stamperebbe un avviso: si chiede la raccolta solo se c'è qualcosa.
  if (Object.keys(import.meta.glob('../content/articoli/*.md')).length === 0) return [];
  const voci = await getCollection('articoli');
  voci.forEach(controllaData);
  return voci
    .filter((a) => uscita(a.data.data))
    .sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

/** Lezioni uscite e articoli, dal più recente. */
export async function ultimiContenuti() {
  const lezioni = (await tutteLeLezioni())
    .filter((l) => l.uscita)
    .map((l) => ({
      titolo: l.data.titolo,
      data: l.data.data,
      url: urlLezione(l),
      raccolta: `Ma cos'è un'IA? · lezione ${l.data.numero}`,
      sommario: l.data.gancio,
    }));
  const articoli = (await articoliUsciti()).map((a) => ({
    titolo: a.data.titolo,
    data: a.data.data,
    url: urlArticolo(a),
    raccolta: 'Articolo',
    sommario: a.data.sommario,
  }));
  return [...lezioni, ...articoli].sort((a, b) => b.data.getTime() - a.data.getTime());
}

export const minutiDiLettura = (testo: string): number =>
  Math.max(1, Math.ceil(testo.split(/\s+/).filter(Boolean).length / 200));

export const conteggioLezioni = (uscite: number, totale: number): string =>
  `${uscite} ${uscite === 1 ? 'lezione pubblicata' : 'lezioni pubblicate'} su ${totale}`;
