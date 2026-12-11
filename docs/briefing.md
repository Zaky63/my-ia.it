# Briefing per Claude Code: sito my-ia.it

Dec 10, 2026 · @Maurizio

Costruire il sito statico my-ia.it con Astro, pubblicarlo su GitHub Pages e collegarlo al dominio registrato su Aruba, senza toccare la posta.

## Obiettivo e perimetro

Il sito è una raccolta degli articoli di Maurizio Acampora: oggi la serie “Ma cos'è un'IA?” (30 lezioni) e lo studio “ippocrate.ai, un post-mortem” (11 capitoli), domani altri articoli singoli.

Da costruire:

- un progetto Astro in un nuovo repository pubblico `Zaky63/my-ia.it`;
- le pagine elencate in “Pagine e indirizzi”, fedeli al mockup allegato;
- un workflow GitHub Actions che genera e pubblica il sito su GitHub Pages a ogni push e una volta al giorno;
- l'uscita automatica di ogni lezione alla sua data;
- un contatore delle visite “vecchio stile” nel piè di pagina.

Fuori perimetro:

- codice lato server, database, form, aree riservate;
- commenti, newsletter, pagina servizi;
- cookie, profilazione dei visitatori e risorse di terze parti, con la sola eccezione del contatore delle visite;
- modifiche al repository `Zaky63/ippocrate-ai-postmortem`, che resta la fonte dello studio e si legge soltanto;
- modifiche ai record DNS: li inserisce Maurizio su Aruba seguendo la sezione “Dominio”.

## Decisioni già prese

Queste scelte sono ratificate e non vanno ridiscusse durante il lavoro.

| Tema | Scelta | Motivo |
| --- | --- | --- |
| Hosting | GitHub Pages, piano gratuito | Dominio e posta restano su Aruba; al DNS si aggiungono solo i record del sito |
| Repository | Pubblico, `Zaky63/my-ia.it` | Lo richiede il piano gratuito; le lezioni future restano leggibili nel repository |
| Generatore | Astro, ultima versione stabile | Il mockup è HTML e CSS, i contenuti sono Markdown |
| Pubblicazione | GitHub Actions: a ogni push su `main`, ogni mattina e a mano | Le lezioni escono alla loro data senza interventi |
| Studio | Letto a ogni build dalla cartella `studio/` di `Zaky63/ippocrate-ai-postmortem` | Una sola sorgente per sito e GitHub |
| Stile | Quello del mockup: verde scuro e crema, Space Grotesk e Inter | Sono i colori del logo |
| Firma | “Scritto a quattro mani con Claude. Le scelte, e la responsabilità di quello che c'è scritto, sono mie.” in fondo a ogni lezione | Voluta da Maurizio |
| Contatti | m.acampora@my-ia.it, GitHub e LinkedIn nel piè di pagina |  |
| Contatore | GoatCounter, servizio ospitato gratuito, con il totale delle visite mostrato nel piè di pagina | Il sito non ha codice lato server; GoatCounter non usa cookie |
| Lingua | Italiano, `lang="it"` su ogni pagina |  |

## Materiali di partenza

Il pacchetto `my-ia-materiali.zip` contiene tutto ciò che non va riscritto.

| Percorso | Contenuto | Uso |
| --- | --- | --- |
| `lezioni/` | 30 file Markdown, uno per lezione, con intestazione e data di uscita | Copiarli in `src/content/lezioni/` senza cambiarne il testo |
| `mockup/home.html`, `serie.html`, `lezione.html` | Le tre schermate di riferimento | Riprodurne struttura, colori, spaziature e testi; non pubblicarle così come sono |
| `mockup/lampada.png` | Logo, 600×600 px | Apertura della home; base per icona del sito e immagine di anteprima |
| `README.md` | Campi delle lezioni, colori, caratteri | Riferimento durante il lavoro |

Altre due fonti:

