/** Data di riferimento del build, AAAA-MM-GG: DATA_BUILD se presente, altrimenti oggi a Roma. */
function calcolaOggi(): string {
  const forzata = process.env.DATA_BUILD;
  if (forzata) {
    const d = new Date(`${forzata}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(forzata) || Number.isNaN(d.getTime()) || iso(d) !== forzata) {
      throw new Error(`DATA_BUILD non valida: "${forzata}" (formato atteso AAAA-MM-GG)`);
    }
    return forzata;
  }
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

// Le date dei contenuti sono giorni di calendario letti come mezzanotte UTC: si formattano in UTC.
export const iso = (d: Date): string => d.toISOString().slice(0, 10);

const formato = (opzioni: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...opzioni });

const giornoMese = formato({ day: 'numeric', month: 'short' });
const breve = formato({ day: 'numeric', month: 'short', year: 'numeric' });
const estesa = formato({ day: 'numeric', month: 'long', year: 'numeric' });

export const dataGiornoMese = (d: Date) => giornoMese.format(d);
export const dataBreve = (d: Date) => breve.format(d);
export const dataEstesa = (d: Date) => estesa.format(d);

export const OGGI = calcolaOggi();
export const uscita = (d: Date): boolean => iso(d) <= OGGI;
