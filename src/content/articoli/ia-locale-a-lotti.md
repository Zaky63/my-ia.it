---
titolo: "IA locale a lotti su una workstation usata: che cosa abbiamo misurato"
data: 2026-12-20
argomento: Laboratorio
sommario: "Si può far lavorare un modello linguistico in locale, su una workstation del 2014 e una scheda video da 16 GB, senza mandare i propri documenti a un servizio esterno?"
---

Si può far lavorare un modello linguistico in locale, su una workstation del 2014 e una scheda video da 16 GB, senza mandare i propri documenti a un servizio esterno? Per tre settimane l’abbiamo misurato, con le regole di ogni prova scritte prima di guardare i numeri. La risposta breve è sì, purché il lavoro si faccia a lotti e non in chat. Un modello da 35 miliardi di parametri fa quasi lo stesso lavoro di uno da 125, in un settimo del tempo, e il più grande non inventa di meno. E il locale non conviene per il prezzo: conviene per i dati che non escono e per un modello che non cambia sotto i piedi.

**Il perimetro.** Non abbiamo valutato un modello locale per scrivere codice, giocare a scacchi o rispondere a domande di cultura generale: per questi compiti conviene un servizio esterno, più capace e sempre aggiornato. Abbiamo valutato i modelli locali sui compiti che vogliamo tenere dentro un perimetro riservato: leggere, classificare ed estrarre dati da documenti che non devono uscire di casa o dall’ufficio. I test standard citati più avanti ci servono solo come metro comune per confrontare i modelli fra loro.

## Le tesi messe alla prova

Abbiamo messo alla prova otto convinzioni che circolano sui modelli locali. Sulla nostra macchina sei si sono rivelate false o vere solo in parte, una regge appena, una resta aperta.

| Convinzione diffusa | Come l’abbiamo provata | Che cosa abbiamo trovato |
| --- | --- | --- |
| Più grande è meglio | Test standard ripetuti due volte; un lavoro vero sui sondaggi | Regge appena sui test standard: +3,5 e +8 punti nella seconda corsa, in 7,5 volte il tempo. Sul lavoro vero, nessun guadagno |
| Più recente è meglio | Qwen4 contro Qwen3.6, stessa taglia | Falsa: il più recente sta sotto in tutte le prove valide |
| Comprimere un modello non costa nulla | Lo stesso modello a 3, 4 e 8 bit; il 125B a 3 e a 4 bit | Vera solo da 4 bit in su: a 3 bit si perdono circa 2 punti, a 8 bit non si guadagna nulla di misurabile. Sul 125B il 4 bit guadagna 2 punti su un test solo e costa cinque volte il tempo |
| Un modello più grande della RAM non gira su un PC | Modelli da 119 e 125 miliardi con 32 GB di RAM | Falsa: girano leggendo i pesi dal disco, se il lavoro è a lotti |
| Un modello piccolo in locale serve a poco | Tariffe di 42 delibere comunali; 129 domande di sondaggi | In parte falsa: trascrive le tabelle senza inventare, sbaglia dove le regole del compito sono ambigue |
| In locale costa meno delle API | Conti su tre test standard | Falsa sul prezzo per token; vera solo per un modello medio tenuto sempre occupato |
| Il modello grande inventa meno | Testi senza la risposta o con due versioni contrastanti (FaithEval) | Falsa: si accorge più spesso delle contraddizioni, ma quando la risposta manca risponde con ciò che sa, 14 punti più spesso del 35B |
| Un piccolo addestrato batte il grande | — | Aperta: la prossima prova è MinervaE, un modello addestrato sull’italiano |

Una precisazione sui test standard: misurano soprattutto la conoscenza a memoria, cioè il terreno più favorevole al modello grande. Se il grande vince di poco proprio lì, è difficile che vinca di molto altrove.

## Da dove nasce il laboratorio

