---
numero: 17
titolo: "L'attenzione e i Transformer"
blocco: 3
nomeBlocco: "L'IA che parla"
data: 2027-01-26
gancio: "“Ho messo la pesca nel cestino.” “Domenica vado a pesca.” Stessa parola, due mondi."
ricordare: "Ogni parola si capisce guardando le altre."
prossima: "Quanto testo riesce a tenere sott'occhio un modello in una volta sola."
---

Tu hai capito al volo, perché hai guardato le parole intorno: “cestino” da una parte, “vado a” dall'altra. Un modello linguistico deve fare lo stesso, e il meccanismo con cui lo fa si chiama attenzione.

Funziona così. Per ogni parola del testo, il modello guarda tutte le altre e si chiede: quali mi servono per capire questa? Dà a ciascuna un peso, alto alle parole rilevanti e basso alle altre, e aggiorna di conseguenza il significato della parola di partenza. La “pesca” vicino a “cestino” scivola verso la frutta; quella vicino a “domenica vado” scivola verso la canna e il lago.

Vale anche per i collegamenti a distanza. “Maria ha telefonato a Lucia perché era preoccupata.” Chi era preoccupata? Per deciderlo bisogna collegare “era” a una parola lontana. L'attenzione tira un filo tra parole che si riguardano, anche a dieci righe di distanza.

L'architettura costruita intorno a questo meccanismo si chiama Transformer. È stata presentata nel 2017 e ha cambiato il settore: i modelli linguistici di oggi sono quasi tutti Transformer. È la “T” che trovi in molte sigle.

**Cosa non è.** L'attenzione non è concentrazione né consapevolezza. È un calcolo: una tabella di pesi che dice quanto ogni parola conta per ogni altra.

**Perché ti serve.** Spiega perché questi modelli tengono il filo di un discorso lungo, e perché nelle tue richieste il contesto conta. Le parole che metti intorno cambiano il significato di quelle al centro.
