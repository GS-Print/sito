"use client";

import React, { useEffect, useRef } from "react";

/* Il preventivatore non è ancora online: ogni suo pulsante apre questo riquadro. */
export function PrestoDisponibile({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className="soon-dialog" aria-labelledby="soon-title" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="soon-body">
        <div className="eyebrow" style={{ color: "var(--fg-3)" }}>— Preventivatore istantaneo</div>
        <h2 id="soon-title">Presto <em>disponibile</em>.</h2>
        <p>Potrai caricare il tuo modello 3D (.stl, .3mf, .obj), vederlo nella pagina e scegliere materiale e colore tra quelli in laboratorio.</p>
        <p>Il sistema lo elaborerà come per una stampa vera e ti mostrerà il prezzo, calcolato sul tempo e sui grammi reali del pezzo.</p>
        <p>Nel frattempo il preventivo te lo preparo io: scrivimi cosa ti serve a <strong>gsprint.prev@gmail.com</strong>.</p>
        <div className="soon-actions">
          <a className="btn-primary" href="#contatti" onClick={onClose}>Chiedi un preventivo</a>
          <button type="button" className="btn-ghost" onClick={onClose}>Chiudi</button>
        </div>
      </div>
    </dialog>
  );
}
