"use client";

import { useEffect, useState } from "react";

// Anni di stampa 3D contati dal 2018: il numero scatta da solo ogni 1° gennaio.
const INIZIO = 2018;
const PAROLE = ["zero", "un", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci",
  "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove", "venti"];

export function anniInLettere(oggi: Date): string {
  const n = oggi.getFullYear() - INIZIO;
  const p = PAROLE[n] ?? String(n);
  return p.charAt(0).toUpperCase() + p.slice(1);
}

export function AnniEsperienza() {
  // Il valore scritto alla pubblicazione viene ricalcolato all'apertura della pagina.
  const [anni, setAnni] = useState(() => anniInLettere(new Date()));
  useEffect(() => setAnni(anniInLettere(new Date())), []);
  return <span suppressHydrationWarning>{anni}</span>;
}
