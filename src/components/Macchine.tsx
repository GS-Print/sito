"use client";

import React, { useState } from "react";
import { MACHINES } from "@/app/_home-data";

export function Macchine() {
  const [activeMachine, setActiveMachine] = useState<string | null>(null);
  return (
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
                  
                  <p style={{ fontSize: "14px", color: "var(--fg-1)", lineHeight: 1.55, marginBottom: "16px" }}>{mac.uso}</p>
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
  );
}
