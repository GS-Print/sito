"use client";

import React from "react";
import { Icon, LogoMark } from "@/components/GSUI";
import { CountUp } from "@/components/ScrollFX";
import { FEATURED_MODELS, MAKERWORLD_BADGES } from "@/app/_home-data";
import { numero, useDati } from "@/lib/dati";

export function ModelliOriginali({ num }: { num: string }) {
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
  return (
    <section className="section" id="makerworld-section">
      <header className="section-head-v2" data-sr>
        <div className="section-mark"><span className="arr" /><span className="num">{num}</span><span>· Community</span></div>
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
  );
}
