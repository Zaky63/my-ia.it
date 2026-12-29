---
titolo: "Perché lo stesso modello a 3 bit a volte esce rotto"
data: 2026-12-30
argomento: Laboratorio
sommario: "Un file Qwen2.5-3B compresso a 3 bit può uscire sano o rotto secondo l’ordine in cui sono scritti i suoi numeri, un ordine che per il modello non conta nulla."
---

## In breve

Un file Qwen2.5-3B compresso a 3 bit può uscire sano o rotto secondo l’ordine in cui sono scritti i suoi numeri, un ordine che per il modello non conta nulla. La colpa non è dei 3 bit ma di come `llama-quantize` sceglie l’arrotondamento: cercando meglio, gli stessi file guariscono senza un byte in più.

- **Lotteria azzerata.** Fra quattro versioni equivalenti dello stesso modello il danno andava da 0,38 a 1,97; con la ricerca corretta sta fra 0,09 e 0,10.
- **Guadagna anche il file normale**, quello che ottiene chiunque: 75% di danno in meno.
- **SmolLM2-1.7B ha lo stesso sintomo e un’altra causa**, e infatti non guarisce.
- **Il rimedio non è nostro.** Una ricerca più completa è pubblica dal marzo 2025. Nostre sono, per quanto abbiamo trovato, la causa seguita fino al singolo peso e la distinzione fra i due casi.

Il danno è misurato con la divergenza KL (KLD): quanto le previsioni del file compresso si allontanano da quelle del modello intero. Zero vuol dire identiche; i file sani di queste prove stanno intorno a 0,1. Dove c’è un numero solo, è quello sulla prosa.

## La stessa rete, riordinata

In una rete neurale l’ordine dei neuroni è arbitrario: scambiandone due, e aggiornando tutto ciò che li legge, il modello calcola esattamente la stessa cosa. È come rinumerare i posti di un teatro senza spostare gli spettatori.

La compressione invece l’ordine lo vede. Nei file GGUF di llama.cpp i pesi si salvano a blocchetti di vicini che condividono la stessa scala: cambiando i vicini, cambia l’arrotondamento.

Abbiamo quindi preso sei modelli, creato per ciascuno 20 copie riordinate a caso e compresso tutto con la stessa ricetta. A 4 bit nessun file esce molto peggio degli altri. A 3 bit (Q3\_K\_M) due modelli su sei, Qwen2.5-3B e SmolLM2-1.7B, producono file rotti: per Qwen la perplessità sulla prosa va da 9,6 a 44,9, contro 8,3 del modello intero.

Che riordinare cambi il risultato era noto. Che la stessa ricetta, sulla stessa rete, decida a sorte fra un file sano e uno rotto era l’anomalia da spiegare.

## Il danno passa da un solo tensore

Un modello compresso è fatto di centinaia di tensori, le tabelle di pesi. Per trovare il colpevole ne abbiamo riportato a 5 bit uno strato alla volta, lasciando tutto il resto rotto.

| File rotto | Tensore | Danno prima | Danno dopo | File più grande del |
| --- | --- | --- | --- | --- |
| Qwen2.5-3B, copia 6 | `blk.1.ffn_gate` | 1,97 | 0,11 | 0,37% |
| SmolLM2-1.7B, copia 9 | `blk.7.ffn_gate` | 0,39 | 0,10 | 0,50% |

Gli stessi tensori degli strati vicini non spostano nulla. Scendendo ancora, in SmolLM2 il danno sta in **un solo peso** su 1,7 miliardi: arrotondato male in un modello per il resto intatto, basta da solo a portare il danno da zero a 0,28.

