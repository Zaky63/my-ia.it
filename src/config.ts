// Dati da completare. Con la stringa vuota la parte corrispondente del sito non compare.
export interface Licenza {
  nome: string;
  url: string;
}

export const CC_BY_4: Licenza = {
  nome: 'Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0)',
  url: 'https://creativecommons.org/licenses/by/4.0/deed.it',
};

/** Gli argomenti degli articoli, nell'ordine in cui compaiono i filtri. */
export const ARGOMENTI = ['Opinioni', 'Laboratorio', 'MusicIA'] as const;
export type Argomento = (typeof ARGOMENTI)[number];

export const SITO = {
  /** Codice del sito su goatcounter.com (la parte prima di ".goatcounter.com"). Vuoto: nessuno script di conteggio e nessuna riga nel piè di pagina. */
  goatcounterCode: 'my-ia',
  /** Indirizzo completo del profilo LinkedIn. Vuoto: nessun link nel piè di pagina e in "Chi sono". */
  linkedinUrl: 'https://www.linkedin.com/in/maurizio-acampora-b91159/',
  /** Licenza del testo delle lezioni, mostrata sotto ognuna. Con la stringa vuota: nessuna riga. */
  licenzaLezioni: CC_BY_4 as Licenza | '',

  nome: 'my-ia.it',
  autore: 'Maurizio Acampora',
  email: 'm.acampora@my-ia.it',
  /** Canale YouTube di Gone Away, nella pagina "Chi sono". */
  youtubeUrl: 'https://www.youtube.com/@GoneAwayMusic',
  githubUrl: 'https://github.com/Zaky63',
  descrizione:
    "Appunti di un laboratorio: quello che Maurizio Acampora ha capito dell'intelligenza artificiale, costruendoci sopra.",
  firma:
    "Scritto a quattro mani con Claude. Le scelte, e la responsabilità di quello che c'è scritto, sono mie.",
};
