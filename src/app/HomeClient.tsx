"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@/components/GSUI";
import { Lavori } from "@/components/Lavori";
import { ModelliOriginali } from "@/components/ModelliOriginali";
import { Notizie } from "@/components/Notizie";
import { CountUp, ScrollFX } from "@/components/ScrollFX";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Studio } from "@/components/Studio";
import { numero, useDati } from "@/lib/dati";

/* Home: il portfolio di GS Print. Macchine e richieste hanno le loro pagine. */
export default function HomeClient() {
  const dati = useDati();
  return (
    <>
      <SiteNav active="home" />
      <ScrollFX />

      {/* Hero V2 — editorial, left-aligned, big Fraunces, italic-cyan keyword */}
      <header className="hero-v2" id="homepage-hero" style={{ padding: "96px 24px 64px 24px" }}>
        <div className="vrule-eyebrow reveal-up d-1">
          La forma delle tue idee — Santa Giustina in Colle (PD)
        </div>

        <h1 className="display-mega reveal-up d-2" id="home-hero-title">
          Stampa 3D e incisione laser, <em>su misura.</em>
        </h1>

        <p className="lede reveal-up d-3" id="home-hero-subtitle">
          Realizzo oggetti in plastica e legno: regali personalizzati, targhette, organizer, ricambi.
          Parto dal tuo file, da una foto o da un&apos;idea.
        </p>

        <div className="hero-actions reveal-up d-4" style={{ marginBottom: "40px" }}>
          <Link className="btn-primary" href="/preventivatore/#richiesta" id="btn-hero-richiesta">Chiedi un preventivo <Icon.arrow /></Link>
          <a className="btn-ghost" href="#lavori">Guarda cosa realizzo</a>
        </div>

        {/* 4-KPI spec strip — vertical rules, mono, putty (un solo cyan in hero = italic em) */}
        <div className="hero-kpis reveal-up d-5" id="brand-specs-strip" aria-label="Numeri chiave del laboratorio">
          <div className="hero-kpi">
            <span className="k">— Tolleranza</span>
            <span className="v">±0,2<small>mm</small></span>
            <span className="footnote">accuratezza FDM tipica</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Macchine</span>
            <span className="v">5</span>
            <span className="footnote">2 stampanti 3D · 2 laser · 1 scanner</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Lavori consegnati</span>
            <span className="v"><CountUp value={dati.lavoriConsegnati} duration={1200} /></span>
            <span className="footnote">dalla nascita dello studio</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Community</span>
            <span className="v"><CountUp value={numero(dati.makerworld.popolarita)} /></span>
            <span className="footnote">stampe e download su MakerWorld</span>
          </div>
        </div>
      </header>

      {/* Editorial marquee — lavorazioni in scorrimento */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>Stampa 3D FDM</span>
          <span>Multicolore AMS</span>
          <span>Incisione laser</span>
          <span>Taglio laser</span>
          <span>Inkjet su legno</span>
          <span>Taglio CNC lama</span>
          <span>Post-processing</span>
          <span>Calibrazione tolleranze</span>
          <span>Progettazione CAD</span>
          {/* duplicate per loop seamless */}
          <span>Stampa 3D FDM</span>
          <span>Multicolore AMS</span>
          <span>Incisione laser</span>
          <span>Taglio laser</span>
          <span>Inkjet su legno</span>
          <span>Taglio CNC lama</span>
          <span>Post-processing</span>
          <span>Calibrazione tolleranze</span>
          <span>Progettazione CAD</span>
        </div>
      </div>

      <div className="app pagina" id="home-grid-layout">
        <Lavori num="01" />
        <Notizie num="02" />
        <ModelliOriginali num="03" />
        <Studio num="04" />
        <section className="invito" data-sr>
          <h2 className="h2-display">Hai qualcosa in <em>mente</em>?</h2>
          <p>Raccontamelo: puoi scrivermi per email o su Instagram.</p>
          <Link className="btn-primary" href="/preventivatore/#richiesta">Chiedi un preventivo <Icon.arrow /></Link>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
