# Report di avvio: sito my-ia.it

11 dicembre 2026. Prima costruzione del sito, fatta in locale; il push su `main` è stato autorizzato dopo. Nessuna release, nessuna modifica alle impostazioni di GitHub o al DNS.

## Cosa è stato fatto

- Progetto Astro con le pagine del briefing: home, serie, lezioni, studi, studio con 11 capitoli, articoli, chi sono, 404, `rss.xml`, mappa del sito, `robots.txt`.
- Uscita automatica per data (fuso `Europe/Rome`, forzabile con `DATA_BUILD`).
- Conteggio delle visite con GoatCounter (codice `my-ia`): sul sito non compare alcun numero, i totali si leggono nel pannello.
- Workflow `.github/workflows/deploy.yml`: a ogni push su `main`, tre volte ogni mattina (4:37, 6:23 e 7:41 UTC, cioè 5:37, 7:23 e 8:41 in inverno) e a mano. Solo sui push esegue `npm run verifica` prima del build.
- Icona del sito e immagine di anteprima ricavate dal logo.
- `npm run studio` (clona o aggiorna lo studio) e `npm run verifica` (prova i criteri sulle tre date).
- Revisione del codice da parte di un agente separato, che ha visto solo specifica e codice; i difetti corretti sono nel commit «Correzioni dalla revisione».

## Versioni usate

| Cosa | Versione |
| --- | --- |
| Node / npm | 24.19.0 (nvm, in WSL) / 11.17.0 |
| astro | 7.5.0 |
| @astrojs/markdown-remark, rss, sitemap | 7.4.0, 4.0.20, 3.7.7 |
| @fontsource/inter, space-grotesk | 5.3.1 |
| sharp (solo per generare le immagini) | 0.35.6 |
| Action | `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5`, Node 24 |

