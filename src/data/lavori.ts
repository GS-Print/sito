import approvati from "./lavori.json";

/** Lavori mostrati nel portfolio: SOLO quelli approvati da Gabriele, senza dati di clienti. Foto in public/lavori/. */
export interface Lavoro { titolo: string; lavorazione: string; descrizione: string; foto: string; descrizioneFoto: string }
export const LAVORI = approvati as Lavoro[];

export const COSA_REALIZZO = [
  { titolo: "Regali e ricordi", testo: "Litofanie con le tue foto, box ricordi, album personalizzati, portachiavi." },
  { titolo: "Cerimonie ed eventi", testo: "Targhette per bomboniere e segnaposto, in legno o stampati in 3D." },
  { titolo: "Casa e tavola", testo: "Sottobicchieri incisi, vassoi, pannelli in legno, organizer su misura." },
  { titolo: "Dolci e decorazioni", testo: "Cutter per pasta di zucchero, stampi per biscotti, stencil." },
  { titolo: "Ricambi e parti tecniche", testo: "Pezzi rotti o introvabili, ingranaggi, supporti, chin mount per caschi, case per PC." },
  { titolo: "Gioco e collezione", testo: "Box per carte, action figure, pezzi su misura." },
];