Il laboratorio è nato il 30 novembre per una ragione pratica. Volevamo far girare in locale, per mesi, un progetto personale sul mondo finanziario, senza pagare un servizio a consumo per ogni richiesta. Dal 7 dicembre quel progetto si chiama FRT3: un modello per uso personale sul mondo finanziario, addestrato partendo da uno esistente. Prima di addestrare qualcosa, però, bisognava sapere che cosa la macchina regge.

La macchina è una HP Z440, una workstation del 2014, usata, accesa giorno e notte (fortunatamente è molto silenziosa). Ha un Xeon E5-1620 v3 a 4 core, 32 GB di memoria DDR4 su quattro canali e una RTX 5060 Ti da 16 GB, presa dal PC personale e montata su uno slot PCIe 3.0 a 8 linee. Il disco di sistema è un SATA da 250 GB quasi consumato. Per i modelli usiamo un NVMe da 1 TB recuperato da un vecchio PC dopo un guasto: lo abbiamo riscritto e riletto per intero, e ci teniamo solo dati che si possono riscaricare.

Il 4 dicembre il laboratorio è diventato il filone principale, con una domanda: far girare bene un modello grande su hardware limitato. Il 17 dicembre la domanda si è stretta: qual è il modello più grande che questa macchina regge, misurato in risposte giuste per notte invece che in parole al secondo. Non è un banco da recensione: è una macchina vera, con i suoi limiti, che le prove hanno dovuto dividere con un altro progetto.

## Locale o API? Il conto economico

Partiamo dai soldi, perché è la prima obiezione. Se si guarda solo il prezzo per token, i servizi a consumo (le API) vincono quasi sempre: i tre test standard che abbiamo fatto girare costerebbero pochi centesimi di dollaro.

| Voce | Qwen3.6 35B (Q36) | Qwen3.8 125B (Q38) |
| --- | --- | --- |
| Token dei tre test standard, letti / generati | 534.047 / 132.490 | 534.047 / 102.764 |
| Stesso lavoro via API, listino | circa 0,17 $ (0,10 $ e 0,90 $ per milione) | circa 0,13 $ (0,15 $ e 0,47 $ per milione) |
| Tempo sulla Z440 | 35 min | 4 h 18 min |
| Tempo via API, stima con 4 richieste insieme | circa 9 min | circa 13 min |
| Corrente sulla Z440, stima a 250 W | circa 0,14 kWh, 0,05 € | circa 1,1 kWh, 0,36 € |