Versioni delle action prese dalla [guida di Astro](https://docs.astro.build/en/guides/deploy/github) l'11 dicembre 2026.

## Comandi utili

```bash
cd ~/projects/my-ia.it
npm run studio                          # clona o aggiorna lo studio
DATA_BUILD=2026-12-17 npm run dev       # sito in locale: http://localhost:4321/
npm run dev                             # come sopra, con la data di oggi
DATA_BUILD=2026-12-17 npm run build && npm run preview   # versione generata, stesso indirizzo
npm run verifica                        # i controlli sulle tre date
npm run immagini                        # rigenera icona e anteprima se cambia il logo
```

Serve il Node di WSL (nvm). In una shell senza nvm, `npm` è quello di Windows: prima `source ~/.nvm/nvm.sh`.

## Criteri di accettazione

| Criterio | Esito | Come è stato provato |
| --- | --- | --- |
| Build senza errori e senza avvisi sullo schema | **Passato** | Build sulle tre date e da un clone pulito con `npm ci`. Resta un avviso non di schema: «No files found» sulla cartella `articoli` vuota; sparisce col primo articolo |
| `DATA_BUILD=2026-12-17`: lezioni 1–3, la 4 non esiste, 27 «in arrivo» | **Passato** | `npm run verifica` |
| `DATA_BUILD=2027-02-25`: tutte le 30 lezioni | **Passato** | `npm run verifica` |
| `DATA_BUILD=2026-12-11` (in più): zero lezioni, home, serie, feed e mappa funzionanti | **Passato** | `npm run verifica` e schermate |
| Testo delle lezioni uguale ai file | **Passato** | Confronto paragrafo per paragrafo, più titolo, gancio, riquadro e anticipo |
| Home, serie e lezione come il mockup, a 1280 e 390 px | **Passato, con le eccezioni sotto** | Chromium headless già installato: posizione (tolleranza 2 px) e stile di ogni testo, con un link LinkedIn di prova |
| Studio completo, in ordine, link interni funzionanti | **Passato** | 11 capitoli, da 0 a 10. Oggi i capitoli non hanno link fra loro: la riscrittura è provata su casi di prova |
| Nessun link interno rotto | **Passato** | Tutti gli `href` e `src`, ancore comprese, sulle tre date |
| Nessun dominio esterno | **Passato** | L'unico dominio esterno caricato è quello di GoatCounter (`gc.zgo.at`). I link cliccabili verso GitHub e Creative Commons restano: non sono chiamate |
| Con lo script bloccato la pagina resta integra | **Passato** | Chromium headless con `gc.zgo.at` bloccato: pagina e piè di pagina completi |
| Il contatore mostra il totale delle visite | **Non si applica** | Scelta cambiata: il contatore non è visibile sul sito |
| Le visite vengono contate | **Non verificabile** | Si vede solo nel pannello GoatCounter |
| Workflow su push e avvio manuale | **Non verificabile: da verificare dopo il push** | Si vede nella scheda Actions dopo il primo push; l'avvio manuale va provato a parte |
| Esiste questo report | **Passato** | |

## Segnaposto rimasti

Nessuno.

## Scostamenti dal briefing e dal mockup

- **Contatore non visibile:** per scelta di Maurizio (11 dicembre 2026) non ci sono le sei cifre previste dal briefing. Restano lo script di conteggio e, nel piè di pagina, la riga «Le visite sono contate con GoatCounter, senza cookie.»
- **Titolo della home sotto i 470 px:** corpo ridotto (circa 43 px a 390 px invece di 52). Anche il mockup, a 390 px, scorre in orizzontale (413 px) per la parola «dell'intelligenza».
- **Pagina lezione:** il riquadro «Da ricordare» e l'anticipo della successiva vengono dai file, che differiscono un poco dal mockup (`=` invece di `:`, e una frase in più). Il testo dei file non si tocca.
- **Con zero lezioni:** al posto di «Comincia dalla lezione 1» c'è la data di uscita, senza link; la home dice quando esce la prima.
- **Frasi che scadono:** «una nuova ogni martedì, giovedì e sabato» sparisce a serie completa; «Gli articoli … compariranno qui» sparisce col primo articolo.
- **Presentazione dello studio:** i primi due paragrafi del README, così come sono. Il secondo comincia con «Questo repository», che su un sito suona un po' strano: se non ti piace, si prende solo il primo.
- **Indice dei capitoli:** sotto ogni titolo c'è la riga di aggancio del README.
- **Aggiunte:** pagina per il singolo articolo (`/articoli/nome/`), controllo che ferma il build su date impossibili (`2027-02-30` passava lo schema), script `verifica` e `immagini`.
- La cartella `en/` del repository dello studio (traduzioni dei capitoli 0 e 1) non è pubblicata: il briefing chiede solo `studio/`.

## Punti aperti

**Per il primo deploy**

In *Settings > Pages*, la Source deve essere **GitHub Actions** (passi 1 e 2 della sezione «Dominio»). Se al momento del push non lo era, il job `deploy` fallisce: si imposta e si rilancia il workflow a mano.

**Autore dei commit (fatto)**

Tutti i commit hanno come autore e committer `Maurizio Acampora <44978062+Zaky63@users.noreply.github.com>`, riscritti prima del primo push. L'impostazione è solo nella configurazione locale di questo repository: negli altri vale ancora quella globale.

**Controlli nel workflow (fatto)**

`npm run verifica` gira solo sui push (`github.event_name == 'push'`), prima del build; non usa un browser, quindi è eseguita per intero. Il build pianificato e l'avvio manuale la saltano, così un errore non blocca l'uscita di una lezione. Ne segue un limite: se un push non passa i controlli non viene pubblicato subito, ma il build pianificato successivo (o un avvio manuale) pubblica comunque lo stato di `main`. Un'esecuzione rossa va quindi corretta prima del mattino dopo.

**Regola dei 60 giorni (verificata)**

La [documentazione di GitHub](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/disabling-and-enabling-a-workflow) dice: «In a public repository, scheduled workflows are automatically disabled when no repository activity has occurred in 60 days.» I 60 giorni si contano dall'ultima attività su GitHub, quindi dal push e non dai commit locali. Se il primo push è dell'11 o 12 dicembre e poi non succede altro, il limite cade il **9 o 10 febbraio 2027** e le lezioni dalla 24 (11 febbraio) in poi non uscirebbero da sole. Basta un nuovo push entro fine gennaio.

**Rischi e note**

- **Build pianificato non partito (12 dicembre 2026):** il cron delle 4:15 UTC non ha prodotto nessuna esecuzione `schedule` (l'elenco di Actions mostra solo push e avvii manuali) e la lezione 1 è uscita con un avvio manuale alle 19:05 UTC. Per questo i build pianificati ora sono tre al mattino; GitHub può comunque ritardarli o scartarli, e se tutti e tre mancano si lancia il workflow a mano.
- Le modifiche al repository dello studio arrivano sul sito al build successivo (al massimo il giorno dopo, o con un avvio manuale).
- `npm audit`: 4 vulnerabilità moderate in `css-what`, usata da `svgo` dentro Astro in fase di build. La correzione proposta da npm declassa Astro: non applicata.
- Nella home il testo del mockup scrive «Ippocrate.ai» maiuscolo, il resto del sito «ippocrate.ai». Lasciato com'è.
- Refusi: lezioni e capitoli non sono stati riletti per cercarne, e nessun testo è stato modificato.
