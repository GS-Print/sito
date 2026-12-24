import React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/GSUI";
import { BASE } from "@/lib/base";

export function SiteFooter() {
  return (
    <>
        <footer className="footer-v2" data-sr>
          <div className="f-col f-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <LogoMark size={36} />
              <div style={{ fontFamily: "var(--font-display-square)", fontSize: "18px", letterSpacing: "0.02em", color: "var(--fg-1)" }}>GS Print</div>
            </div>
            <div className="tagline">La forma delle <em>tue idee</em>.</div>
          </div>
          <div className="f-col">
            <h4>Servizi</h4>
            <Link href="/preventivatore/#richiesta">Chiedi un preventivo</Link>
            <a href={`${BASE}/#lavori`}>Cosa faccio</a>
            <a href={`${BASE}/macchine/`}>Le macchine</a>
            <Link href="/preventivatore/#preventivatore-online">Preventivatore online</Link>
          </div>
          <div className="f-col">
            <h4>Studio</h4>
            <a href={`${BASE}/#studio`}>Chi sono</a>
            <Link href="/notizie/">Notizie dal lab</Link>
            <a href="https://makerworld.com/it/@Gabb.99" target="_blank" rel="noopener noreferrer">MakerWorld · Gabb.99</a>
          </div>
          <div className="f-col">
            <h4>Contatti</h4>
            <a href="mailto:gsprint.prev@gmail.com">gsprint.prev@gmail.com</a>
            <span className="f-line">Santa Giustina in Colle (PD)</span>
            <a href="https://instagram.com/_gs_print_" target="_blank" rel="noopener noreferrer">@_gs_print_</a>
          </div>
        </footer>
        <div className="footer-v2-bottom">
          <span>© 2026 GS Print · Tolleranza FDM tipica ±0,2 mm</span>
          <span>Santa Giustina in Colle · Made in Italy</span>
        </div>
    </>
  );
}
