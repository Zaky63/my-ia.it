---
numero: 16
titolo: "Gli embedding"
blocco: 3
nomeBlocco: "L'IA che parla"
data: 2027-01-23
gancio: "Su una cartina Napoli e Salerno sono vicine, Napoli e Torino lontane. Bastano due numeri, latitudine e longitudine, per saperlo."
ricordare: "Significati simili, coordinate vicine."
prossima: "La stessa parola può voler dire cose diverse. Come fa il modello a capire quale?"
---

E se si potesse fare una cartina dei significati?

È quello che fa un modello. A ogni token associa una lunga lista di numeri, che funzionano come coordinate. Questa lista si chiama embedding. La regola della cartina è una sola: le parole dal significato simile finiscono vicine.

“Cane” e “gatto” sono a due passi. “Cane” e “bullone” stanno in regioni lontane. “Medico”, “ospedale” e “ricetta” abitano nello stesso quartiere.

Una cartina vera ha due dimensioni. Quella dei significati ne ha centinaia o migliaia, perché le parole si somigliano in tanti modi: “cane” è vicino a “gatto” come animale domestico, a “lupo” come parente selvatico, a “fedele” come carattere. Non si può disegnare, ma il principio resta quello della distanza.

Nessuno compila questa cartina a mano. Nasce durante l'addestramento: le parole che compaiono in contesti simili vengono spinte, correzione dopo correzione, nella stessa zona. Una parola si riconosce dalla compagnia che frequenta.

**Cosa non è.** Un embedding non è una definizione da vocabolario. Il modello non sa “cos'è” un cane: sa a quali parole è vicino e in quali contesti compare.

**Perché ti serve.** Grazie agli embedding un sistema può cercare per significato e non per parole esatte. Scrivi “come disdire l'abbonamento” e trova il documento “Procedura di recesso dal contratto”, che non ha una parola in comune. Ci tornerà utile tra qualche lezione.
