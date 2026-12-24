# GS Print, sito provvisorio

Il sito GS Print (dall'add-on `gs_print_web` 1.3.1) esportato in versione statica per `https://gs-print.github.io/sito/`.
Quattro pagine: `/` (home «viaggio del filo»: `public/index.html` + `public/home/`, generata da `monta_sito.py` nel progetto Blender, non modificarla a mano), `/macchine/` (scaffale con le macchine: `public/macchine/`, generata da `monta_scaffale.py` nello stesso progetto), `/notizie/`, `/preventivatore/` (richiesta per email o DM Instagram e stato del preventivatore, non ancora attivo).
La radice `gs-print.github.io/?t=N` è la pagina dei tag NFC: non toccarla.

`npm install && npm run build` genera `out/`. Ogni push su `main` pubblica da solo (`.github/workflows/pubblica.yml`). In sviluppo: `npm run dev` → http://localhost:3010/sito/

## Portfolio (`src/data/lavori.json`)

SOLO lavori approvati da Gabriele, mai dati di clienti. Finché è vuoto la griglia con le foto non compare e restano i tre problemi tipici di `lavori.ts`.

```json
[{ "titolo": "…", "lavorazione": "Taglio laser", "descrizione": "…", "perche": "perché è fatto così", "foto": "nome.jpg", "descrizioneFoto": "…" }]
```

Foto in `public/lavori/`, senza dati EXIF (posizione compresa).

## Numeri della pagina (`public/dati.json`)

`npm run dati` legge i numeri pubblici di MakerWorld (API pubblica di Bambu Lab: makerworld.com rifiuta gli script) e aggiorna il file; se qualcosa non torna il file resta com'era. `lavoriConsegnati` arriva dal gestionale (ordini pagati e da pagare), aggiornato dall'automazione sul Mac. La pagina li legge all'apertura, senza ricompilare.

## Notizie dal lab (`public/feed.json`, gestito da Muso)

Elenco di voci, la più recente per prima; compaiono davanti alle notizie già presenti. Una voce non valida viene scartata.

```json
[{
  "title": "…", "date": "21 Dicembre 2026", "summary": "…", "eyebrow": "— NUOVA MACCHINA",
  "category": "LAB | MATERIALI | INSIGHTS",
  "archetype": "LAVORO | PROCESSO | SAPERE",
  "details": {}
}]
```

Obbligatori `title`, `date`, `summary`, `archetype`. Campi di `details`:
- LAVORO (oggetto realizzato): `foto`, `materiale`, `peso`, `tempo`, `descrizione`
- PROCESSO (macchine e aggiornamenti del laboratorio): `macchina`, `stepList`
- SAPERE (consigli e curiosità): `grandeNumero`, `insight`, `descrizione`, `collegamentoText`, `collegamentoUrl` (solo https)

Le foto stanno in `public/feed/`. Solo testo, niente HTML.
È pubblico: niente nomi, foto, ordini o dediche di clienti, niente prezzi o dati interni.
