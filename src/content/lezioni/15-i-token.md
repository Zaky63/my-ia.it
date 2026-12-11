---
numero: 15
titolo: "I token"
blocco: 3
nomeBlocco: "L'IA che parla"
data: 2027-01-21
gancio: "Con pochi tipi di mattoncini LEGO puoi costruire qualunque cosa. I modelli linguistici fanno lo stesso con le parole."
ricordare: "Il modello legge e scrive a pezzetti, e li tratta come numeri."
prossima: "Come fa un numero a contenere un significato."
---

Un modello non legge le parole intere e nemmeno le singole lettere. Legge i token: pezzetti di testo di lunghezza variabile. Una parola corta e comune, come “casa”, di solito è un token solo. Una parola lunga o rara viene spezzata: “precipitevolissimevolmente” diventa una fila di frammenti. Anche la punteggiatura diventa token.

Perché questa scelta? A parole intere servirebbe un vocabolario sterminato, e il modello resterebbe muto davanti a ogni parola nuova, a un cognome, a un errore di battitura. A lettere singole i testi diventerebbero lunghissimi. I pezzetti sono il compromesso: alcune decine di migliaia di token, con cui si compone qualunque parola di qualunque lingua.

A ogni token corrisponde un numero. Quando scrivi una domanda, il testo viene spezzato in token, i token diventano numeri, e solo quelli entrano nella rete neurale. All'uscita avviene il contrario: il modello produce numeri, che tornano a essere pezzetti di testo.

In media un token è più corto di una parola: cento parole italiane diventano centocinquanta token o più.

**Cosa non è.** Un token non è una parola e non è una sillaba. È un'unità di comodo, decisa dalle statistiche sui testi e non dalla grammatica.

**Perché ti serve.** I token sono l'unità di misura di questo mondo. I limiti di lunghezza si contano in token, e chi usa i modelli a livello professionale paga a token. Spiegano anche una stranezza: un modello può sbagliare a contare le lettere di una parola, perché le lettere non le vede.
