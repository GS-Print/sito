# GS Print, sito provvisorio

Il sito GS Print (dall'add-on `gs_print_web` 1.3.1) esportato in versione statica per `https://gs-print.github.io/sito/`.
Il preventivatore resta visibile ma apre «Presto disponibile» (`src/components/PrestoDisponibile.tsx`).
La radice `gs-print.github.io/?t=N` è la pagina dei tag NFC: non toccarla.

`npm install && npm run build` genera `out/`. Ogni push su `main` pubblica da solo (`.github/workflows/pubblica.yml`). In sviluppo: `npm run dev` → http://localhost:3010/sito/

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
