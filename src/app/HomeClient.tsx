"use client";

import React, { useEffect, useState, useRef } from "react";
import { LogoMark, Icon } from "@/components/GSUI";
import { SiteNav } from "@/components/SiteNav";
import { ScrollFX, CountUp } from "@/components/ScrollFX";
import { AnniEsperienza } from "@/components/AnniEsperienza";
import { PrestoDisponibile } from "@/components/PrestoDisponibile";
import { numero, useDati } from "@/lib/dati";
import { loadFeed } from "@/lib/feed";
import { MACHINES, NEWS, FEATURED_MODELS, MAKERWORLD_BADGES, LAB_CAPABILITIES, WORKFLOW_STEPS, type NewsItem } from "./_home-data";

/* ============================================================
   GS Print — Institutional Homepage (Sleek Dark Edition)
   Interamente costruita e allineata al manuale di stile v1.0.
   I valori MakerWorld (popolarità, follower, stampe, modelli in
   evidenza) arrivano da `makerworld` — dati reali aggiornati ogni
   giorno via ISR; se null si usano i fallback statici.
   ============================================================ */


export default function HomeClient() {
  const dati = useDati();
  const mw = dati.makerworld;
  const mwPopolarita = numero(mw.popolarita);
  const mwFollower = numero(mw.follower);
  const mwPrintsLabel = numero(Math.floor(mw.stampe / 100) * 100);
  const featuredModels = FEATURED_MODELS.map((m) => {
    const v = mw.modelli[m.link.split("/").pop() as keyof typeof mw.modelli];
    return v ? { ...m, stampeProgetto: numero(v.stampe), likes: numero(v.like) } : m;
  });
  const makerworldBadges = MAKERWORLD_BADGES.map((b) =>
    b.name === "Creatore Popolare" ? { ...b, desc: `${mwFollower} follower sul profilo.` } : b,
  );
  const [quoteOpen, setQuoteOpen] = useState(false);
  // Notizie: partono da quelle del sito, poi feed.json (gestito da Muso) le precede.
  const [news, setNews] = useState<NewsItem[]>(NEWS);
  useEffect(() => { loadFeed().then((voci) => { if (voci.length) setNews([...voci, ...NEWS]); }); }, []);
  const [activeMachine, setActiveMachine] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<NewsItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Il form contatti compone una email nel client di posta dell'utente:
  // il sito non ha backend di invio, così la richiesta parte davvero.
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nome = String(fd.get("nome") ?? "");
    const email = String(fd.get("email") ?? "");
    const tipo = CONTACT_JOB_TYPES.find((j) => j.value === fd.get("tipo"))?.label ?? "Altro";
    const messaggio = String(fd.get("messaggio") ?? "");
    const subject = `Richiesta preventivo — ${tipo}`;
    const body = `Ciao Gabriele,\n\n${messaggio}\n\n— ${nome}\nEmail di contatto: ${email}\nLavorazione richiesta: ${tipo}`;
    window.location.href = `mailto:gsprint.prev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setScrollProgress((scrollLeft / maxScroll) * 100);
      }
    }
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.75;
      carouselRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Navbar condivisa */}
      <SiteNav active="home" onQuote={() => setQuoteOpen(true)} />
      <PrestoDisponibile open={quoteOpen} onClose={() => setQuoteOpen(false)} />

      {/* Animazioni scroll-based: reveal, progress bar, parallax hero */}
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
          Laboratorio di fabbricazione digitale: FDM multicolore, taglio &amp; incisione
          laser, finiture curate. Calibrazioni fatte a mano, accuratezza dimensionale
          tipica <span className="tol">±0,2 mm</span>.
        </p>

        <p className="hero-contatti reveal-up d-4">
          Scrivimi a <a href={MAIL_PREVENTIVO}>gsprint.prev@gmail.com</a>
          <span>oppure su <a href="https://instagram.com/_gs_print_" target="_blank" rel="noopener noreferrer">Instagram</a></span>
        </p>

        <div className="hero-actions reveal-up d-4" style={{ marginTop: 0, marginBottom: "16px" }}>
          <a className="btn-primary" href={MAIL_PREVENTIVO} id="btn-hero-email" style={{ width: "auto", padding: "14px 28px", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.12em", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "10px", marginTop: 0 }}>
            Chiedi un preventivo <Icon.arrow />
          </a>
          <button type="button" className="btn-ghost" onClick={() => setQuoteOpen(true)} id="btn-hero-instant-quote" style={{ padding: "14px 22px", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            Preventivatore online
          </button>
        </div>

        <div className="reveal-up d-4" style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "11px", color: "var(--fg-3)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "32px" }}>
          <span>✓ File pronto (.stl, .3mf, .obj)</span>
          <span>·</span>
          <span>✓ Modello trovato online</span>
          <span>·</span>
          <span>✓ Progetto da zero</span>
        </div>

        {/* 4-KPI spec strip — vertical rules, mono, putty (un solo cyan in hero = italic em) */}
        <div className="hero-kpis reveal-up d-5" id="brand-specs-strip" aria-label="Numeri chiave del laboratorio">
          <div className="hero-kpi">
            <span className="k">— Tolleranza</span>
            <span className="v">±0,2<small>mm</small></span>
            <span className="footnote">accuratezza FDM tipica</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Sistemi Lab</span>
            <span className="v">5<small>/ 5 attivi</small></span>
            <span className="footnote">2 FDM · 2 Laser · 1 Scan 3D</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Lavori consegnati</span>
            <span className="v"><CountUp value={dati.lavoriConsegnati} duration={1200} /></span>
            <span className="footnote">dalla nascita dello studio</span>
          </div>
          <div className="hero-kpi">
            <span className="k">— Community</span>
            <span className="v"><CountUp value={mwPopolarita} /></span>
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

      {/* Grid Container */}
      <div className="app" id="home-grid-layout" style={{ display: "flex", flexDirection: "column" as const, gap: "100px", padding: "0 24px 80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        
        {/* SECTION 1: WORKFLOW STEP-BY-STEP */}
        <section className="section" id="flusso-lavoro">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">01</span><span>· Come funziona</span></div>
            <div className="head-left">
              <h2 className="h2-display">Quattro passaggi,<br/>zero <em>stress</em>.</h2>
              <p className="h2-lede">Dal tuo file 3D all'oggetto tra le mani — spedito o pronto al ritiro. Oggi il preventivo lo preparo io, su richiesta. Il preventivatore online, che calcolerà il prezzo da solo, è in preparazione.</p>
            </div>
          </header>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" }} data-sr-stagger="110">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step.number} className="panel" data-sr style={{ padding: "28px", borderRadius: "8px", position: "relative" }}>
                <div className="mono" style={{ fontSize: "12px", color: "var(--fg-3)", letterSpacing: "0.22em", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: i === 0 ? "22px" : "14px", height: "1px", background: i === 0 ? "var(--accent)" : "var(--border-2)" }} />
                  STEP · {step.number}
                </div>
                <h3 style={{ fontSize: "22px", fontFamily: "var(--font-display)", fontWeight: 400, marginBottom: "14px", letterSpacing: "-0.01em", lineHeight: 1.15 }}>{step.title}</h3>
                <p style={{ fontSize: "13.5px", color: "var(--fg-2)", lineHeight: 1.55 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: CHI SIAMO (GABRIELE GABB) & VISION */}
        <section className="section" id="chi-siamo">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">02</span><span>· Studio</span></div>
            <div className="head-left">
              <h2 className="h2-display">Tecnologia digitale,<br/>cura del dettaglio <em>italiano</em>.</h2>
              <p className="h2-lede">Un solo fondatore, un lab compatto e attrezzato. <AnniEsperienza /> anni di stampa 3D quotidiana, oggi al servizio di prototipi tecnici e oggettistica su misura.</p>
            </div>
          </header>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", alignItems: "stretch" }} data-sr-stagger="140">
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
              Ora sto avviando questo mio nuovo servizio automatizzato per rendere l'utilizzo ancora più rapido e fruibile. Negli anni ho perfezionato le mie capacità di progettazione, riuscendo ad ottimizzare al massimo ogni singolo pezzo, e ho imparato a fare setting di fino sui software slicer, con la promessa di non smettere mai di sperimentare oltre.
            </p>
            <h4 style={{ fontSize: "19px", margin: "28px 0 14px", fontFamily: "var(--font-display)", fontWeight: 400, lineHeight: 1.25 }}>Perché un preventivatore istantaneo.</h4>
            <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
              Il progetto nasce dalla volontà di ridurre i costi per te che ordini. Seguire le richieste, preventivare, progettare e impostare le macchine sono passaggi che richiedono tempo e risorse: per un oggetto semplice o quasi standard non aggiungono valore, fanno solo salire il prezzo.
            </p>
            <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
              Il preventivatore istantaneo è la mia risposta a questo problema: tutta la fase che precede la produzione diventa automatica. Da un lato si può perdere un po' di rapporto umano, dall'altro si guadagnano efficacia, velocità e prezzi più competitivi.
            </p>
            <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "14px", lineHeight: 1.6 }}>
              Il contatto diretto comunque non sparirà: se preferisci parlare con me, sarò sempre disponibile.
            </p>
          </div>
          
          <div className="panel panel--raised bg-blueprint-grid" data-sr="right" style={{ padding: "40px", display: "flex", flexDirection: "column" as const, gap: "28px", background: "radial-gradient(ellipse at bottom right, rgba(0, 212, 216, 0.04), transparent 75%), var(--bg-glass)", border: "1px solid var(--border-2)", borderRadius: "8px", position: "relative", backdropFilter: "blur(12px)" }}>
            <div className="eyebrow" style={{ color: "var(--fg-2)", letterSpacing: "0.18em" }}>— CAPACITÀ E LAVORAZIONI DEL LAB</div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px", flex: 1, alignContent: "stretch" }}>
              {LAB_CAPABILITIES.map((cap) => (
                <div key={cap.title} style={{ padding: "20px 24px", background: "rgba(22, 29, 33, 0.4)", border: "1px solid var(--border-1)", borderRadius: "6px", display: "flex", flexDirection: "column" as const, gap: "12px", transition: "border-color 0.2s", justifyContent: "center", height: "100%" }} className="featured-model-row">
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
          </div>
          </div>
        </section>

        {/* SECTION 3: NEWS / BLOG */}
        <section className="section" id="news">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">03</span><span>· Aggiornamenti</span></div>
            <div className="head-left">
              <h2 className="h2-display">Notizie dal <em>lab</em>.</h2>
              <p className="h2-lede">Post-processing, calibrazioni, nuovi materiali, log delle macchine — quello che cambia ogni settimana nello studio.</p>
            </div>
          </header>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "32px" }}>

            {/* Frecce di scorrimento orizzontale (a destra) */}
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => scrollCarousel("left")}
                aria-label="Notizia precedente"
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-1)",
                  borderRadius: "2px",
                  color: "var(--fg-2)",
                  width: "36px",
                  height: "36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all var(--dur-fast)"
                }}
                className="carousel-arrow-btn"
              >
                <span style={{ display: "inline-flex", transform: "rotate(180deg)" }}>
                  <Icon.arrow size={12} />
                </span>
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                aria-label="Notizia successiva"
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-1)",
                  borderRadius: "2px",
                  color: "var(--fg-2)",
                  width: "36px",
                  height: "36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all var(--dur-fast)"
                }}
                className="carousel-arrow-btn"
              >
                <span style={{ display: "inline-flex" }}>
                  <Icon.arrow size={12} />
                </span>
              </button>
            </div>
          </div>

          <div 
            ref={carouselRef} 
            className="news-carousel-container hide-scrollbar"
            id="news-grid"
            onScroll={handleScroll}
            data-sr-stagger="90"
          >
            {news.map((item) => (
              <div
                key={item.id}
                className="panel featured-model-row news-carousel-item"
                data-sr
                style={{
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column" as const,
                  justifyContent: "space-between",
                  minHeight: "340px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
                onClick={() => setSelectedPost(item)}
              >
                <div>
                  <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: "10px", fontSize: "11px", fontWeight: 500 }}>{item.eyebrow}</div>
                  <h3 style={{ fontSize: "20px", fontWeight: 400, fontFamily: "var(--font-display)", marginBottom: "12px", lineHeight: 1.25 }}>{item.title}</h3>
                  <p style={{ fontSize: "13px", color: "var(--fg-2)", lineHeight: 1.5 }}>{item.summary}</p>
                </div>
                <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "14px", marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: "11px", color: "var(--fg-3)" }}>{item.date}</span>
                  <span style={{ fontSize: "12px", color: "var(--accent)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: "4px" }}>
                    LEGGI · <Icon.arrow size={10} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Barra di progresso scorrimento laser-line in brand */}
          <div style={{ 
            width: "120px", 
            height: "2px", 
            background: "var(--border-1)", 
            margin: "24px auto 0 auto", 
            borderRadius: "1px",
            position: "relative",
            overflow: "hidden"
          }} aria-hidden="true" id="news-scroll-progress">
            <div style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: "30px", 
              background: "var(--accent)",
              boxShadow: "0 0 8px var(--accent)",
              transform: `translateX(${scrollProgress * 0.9}px)`, 
              transition: "transform 0.1s ease-out"
            }} />
          </div>
        </section>

        {/* SECTION 4: IL LAB */}
        <section className="section" id="il-lab">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">04</span><span>· Il lab</span></div>
            <div className="head-left">
              <h2 className="h2-display">Gli strumenti del <em>laboratorio</em>.</h2>
              <p className="h2-lede">Cinque sistemi professionali calibrati a mano. Stampanti CoreXY Bambulab, incisori laser multi-sorgente xTool e Sculpfun, e uno scanner metrologico 3D Revopoint per digitalizzazioni ad altissima precisione.</p>
            </div>
          </header>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }} id="machinery-grid" data-sr-stagger="100">
            {MACHINES.map((mac) => (
              <div
                key={mac.id}
                className={`panel machinery-card ${activeMachine === mac.id ? "active panel--raised" : ""}`}
                data-sr="scale"
                style={{
                  padding: "24px",
                  cursor: "pointer",
                  borderColor: activeMachine === mac.id ? "var(--accent)" : "var(--border-1)",
                  borderRadius: "8px"
                }}
                onClick={() => setActiveMachine(activeMachine === mac.id ? null : mac.id)}
                id={`machine-card-${mac.id}`}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <span className="badge badge-success" style={{ textTransform: "uppercase", fontSize: "10px", letterSpacing: "0.06em", background: "rgba(109, 194, 138, 0.16)", color: "var(--status-ok)", padding: "4px 8px", borderRadius: "2px" }}>{mac.badge}</span>
                  </div>
                  
                  <h3 style={{ fontSize: "24px", fontWeight: 400, fontFamily: "var(--font-display)", marginBottom: "4px" }}>{mac.name}</h3>
                  <div className="mono" style={{ fontSize: "11px", color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "14px" }}>{mac.type}</div>
                  
                  {/* Material Chips List */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                    {mac.materials.map((mat) => (
                      <span key={mat} className="mono" style={{ fontSize: "10px", padding: "3px 6px", background: "rgba(234, 226, 213, 0.05)", border: "1px solid var(--border-1)", borderRadius: "2px", color: "var(--fg-2)" }}>
                        {mat}
                      </span>
                    ))}
                  </div>

                  <button type="button" className="mono machinery-toggle" aria-expanded={activeMachine === mac.id} aria-controls={`dettagli-${mac.id}`}>
                    <span>Descrizione e dettagli tecnici</span>
                    <span aria-hidden="true">{activeMachine === mac.id ? "↑" : "↓"}</span>
                  </button>

                  {/* Specifiche tecniche con transizione */}
                  <div
                    id={`dettagli-${mac.id}`}
                    style={{
                      visibility: activeMachine === mac.id ? "visible" : "hidden",
                      maxHeight: activeMachine === mac.id ? "1200px" : "0px",
                      overflow: "hidden",
                      transition: "all 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)",
                      opacity: activeMachine === mac.id ? 1 : 0,
                      marginTop: activeMachine === mac.id ? "16px" : "0"
                    }}
                  >
                    <p style={{ fontSize: "13px", color: "var(--fg-2)", lineHeight: 1.5, marginBottom: "16px" }}>{mac.desc}</p>
                    <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px", borderTop: "1px solid var(--border-2)", paddingTop: "14px" }}>
                      {Object.entries(mac.specs).map(([k, v]) => (
                        <div key={k} style={{ display: "flex", flexDirection: "column" as const }}>
                          <span className="mono" style={{ fontSize: "10px", textTransform: "uppercase", color: "var(--fg-3)", letterSpacing: "0.06em" }}>{k}</span>
                          <span className="mono" style={{ fontSize: "12px", color: "var(--fg-1)", marginTop: "2px" }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: AUTORITÀ TECNICA (MAKERWORLD) */}
        <section className="section" id="makerworld-section">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">05</span><span>· Community</span></div>
            <div className="head-left">
              <h2 className="h2-display">Testato dalla community,<br/>stampato con <em>precisione</em>.</h2>
              <p className="h2-lede">Oltre {mwPrintsLabel} stampe riuscite dei nostri modelli originali su MakerWorld. Ogni file che carichi eredita anni di calibrazione real-world.</p>
            </div>
          </header>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px", alignItems: "center" }} data-sr-stagger="160">
          <div className="panel panel--raised bg-blueprint-grid" data-sr="left" style={{ padding: "40px", borderLeft: "3px solid var(--accent)", background: "radial-gradient(ellipse at bottom right, rgba(0, 212, 216, 0.05), transparent 70%)", borderRadius: "8px", borderTop: "1px solid var(--border-2)", borderRight: "1px solid var(--border-2)", borderBottom: "1px solid var(--border-2)" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)" }}>— L'AUTORITÀ TECNICA NELLA COMMUNITY</div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", margin: "20px 0" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "var(--steel-700)", border: "2px solid var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--putty-500)" }}>
                <LogoMark size={40} />
              </div>
              <div>
                <h3 style={{ fontSize: "22px", fontFamily: "var(--font-display)" }}>Gabb.99</h3>
                <div className="mono" style={{ fontSize: "11px", color: "var(--fg-3)", letterSpacing: "0.04em", marginTop: "2px" }}>
                  Profilo Ufficiale MakerWorld
                </div>
              </div>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", margin: "24px 0" }}>
              <div style={{ borderRight: "1px solid var(--border-1)", paddingRight: "16px" }}>
                <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Popolarità modelli</div>
                <div className="mono" style={{ fontSize: "32px", color: "var(--accent)", fontWeight: 600, marginTop: "4px", lineHeight: 1 }}><CountUp value={mwPopolarita} /></div>
                <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", marginTop: "6px", letterSpacing: "0.04em" }}>stampe e download dei progetti</div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Follower</div>
                <div className="mono" style={{ fontSize: "32px", color: "var(--fg-1)", fontWeight: 600, marginTop: "4px", lineHeight: 1 }}><CountUp value={mwFollower} /></div>
                <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", marginTop: "6px", letterSpacing: "0.04em" }}>maker e designer ci seguono</div>
              </div>
            </div>

            <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: "12px" }}>— RICONOSCIMENTI MAKERWORLD</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px", marginBottom: "24px" }}>
              {makerworldBadges.map((b) => (
                <div key={b.name} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "12px", lineHeight: 1.4 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--fg-3)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true">
                    <path d="M4 12l5 5L20 6" />
                  </svg>
                  <span style={{ color: "var(--fg-2)" }}>
                    <strong style={{ color: "var(--fg-1)", fontWeight: 600 }}>{b.name}</strong> · {b.desc}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "20px" }}>
              <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: "12px" }}>— MODELLI ORIGINALI IN EVIDENZA</div>
              {featuredModels.length === 0 ? (
                <div style={{ padding: "16px 14px", border: "1px dashed var(--border-1)", borderRadius: "2px", fontSize: "12px", color: "var(--fg-3)", lineHeight: 1.5 }}>
                  In attesa dei dati reali dal profilo MakerWorld.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" as const, gap: "8px" }}>
                  {featuredModels.map((model, idx) => (
                    <a href={model.link} target="_blank" rel="noopener noreferrer" key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(22, 29, 33, 0.4)", padding: "12px 14px", border: "1px solid var(--border-1)", borderRadius: "2px", textDecoration: "none", transition: "border-color 0.2s", gap: "12px" }} className="featured-model-row">
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontSize: "13px", color: "var(--fg-1)", fontWeight: 500, lineHeight: 1.3 }}>{model.name}</div>
                        <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", marginTop: "3px", letterSpacing: "0.04em" }}>{model.type}</div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div className="mono" style={{ fontSize: "12px", color: "var(--accent)", fontWeight: 600 }}>
                          {model.stampeProgetto} <span style={{ fontSize: "10px", color: "var(--fg-3)", fontWeight: 400 }}>stampe progetto</span>
                        </div>
                        <div className="mono" style={{ fontSize: "10px", color: "var(--fg-3)", marginTop: "4px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "3px" }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--fg-3)" }} aria-hidden="true">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                          {model.likes} likes
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div data-sr="right">
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: "14px" }}>— Open-source & sviluppo</div>
            <p style={{ color: "var(--fg-2)", marginBottom: "16px", fontSize: "15px", lineHeight: 1.6 }}>
              Ogni file che mi mandi o che progetto nello studio trae vantaggio da migliaia di ore di calibrazione sul campo. I modelli originali su MakerWorld hanno superato le {mwPrintsLabel} stampe riuscite — un feedback loop che usiamo per affinare tolleranze, sbalzi e spessori prima ancora di produrre i tuoi pezzi.
            </p>
            <p style={{ color: "var(--fg-2)", marginBottom: "28px", fontSize: "15px", lineHeight: 1.6 }}>
              Scegliere GS Print significa affidarsi a un designer attivo e riconosciuto in una community globale di fabbricazione digitale.
            </p>
            <a className="btn-ghost title-hover" href="https://makerworld.com/it/@Gabb.99" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", gap: "10px" }}>
              Vedi i miei modelli su MakerWorld <Icon.arrow />
            </a>
          </div>
          </div>
        </section>

        {/* SECTION 6: CONTATTI */}
        <section id="contatti">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">06</span><span>· Contatti</span></div>
            <div className="head-left">
              <h2 className="h2-display">Parliamo del tuo <em>progetto</em>.</h2>
              <p className="h2-lede">Tolleranze custom, lavorazioni miste laser + 3D, ingegnerizzazione CAD di precisione. Risposta entro 24h lavorative con un'analisi di fattibilità tecnica.</p>
            </div>
          </header>
          <div className="panel" data-sr="scale" style={{ padding: "40px", border: "1px solid var(--border-2)", borderRadius: "8px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
            <div>
              <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: "12px" }}>— Canali diretti</div>
              <h3 style={{ fontSize: "22px", marginBottom: "20px", fontFamily: "var(--font-display)", fontWeight: 400 }}>Dove trovarci, come scriverci.</h3>
              <p style={{ color: "var(--fg-2)", marginBottom: "24px", fontSize: "14px", lineHeight: 1.6 }}>
                Hai bisogno di tolleranze personalizzate, lavorazioni miste (laser + stampa 3D) o ingegnerizzazione CAD di precisione? Raccontami il pezzo che hai in mente: ti rispondo entro 24 ore lavorative con un'analisi di fattibilità tecnica.
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "14px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--fg-3)" }} aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="1.5" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--fg-2)" }}>
                    <a href="mailto:gsprint.prev@gmail.com" style={{ color: "inherit" }}>gsprint.prev@gmail.com</a>
                  </span>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--fg-3)" }} aria-hidden="true">
                    <path d="M12 21s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--fg-2)" }}>Santa Giustina in Colle (PD)</span>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--fg-3)" }} aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                  </svg>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--fg-2)" }}>
                    <a href="https://instagram.com/_gs_print_" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>@_gs_print_</a>
                  </span>
                </div>
              </div>
            </div>
            
            {/* Form in Brand — compone l'email nel client di posta dell'utente (mailto) */}
            <form style={{ display: "flex", flexDirection: "column" as const, gap: "16px" }} id="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label htmlFor="contact-name" className="mono" style={{ fontSize: "10px", textTransform: "uppercase", color: "var(--fg-3)", display: "block", marginBottom: "6px" }}>Nome *</label>
                  <input type="text" id="contact-name" name="nome" required placeholder="Il tuo nome" style={formStyles.input} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mono" style={{ fontSize: "10px", textTransform: "uppercase", color: "var(--fg-3)", display: "block", marginBottom: "6px" }}>Email *</label>
                  <input type="email" id="contact-email" name="email" required placeholder="nome@esempio.it" style={formStyles.input} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-job-type" className="mono" style={{ fontSize: "10px", textTransform: "uppercase", color: "var(--fg-3)", display: "block", marginBottom: "6px" }}>Tipo lavorazione *</label>
                <select id="contact-job-type" name="tipo" style={formStyles.select}>
                  {CONTACT_JOB_TYPES.map((j) => (
                    <option key={j.value} value={j.value}>{j.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mono" style={{ fontSize: "10px", textTransform: "uppercase", color: "var(--fg-3)", display: "block", marginBottom: "6px" }}>Messaggio / dettagli del progetto *</label>
                <textarea id="contact-message" name="messaggio" required rows={4} placeholder="Descrivi il pezzo, le tolleranze richieste e il materiale desiderato…" style={formStyles.textarea}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.12em", padding: "16px 0", cursor: "pointer" }} id="btn-contact-submit">
                Prepara l'email di richiesta <Icon.arrow />
              </button>
              <p className="mono" style={{ fontSize: "10.5px", color: "var(--fg-3)", letterSpacing: "0.04em", margin: 0, textAlign: "center" }}>
                Si apre la tua app di posta con il messaggio già compilato — nessun dato viene salvato dal sito.
              </p>
            </form>
          </div>
          </div>
        </section>

        {/* FOOTER V2 — multi-colonna, editoriale */}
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
            <button type="button" className="f-link" onClick={() => setQuoteOpen(true)}>Preventivatore istantaneo</button>
            <a href="#il-lab">Stampa 3D FDM</a>
            <a href="#il-lab">Incisione &amp; taglio laser</a>
            <a href="#contatti">Progettazione CAD</a>
          </div>
          <div className="f-col">
            <h4>Studio</h4>
            <a href="#chi-siamo">Chi siamo</a>
            <a href="#il-lab">Le macchine</a>
            <a href="#news">Aggiornamenti</a>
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
      </div>

      {/* INSTAGRAM-STYLE PORTRAIT LIGHTBOX MODAL */}
      {selectedPost && (
        <div className="lightbox-overlay" onClick={() => setSelectedPost(null)} id="news-lightbox">
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal close button */}
            <button className="close-btn" onClick={() => setSelectedPost(null)} aria-label="Chiudi modal">✕</button>

            {/* Render dynamically based on Post Archetype */}
            {selectedPost.archetype === "LAVORO" && (
              <div className="lightbox-lavoro">
                <div className="photo-header">
                  {selectedPost.details.foto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={selectedPost.details.foto} alt={selectedPost.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", color: "var(--putty-500)" }}>
                    <LogoMark size={64} />
                    <div className="mono" style={{ fontSize: "14px", letterSpacing: "0.2em", textTransform: "uppercase" }}>GS PRINT SHOWCASE</div>
                  </div>
                  )}
                  <div className="photo-tag">— {selectedPost.details.materiale || "GS Print · lavoro su misura"}</div>
                  <div className="logo-corner"><LogoMark size={28} /></div>
                </div>
                
                <div className="details-body">
                  <div className="eyebrow" style={{ color: "var(--accent)", fontSize: "11px", fontWeight: 500 }}>— LAVORO{selectedPost.details.lavoroId ? ` · ${selectedPost.details.lavoroId}` : ""}</div>
                  <h2 style={{ fontSize: "36px", fontFamily: "var(--font-display)", fontWeight: 400, marginTop: "12px", marginBottom: "16px", color: "var(--putty-500)" }}>
                    {selectedPost.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "var(--fg-2)", lineHeight: 1.6, marginBottom: "0" }}>
                    {selectedPost.details.descrizione || selectedPost.summary}
                  </p>
                </div>
                
                <div className="specs-footer">
                  <div className="mono" style={{ fontSize: "14px", color: "var(--putty-500)", lineHeight: 1.6 }}>
                    {selectedPost.details.materiale && <div>materiale · <b style={{ color: "var(--accent)" }}>{selectedPost.details.materiale}</b></div>}
                    {selectedPost.details.peso && <div>peso · <b style={{ color: "var(--accent)" }}>{selectedPost.details.peso}</b></div>}
                    {selectedPost.details.tempo && <div>tempo · <b style={{ color: "var(--accent)" }}>{selectedPost.details.tempo}</b></div>}
                  </div>
                  <div style={{ fontFamily: "var(--font-display-square)", fontSize: "16px", color: "var(--putty-500)", opacity: 0.75 }}>_gs_print_</div>
                </div>
              </div>
            )}

            {selectedPost.archetype === "PROCESSO" && (
              <div className="lightbox-processo">
                <div className="process-glow"></div>
                <div className="content-body">
                  <div className="process-badge-bar">
                    <span className="pill" style={{ color: "var(--accent)", border: "1px solid var(--accent-soft)", background: "rgba(0, 212, 216, 0.04)", padding: "4px 10px", borderRadius: "2px", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em" }}>
                      — PROCESSO · IN CORSO
                    </span>
                    <LogoMark size={28} />
                  </div>
                  
                  <div className="eyebrow" style={{ color: "var(--fg-3)", fontSize: "11px", fontWeight: 500 }}>{selectedPost.eyebrow}</div>
                  <h2 style={{ fontSize: "30px", fontFamily: "var(--font-display)", fontWeight: 400, marginTop: "12px", marginBottom: "16px" }}>
                    {selectedPost.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "var(--fg-2)", lineHeight: 1.6 }}>
                    {selectedPost.summary}
                  </p>

                  {!!selectedPost.details.stepList?.length && (
                  <div className="process-box">
                    <div className="mono" style={{ fontSize: "10px", color: "var(--accent)", textTransform: "uppercase", marginBottom: "14px", letterSpacing: "0.08em" }}>
                      — LOG SEQUENZA G-CODE ESPULSIONE:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {selectedPost.details.stepList?.map((s, idx) => (
                        <div key={idx} style={{ display: "flex", gap: "12px", fontSize: "12px" }}>
                          <span className="mono" style={{ color: "var(--accent)" }}>[{idx + 1}]</span>
                          <span style={{ color: "var(--fg-2)", lineHeight: 1.45 }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "32px", borderTop: "1px solid var(--border-2)", paddingTop: "20px" }}>
                    <div className="mono" style={{ fontSize: "11px", color: "var(--fg-3)" }}>
                      {selectedPost.details.macchina && <>macchina · <span style={{ color: "var(--fg-1)" }}>{selectedPost.details.macchina}</span></>}
                    </div>
                    <div style={{ fontFamily: "var(--font-display-square)", fontSize: "14px", color: "var(--fg-1)", opacity: 0.75 }}>_gs_print_</div>
                  </div>
                </div>
              </div>
            )}

            {selectedPost.archetype === "SAPERE" && (
              <div className="lightbox-sapere">
                <div className="sapere-header">
                  <div className="eyebrow" style={{ color: "var(--steel-500)", fontSize: "11px", fontWeight: 500 }}>— CUSTODIA WIKI · {selectedPost.id.toUpperCase()}</div>
                  <div style={{ color: "var(--steel-700)" }}>
                    <LogoMark size={28} />
                  </div>
                </div>
                
                <div className="mono-big-num">{selectedPost.details.grandeNumero}</div>
                
                <div className="sapere-insight" style={{ marginBottom: "20px" }}>
                  {selectedPost.details.insight}
                </div>
                
                <p style={{ fontSize: "14px", color: "var(--steel-600)", lineHeight: 1.6, marginBottom: "0" }}>
                  {selectedPost.details.descrizione}
                </p>

                <div className="sapere-footer">
                  <span>scopri come → @_gs_print_</span>
                  {selectedPost.details.collegamentoUrl && (
                    <a
                      href={selectedPost.details.collegamentoUrl}
                      onClick={() => setSelectedPost(null)}
                      style={{
                        color: "var(--cyan-700)",
                        textDecoration: "none",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      {selectedPost.details.collegamentoText || "Vai"} <Icon.arrow size={10} />
                    </a>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}

/* --- EMAIL PER LE RICHIESTE --- */
const MAIL_PREVENTIVO = `mailto:gsprint.prev@gmail.com?subject=${encodeURIComponent("Richiesta di preventivo")}`;

/* --- TIPI LAVORAZIONE DEL FORM CONTATTI --- */
const CONTACT_JOB_TYPES = [
  { value: "fdm", label: "Stampa 3D FDM (filamento)" },
  { value: "laser", label: "Taglio / incisione laser" },
  { value: "cad", label: "Progettazione CAD / modellazione 3D" },
  { value: "scan", label: "Scansione 3D / reverse engineering" },
  { value: "other", label: "Altro / lavorazione ibrida" },
];

/* --- STILI LOCALI PER IL FORM IN SLEEK DARK MODE --- */
const formStyles = {
  input: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--border-1)",
    borderRadius: "var(--radius-1)",
    padding: "10px 14px",
    color: "var(--fg-1)",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    transition: "all var(--dur-base) var(--ease-snap)",
    outline: "none"
  },
  select: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--border-1)",
    borderRadius: "var(--radius-1)",
    padding: "10px 14px",
    color: "var(--fg-1)",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    transition: "all var(--dur-base) var(--ease-snap)",
    outline: "none",
    appearance: "none" as const,
    cursor: "pointer"
  },
  textarea: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--border-1)",
    borderRadius: "var(--radius-1)",
    padding: "10px 14px",
    color: "var(--fg-1)",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    transition: "all var(--dur-base) var(--ease-snap)",
    outline: "none",
    resize: "vertical" as const
  }
};
