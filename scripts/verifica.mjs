// Prova in locale i criteri di accettazione del briefing: un build per ciascuna data, poi controlli sull'HTML.
// Uso: npm run verifica   (richiede "npm run studio")
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { riscriviLink } from '../src/lib/remark-studio.mjs';
import { REPO_STUDIO } from '../src/lib/repo-studio.mjs';

const SITO = 'https://my-ia.it';
// Il primo è noto e innocuo; il secondo lo provoca il --force usato qui sotto.
const AVVISI_NOTI = ['No files found matching "*.md" in directory "src/content/articoli"', 'data store cleared (force)'];
const SCENARI = [
  { data: '2026-12-11', uscite: 0 },
  { data: '2026-12-17', uscite: 3 },
  { data: '2027-02-25', uscite: 30 },
];

// Conteggio delle visite: il solo dominio esterno ammesso, e solo se il codice è impostato.
const CODICE = /goatcounterCode: '([^']*)'/.exec(readFileSync('src/config.ts', 'utf8'))?.[1];
if (CODICE === undefined) throw new Error('goatcounterCode non trovato in src/config.ts');
const SCRIPT_CONTEGGIO = 'https://gc.zgo.at/count.js';
const RIGA_CONTEGGIO = 'Le visite sono contate con GoatCounter, senza cookie.';

let falliti = 0;
function controlla(nome, errori) {
  const elenco = [errori].flat().filter(Boolean);
  if (elenco.length) falliti++;
  console.log(`${elenco.length ? 'FALLITO' : 'ok     '}  ${nome}`);
  for (const e of elenco.slice(0, 8)) console.log(`           ${e}`);
  if (elenco.length > 8) console.log(`           … e altri ${elenco.length - 8}`);
}

const file = (cartella) =>
  readdirSync(cartella, { recursive: true })
    .map((f) => join(cartella, f))
    .filter((f) => statSync(f).isFile());

const ENTITA = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decodifica = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (tutto, e) => {
    if (e[0] !== '#') return ENTITA[e] ?? tutto;
    return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  });
const testoDi = (html) => decodifica(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// Le lezioni di partenza, lette direttamente dai file.
const lezioni = readdirSync('src/content/lezioni')
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((f) => {
    const [, testa, corpo] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join('src/content/lezioni', f), 'utf8'));
    const campo = (nome) => new RegExp(`^${nome}: (.*)$`, 'm').exec(testa)?.[1];
    const stringa = (nome) => (campo(nome) ? JSON.parse(campo(nome)) : undefined);
    return {
      slug: f.slice(0, -3),
      data: campo('data'),
      titolo: stringa('titolo'),
      gancio: stringa('gancio'),
      ricordare: stringa('ricordare'),
      prossima: stringa('prossima'),
      paragrafi: corpo.trim().split(/\n\s*\n/).map((p) => p.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()),
    };
  });

// Gli articoli e le canzoni: data e indirizzo, più quello che serve per l'ordine.
const intestazioni = (cartella) =>
  readdirSync(cartella)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.slice(0, -3), testa: /^---\n([\s\S]*?)\n---/.exec(readFileSync(join(cartella, f), 'utf8'))[1] }))
    .map(({ slug, testa }) => ({ slug, testa, data: /^data: (\S+)/m.exec(testa)?.[1] }));
const articoli = intestazioni('src/content/articoli').map((a) => ({
  ...a,
  url: `/articoli/${a.slug}/`,
  inEvidenza: /^inEvidenza: true$/m.test(a.testa),
}));
const canzoni = intestazioni('src/content/canzoni').map((c) => ({
  ...c,
  url: `/musicia/${c.slug}/`,
  ordine: Number(/^ordine: (\d+)$/m.exec(c.testa)?.[1]),
}));

