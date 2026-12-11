---
numero: 8
titolo: "Le reti neurali"
blocco: 2
nomeBlocco: "Come impara"
data: 2027-01-05
gancio: "In una catena di montaggio nessun operaio costruisce l'auto. Eppure in fondo alla linea esce un'auto."
ricordare: "Tanti calcoli semplici in fila, ognuno costruisce sul precedente."
prossima: "Come fa la rete a trovare i pesi giusti? Sbagliando."
---

Ognuno fa un'operazione piccola e passa il pezzo al successivo. Una rete neurale funziona così: tanti neuroni artificiali organizzati in strati, dove ogni strato riceve il lavoro di quello prima e lo passa a quello dopo.

Prendiamo una rete che riconosce le cifre scritte a mano, come quelle del CAP sulle buste.

Il primo strato riceve l'immagine punto per punto: questo è chiaro, questo è scuro.

Gli strati intermedi combinano i punti. I primi notano trattini e bordi. I successivi mettono insieme i trattini e riconoscono curve, angoli, cerchi.

L'ultimo strato tira le somme: “un cerchio sopra e un cerchio sotto, è un 8”.

La cosa notevole è che nessuno ha detto alla rete di cercare trattini, poi curve, poi cerchi. Si è organizzata così durante l'addestramento, perché era il modo più efficace per indovinare la cifra.

Ogni collegamento tra un neurone e l'altro ha il suo peso, e nei modelli di oggi i collegamenti si contano a miliardi. Ecco da dove vengono tutti quei parametri.

**Cosa non è.** Una rete neurale non contiene regole leggibili. Se la apri non trovi scritto “l'8 ha due cerchi”: trovi miliardi di numeri. Funziona, ma spiegare perché ha dato proprio quella risposta è difficile anche per chi l'ha costruita.

**Perché ti serve.** Capisci perché si parla di “scatola nera”, e perché in medicina, nel credito o nella giustizia questo è un problema serio.
