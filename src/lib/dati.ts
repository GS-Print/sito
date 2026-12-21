import { useEffect, useState } from "react";
import iniziali from "../../public/dati.json";
import { BASE } from "./base";

// Numeri della pagina: nell'HTML ci sono quelli della pubblicazione, poi si leggono i più recenti da dati.json.
export type Dati = typeof iniziali;

const intero = (n: unknown) => typeof n === "number" && Number.isInteger(n) && n >= 0;

function valido(d: Dati): boolean {
  const m = d?.makerworld;
  return intero(d?.lavoriConsegnati) && intero(m?.popolarita) && intero(m?.stampe) && intero(m?.follower)
    && Object.keys(iniziali.makerworld.modelli).every((id) => {
      const v = m.modelli?.[id as keyof Dati["makerworld"]["modelli"]];
      return intero(v?.stampe) && intero(v?.like);
    });
}

export const numero = (n: number) => new Intl.NumberFormat("it-IT", { useGrouping: "always" as Intl.NumberFormatOptions["useGrouping"] }).format(n);

export function useDati(): Dati {
  const [dati, setDati] = useState<Dati>(iniziali);
  useEffect(() => {
    fetch(`${BASE}/dati.json`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && valido(d)) setDati(d); })
      .catch(() => {});
  }, []);
  return dati;
}
