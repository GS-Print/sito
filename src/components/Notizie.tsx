"use client";

import React, { useEffect, useRef, useState } from "react";
import { Icon, LogoMark } from "@/components/GSUI";
import { NEWS, type NewsItem } from "@/app/_home-data";
import { BASE } from "@/lib/base";
import { loadFeed } from "@/lib/feed";

// I vecchi rimandi alle sezioni della pagina unica portano alle pagine nuove.
const PAGINE: Record<string, string> = { "#il-lab": `${BASE}/macchine/`, "#contatti": `${BASE}/preventivatore/#richiesta` };
const collegamento = (url: string) => PAGINE[url] ?? url;

export function Notizie({ num }: { num: string }) {
  // Notizie: partono da quelle del sito, poi feed.json (gestito da Muso) le precede.
  const [news, setNews] = useState<NewsItem[]>(NEWS);
  useEffect(() => { loadFeed().then((voci) => { if (voci.length) setNews([...voci, ...NEWS]); }); }, []);
  const [selectedPost, setSelectedPost] = useState<NewsItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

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
        <section className="section" id="news">
          <header className="section-head-v2" data-sr>
            <div className="section-mark"><span className="arr" /><span className="num">{num}</span><span>· Aggiornamenti</span></div>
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
                      href={collegamento(selectedPost.details.collegamentoUrl)}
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
