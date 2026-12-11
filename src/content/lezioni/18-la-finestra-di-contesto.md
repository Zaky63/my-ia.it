---
numero: 18
titolo: "La finestra di contesto"
blocco: 3
nomeBlocco: "L'IA che parla"
data: 2027-01-28
gancio: "Immagina una scrivania. Quello che ci sta sopra lo vedi; quello che cade a terra, per te non esiste più."
ricordare: "Per il modello esiste solo ciò che ha davanti in questo momento."
prossima: "Come si scrive una richiesta fatta bene."
---

Un modello linguistico lavora così. Ha una scrivania di dimensione fissa, la finestra di contesto: la quantità massima di testo che può tenere sott'occhio in una volta. Si misura in token.

Sulla scrivania finisce tutto: le istruzioni iniziali, la tua domanda, i documenti che alleghi, le risposte già date. A ogni nuovo messaggio il modello rilegge tutto ciò che c'è sopra e prosegue.

Questo spiega tre cose che prima o poi noti.

Il modello “ricorda” quello che hai detto dieci messaggi fa solo perché è ancora sulla scrivania. Non ha una memoria: rilegge.

In una conversazione molto lunga i primi messaggi possono uscire dalla finestra, o venire riassunti per fare spazio. E il modello “dimentica” una cosa detta all'inizio.

Se apri una nuova conversazione, la scrivania è vuota. Si riparte da zero.

Negli ultimi anni le finestre sono cresciute molto: da poche pagine a interi libri. Ma una scrivania più grande non è per forza più ordinata. Quando è stracolma, un dettaglio nel mezzo può sfuggire, come capita a noi con un fascicolo di trecento pagine.

**Cosa non è.** La finestra di contesto non è ciò che il modello ha imparato. Quello sta nei pesi, fissati dall'addestramento. La finestra è la memoria di lavoro del momento, e a fine conversazione sparisce.

**Perché ti serve.** Se una conversazione si è allungata e le risposte peggiorano, ricomincia da capo con un riassunto. E scrivi le informazioni importanti nel messaggio, senza dare per scontato che il modello le ricordi.
