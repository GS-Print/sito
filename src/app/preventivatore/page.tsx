import type { Metadata } from "next";
import { RichiestaPreventivo } from "@/components/RichiestaPreventivo";
import { ScrollFX } from "@/components/ScrollFX";
import { SectionHead } from "@/components/SectionHead";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Preventivi e preventivatore",
  description: "Chiedi un preventivo a GS Print per email o su Instagram: cosa mandare, come funziona e a che punto è il preventivatore online.",
};

const COSA_MANDARE = [
  { titolo: "Hai il file 3D", testo: "Mandami il file .stl, .3mf o .obj per email. Indicami materiale, colore e quanti pezzi ti servono." },
  { titolo: "Hai il link di un modello", testo: "Va bene una pagina di MakerWorld, Printables o Thingiverse. Se vuoi cambiarne misure o colori, scrivimelo." },
  { titolo: "Parti da zero", testo: "Basta un disegno, una foto con le misure o il pezzo da rifare. Il modello lo progetto io." },
];
const DOPO = [
  { titolo: "Leggo la richiesta", testo: "Se manca qualcosa ti faccio qualche domanda." },
  { titolo: "Ricevi il prezzo", testo: "Lo calcolo io, sul tempo di lavorazione e sul materiale." },
  { titolo: "Confermi e lo realizzo", testo: "Il lavoro parte solo dopo il tuo ok. Ritiro in zona o spedizione tracciata." },
];

export default function Page() {
  return (
    <>
      <SiteNav active="preventivatore" />
      <ScrollFX />
      <div className="app pagina">
        <header className="testa-pagina" id="richiesta">
          <h1 className="h2-display">Chiedi un <em>preventivo</em>.</h1>
          <p>Raccontami cosa ti serve e scegli come mandarmelo, per email o su Instagram. Ti rispondo io.</p>
        </header>
        <RichiestaPreventivo />

        <section className="section" id="cosa-mandare">
          <SectionHead num="01" label="Cosa mandare" title={<>Più dettagli, prezzo più <em>preciso</em>.</>} />
          <ul className="lavori-elenco tre">{COSA_MANDARE.map((c) => <li key={c.titolo} data-sr><h3>{c.titolo}</h3><p>{c.testo}</p></li>)}</ul>
        </section>

        <section className="section" id="dopo">
          <SectionHead num="02" label="Come funziona" title={<>Cosa succede <em>dopo</em>.</>} />
          <ol className="lavori-elenco tre numerati">{DOPO.map((c) => <li key={c.titolo} data-sr><h3>{c.titolo}</h3><p>{c.testo}</p></li>)}</ol>
        </section>

        <section className="section" id="preventivatore-online">
          <SectionHead num="03" label="Preventivatore online" title={<>Il prezzo automatico, in <em>preparazione</em>.</>}>
            Non è ancora attivo: oggi ogni preventivo lo preparo io.
          </SectionHead>
          <div className="due-colonne">
            <div>
              <h3>Cosa farà</h3>
              <ul>
                <li>Caricherai il tuo modello 3D e lo vedrai nella pagina.</li>
                <li>Sceglierai materiale e colore tra quelli in laboratorio.</li>
                <li>Il sistema lo elaborerà come per una stampa vera, calcolando tempo e grammi.</li>
                <li>Vedrai subito il prezzo.</li>
              </ul>
            </div>
            <div>
              <h3>Perché lo sto preparando</h3>
                      <p>
            Il progetto nasce dalla volontà di ridurre i costi per te che ordini. Seguire le richieste, preventivare, progettare e impostare le macchine sono passaggi che richiedono tempo e risorse: per un oggetto semplice o quasi standard non aggiungono valore, fanno solo salire il prezzo.
          </p>
          <p>
            Il preventivatore istantaneo è la mia risposta a questo problema: tutta la fase che precede la produzione diventerà automatica. Da un lato si potrà perdere un po' di rapporto umano, dall'altro si guadagneranno efficacia, velocità e prezzi più competitivi.
          </p>
          <p>
            Il contatto diretto comunque non sparirà: se preferisci parlare con me, sarò sempre disponibile.
          </p>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
