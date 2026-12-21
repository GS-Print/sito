"use client";

import React, { useRef, useState } from "react";
import { EMAIL, INSTAGRAM_DM, mailto } from "@/lib/contatti";

const PARTENZE = ["Ho il file 3D", "Ho il link di un modello", "Parto da un'idea, un disegno o una foto", "Ho un pezzo da rifare"];
const OGGETTO = "Richiesta di preventivo";

export function componiRichiesta(d: { partenza: string; cosa: string; link: string; misure: string; quantita: string; quando: string; nome: string }): string {
  const righe = [
    `Da dove parto: ${d.partenza}`,
    `Cosa mi serve: ${d.cosa}`,
    d.link && `Link: ${d.link}`,
    d.misure && `Misure: ${d.misure}`,
    d.quantita && `Quantità: ${d.quantita}`,
    d.quando && `Per quando: ${d.quando}`,
  ].filter(Boolean);
  return `Ciao Gabriele, vorrei un preventivo.\n\n${righe.join("\n")}${d.nome ? `\n\n${d.nome}` : ""}`;
}

/* Il sito non ha un server: compone il messaggio e lo passa all'app di posta o, copiato, alla chat Instagram. */
export function RichiestaPreventivo() {
  const [pronto, setPronto] = useState<{ canale: "email" | "instagram"; testo: string; copiato: boolean } | null>(null);
  const esito = useRef<HTMLDivElement>(null);

  const invia = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const canale = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "instagram" ? "instagram" : "email";
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const testo = componiRichiesta({ partenza: v("partenza"), cosa: v("cosa"), link: v("link"), misure: v("misure"), quantita: v("quantita"), quando: v("quando"), nome: v("nome") });
    let copiato = false;
    if (canale === "email") window.location.href = mailto(OGGETTO, testo);
    else { try { await navigator.clipboard.writeText(testo); copiato = true; } catch { /* si copia a mano dal riquadro */ } }
    setPronto({ canale, testo, copiato });
    setTimeout(() => esito.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 50);
  };

  return (
    <div className="panel richiesta">
      <form onSubmit={invia}>
        <fieldset>
          <legend>Da dove parti?</legend>
          <div className="scelte">
            {PARTENZE.map((p, i) => (
              <label key={p}><input type="radio" name="partenza" value={p} defaultChecked={i === 0} /><span>{p}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="campo">Cosa ti serve?
          <textarea name="cosa" required rows={4} placeholder="Descrivi l'oggetto, a cosa serve e il materiale o il colore, se li hai in mente." />
        </label>
        <div className="coppia">
          <label className="campo">Link del modello <small>se ce l&apos;hai</small><input name="link" type="url" placeholder="https://" /></label>
          <label className="campo">Misure <small>anche indicative</small><input name="misure" /></label>
          <label className="campo">Quantità<input name="quantita" /></label>
          <label className="campo">Per quando ti serve?<input name="quando" /></label>
          <label className="campo">Il tuo nome<input name="nome" autoComplete="name" /></label>
        </div>
        <p className="scegli">Come vuoi mandarmela?</p>
        <div className="invii">
          <button type="submit" value="email" className="btn-primary">Invia per email</button>
          <button type="submit" value="instagram" className="btn-ghost">Copia e scrivimi su Instagram</button>
        </div>
      </form>

      <div ref={esito} aria-live="polite">
        {pronto && (
          <div className="esito">
            {pronto.canale === "email" ? (
              <p><strong>Ho preparato la mail nella tua app di posta.</strong> Allega file o foto e premi invia. Se non si è aperta, copia questo testo e mandalo a <a href={mailto(OGGETTO)}>{EMAIL}</a>.</p>
            ) : (
              <p><strong>{pronto.copiato ? "Messaggio copiato." : "Copia il testo qui sotto."}</strong> Apri la chat e incollalo. File 3D e disegni mandali per email.</p>
            )}
            <textarea readOnly rows={7} value={pronto.testo} aria-label="Testo della richiesta" onFocus={(e) => e.target.select()} />
            {pronto.canale === "instagram" && <a className="btn-primary" href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">Apri la chat Instagram</a>}
          </div>
        )}
      </div>

      <p className="diretti">Preferisci scrivere senza modulo? <a href={mailto(OGGETTO)}>{EMAIL}</a> oppure <a href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">messaggio a @_gs_print_</a>. Il sito non salva nessun dato.</p>
    </div>
  );
}
