import Link from "next/link";
import { BASE } from "@/lib/base";

/**
 * Navbar condivisa del sito pubblico (home + preventivatore).
 * `active` evidenzia la voce corrente; `showStatus` mostra il badge "Servizio attivo".
 */
export function SiteNav({ active, showStatus = false, onQuote }: { active: "home" | "quote"; showStatus?: boolean; onQuote: () => void }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand" id="nav-brand-logo" aria-label="GS Print">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/assets/lockup-michroma-putty.png`}
            alt="GS Print"
            style={{ height: "64px", width: "auto", display: "block" }}
          />
        </Link>
        <div className="nav-links">
          <Link className={`nav-link${active === "home" ? " active" : ""}`} href="/" id="link-nav-home">Home</Link>
          <button type="button" className={`nav-link${active === "quote" ? " active" : ""}`} onClick={onQuote} id="link-nav-quote">Preventivo<span className="nav-link-ext"> istantaneo</span></button>
          <Link className="nav-link" href="/#contatti" id="link-nav-contact">Contatti</Link>
        </div>
        {showStatus && (
          <div className="nav-status" id="nav-status-display">
            <span className="dot" style={{ background: "var(--accent)", boxShadow: "0 0 12px var(--accent-glow)" }}></span>
            Servizio attivo · risposta in tempo reale
          </div>
        )}
      </div>
    </nav>
  );
}