Non è il difetto di cui si occupa la [PR 33348](https://github.com/ggml-org/llama.cpp/pull/33348), ancora aperta: applicandola, i file escono identici byte per byte. La prova serve perché un file Q3\_K\_M contiene anche tensori Q4\_K e Q5\_K, i formati toccati dalla PR.

## Con meno bit il file guarisce

Se mancano bit, toglierne altri dovrebbe peggiorare le cose. In Qwen succede il contrario: portando quel tensore da 3 a 2 bit, il danno crolla e il file è pure più piccolo.

| Solo quel tensore in formato | Bit | Qwen, copia 6 (rotta) | Qwen, file normale | SmolLM2, copia 9 (rotta) |
| --- | --- | --- | --- | --- |
| Q3\_K, di serie | 3 | 1,97 | 0,38 | 0,39 |
| Q2\_K | 2 | 0,16 | 0,11 | 0,17 |
| IQ3\_S | 3 | 0,11 | 0,11 | 0,14 |
| Q4\_K | 4 | 0,11 | 0,11 | 0,10 |

Anche IQ3\_S, che ha gli stessi 3 bit e la stessa dimensione, guarisce Qwen. Quindi il problema è il modo in cui viene riempito il formato Q3\_K, non quanto spazio ha.

Qui è caduta la nostra previsione, che dava la colpa ai pochi bit. È stata la smentita più utile di tutta la ricerca.

## La causa: un peso importante accanto a uno molto più grande

Il formato Q3\_K divide i pesi in blocchetti di 16 e dà a ciascuno un solo passo, come un righello con le tacche a distanza fissa. Ogni peso diventa la tacca più vicina, e una delle tacche è lo zero.

Per scegliere il passo, `llama-quantize` prova 19 valori, tutti entro circa il 22% da quello che serve al peso più grande del blocchetto. Se il peso che conta è molto più piccolo del suo vicino, nessuno dei 19 passi è abbastanza fine.

Il caso più grave nella copia 6 di Qwen è un solo neurone, che in un modello per il resto intatto basta a portare il danno a 1,20:

1. Il peso decisivo vale 0,0216 e capita accanto a uno da 0,291.
2. Il più fine dei passi provati è circa 0,059. Il peso decisivo è meno di metà tacca, quindi diventa **zero**.
3. Quel peso moltiplica un ingresso enorme, in media −352, che da solo raccoglie il 70% dell’importanza misurata.
4. L’ingresso medio del neurone passa da −14,3 a −5,1. Un neurone che doveva restare spento si accende.

Il peso su quell’ingresso sparisce in 100-240 neuroni su 11.008 in ognuna delle 21 versioni provate; nelle quattro controllate con gli altri formati, in 0-2 con Q2\_K e in nessuno con IQ3\_S e Q4\_K. Il neurone peggiore si rompe in una versione sola, ed è la copia 6. Chi sta accanto a chi lo decide l’ordine: ecco la lotteria.

La controprova è cercare passi fino a 64 volte più fini, accettando di tagliare il peso grande. A parità di formato e di spazio, l’errore pesato del tensore scende da 1.878 a 37.

## La prova finale: tre previsioni scritte prima

Se la spiegazione è giusta, basta allargare la ricerca del passo in tutti i tensori Q3\_K, senza toccare ricetta e dimensione. Prima di lanciare abbiamo scritto che cosa doveva succedere:

1. Le copie 6 e 14 di Qwen guariscono: danno sotto 0,2 su entrambi i testi.
2. SmolLM2, copia 9, resta rotto: danno sopra 0,3 sulla prosa.
3. La copia 16 di Qwen, mai analizzata prima, guarisce.

Tre su tre.

| File (stessi byte prima e dopo) | Danno prima, prosa / codice | Danno dopo, prosa / codice |
| --- | --- | --- |
| Qwen2.5-3B, copia 6 (rotta) | 1,97 / 2,42 | 0,09 / 0,03 |
| Qwen2.5-3B, copia 14 (rotta) | 0,76 / 3,13 | 0,09 / 0,03 |
| Qwen2.5-3B, copia 16 (rotta, alla cieca) | 0,86 / 2,16 | 0,10 / 0,03 |
| Qwen2.5-3B, file normale | 0,38 / 0,15 | 0,10 / 0,04 |
| SmolLM2-1.7B, copia 9 (rotta) | 0,39 / 0,17 | 0,41 / 0,19 |
| SmolLM2-1.7B, file normale | 0,09 / 0,04 | 0,09 / 0,04 |

In Qwen l’ordine smette di contare: fra le quattro versioni il danno peggiore era 5 volte il migliore sulla prosa e 21 sul codice, ora 1,04 e 1,06. Nel file normale il primo token previsto coincide con quello del modello intero nell’86% dei casi invece del 75%.

Il costo è nella compressione: 160 secondi invece di 66 per Qwen. Il file ottenuto si usa con il llama.cpp di sempre.

## SmolLM2: stesso sintomo, altra causa

In SmolLM2 il peso decisivo vale −0,582 e divide il blocchetto con uno da 3,625. Non diventa zero: finisce sulla tacca sbagliata e viene letto come −0,876.

Cercare meglio non lo cambia: la ricerca allargata sceglie lo stesso passo, perché per il programma vale la pena salvare anche il peso grande. Un solo righello con otto tacche non basta per entrambi. Con 4 bit lo stesso peso torna a −0,562 e il file guarisce.

Visti da fuori i due modelli hanno lo stesso guasto. In uno il limite è del programma, nell’altro del formato.

## Che cosa era già noto

Quasi tutto, a pezzi. Le fonti più vicine:

- **Il rimedio.** La [PR 12557 di llama.cpp](https://github.com/ggml-org/llama.cpp/pull/12557) (marzo 2025) propone una ricerca più completa e su Qwen2.5-Coder-3B porta il danno da 1,36 a 0,11. Nel codice che abbiamo usato, e in quello del 28 dicembre 2026, le sue funzioni non ci sono.
- **La ricerca troppo stretta.** La [PR 295 di ik\_llama.cpp](https://github.com/ikawrakow/ik_llama.cpp/pull/295) dice in generale che i metodi precedenti provano solo un intervallo ristretto di passi.
- **Il tensore fragile.** [quantbench](https://github.com/MelihMertKorkmaz/quantbench) indica lo stesso `blk.1.ffn_gate` su Qwen2.5-Coder-3B, descrive i neuroni spenti che si accendono e scrive che l’esito dipende in parte dalla fortuna. Con la imatrix anche lì il file a 2 bit sta meglio di quello a 3; senza, è il contrario.
- **I file rotti in circolazione.** [Broken on Arrival](https://arxiv.org/abs/2609.05881) trova non funzionanti i file a 2 e 3 bit di Qwen2.5-Coder-3B in un archivio pubblico.
- **L’effetto dell’ordine.** Se ne parla nella [discussione 5006 di llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/5006) dal 2024.

Non abbiamo trovato scritto altrove il passaggio dal peso azzerato al file rotto, né che lo stesso sintomo copra due cause diverse. La ricerca su questi due punti è stata breve, e alcune fonti le abbiamo lette in riassunto: un precedente può esserci.

## Limiti

- La causa è verificata su due modelli, entrambi sotto i 4 miliardi di parametri.
- Il danno è misurato su due testi (prosa da Wikipedia e codice C++), non su compiti reali.
- La copia 14 di Qwen guarisce, ma lì il danno nasce insieme ad altri tensori e non l’abbiamo seguito neurone per neurone.
- La ricerca allargata è scritta per la prova, non è pronta per l’uso. In SmolLM2, copia 9, peggiora leggermente il file.

## Il rimedio pratico

Chi comprime Qwen2.5-3B a Q3\_K\_M può evitare il problema oggi, senza modificare llama.cpp: basta tenere quel tensore a 4 bit. Il file cresce dello 0,19% e il danno scende da 0,38 a 0,11. L’idea di proteggere quel solo tensore è già in [quantbench](https://github.com/MelihMertKorkmaz/quantbench), che lo tiene a 8 bit.

```bash
llama-quantize --imatrix imatrix.gguf \
  --tensor-type '^blk\.1\.ffn_gate\.weight$=q4_K' \
  Qwen2.5-3B-f16.gguf Qwen2.5-3B-Q3_K_M.gguf Q3_K_M
```

Per altri modelli il tensore può essere diverso, o non esserci. La regola utile è più semplice: un file a 3 bit va provato su testi di tipo diverso prima di fidarsi, perché alcune copie erano rotte solo sul codice.

## Come sono state fatte le prove

- **Chi ha fatto che cosa.** Claude (Opus 5.6) ha ideato le prove, scritto gli script e analizzato i dati. Io ho posto la sfida, approvato le prove e messo la macchina.
- **Macchina.** Workstation HP Z440 usata, scheda RTX 5060 Ti da 16 GB.
- **Software.** llama.cpp b12977 (4 dicembre 2026), ricetta Q3\_K\_M con imatrix calcolata su prosa da Wikipedia.
- **Misura.** `llama-perplexity --kl-divergence` contro il modello f16, 32 blocchi per ciascun testo; 200 blocchi per la prova sulle copie riordinate.
- **Controlli.** Le copie riordinate danno le stesse previsioni dell’originale prima della compressione. Con la modifica spenta, i file escono identici byte per byte a quelli di serie.

---

Scritto a quattro mani con Claude. Le scelte, e la responsabilità di quello che c’è scritto, sono mie.

Le opinioni espresse sono personali e non rappresentano la posizione della mia azienda.
