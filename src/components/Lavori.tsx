import React from "react";
import { LAB_CAPABILITIES } from "@/app/_home-data";
import { LAVORI, PROBLEMI } from "@/data/lavori";
import { BASE } from "@/lib/base";
import { SectionHead } from "./SectionHead";

export function Lavori({ num }: { num: string }) {
  return (
    <section className="section" id="lavori">
      <SectionHead num={num} label="Lavori" title={<>Ogni lavoro parte da un <em>problema</em>.</>}>
        Pezzi unici o piccole serie, progettati e prodotti da me. Ecco perché di solito mi scrivono.
      </SectionHead>

      {LAVORI.length > 0 && (
        <ul className="lavori-foto" data-sr-stagger="90">
          {LAVORI.map((l) => (
            <li key={l.foto} data-sr>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/lavori/${l.foto}`} alt={l.descrizioneFoto} loading="lazy" />
              <h3>{l.titolo}</h3>
              <p>{l.descrizione}</p>
              <p className="perche">{l.perche}</p>
              <span className="mono">{l.lavorazione}</span>
            </li>
          ))}
        </ul>
      )}

      <ul className="lavori-elenco problemi" data-sr-stagger="70">
        {PROBLEMI.map((c) => (
          <li key={c.titolo} data-sr><h3>{c.titolo}</h3><p>{c.testo}</p><p className="perche">{c.perche}</p></li>
        ))}
      </ul>

      <h3 className="lavori-sotto" data-sr>Con quali lavorazioni</h3>
      <div className="lavorazioni" data-sr-stagger="90">
        {LAB_CAPABILITIES.map((cap) => (
                <div key={cap.title} style={{ padding: "20px 24px", background: "rgba(22, 29, 33, 0.4)", border: "1px solid var(--border-1)", borderRadius: "6px", display: "flex", flexDirection: "column" as const, gap: "12px", transition: "border-color 0.2s", justifyContent: "center", height: "100%" }} className="featured-model-row" data-sr>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "4px", background: "rgba(0, 212, 216, 0.05)", border: "1px solid rgba(0, 212, 216, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {cap.svg}
                    </div>
                    <div>
                      <h4 style={{ fontSize: "14px", color: "var(--fg-1)", fontWeight: 600, margin: 0, lineHeight: 1.2 }}>{cap.title}</h4>
                      <span className="mono" style={{ fontSize: "9.5px", color: "var(--accent)", letterSpacing: "0.02em", marginTop: "2px", display: "block" }}>{cap.detail}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: "12.5px", color: "var(--fg-2)", lineHeight: 1.5, margin: 0 }}>{cap.desc}</p>
                </div>
              ))}
      </div>
    </section>
  );
}
