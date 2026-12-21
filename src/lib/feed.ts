import type { NewsItem } from "@/app/_home-data";
import { BASE } from "./base";

// Voci scritte da Muso in public/feed.json (formato nel README).
// Una voce non valida viene scartata, un file illeggibile lascia le notizie del sito.
const CATEGORIE = ["LAB", "MATERIALI", "INSIGHTS"];
const TIPI = ["LAVORO", "PROCESSO", "SAPERE"];
const CAMPI = ["lavoroId", "materiale", "peso", "tempo", "descrizione", "macchina", "fase", "grandeNumero", "insight", "collegamentoText"] as const;
const testo = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);

export function leggiVoce(v: unknown, i: number): NewsItem | null {
  if (!v || typeof v !== "object") return null;
  const r = v as Record<string, unknown>;
  const title = testo(r.title), date = testo(r.date), summary = testo(r.summary);
  if (!title || !date || !summary) return null;
  if (!TIPI.includes(r.archetype as string)) return null;
  const d = (r.details && typeof r.details === "object" ? r.details : {}) as Record<string, unknown>;
  const details: NewsItem["details"] = {};
  for (const k of CAMPI) { const t = testo(d[k]); if (t) details[k] = t; }
  if (Array.isArray(d.stepList)) details.stepList = d.stepList.filter((s): s is string => !!testo(s));
  const url = testo(d.collegamentoUrl);
  if (url && /^(https:\/\/|#)/.test(url)) details.collegamentoUrl = url;
  const foto = testo(d.foto);
  if (foto && /^[\w-]+\.(jpe?g|png|webp)$/i.test(foto)) details.foto = `${BASE}/feed/${foto}`;
  return {
    id: testo(r.id) ?? `feed-${i}`,
    eyebrow: testo(r.eyebrow) ?? "— DAL LAB",
    category: (CATEGORIE.includes(r.category as string) ? r.category : "LAB") as NewsItem["category"],
    title, date, summary,
    archetype: r.archetype as NewsItem["archetype"],
    details,
  };
}

export async function loadFeed(): Promise<NewsItem[]> {
  try {
    const r = await fetch(`${BASE}/feed.json`, { cache: "no-cache" });
    const voci: unknown = r.ok ? await r.json() : [];
    return Array.isArray(voci) ? voci.map(leggiVoce).filter((v): v is NewsItem => v !== null) : [];
  } catch {
    return [];
  }
}
