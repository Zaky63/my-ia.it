---
numero: 23
titolo: "Il fine-tuning"
blocco: 4
nomeBlocco: "Usarla bene"
data: 2027-02-09
gancio: "Un medico studia sei anni di medicina, poi fa la specializzazione. Non ricomincia dalle elementari."
ricordare: "RAG cambia cosa il modello ha davanti, il fine-tuning cambia come si comporta."
prossima: "Fin qui l'IA ha risposto. Ora comincia ad agire."
---

Addestrare da zero un grande modello costa cifre che pochissimi possono permettersi. C'è una strada più corta: prendere un modello già addestrato, che conosce la lingua e un po' di tutto, e fargli fare un corso di specializzazione. Si chiama fine-tuning, messa a punto.

Il meccanismo è quello che conosci: esempi, errore, correzione dei pesi. Solo che si parte da pesi già buoni e si usano molti meno esempi, qualche centinaio o qualche migliaio, tutti dello stesso tipo. I pesi si spostano di poco.

A cosa serve? Più che a insegnare fatti nuovi, a insegnare un modo di fare. Rispondere nello stile dell'azienda. Classificare i reclami secondo le categorie interne. Scrivere referti nel formato di un reparto. Usare bene il gergo di un settore.

Fine-tuning o RAG, il libro aperto della lezione scorsa? Io li distinguo così. Se il problema è cosa il modello sa, servono i documenti giusti davanti: RAG. Se il problema è come si comporta, serve la specializzazione. Un commesso nuovo che non conosce il catalogo ha bisogno del catalogo. Uno che lo conosce ma tratta male i clienti ha bisogno di formazione.

**Cosa non è.** Non è il modo per tenere aggiornato un modello. A ogni cambio dei dati bisognerebbe rifare il corso. E non è il primo tentativo da fare: spesso basta un prompt scritto bene.

**Perché ti serve.** Conosci l'ordine in cui provare. Prima il prompt, poi i documenti, solo alla fine la specializzazione. Chi parte dal fondo spende di più e ottiene di meno.
