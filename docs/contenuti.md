# Aggiungere contenuti

## Un articolo

Un file in `src/content/articoli/`. Il nome del file è l'indirizzo della pagina e non si cambia più.

```yaml
titolo: "…"
data: 2026-12-27          # esce da solo in questo giorno
argomento: Opinioni       # facoltativo: Opinioni, Laboratorio o MusicIA
sommario: "…"
inEvidenza: true          # facoltativo: di norma in evidenza c'è l'articolo più recente
```

Un argomento nuovo si aggiunge in `ARGOMENTI` (`src/config.ts`) e, con il suo colore, in `src/lib/tinte.ts`.

## Una canzone

Un file in `src/content/canzoni/`, più due copertine quadrate in `public/immagini/musicia/`: `<nome>.webp` (900 px) e `<nome>-320.webp` (320 px). `ordine` è il numero d'uscita: le più recenti vengono prima.

I testi vanno in coda all'intestazione, una strofa alla volta, con lo stesso numero di versi nelle due lingue. Senza `testo` la pagina esce senza quella parte.

```yaml
testo:
  - nomeEn: "Verse 1"
    nomeIt: "Strofa 1"
    en: ["…", "…"]
    it: ["…", "…"]
  - nomeEn: "Chorus"
    nomeIt: "Ritornello"
    ritornello: true
    en: ["…"]
    it: ["…"]
```

Il testo di "Chi sono" è in `src/pages/chi-sono.astro`. Prima di un push: `npm run verifica`.
