// Aggiorna public/dati.json con i numeri pubblici di MakerWorld (@Gabb.99).
// Se MakerWorld non risponde o i numeri non tornano, il file resta com'era.
import { readFile, writeFile } from "node:fs/promises";

const BASE = "https://api.bambulab.com/v1/design-service";
const UID = 1808335368;
const FILE = new URL("../public/dati.json", import.meta.url);
const headers = { Accept: "application/json", "User-Agent": "sito-statico/1.0" };

async function leggi(path) {
  const r = await fetch(BASE + path, { headers, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`MakerWorld ${path}: HTTP ${r.status}`);
  return r.json();
}

const vecchi = JSON.parse(await readFile(FILE, "utf8"));
const modelli = [];
for (let offset = 0, totale = Infinity; offset < totale; offset += 50) {
  const d = await leggi(`/published/${UID}/design?limit=50&offset=${offset}`);
  if (!Array.isArray(d.hits) || !Number.isInteger(d.total)) throw new Error("MakerWorld: risposta non riconosciuta");
  modelli.push(...d.hits);
  totale = d.total;
}
const follower = (await leggi("/design/58396")).designCreator?.fanCount;
const somma = (k) => modelli.reduce((s, m) => s + (m[k] ?? 0), 0);
const stampe = somma("printCount");
const popolarita = stampe + somma("downloadCount");
if (!Number.isInteger(follower) || !(stampe > 0)) throw new Error("MakerWorld: numeri mancanti");

const nuovi = {
  ...vecchi,
  aggiornato: new Date().toISOString().slice(0, 10),
  makerworld: {
    popolarita, stampe, follower,
    modelli: Object.fromEntries(Object.keys(vecchi.makerworld.modelli).map((id) => {
      const m = modelli.find((x) => String(x.id) === id);
      return [id, m ? { stampe: (m.printCount ?? 0) + (m.downloadCount ?? 0), like: m.likeCount ?? 0 } : vecchi.makerworld.modelli[id]];
    })),
  },
};
await writeFile(FILE, JSON.stringify(nuovi, null, 2) + "\n");
console.log(`Dati al ${nuovi.aggiornato}: ${popolarita} stampe e download, ${follower} follower`);
