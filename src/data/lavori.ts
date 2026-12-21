import approvati from "./lavori.json";

/** Lavori mostrati nel portfolio: SOLO quelli approvati da Gabriele, senza dati di clienti. Foto in public/lavori/. */
export interface Lavoro { titolo: string; lavorazione: string; descrizione: string; perche: string; foto: string; descrizioneFoto: string }
export const LAVORI = approvati as Lavoro[];

/** Cosa faccio, raccontato dal problema di chi scrive. */
export const PROBLEMI = [
  {
    titolo: "Si è rotto un pezzo e il ricambio non si trova",
    testo: "Lo misuro o lo scansiono, lo ridisegno e lo rifaccio: ingranaggi, supporti, parti di caschi e di PC.",
    perche: "Il materiale lo scelgo in base a dove lavorerà: ASA se sta al sole, PA6-GF se deve reggere uno sforzo.",
  },
  {
    titolo: "Vuoi un regalo che parli di qualcuno",
    testo: "Litofanie, box ricordi, targhette per bomboniere, sottobicchieri incisi, album e portachiavi.",
    perche: "Parto da una foto, un nome o una data: è quello a renderlo diverso da un regalo comprato.",
  },
  {
    titolo: "Hai un'idea e vuoi tenerla in mano",
    testo: "Da uno schizzo arrivo al modello 3D e all'oggetto: organizer su misura, stampi per dolci, box per carte, decorazioni.",
    perche: "Lo disegno pensando già a come verrà prodotto, così il risultato è più pulito e si spreca meno materiale.",
  },
];
