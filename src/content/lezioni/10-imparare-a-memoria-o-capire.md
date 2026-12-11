---
numero: 10
titolo: "Imparare a memoria o capire"
blocco: 2
nomeBlocco: "Come impara"
data: 2027-01-09
gancio: "A scuola c'era sempre quello che imparava le risposte a memoria. Bastava cambiare un numero nel problema e si bloccava."
ricordare: "Un modello si giudica su ciò che non ha mai visto."
prossima: "Cosa vuol dire “deep” in deep learning."
---

Alle reti neurali può succedere lo stesso. Durante l'addestramento l'errore scende, scende ancora, arriva quasi a zero. Sembra un trionfo. Poi si prova il modello su esempi nuovi e sbaglia moltissimo.

Ha imparato a memoria. In gergo si dice overfitting: il modello si è adattato così bene agli esempi visti da fissarsi anche sui dettagli casuali, quelli che non c'entrano.

Un esempio famoso tra i ricercatori: un sistema addestrato a distinguere lupi e husky, su foto in cui i lupi avevano quasi sempre la neve sullo sfondo. Sembrava funzionare. In realtà non aveva imparato “lupo”: aveva imparato “neve”. Un husky fotografato sulla neve diventava un lupo.

Come ci si difende? Con il metodo di ogni buon insegnante: le domande dell'esame non sono quelle degli esercizi. Una parte dei dati viene messa da parte e mai usata per addestrare. Serve solo alla fine, per verificare. Se il modello va bene anche lì, ha capito. Se va bene solo sugli esempi già visti, ha memorizzato.

La capacità di rispondere bene su casi mai visti si chiama generalizzazione. È la sola cosa che conta.

**Cosa non è.** Un errore bassissimo in addestramento non è una prova di qualità. Può essere il sintomo del problema.

**Perché ti serve.** Quando ti presentano un sistema “accurato al 99%”, la domanda è una. Misurato su quali dati? Su quelli con cui ha studiato, o su dati nuovi?
