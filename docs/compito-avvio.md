# Compito: prima costruzione del sito my-ia.it

La specifica è `docs/briefing.md`: leggila tutta prima di iniziare. I materiali sono in `my-ia-materiali/`: leggi anche il suo `README.md`.

## Regole di questo giro

1. Lavora solo dentro questa cartella.
2. Git: `git init -b main`, remote `origin` = `https://github.com/Zaky63/my-ia.it.git`. Fai commit locali piccoli e leggibili. **Non fare push**, non creare release, non toccare impostazioni di GitHub né DNS. Il push lo autorizza Maurizio dopo aver visto il risultato.
3. Niente `sudo` e niente installazioni di sistema: solo pacchetti npm del progetto. Se Node manca o è troppo vecchio per l'ultima versione stabile di Astro, fermati e scrivilo nel report.
4. Il testo delle lezioni e dei capitoli dello studio non si modifica.
5. `my-ia-materiali/` resta dov'è e va in `.gitignore`. Copia le lezioni in `src/content/lezioni/`, il logo in `public/` (e ricava da lì icona del sito e immagine di anteprima), i tre mockup in `docs/mockup/`.
6. `docs/briefing.md` e questo file vanno nel repository così come sono.

## Dati che mancano: segnaposto, non inventare

Una sola costante di configurazione, per esempio in `src/config.ts`:

- `goatcounterCode: ''`: con la stringa vuota il contatore non viene incluso (né script né riquadro).
- `linkedinUrl: ''`: con la stringa vuota il link a LinkedIn non compare.
- `licenzaLezioni: ''`: con la stringa vuota nessuna riga di licenza sotto le lezioni.

Pagina "Chi sono": nome, email, GitHub e un paragrafo segnaposto ben visibile, `[DA SCRIVERE: due righe di presentazione]`, letto da un file facile da modificare.

Elenca tutti i segnaposto nel report.

## Attenzioni

- Oggi è l'11 dicembre 2026 e la prima lezione esce il 12: con la data reale il sito ha zero lezioni uscite. Home, pagina della serie, feed e mappa del sito devono funzionare anche così; la pagina della serie mostra le 30 lezioni "in arrivo".
- Studio: `npm run studio` clona o aggiorna `https://github.com/Zaky63/ippocrate-ai-postmortem` in `esterni/postmortem`, esclusa da Git. Se la struttura di `studio/` non corrisponde al briefing, fermati su quella parte, scrivilo nel report e completa il resto.
- Caratteri serviti dal sito: pacchetti `@fontsource`.
- Mockup: fa fede il markup dentro `<x-dc>`; `<sc-for>` e `<sc-if>` sono cicli e condizioni dello strumento di design.

## Verifiche prima di chiudere

Esegui i criteri di accettazione del briefing che si possono provare in locale:

- build senza errori;
- `DATA_BUILD=2026-12-11` (zero lezioni), `DATA_BUILD=2026-12-17` e `DATA_BUILD=2027-02-25`, con i risultati attesi;
- testo delle lezioni pubblicate uguale ai file;
- nessun link interno rotto;
- nessun dominio esterno nell'HTML generato.

Per il confronto visivo con il mockup, a 1280 e 390 px, usa un browser headless solo se è già installato; altrimenti scrivi nel report che il confronto visivo resta da fare.

Il criterio sul workflow (push e avvio manuale) non si può provare senza push: segnalo come "da verificare dopo il push".

## Chiusura

- Scrivi `docs/report-avvio.md` come chiede il briefing.
- Ultimo messaggio, in italiano: elenco dei commit, esito di ogni criterio (passato, fallito, non verificabile), segnaposto rimasti, comando e indirizzo per vedere il sito in locale.
