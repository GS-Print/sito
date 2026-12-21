# GS Print, sito provvisorio

Il sito GS Print (dall'add-on `gs_print_web` 1.3.1) esportato in versione statica per `https://gs-print.github.io/sito/`.
Il preventivatore resta visibile ma apre «Presto disponibile» (`src/components/PrestoDisponibile.tsx`).
La radice `gs-print.github.io/?t=N` è la pagina dei tag NFC: non toccarla.

`npm install && npm run build` genera `out/`. In sviluppo: `npm run dev` → http://localhost:3010/sito/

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
