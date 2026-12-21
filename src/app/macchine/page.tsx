import type { Metadata } from "next";
import Link from "next/link";
import { Macchine } from "@/components/Macchine";
import { ScrollFX } from "@/components/ScrollFX";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Le macchine",
  description: "Le macchine del laboratorio GS Print e cosa fanno: Bambulab H2S con laser e rotante, Bambulab X2D, xTool M1 Ultra, Sculpfun S9, scanner Revopoint MetroX.",
};

export default function Page() {
  return (
    <>
      <SiteNav active="macchine" />
      <ScrollFX />
      <div className="app pagina">
        <header className="testa-pagina">
          <h1 className="h2-display">Le macchine del <em>laboratorio</em>.</h1>
          <p>Due stampanti 3D, due laser e uno scanner. Qui trovi cosa fa ognuna; apri la scheda per descrizione e dati tecnici.</p>
        </header>
        <section id="il-lab" aria-label="Schede delle macchine"><Macchine /></section>
        <section className="invito" data-sr>
          <h2 className="h2-display">Non sai quale <em>serve</em>?</h2>
          <p>Non devi sceglierla tu: dimmi cosa vuoi realizzare e la macchina adatta la trovo io.</p>
          <Link className="btn-primary" href="/preventivatore/#richiesta">Chiedi un preventivo</Link>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