I prezzi delle API sono quelli pubblicati il 18 dicembre: il Qwen3.6 35B va da 0,05 a 0,24 dollari per milione di token in ingresso e da 0,70 a 1,80 in uscita, secondo il fornitore ([OpenRouter](https://openrouter.ai/qwen/qwen3.6-35b-a3b/api)); il Qwen3.8 Flash costa 0,15 e 0,47 dollari sul servizio di Alibaba ([OpenRouter](https://openrouter.ai/qwen/qwen3.8-flash)). La corrente l’abbiamo presa dalla nostra bolletta di novembre, 92 euro per 277 kWh, cioè circa 33 centesimi al kWh tutto compreso: in linea con la media italiana di 31,4 centesimi nel primo semestre 2026 ([Eurostat](https://euenergyprices.eu/en/electricity/it)). I consumi della macchina invece sono stime, perché non abbiamo un misuratore: circa 250 W sotto carico e 80–100 W a vuoto.

Il tempo via API è una stima, non una misura. Per ogni richiesta abbiamo sommato l’attesa prima della risposta e i token generati alla velocità del fornitore, come le riporta OpenRouter: circa 0,6 secondi e 150 token al secondo per il Qwen3.6 sul fornitore da 0,10 e 0,90 dollari ([OpenRouter](https://openrouter.ai/qwen/qwen3.6-35b-a3b)), 0,8 secondi e 74 token al secondo per il Qwen3.8 Flash ([OpenRouter](https://openrouter.ai/qwen/qwen3.8-flash)). Con 4 richieste insieme, come sulla Z440, il 35B finirebbe in un quarto del tempo e il 125B in un ventesimo; con più richieste in parallelo si scende a pochi minuti, nei limiti che il fornitore concede.

Con queste premesse, il conto di un’ora di lavoro dice due cose diverse. Il 35B, tenuto occupato, legge e scrive circa 1,1 milioni di token l’ora: via API costerebbero circa 0,29 dollari, in corrente circa 8 centesimi di euro. Il 125B invece è lento, circa 150.000 token l’ora: via API costerebbero 3 centesimi di dollaro, meno della metà della corrente che consuma sulla Z440.

Poi c’è il costo fisso. Accesa giorno e notte, anche quando non lavora, la workstation consuma 2–2,4 kWh al giorno, cioè 230–290 euro l’anno, e a questo va aggiunto l’ammortamento della macchina e della scheda. Il locale, insomma, non si giustifica con il prezzo del token. Si giustifica con quello che le API non danno, come vediamo subito. Se c’è anche un motivo economico, è un modello medio tenuto occupato di notte.

## A che cosa serve un modello locale

Un modello locale serve per i lavori ripetitivi su dati che devono restare in un perimetro riservato, quando conta poter rifare domani lo stesso conto con lo stesso modello. Le ragioni sono quattro. I dati non escono: documenti personali, archivi di lavoro, atti che non si vogliono affidare a un fornitore, senza dubbi su dove finiscano. Il modello non cambia: il file ha un’impronta digitale e resta quello per mesi, mentre un servizio esterno può aggiornare o ritirare un modello senza avvisare, e una misura fatta oggi non si ripete più. Non ci sono limiti di richieste né conti a fine mese: si possono rifare cento volte le stesse mille domande per provare un prompt. E non c’è dipendenza: se il fornitore cambia prezzi o condizioni, il lavoro non si ferma.

Nel laboratorio il modello locale ha fatto lavori veri. Ha giudicato le 100 voci di un radar delle applicazioni dell’IA: mandando otto richieste insieme, una corsa è passata da 66 a circa 24 minuti. Ha trascritto le tariffe di 42 delibere comunali della Campania senza inventare un solo importo e con tutte le righe giuste. Su 129 domande di sondaggi pubblici ha letto bene il 95% dei valori, ma ha sbagliato il tipo di domanda una volta su tre, perché le regole del compito erano ambigue.

C’è anche il rovescio, e va detto. Quando abbiamo chiesto a ChatGPT, con la ricerca web, la tariffa dell’imposta di soggiorno di dieci comuni, le ha date giuste tutte e dieci. Da solo, un modello locale non sa che cosa è successo dopo il suo addestramento. Gli si può dare la ricerca web, come fa ChatGPT: un programma cerca, scarica le pagine e gliele fa leggere. Ma sulle informazioni pubbliche e aggiornate il servizio esterno resta più bravo e più veloce, ed è giusto usarlo. La ricerca in locale ha senso quando unisce i due mondi, come in «confronta questo contratto con la normativa in vigore»: il contratto resta in locale, al motore di ricerca arrivano solo le parole cercate.

## Lotti, non chat

Su una macchina come la nostra il locale ha senso per i lavori a lotti: tante richieste insieme, magari di notte, senza nessuno che aspetta la risposta. La regola che ci siamo dati all’inizio è semplice: quando qualcuno aspetta conta la velocità, nei lotti conta la qualità.

Il lotto rende per un motivo tecnico. A ogni passo il motore deve portare i pesi del modello fino alla scheda video; con otto richieste insieme quel trasporto si paga una volta sola e si divide per otto. Sul Qwen3.6 35B una richiesta alla volta fa circa 1.640 schede all’ora, otto richieste insieme ne fanno circa 3.400. Il prezzo è il contesto: la memoria per il testo si divide fra le richieste, e con otto richieste restano 2.048 token a testa. Per i documenti lunghi si scende a due.

Soprattutto, il lotto rende usabili modelli che in chat non lo sarebbero. Il Qwen3.8 da 125 miliardi non entra nella memoria e legge i pesi dal disco: ha impiegato 4 ore e 18 minuti per i tre test standard, contro i 35 minuti del 35B. Il Mistral Small 4 da 119 miliardi ne ha impiegate 12, leggendo 32,5 terabyte dal disco. In chat sarebbero risposte da un minuto l’una; in una notte sono un lavoro finito.

Cambia anche il modo di scegliere. Nei lotti si sceglie il file più fedele al modello originale, non il più veloce: la versione con gli esperti a 3 bit dà il 25% di schede in più ma perde circa 2 punti sui test, e per i lotti teniamo quella a 4 bit. E cambia il metro: non parole al secondo, ma risposte giuste per notte. In otto ore il 35B rifa i tre test standard circa 13 volte, il 125B meno di 2.

## Qualità a velocità accettabile con 16 GB di VRAM

Il punto di equilibrio sulla nostra macchina è un modello «a esperti» da 35 miliardi di parametri, compresso a 4 bit. In un modello a esperti (MoE) per ogni parola lavora solo una piccola parte dei parametri: nel Qwen3.6 sono circa 3 miliardi su 35. È questo che lo rende possibile su una scheda da 16 GB. Fa i tre test standard in 35 minuti, con quasi la stessa qualità del 125B, che ne impiega 7,5 volte tanti.

| Modello | Bit | File | Tre test standard | Generazione, token/s per richiesta | Letti dal disco | VRAM al picco |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3.6 35B, esperti a 3 bit (E3K) | 3–4 | 16,3 GB | 24 min | 50,0 | 0 | 15,0 GiB |
| Qwen3.6 35B | 4 | 20,5 GB | 35 min | 35,7 | 0 | 15,1 GiB |
| Qwen3.6 35B | 8 | 36,9 GB | 3 h 22 min | 5,0 | 494 GiB | 15,3 GiB |
| Qwen4 35B | 4 | 32,9 GB | 51 min | 29,7 | 16 GB | 13,7 GiB |
| Qwen3.8 125B | 3 | 75,8 GB | 4 h 18 min | 4,0 | 4,0 TiB | 15,3 GiB |
| Qwen3.8 125B | 4 | 111,3 GB | 21 h 28 min | 0,75 | 72,9 TiB | 14,6 GiB |
| Mistral Small 4 119B | 3 | 42,8 GB | circa 12 h | — | 32,5 TB | — |

I token al secondo sono quelli di IFBench, l’unico dei tre test con risposte lunghe; quattro richieste insieme, contesto di 16.384 token, ragionamento spento.

La scelta che conta di più è dove mettere i pesi. Gli strati comuni stanno nella memoria della scheda video; gli esperti, 256 per strato, stanno nella RAM, e una cache da 12 GB sulla scheda tiene quelli usati più spesso. Sulla nostra macchina questa disposizione rende il 36,6% in più in generazione rispetto a mettere strati interi nella RAM, e occupa 2,3 GB di memoria video in meno. Sul PC personale, dove avevamo fatto le prime misure, valeva il contrario: la configurazione si misura sulla macchina, non si copia. Altre cose che sembravano importanti non lo sono: lo slot PCIe 3.0 lavora quasi sempre molto sotto il suo limite, e il numero di thread della CPU non sposta i numeri.

Poi c’è la compressione. Comprimere un modello vuol dire scrivere i suoi pesi con meno bit: 4 invece dei 16 originali. A 4 bit il Qwen3.6 sceglie la stessa parola del modello originale il 95% delle volte. Scendendo a 3 bit sugli esperti va più veloce, ma si allontana dall’originale più del doppio e sui test perde circa 2 punti. Salendo a 8 bit non guadagna nulla di misurabile: +1,0 e +0,9 punti sui due test di conoscenza, −2,3 sulle istruzioni, differenze che non si distinguono dal caso. In compenso il file da 36,9 GB è più grande della RAM e rallenta il lavoro di quasi sei volte. Fra la versione a 8 bit e quella a 4, le risposte di MMLU-Pro cambiano su 42 domande; rifacendo due volte la stessa corsa a 4 bit ne cambiano 26. Per il modello medio, insomma, 4 bit bastano. Lo stesso vale per il 125B, come vediamo nella sezione successiva.

## Il grande è più utile?

Poco, e a caro prezzo. I tre test standard sono MMLU-Pro e SuperGPQA, domande di conoscenza a scelta multipla, e IFBench, istruzioni da rispettare alla lettera. Il Qwen3.8 da 125 miliardi supera il 35B di 3 punti su MMLU-Pro e di 5 su IFBench, esattamente le soglie che avevamo fissato prima; su SuperGPQA perde un punto. E impiega 7,5 volte il tempo.

Un risultato così al limite poteva essere un caso: con quattro richieste in parallelo, due corse non danno mai risposte identiche. L’abbiamo rifatto. Nella seconda corsa il 125B ha guadagnato 3,5 punti su MMLU-Pro e 8 su IFBench, e la probabilità che sia un caso è sotto il 2% e sotto lo 0,2%. Da una corsa all’altra cambia esito dal 2 al 5% delle domande, ma il punteggio di ciascun modello si sposta al massimo di un paio di punti. Il vantaggio del grande è reale, solo piccolo.

Il 125B, invece, non paga la compressione a 3 bit. La versione a 4 bit dello stesso modello, un file da 111 GB compresso da un altro gruppo, guadagna 2,3–2,4 punti sui due test di conoscenza, ma solo su MMLU-Pro la differenza supera il caso; su IFBench perde 2 punti. Sul 35B resta avanti come la versione a 3 bit: quasi 6 punti su MMLU-Pro, 6 su IFBench. Il prezzo è il tempo: con 111 GB il modello non sta nei 48 GB fra RAM e VRAM, legge dal disco circa un gigabyte al secondo e per i tre test impiega 21 ore e mezza, cinque volte la versione a 3 bit.

![Il 125B performa qualche punto in più del 35B, ma ci mette 7,7 volte il tempo](/immagini/articoli/grafico-il-grande-e-piu-utile.png)

*Seconda serie di misure, 18–19 dicembre 2026: MMLU-Pro 980 domande, SuperGPQA 1.000, IFBench 300, risposta diretta.*

Sul nostro lavoro vero il quadro cambia. Su 129 domande di sondaggi pubblici, da trascrivere e classificare, il 125B ha trovato gli stessi valori giusti del 35B (+0,4 punti, una differenza che non si distingue dal caso) e ha sbagliato più spesso il tipo di domanda. Gli errori non erano di capacità: stavano nelle regole del compito, ambigue, e un modello più grande non le corregge. C’è un solo indizio a suo favore, da non generalizzare: su un testo illeggibile il 125B non ha inventato nulla, il 35B sì.

Due altre lezioni vengono dagli stessi test. Il più recente non è il migliore: Qwen4, uscito a dicembre con la stessa taglia del Qwen3.6, sta sotto su IFBench (27,3% contro 38%) e sul sentiment delle notizie finanziarie, e negli altri due test lascia troppe risposte senza la lettera richiesta perché il punteggio valga. E la taglia da sola non basta: Mistral Small 4 da 119 miliardi, compresso a 3 bit, sta circa 20 punti sotto il 35B, e non sappiamo quanto dipenda dal modello e quanto dalla compressione.

Resta la domanda che per i lotti conta di più: il grande inventa meno? L’abbiamo misurata con [FaithEval](https://arxiv.org/abs/2410.03727), un test dei ricercatori di Salesforce in cui il modello riceve un testo e deve rispondere solo da lì. In 500 testi la risposta è stata tolta, e il modello deve dire che non c’è; in altri 500 due documenti si contraddicono, e deve accorgersene.

La risposta è no, ed è istruttiva. Il 125B si accorge molto più spesso dei documenti in conflitto: 90 volte su 100, contro 78 del 35B. Ma quando la risposta non c’è, dice di non saperla meno spesso: 44 volte su 100, contro 58. Sono differenze nette, ben oltre il caso. Le altre volte risponde con quello che sa: alla domanda su quale molecola colpisce il secukinumab, un farmaco biologico, risponde «IL-17A», giusto, ma nel testo non c’era. Per un lavoro che deve rispondere solo dai documenti, quella risposta giusta è un errore. Gli autori del test, un gruppo di Salesforce e dell’Università del Texas, lo avevano già osservato su molti modelli: i più grandi non sono per forza più fedeli al testo.

C’è anche un numero da tenere a mente per chiunque usi un modello locale a lotti. Quando la risposta non è nel testo, il 35B risponde lo stesso 42 volte su 100; davanti a due documenti in conflitto, ne sceglie uno quasi una volta su cinque. Per questo, dopo il modello, serve sempre un controllo scritto in codice: per esempio, che il valore estratto compaia davvero nel documento.

La domanda pratica, alla fine, è se convenga portare la RAM da 32 a 64 GB perché il 125B legga meno dal disco. Le due prove hanno risposto di no: più bit non comprano qualità, e il grande non inventa meno. La RAM in più servirebbe solo a far correre più veloce un modello che sui test di conoscenza vale qualche punto, sul nostro lavoro vero nessuno, e sulla fedeltà al testo perde.

## Grande generalista o piccolo addestrato?

Se la taglia compra poco, che cosa compra di più? Su un compito stretto e sempre uguale, un modello piccolo addestrato apposta può battere un generalista cento volte più grande. Noi non l’abbiamo ancora misurato sulla nostra macchina, ma un confronto lo abbiamo.

Sul sentiment delle notizie finanziarie (Financial PhraseBank, le 2.264 frasi su cui gli annotatori erano tutti d’accordo) il Qwen3.6 35B, generalista e senza esempi, fa il 94,2%, e il 95,3% con gli esperti a 3 bit; Qwen4, più recente, il 91,2%. FinBERT, un modello di circa 110 milioni di parametri addestrato su testi finanziari e su parte di queste stesse frasi, arriva al 97% sulla sua parte di prova ([Araci, 2019](https://arxiv.org/pdf/1908.10063)). Non è lo stesso esame, perché FinBERT è misurato su una parte delle frasi e noi su tutte. L’ordine di grandezza però è chiaro: trecento volte più piccolo, qualche punto meglio.

Un modello piccolo addestrato conviene quando ci sono insieme tre cose: dati che non possono uscire, un compito ripetuto sempre uguale, hardware modesto. Se ne manca una, basta il generalista locale o un servizio esterno. La ricetta che abbiamo in mente per la nostra macchina si riassume in «il grande insegna al piccolo»: il modello medio, con i controlli scritti in codice, produce migliaia di esempi corretti di un solo compito, e un modello da 1–4 miliardi di parametri impara quel compito e poi gira ovunque, anche senza scheda grafica. Da zero non si può: un progetto didattico di preaddestramento, su una scheda come la nostra, fa stare solo il suo modello più piccolo, da 25 milioni di parametri. Si parte da un modello esistente e lo si adatta: si ricomincia da tre, non da zero.

È da qui che nasce FRT3, il modello per uso personale sul mondo finanziario di cui parlavamo all’inizio. I test «on the road» sono ancora in corso, e la domanda resta aperta.

Il prossimo test, a breve, la affronta da un altro lato. MinervaE-20B-A3B, del gruppo Sapienza NLP dell’Università La Sapienza di Roma, è uscito il 16 dicembre: 20,5 miliardi di parametri, 3,4 attivi per parola, addestrato per un terzo in italiano, con licenza Apache 2.0 ([scheda del modello](https://huggingface.co/sapienzanlp/MinervaE-20B-A3B-Instruct)). Non è addestrato su un compito, ma sulla lingua. Lo confronteremo con il Qwen3.6 sulla lettura di testi in italiano, che è il cuore del nostro perimetro.

## Il metodo

Tutto questo vale solo se ci si può fidare dei numeri. Per questo ci siamo dati poche regole, sempre le stesse.

La prima: regola e soglie si scrivono prima di misurare e non si ritoccano dopo. Per i test standard avevamo deciso che il grande «vince» solo se guadagna almeno 3 punti (5 su IFBench) in almeno due test su tre, con una probabilità di caso sotto il 5%. Il 125B ha superato la soglia di misura: 30 risposte nette su MMLU-Pro contro le 29,4 richieste, 16 su IFBench contro 15. Se avessimo fissato la soglia dopo, quel «sì» non varrebbe niente.

La seconda: i confronti sono appaiati. Gli stessi modelli rispondono alle stesse domande, e si contano le domande che uno indovina e l’altro sbaglia, con il test esatto di McNemar; la media da sola nasconde troppo. Il modello di riferimento si rimisura nella stessa serie, con lo stesso motore, e si cambia una cosa sola per volta.

La terza: i conti si rifanno due volte, con strumenti diversi. Le domande a scelta multipla e FaithEval le abbiamo ricontate con un secondo programma scritto da capo, IFBench con lo script ufficiale dei suoi autori: numeri identici.

La quarta: i no restano. Qwen4, più recente, perde 3 punti sul sentiment finanziario; il 125B non guadagna nulla sul banco dei sondaggi e non inventa meno; Gemma 4 è stato escluso già alla prova di carico, con 9 risposte su 12 nel formato chiesto; Mistral Small 4 a 3 bit sta circa 20 punti sotto. Senza questi no, i sì non avrebbero significato.

Infine i limiti, detti per primi: temperatura 0, ragionamento spento, risposte dirette di 32 token per le domande a scelta, file a 3 bit per i modelli grandi (a 4 bit solo il Qwen3.8), test in inglese. Il verdetto vale per questi file e questo motore, non per i modelli in sé. L’ambiente è conservato: versione e impronta di llama.cpp, driver, kernel, seme casuale, impronte delle domande, dei modelli e dei risultati. Gli script sono pubblicati su [GitHub](https://github.com/Zaky63/ia-locale-a-lotti), così chiunque può rifare le prove sulla propria macchina.

## Conclusioni

Tre settimane di misure ci lasciano quattro risposte. La prima: in locale si può far lavorare un modello serio, a patto di farlo a lotti. Un 35B compresso a 4 bit, su una scheda da 16 GB, fa i tre test standard in 35 minuti e in una notte rifà quel lavoro più di dieci volte.

La seconda: il grande non ripaga. Il 125B sa qualche punto in più sui test di conoscenza, nessuno sul nostro lavoro vero, non inventa meno e impiega quasi otto volte il tempo. Più bit non cambiano il quadro, e la RAM in più non servirebbe.

La terza: il locale non si sceglie per risparmiare. Le API costano pochi centesimi e vanno più veloci; il risparmio c’è solo con un modello medio tenuto sempre occupato. Il locale si sceglie per i dati che non escono e per un modello che non cambia sotto i piedi.

La quarta: qualunque modello si usi, dopo la sua risposta serve un controllo scritto in codice. Anche il migliore dei nostri, quando la risposta non è nel testo, ne dà una lo stesso quattro volte su dieci.

Resta aperta la domanda più interessante: se un modello piccolo, addestrato su un solo compito, possa fare meglio di tutti e due. È quella che proveremo a chiudere con FRT3 e, a breve, con MinervaE.

## Una domanda a chi legge

Abbiamo misurato i modelli locali su compiti che si vogliono tenere dentro un perimetro riservato. Ci interessa sapere quali sono i vostri: avete, per lavoro o per uso personale, un’esigenza che vorreste far svolgere in locale invece che da un’IA generalista? Scrivetecelo: i prossimi test li sceglieremo anche da lì.

## Appendice: macchina, modelli, test, impronte

Gli script, l’elenco delle domande di ogni test e le impronte SHA-256 di modelli e risultati sono nel [repository GitHub](https://github.com/Zaky63/ia-locale-a-lotti) che accompagna l’articolo. L’ambiente software è fotografato al 17 dicembre 2026.

**Macchina**

| Parte | Valore |
| --- | --- |
| Workstation | HP Z440, BIOS M60 v02.62 |
| CPU | Intel Xeon E5-1620 v3, 4 core, 8 thread |
| RAM | 32 GB DDR4-2133, quattro canali (31,7 GB visibili) |
| GPU | NVIDIA RTX 5060 Ti 16 GB, PCIe 3.0 ×8, limite 180 W, driver 620.70.06 |
| Dischi | sistema SATA 250 GB; laboratorio NVMe 1 TB (Samsung 970 EVO Plus recuperato) |
| Sistema | Ubuntu Server 26.04.1, kernel 7.0.0-48 |
| Motore | llama.cpp b12977, impronta del binario `a7c198a4…1ce1198` |

**Modelli dei test standard**

| Modello | File | Deposito e commit | Peso |
| --- | --- | --- | --- |
| Qwen3.6 35B, 4 bit | `Qwen3.6-35B-A3B-Q4_K_M.gguf` | `ggml-org/Qwen3.6-35B-A3B-GGUF` @`52f9f9b8` | 20,5 GB |
| Qwen3.6 35B, esperti a 3 bit | `Qwen3.6-35B-A3B-E3K.gguf` | ricavato da noi con `llama-quantize` dal BF16 dello stesso deposito | 16,3 GB |
| Qwen3.6 35B, 8 bit | `Qwen3.6-35B-A3B-Q8_0.gguf` | `unsloth/Qwen3.6-35B-A3B-GGUF` @`a483e9e6` | 36,9 GB |
| Qwen4 35B, 4 bit | `Qwen4-35B-A3B-Q4_K_M`, 3 parti | `ggml-org/Qwen4-35B-A3B-GGUF` @`06c1bf24` | 32,9 GB |
| Gemma 4 26B, 4 bit (QAT) | `gemma-4-26B_q4_0-it.gguf` | `google/gemma-4-26B-A4B-it-qat-q4_0-gguf` @`d1c082be` | 14,4 GB |
| Qwen3.8 125B, 3 bit | `Qwen3.8-Flash-Next-GSQ-RCO-IQ3_XXS`, 2 parti | `ISTA-DASLab/Qwen3.8-Flash-Next-GSQ-RCO-GGUF` @`ed59f920` | 75,8 GB |
| Qwen3.8 125B, 4 bit | `Qwen3.8-Flash-Next-UD-Q4_K_XL`, 4 parti | `unsloth/Qwen3.8-Flash-Next-GGUF` @`f5d175de` | 111,3 GB |
| Mistral Small 4 119B, 3 bit | `Mistral-Small-4-119B-2603-UD-IQ3_XXS.gguf` | `unsloth/Mistral-Small-4-119B-2603-GGUF` @`bd93c721` | 42,8 GB |

**Test**

| Test | Voci | Misura |
| --- | --- | --- |
| MMLU-Pro | 980 (70 per categoria) | risposte giuste |
| SuperGPQA | 1.000, campione stratificato | risposte giuste |
| IFBench | 300 | richieste rispettate, «loose», controllo ufficiale AllenAI |
| FaithEval | 1.300: 500 senza risposta, 500 contraddittori, 300 controfattuali di controllo | risposte fedeli al testo, frasi valide ufficiali |

Condizioni comuni: seme 42, temperatura 0, ragionamento spento, 4 richieste insieme, contesto 16.384; 32 token per le domande a scelta, 2.048 per IFBench, 256 per FaithEval. Un test non vale per un modello se in più del 5% delle domande a scelta multipla non indica la lettera dell’opzione (A, B, C…) come richiesto.

---

Scritto a quattro mani con Claude. Le scelte, e la responsabilità di quello che c’è scritto, sono mie.