- il mockup navigabile: [my-ia.it: mockup del sito](https://claude.ai/artifact/4tQ67SLeTNVoZY5NspoTew);
- lo studio: [Zaky63/ippocrate-ai-postmortem](https://github.com/Zaky63/ippocrate-ai-postmortem), cartella `studio/`, capitoli numerati da 0 a 10.

## Repository e contenuti

Il sito ha tre raccolte di contenuti, definite in `src/content.config.ts` con il loader `glob` di Astro.

```text
my-ia.it/
├── .github/workflows/deploy.yml
├── astro.config.mjs        site: 'https://my-ia.it', nessun base
├── src/
│   ├── content.config.ts   raccolte: lezioni, studio, articoli
│   ├── content/
│   │   ├── lezioni/        i 30 file del pacchetto
│   │   └── articoli/       vuota per ora
│   ├── layouts/            pagina base, pagina di lettura
│   ├── components/         testata, piè di pagina, scheda raccolta, riga elenco, precedente e successiva, contatore
│   └── pages/              vedi “Pagine e indirizzi”
├── public/                 logo, icona del sito, robots.txt
├── esterni/postmortem/     copia in sola lettura dello studio, esclusa da Git
└── docs/                   questo briefing e il report finale
```

| Raccolta | Sorgente | Campi | Ordine |
| --- | --- | --- | --- |
| `lezioni` | `src/content/lezioni/*.md` | `numero`, `titolo`, `blocco`, `nomeBlocco`, `data`, `gancio`, `ricordare`, `prossima` (facoltativo) | Per `numero` |
| `studio` | `esterni/postmortem/studio/*.md` | Da ricavare leggendo i file: ordine dal prefisso numerico, titolo dal primo titolo del file | Per prefisso, da 0 a 10 |
| `articoli` | `src/content/articoli/*.md` | `titolo`, `data`, `sommario` | Per `data`, dal più recente |

Regole:

- Lo schema delle lezioni è validato: un campo mancante o una data non valida fanno fallire il build.
- Il testo di lezioni e capitoli non si modifica. Un refuso si segnala nel report.
- Lo studio arriva in `esterni/postmortem` con uno script `npm run studio` in locale e con un secondo checkout nel workflow.
- Nei capitoli, i link ad altri capitoli diventano link alle pagine del sito; i link ad altri file del repository diventano indirizzi assoluti su GitHub.
- Se la struttura reale di `studio/` non corrisponde a quanto descritto qui, fermarsi e chiedere.

## Pagine e indirizzi

Tre pagine hanno un mockup; le altre riusano gli stessi componenti.

| Indirizzo | Pagina | Contenuto |
| --- | --- | --- |
| `/` | Home | Come `mockup/home.html`: apertura con logo, raccolte, ultimi articoli (i cinque più recenti tra lezioni uscite e articoli) |
| `/lezioni/` | Serie | Come `mockup/serie.html`: cinque blocchi; lezioni uscite con link, future “in arrivo” con la data; contatore e barra di avanzamento calcolati |
| `/lezioni/NN-titolo/` | Lezione | Come `mockup/lezione.html`: gancio, testo, riquadro “Da ricordare”, precedente e successiva, firma, indice del blocco a lato |
| `/studi/` | Studi | Elenco degli studi; oggi uno solo |
| `/studi/ippocrate/` | Studio | Titolo, presentazione tratta dal README, indice dei capitoli, link al repository, licenza CC BY 4.0 del testo |
| `/studi/ippocrate/N-titolo/` | Capitolo | Stesso modello della lezione: indice a lato, precedente e successivo, link “Sorgente su GitHub” |
| `/articoli/` | Articoli | Elenco per data; oggi una riga che dice che arriveranno |
| `/chi-sono/` | Chi sono | Nome, due righe di presentazione, contatti |
| `/rss.xml`, mappa del sito, `/robots.txt`, pagina 404 | Servizio | Feed di lezioni uscite e articoli; mappa per i motori di ricerca; pagina non trovata nello stile del sito |

Regole comuni:

- Nella pagina lezione la scheda “successiva” mostra il campo `prossima`. Se la lezione successiva non è ancora uscita, mostra “in arrivo” con la data e nessun link.
- A larghezza da telefono il menu va a capo e le colonne si impilano, come nel mockup.
- Ogni pagina ha un solo titolo principale, `title` e descrizione propri, indirizzo canonico e immagine di anteprima con il logo.
- I caratteri si servono dal sito stesso.

Contatore delle visite, nel piè di pagina di tutte le pagine:

- Aspetto da contatore di una volta: l'etichetta “Visite” seguita da sei cifre in caselle affiancate, con gli zeri iniziali. Caselle `#1F2B27`, cifre `#F3EEE4`, carattere Space Grotesk.
- Il conteggio usa lo script di GoatCounter; il numero si legge dall'indirizzo JSON del totale del sito (percorso `TOTAL`) e si disegna con il markup del sito, senza iframe e senza marchio.
- Se lo script è bloccato o la risposta non arriva, il contatore non compare e la pagina resta integra.
- Sotto il contatore una riga: “Le visite sono contate con GoatCounter, senza cookie.”
- Il codice del sito GoatCounter sta in una sola costante di configurazione.

## Pubblicazione

Una lezione compare sul sito il giorno della sua `data`, senza interventi manuali.

Regola di uscita:

- Il build include una lezione solo se la sua `data` è oggi o un giorno passato, nel fuso `Europe/Rome`.
- Una lezione futura non genera la sua pagina e non compare in home, feed e mappa del sito. Nella pagina della serie compare come “in arrivo”, senza link.
- La data di riferimento si può forzare con la variabile `DATA_BUILD` (per esempio `DATA_BUILD=2026-12-17`), per provare in locale lo stato del sito in un giorno qualsiasi.

Workflow `.github/workflows/deploy.yml`:

1. Partire dallo YAML della guida ufficiale di Astro per GitHub Pages, con le versioni delle action indicate dalla guida al momento del lavoro. Il 10 dicembre 2026 sono `actions/checkout@v7`, `withastro/action@v6` e `actions/deploy-pages@v5` ([guida](https://docs.astro.build/en/guides/deploy/github)).
2. Aggiungere agli eventi `schedule` con cron `15 4 * * *`. L'orario è in UTC: sono le 5:15 italiane in inverno e le 6:15 in estate.
3. Aggiungere prima del build un secondo checkout di `Zaky63/ippocrate-ai-postmortem` nella cartella `esterni/postmortem`.
4. Impostare `TZ: Europe/Rome` per il build.
5. Registrare nel repository il file di lock del gestore di pacchetti: l'action lo usa per riconoscerlo.

Configurazione di Astro: `site: 'https://my-ia.it'` e nessun `base`.

Un rischio da verificare nella documentazione di GitHub e riportare nel report: nei repository pubblici i workflow pianificati vengono disattivati dopo 60 giorni senza attività. La serie dura 75 giorni, dal 12 dicembre 2026 al 25 febbraio 2027.

## Dominio

Il DNS resta su Aruba: si aggiungono i record del sito e non si toccano quelli della posta.

Ordine dei passi, come indica la documentazione di GitHub ([fonte](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)):

1. Su GitHub, nelle impostazioni dell'account alla voce Pages, verificare il dominio `my-ia.it`. GitHub indica un record TXT da creare su Aruba.
2. Nel repository, in Settings > Pages, scegliere GitHub Actions come Source e inserire `my-ia.it` come dominio personalizzato. Questo passo viene prima del DNS.
3. Nel pannello DNS di Aruba, inserire i record della tabella: prima quelli del dominio, poi il CNAME di `www`.
4. Controllare con `Resolve-DnsName my-ia.it` su Windows o `dig my-ia.it` su Linux. La propagazione può richiedere fino a 24 ore.
5. Attivare Enforce HTTPS quando l'opzione diventa disponibile, entro 24 ore.

| Tipo | Nome | Valore |
| --- | --- | --- |
| A | `@` (my-ia.it) | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `zaky63.github.io` |
| TXT | Quello indicato da GitHub al passo 1 | Quello indicato da GitHub |

Attenzioni:

- Prima di cambiare qualcosa, salvare una copia della zona DNS attuale.
- I record A e CNAME che Aruba ha creato per `@` e `www` vanno sostituiti, non affiancati.
- I record MX, i record TXT della posta e i nomi usati dalla posta (per esempio `mail`, `pop3`, `imap`, `smtp`, `webmail`) restano come sono.
- Nessun record jolly del tipo `*.my-ia.it`.
- Con la pubblicazione tramite Actions GitHub ignora il file `CNAME`. La guida di Astro chiede comunque `public/CNAME` con dentro `my-ia.it`: aggiungerlo, ma il dominio vale solo se impostato al passo 2.

## Criteri di accettazione

Il lavoro è consegnabile quando tutti questi controlli passano.

- [ ] Il build termina senza errori e senza avvisi sullo schema dei contenuti.
- [ ] Con `DATA_BUILD=2026-12-17` il sito contiene le lezioni 1, 2 e 3; la pagina della lezione 4 non esiste; la pagina della serie mostra 27 lezioni “in arrivo”.
- [ ] Con `DATA_BUILD=2027-02-25` il sito contiene tutte e 30 le lezioni.
- [ ] Il testo di ogni lezione pubblicata coincide con il file del pacchetto.
- [ ] Home, pagina della serie e pagina lezione corrispondono al mockup per struttura, colori e testi, a 1280 px e a 390 px di larghezza.
- [ ] Lo studio ha tutti i capitoli, nell'ordine giusto, con i link interni funzionanti.
- [ ] Nessun link interno rotto in tutto il sito.
- [ ] Le pagine generate non chiamano domini esterni, con la sola eccezione di GoatCounter.
- [ ] Il contatore mostra il totale delle visite; con lo script bloccato la pagina resta integra.
- [ ] Il workflow passa su push e su avvio manuale. Finché il dominio non è attivo il sito si controlla in locale: all'indirizzo `github.io` la pagina esce senza stili, perché i percorsi partono dalla radice.
- [ ] Esiste `docs/report-avvio.md` con: cosa è stato fatto, versioni usate, comandi utili, scostamenti dal briefing e punti aperti.

## Cosa resta a Maurizio

Sei passi manuali, nell'ordine, e tre cose da decidere.

1. Creare su GitHub il repository pubblico e vuoto `Zaky63/my-ia.it`.
2. Scompattare `my-ia-materiali.zip` nella cartella di lavoro e avviare Claude Code con questo briefing.
3. Aprire un account su goatcounter.com, scegliere il codice del sito e attivare nelle impostazioni “Allow adding visitor counts on your website”. Il codice va comunicato a Claude Code.
4. Fare su GitHub i passi 1 e 2 della sezione “Dominio”.
5. Inserire su Aruba i record della tabella e attendere la propagazione.
6. Attivare Enforce HTTPS e aprire `https://my-ia.it`.

Da decidere prima della messa in linea:

- Il testo della pagina “Chi sono”: due righe di presentazione.
- L'indirizzo del profilo LinkedIn da mettere nel piè di pagina.
- La licenza delle lezioni: tutti i diritti riservati oppure CC BY 4.0 come il testo dello studio.

Dopo la messa in linea:

- Nei post di LinkedIn il primo commento rimanda a `https://my-ia.it/lezioni/` al posto dell'articolo indice.
- Finché escono lezioni, fare almeno un commit ogni 60 giorni, oppure riattivare il workflow se GitHub avvisa che lo ha sospeso.

## Fonti

Pagine di documentazione consultate il 10 dicembre 2026.

- [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), GitHub Docs: record DNS, ordine dei passi, HTTPS.
- [Deploy your Astro Site to GitHub Pages](https://docs.astro.build/en/guides/deploy/github), Astro Docs: workflow, `site` e `base`, impostazione di Pages.
- [Visitor counter](https://goatcounter.com/help/visitor-counter), GoatCounter: totale del sito, indirizzo JSON, impostazione da attivare.
- [Zaky63/ippocrate-ai-postmortem](https://github.com/Zaky63/ippocrate-ai-postmortem), GitHub: struttura del repository dello studio.

La regola dei 60 giorni sui workflow pianificati viene da risultati di ricerca e non da una pagina aperta: per questo nel briefing è indicata come punto da verificare.
