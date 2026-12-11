---
numero: 22
titolo: "RAG: l'esame con il libro aperto"
blocco: 4
nomeBlocco: "Usarla bene"
data: 2027-02-06
gancio: "All'esame a libro chiuso rispondi con quello che ricordi. A libro aperto prima cerchi la pagina giusta, poi rispondi. E sbagli molto meno."
ricordare: "Prima cerca, poi rispondi."
prossima: "E se volessi cambiare il modo in cui il modello si comporta? Si chiama fine-tuning."
---

Un modello linguistico, da solo, è sempre a libro chiuso. Risponde con ciò che ha assorbito in addestramento: non conosce i documenti della tua azienda, il tuo contratto, il listino aggiornato a ieri.

La soluzione ha una sigla poco felice, RAG (Retrieval-Augmented Generation, generazione aumentata dal recupero), e un'idea semplice in tre passi.

Uno: arriva la tua domanda. “Quanti giorni ho per restituire un prodotto?”

Due: prima di coinvolgere il modello, il sistema cerca nei tuoi documenti i brani più pertinenti. Qui tornano gli embedding: la ricerca è per significato, quindi trova il paragrafo “Diritto di recesso” anche se tu hai scritto “restituire”.

Tre: i brani trovati finiscono nella finestra di contesto insieme alla domanda, con l'istruzione di rispondere usando solo quei testi.

Il modello non ha imparato niente di nuovo. Ha solo trovato la pagina giusta sulla scrivania.

I vantaggi sono tre. Le risposte si basano su documenti tuoi e aggiornati: cambi il listino e la risposta cambia subito. Le allucinazioni diminuiscono. E il sistema può indicarti da quale documento ha preso l'informazione, così controlli.

**Cosa non è.** Non è una garanzia. Se la ricerca pesca il brano sbagliato, o se l'informazione nei documenti non c'è, il modello può comunque rispondere male. E se l'archivio è un caos, lo saranno anche le risposte.

**Perché ti serve.** Quando ti propongono “un'IA che conosce la tua azienda”, quasi sempre è questo. Ora sai cosa chiedere: dove cerca? Mi mostra le fonti?
