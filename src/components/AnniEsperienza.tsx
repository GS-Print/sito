"use client";

import { useEffect, useState } from "react";

// Anni di stampa 3D contati dal 2018: il numero scatta da solo ogni 1° gennaio.
const INIZIO = 2018;
const PAROLE = ["zero", "un", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci",
  "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove", "venti"];

export function anniInLettere(anno: number): string {
  const n = anno - INIZIO;
  const p = PAROLE[n] ?? String(n);
  return p.charAt(0).toUpperCase() + p.slice(1);
}

export function AnniEsperienza() {
  // Si parte dall'anno di pubblicazione (uguale nell'HTML già pronto), poi vale l'anno in cui si apre la pagina.
  const [anno, setAnno] = useState(Number(process.env.ANNO_PUBBLICAZIONE));
  useEffect(() => setAnno(new Date().getFullYear()), []);
  return <>{anniInLettere(anno)}</>;
}