// I capitoli di oggi non hanno link fra loro: la riscrittura si prova su casi scritti qui.
console.log('== link dello studio');
const CASI = [
  ['04_le_citazioni_inventate.md', '/studi/ippocrate/4-le-citazioni-inventate/'],
  ['04_le_citazioni_inventate.md#x', '/studi/ippocrate/4-le-citazioni-inventate/#x'],
  [`${REPO_STUDIO}/blob/main/studio/10_cosa_rifarei_e_cosa_lasciamo.md`, '/studi/ippocrate/10-cosa-rifarei-e-cosa-lasciamo/'],
  ['99_capitolo_che_non_esiste.md', `${REPO_STUDIO}/blob/main/studio/99_capitolo_che_non_esiste.md`],
  ['../strumenti/README.md', `${REPO_STUDIO}/blob/main/strumenti/README.md`],
  ['../strumenti', `${REPO_STUDIO}/tree/main/strumenti`],
  ['../', `${REPO_STUDIO}/tree/main/`],
  ['https://example.org/x', 'https://example.org/x'],
  ['#ancora', '#ancora'],
];
controlla(
  'capitoli verso pagine del sito, altri file verso GitHub',
  CASI.map(([da, atteso]) => {
    const avuto = riscriviLink(da, 'studio');
    return avuto !== atteso && `${da} -> ${avuto}`;
  }),
);

