import React from "react";
import { AnniEsperienza } from "./AnniEsperienza";
import { SectionHead } from "./SectionHead";

export function Studio({ num }: { num: string }) {
  return (
    <section className="section" id="chi-siamo">
      <SectionHead num={num} label="Studio" title={<>Tecnologia digitale,<br />cura del dettaglio <em>italiano</em>.</>}>
        Un solo fondatore, un lab compatto e attrezzato. <AnniEsperienza /> anni di stampa 3D quotidiana, oggi al servizio di prototipi tecnici e oggettistica su misura.
      </SectionHead>
      <div className="panel" data-sr="left" style={{ padding: "40px", borderRadius: "8px" }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: "12px" }}>— Fondatore · Gabriele</div>
        <h3 style={{ fontSize: "24px", marginBottom: "20px", fontFamily: "var(--font-display)", fontWeight: 400 }}><AnniEsperienza /> anni di filamento, layer ed errori istruttivi.</h3>
        <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
          GS Print nasce dalla mia idea di trasformare la mia passione per design, modellazione 3D e stampa 3D in un servizio professionale alla portata di tutti. Ho acquistato la mia prima stampante 3D nell'ormai lontano 2018: ci ho litigato e sbattuto la testa per molti anni per comprendere a fondo le dinamiche, le tolleranze ed i limiti fisici di questa tecnologia.
        </p>
        <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
          Con il tempo e l'esperienza, il mio laboratorio è cresciuto di conseguenza: ho investito su nuove macchine, sempre più precise e performanti, e (come in ogni lab da maker che si rispetti) ho iniziato a lavorare anche il legno con macchine di taglio, incisione e stampa per legno e materiali simili.
        </p>
        <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
          Ora sto preparando anche un preventivatore automatico, per rendere il servizio ancora più rapido. Negli anni ho perfezionato le mie capacità di progettazione, riuscendo ad ottimizzare al massimo ogni singolo pezzo, e ho imparato a fare setting di fino sui software slicer, con la promessa di non smettere mai di sperimentare oltre.
        </p>
      </div>
    </section>
  );
}