for (const { data, uscite } of SCENARI) {
  console.log(`\n== DATA_BUILD=${data}`);
  const dist = join('.scratch', `dist-${data}`);
  const build = spawnSync('node_modules/.bin/astro', ['build', '--force', '--outDir', dist], {
    env: { ...process.env, DATA_BUILD: data, ASTRO_TELEMETRY_DISABLED: '1' },
    encoding: 'utf8',
  });
  const uscita = build.stdout + build.stderr;
  controlla('build senza errori', build.status === 0 ? [] : uscita.split('\n').slice(-20));
  if (build.status !== 0) continue;
  controlla(
    'nessun avviso (a parte quello noto sulla cartella articoli vuota)',
    uscita.split('\n').filter((r) => /\bWARN\b/.test(r) && !AVVISI_NOTI.some((a) => r.includes(a))),
  );

  const tutti = file(dist);
  const pagine = tutti.filter((f) => f.endsWith('.html')).map((f) => ({ f: relative(dist, f), html: readFileSync(f, 'utf8') }));
  const leggi = (f) => (existsSync(join(dist, f)) ? readFileSync(join(dist, f), 'utf8') : '');

  const attese = lezioni.filter((l) => l.data <= data);
  const create = pagine.map((p) => /^lezioni\/([^/]+)\/index\.html$/.exec(p.f)?.[1]).filter(Boolean).sort();
  controlla(`pagine delle lezioni: esattamente le prime ${uscite}`, [
    attese.length !== uscite && `dai file risultano ${attese.length} lezioni uscite`,
    JSON.stringify(create) !== JSON.stringify(attese.map((l) => l.slug)) && `trovate: ${create.join(', ')}`,
  ]);

  const serie = leggi('lezioni/index.html');
  const inArrivo = serie.match(/in arrivo · /g)?.length ?? 0;
  const collegate = [...serie.matchAll(/<a class="voce" href="\/lezioni\/([^/"]+)\/"/g)].map((m) => m[1]);
  controlla(`pagina della serie: ${uscite} con link, ${30 - uscite} in arrivo, avanzamento coerente`, [
    inArrivo !== 30 - uscite && `"in arrivo": ${inArrivo}`,
    JSON.stringify(collegate) !== JSON.stringify(attese.map((l) => l.slug)) && `lezioni collegate: ${collegate.length}`,
    !testoDi(serie).includes(`${uscite} lezioni pubblicate su 30`) && 'conteggio errato',
    !serie.includes(`width: ${(uscite / 30) * 100}%`) && 'barra errata',
  ]);

  const testi = [];
  for (const [i, l] of lezioni.entries()) {
    if (l.data > data) continue;
    const html = leggi(`lezioni/${l.slug}/index.html`);
    const prosa = /<div class="prosa" data-testo>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
    const paragrafi = [...prosa.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => testoDi(m[1]));
    if (JSON.stringify(paragrafi) !== JSON.stringify(l.paragrafi)) testi.push(`${l.slug}: il testo differisce`);
    if (prosa.replace(/<p>[\s\S]*?<\/p>/g, '').trim()) testi.push(`${l.slug}: nel testo c'è altro oltre ai paragrafi`);
    const campo = (classe) => testoDi(new RegExp(`class="${classe}">([\\s\\S]*?)</`).exec(html)?.[1] ?? '');
    if (testoDi(/<h1>([\s\S]*?)<\/h1>/.exec(html)?.[1] ?? '') !== l.titolo) testi.push(`${l.slug}: titolo`);
    if (campo('gancio') !== l.gancio) testi.push(`${l.slug}: gancio`);
    if (campo('ricordare-testo') !== l.ricordare) testi.push(`${l.slug}: ricordare`);
    if (l.prossima && campo('vicina-anticipo') !== l.prossima) testi.push(`${l.slug}: prossima`);
    const succ = lezioni[i + 1];
    if (succ && succ.data > data) {
      if (!/<div class="vicina successiva">/.test(html)) testi.push(`${l.slug}: la successiva non uscita non deve essere un link`);
      if (!testoDi(/<div class="vicina successiva">([\s\S]*?)<\/nav>/.exec(html)?.[1] ?? '').includes('in arrivo')) testi.push(`${l.slug}: manca "in arrivo"`);
    }
    if (!testoDi(html).includes("Scritto a quattro mani con Claude")) testi.push(`${l.slug}: manca la firma`);
  }
  controlla(`testo e campi delle ${uscite} lezioni uguali ai file`, testi);

  const rss = leggi('rss.xml');
  const mappa = tutti.filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('');
  const indirizzi = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}>${SITO}(/lezioni/[^<]+/)</${tag}>`, 'g'))].map((m) => m[1]).sort();
  const urlAttesi = JSON.stringify(attese.map((l) => `/lezioni/${l.slug}/`));
  controlla('feed e mappa del sito: solo le lezioni uscite', [
    !rss.includes('<rss') && 'manca rss.xml',
    JSON.stringify(indirizzi(rss, 'link')) !== urlAttesi && 'feed non coerente',
    JSON.stringify(indirizzi(mappa, 'loc')) !== urlAttesi && 'mappa non coerente',
    mappa.includes('/404') && 'la pagina 404 è nella mappa',
  ]);

  const home = leggi('index.html');
  const collegati = (html, segno) => [...html.matchAll(new RegExp(`<a ${segno}(?:="[^"]*")? href="([^"]+)"`, 'g'))].map((m) => m[1]);
  const usciti = articoli.filter((x) => x.data <= data).sort((x, y) => y.data.localeCompare(x.data));
  const scelto = usciti.find((x) => x.inEvidenza) ?? usciti[0];
  const ordineArticoli = scelto ? [scelto, ...usciti.filter((x) => x !== scelto)].map((x) => x.url) : [];
  const uguali = (avuti, attesi) => JSON.stringify(avuti) !== JSON.stringify(attesi) && `trovati: ${avuti.join(', ')}`;
  controlla('home: articolo in evidenza e altri tre, lezioni uscite', [
    uguali(collegati(home, 'data-articolo'), ordineArticoli.slice(0, 4)),
    uguali(collegati(home, 'data-lezione'), attese.map((l) => `/lezioni/${l.slug}/`)),
  ]);
  const elencoArticoli = leggi('articoli/index.html');
  controlla(`articoli: ${ordineArticoli.length} usciti, tutti in elenco e con la loro pagina`, [
    uguali(collegati(elencoArticoli, 'data-articolo'), ordineArticoli),
    ...articoli.map((x) => existsSync(join(dist, x.url)) !== ordineArticoli.includes(x.url) && `pagina non coerente con la data: ${x.url}`),
  ]);

  const canzoniUscite = canzoni.filter((c) => c.data <= data).sort((x, y) => y.ordine - x.ordine);
  controlla(`MusicIA: ${canzoniUscite.length} canzoni in elenco, ognuna con pagina e copertine`, [
    uguali(collegati(leggi('musicia/index.html'), 'data-canzone'), canzoniUscite.map((c) => c.url)),
    new Set(canzoni.map((c) => c.ordine)).size !== canzoni.length && 'due canzoni hanno lo stesso ordine',
    ...canzoni.map((c) => existsSync(join(dist, c.url)) !== canzoniUscite.includes(c) && `pagina non coerente con la data: ${c.url}`),
    ...canzoni.flatMap((c) => ['', '-320'].map((l) => !existsSync(join(dist, `immagini/musicia/${c.slug}${l}.webp`)) && `manca la copertina ${c.slug}${l}.webp`)),
    // Inglese e italiano sono affiancati: ogni strofa deve avere lo stesso numero di versi.
    ...canzoniUscite.flatMap((c) => [...leggi(`${c.url}index.html`).matchAll(/<div class="en"[^>]*>([\s\S]*?)<\/div>\s*<div class="it">([\s\S]*?)<\/div>/g)].map(([, en, it], i) => {
      const versi = (t) => t.match(/<p>/g)?.length ?? 0;
      return versi(en) !== versi(it) && `${c.slug}, strofa ${i + 1}: ${versi(en)} versi in inglese e ${versi(it)} in italiano`;
    })),
  ]);

  const numeri = [...leggi('studi/ippocrate/index.html').matchAll(/<a class="voce" href="\/studi\/ippocrate\/(\d+)-/g)].map((m) => Number(m[1]));
  const capitoli = pagine.filter((p) => /^studi\/ippocrate\/\d+-[^/]+\/index\.html$/.test(p.f));
  const sorgenti = readdirSync('esterni/postmortem/studio').filter((f) => /^\d+_.+\.md$/.test(f)).length;
  controlla(`studio: ${sorgenti} capitoli in ordine da 0 a ${sorgenti - 1}`, [
    capitoli.length !== sorgenti && `pagine: ${capitoli.length}`,
    JSON.stringify(numeri) !== JSON.stringify([...Array(sorgenti).keys()]) && `ordine: ${numeri.join(' ')}`,
  ]);

  const rotti = [];
  const esterni = [];
  const testate = [];
  const esiste = (percorso) => {
    const p = join(dist, decodeURIComponent(percorso));
    return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
  };
  const bersaglio = (percorso) => (percorso.endsWith('/') ? join(percorso, 'index.html') : percorso);
  for (const { f, html } of pagine) {
    for (const [, tag, attributi] of html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/g)) {
      for (const [, nome, grezzo] of attributi.matchAll(/\s(href|src|srcset|content|action|poster)="([^"]*)"/g)) {
        const valore = decodifica(grezzo);
        if (nome === 'content' && !/^(https?:)?\/\//.test(valore)) continue;
        const locale = valore.startsWith(SITO) ? valore.slice(SITO.length) || '/' : valore;
        // Risorse che il browser carica da solo; i link <a> verso l'esterno non sono chiamate.
        const risorsa =
          nome !== 'href' ? nome !== 'content' || /^https?:/.test(valore)
          : tag === 'link' && /rel="(stylesheet|icon|apple-touch-icon|preload|modulepreload|preconnect|dns-prefetch)"/.test(attributi);
        if (/^(https?:)?\/\//.test(locale)) {
          const ammesso = CODICE && tag === 'script' && nome === 'src' && valore === SCRIPT_CONTEGGIO;
          if (risorsa && !ammesso) esterni.push(`${f}: <${tag}> ${valore}`);
          continue;
        }
        if (/^(mailto|tel):/.test(locale)) continue;
        const [percorso, ancora] = locale.split('#');
        if (percorso && !percorso.startsWith('/')) rotti.push(`${f}: percorso relativo "${valore}"`);
        else if (percorso && !esiste(percorso)) rotti.push(`${f}: ${valore}`);
        else if (ancora && !leggi(percorso ? bersaglio(percorso) : f).includes(`id="${decodeURIComponent(ancora)}"`)) rotti.push(`${f}: ancora ${valore}`);
      }
    }
    const conta = (re) => html.match(re)?.length ?? 0;
    for (const [cosa, re] of [
      ['un solo h1', /<h1[\s>]/g],
      ['title', /<title>[^<]+<\/title>/g],
      ['descrizione', /<meta name="description" content="[^"]+"/g],
      ['indirizzo canonico', /<link rel="canonical" href="https:\/\/my-ia\.it\//g],
      ['immagine di anteprima', /<meta property="og:image" content="https:\/\/my-ia\.it\/anteprima\.png"/g],
      ['lang="it"', /<html lang="it">/g],
    ]) {
      if (conta(re) !== 1) testate.push(`${f}: ${cosa} (${conta(re)})`);
    }
  }
  for (const f of tutti.filter((f) => /\.(css|html)$/.test(f))) {
    for (const [, url] of readFileSync(f, 'utf8').matchAll(/(?:url\(|@import )["']?((?:https?:)?\/\/[^"')\s]+)/g)) {
      esterni.push(`${relative(dist, f)}: ${url}`);
    }
    for (const [, url] of readFileSync(f, 'utf8').matchAll(f.endsWith('.css') ? /url\(["']?(\/[^"')]+)/g : /(?!)/g)) {
      if (!esiste(url)) rotti.push(`${relative(dist, f)}: ${url}`);
    }
  }
  // Gli script scritti nella pagina o generati dal build non devono contenere indirizzi esterni.
  const script = [
    ...pagine.flatMap(({ f, html }) => [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => [f, m[1]])),
    ...tutti.filter((f) => f.endsWith('.js')).map((f) => [relative(dist, f), readFileSync(f, 'utf8')]),
  ];
  for (const [f, corpo] of script) {
    for (const [url] of corpo.matchAll(/(?:https?:)?\/\/[\w$-]+\.[^\s'"`]+/g)) esterni.push(`${f}: indirizzo in uno script ${url}`);
  }

  const conteggio = [];
  for (const { f, html } of pagine) {
    const tag = [...html.matchAll(/<script\b[^>]*data-goatcounter="([^"]*)"[^>]*>/g)];
    const righe = testoDi(html).split(RIGA_CONTEGGIO).length - 1;
    const atteso = CODICE ? 1 : 0;
    if (tag.length !== atteso) conteggio.push(`${f}: script di conteggio (${tag.length})`);
    else if (atteso && (tag[0][1] !== `https://${CODICE}.goatcounter.com/count` || !tag[0][0].includes(`src="${SCRIPT_CONTEGGIO}"`))) {
      conteggio.push(`${f}: script di conteggio con indirizzi inattesi`);
    }
    if (righe !== atteso) conteggio.push(`${f}: riga sul conteggio (${righe})`);
    if (/data-contatore|counter\/TOTAL|class="(cifre|visite)"/.test(html)) conteggio.push(`${f}: c'è un contatore visibile`);
  }
  controlla('conteggio visite: script e riga su ogni pagina, nessun contatore visibile', conteggio);

  controlla('nessun link interno rotto', rotti);
  controlla('nessuna risorsa da domini esterni, a parte lo script di GoatCounter', esterni);
  controlla('ogni pagina: un h1, title, descrizione, canonico, anteprima, lang', testate);
  controlla('servizio: 404, robots.txt, CNAME', ['404.html', 'robots.txt', 'CNAME', 'sitemap-index.xml'].filter((f) => !existsSync(join(dist, f))));
}

console.log(falliti ? `\n${falliti} controlli falliti` : '\nTutti i controlli passano');
process.exit(falliti ? 1 : 0);
