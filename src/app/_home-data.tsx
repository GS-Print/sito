// Dati statici della homepage (parco macchine, news, modelli, capacità, workflow).
// Estratti da page.tsx: niente riallocazione ad ogni render + componente più snello.

export interface Machine {
  id: string;
  name: string;
  type: string;
  desc: string;
  specs: {
    [key: string]: string;
  };
  badge: string;
  materials: string[];
  status: "ACTIVE" | "IDLE";
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface NewsItem {
  id: string;
  eyebrow: string;
  category: "LAB" | "MATERIALI" | "INSIGHTS";
  title: string;
  date: string;
  summary: string;
  archetype: "LAVORO" | "PROCESSO" | "SAPERE";
  details: {
    lavoroId?: string;
    materiale?: string;
    peso?: string;
    tempo?: string;
    impiego?: string;
    finitura?: string;
    descrizione?: string;
    macchina?: string;
    temperaturaSoglia?: string;
    toolheadOffset?: string;
    fase?: string;
    stepList?: string[];
    grandeNumero?: string;
    insight?: string;
    collegamentoText?: string;
    collegamentoUrl?: string;
    foto?: string;
  };
}

// Dati reali del parco macchine di Gabb (allineati a maggio 2026)
export const MACHINES: Machine[] = [
  {
    id: "h2s",
    name: "Bambulab H2S (combo)",
    type: "Stampa 3D FDM & Laser",
    desc: "Ammiraglia industriale a grande formato dotata di camera attiva riscaldata fino a 65°C, calibrazione ad encoder visivo a circuito chiuso <50 μm, estrusore servo PMSM, 23 sensori intelligenti e modulo laser 10W opzionale con kit rotativo.",
    specs: {
      "Volume utile": "340 × 320 × 340 mm (Grande formato)",
      "Camera riscaldata": "Attiva fino a 65°C (perfetta per PA-CF, ASA, PC, Nylon)",
      "Velocità & Dinamiche": "Fino a 1000 mm/s (accel. 20.000 mm/s²)",
      "Calibrazioni & Sensorica": "Encoder visivo <50μm + Sensori Eddy Current per pressione ugello real-time",
      "Laser & Lavorazioni": "Modulo Diodo 10W + Kit incisione cilindrica + Air Assist attivo"
    },
    badge: "GRANDE FORMATO / IBRIDA",
    materials: ["PA-CF", "ASA", "PC", "TPU", "Legno"],
    status: "ACTIVE"
  },
  {
    id: "x2d",
    name: "Bambulab X2D (combo)",
    type: "Stampa 3D FDM Dual-Nozzle · CoreXY",
    desc: "Stampante CoreXY chiusa a doppio ugello (sistema ibrido Direct Drive + Bowden) con camera attiva riscaldata fino a 65°C. Un secondo ugello dedicato ai materiali di supporto elimina lo spreco di spurgo tipico dei cambi colore e rende immediata la rimozione dei supporti, mantenendo velocità fino a 1000 mm/s e AI detection sull'intero percorso del filamento.",
    specs: {
      "Volume utile": "256 × 256 × 260 mm (mono-ugello) · 235,5 × 256 × 256 mm (doppio ugello)",
      "Camera riscaldata": "Attiva fino a 65°C (ideale per ABS, ASA, PC, Nylon)",
      "Velocità & Dinamiche": "Fino a 1000 mm/s (accel. 20.000 mm/s²)",
      "Doppio ugello": "Sistema dual-nozzle ibrido Direct Drive + Bowden, ugello fino a 300°C, cambio senza tool-swap (oltre 1.000.000 di cicli testati)",
      "Multicolore AMS": "Fino a 4× AMS 2 Pro + 8× AMS HT (24 slot, fino a 25 colori) con AI detection percorso filamento"
    },
    badge: "DOPPIO UGELLO / SUPPORTI",
    materials: ["PETG", "ASA", "PC", "PA-CF", "TPU"],
    status: "ACTIVE"
  },
  {
    id: "xtool",
    name: "xTool M1 Ultra",
    type: "Laser, Lama & InkJet",
    desc: "Rivoluzionario sistema multifunzione 4-in-1. Unisce un potente laser a diodo da 20W, taglio CNC a lama con teste intercambiabili (Fine-Point, Deep-Cut, Rotary), scrittura a penna e stampa Inkjet a colori (CMY) direttamente sui supporti piani. Utilizza il posizionamento ad alta precisione Pinpoint.",
    specs: {
      "Area utile lavoro": "Laser: 300 × 300 mm | Lama: ~295 × 295 mm | Inkjet: ~294 × 298 mm",
      "Moduli utensile": "Laser Diodo 20W + Carrello lame CNC a sgancio rapido + Testina Inkjet a colori",
      "Capacità di taglio": "Laser: Legno fino a 10 mm | Lame: Pelle e PVC fino a 2.5 mm, tessuti e vinile",
      "Posizionamento": "Sistema fisico Pinpoint Positioning + Allineamento fotografico via smartphone",
      "Decorazione 3D": "Stampa Inkjet CMY integrata per grafiche a colori direttamente su legno e carta"
    },
    badge: "MULTISTRUMENTO 4-IN-1",
    materials: ["Legno", "Pelle", "Vinile", "Acrilico", "Cuoio"],
    status: "IDLE"
  },
  {
    id: "sculpfun",
    name: "Sculpfun S9",
    type: "Incisione & Taglio Laser",
    desc: "Incisore laser open-frame dotato di kit di estensione Y ufficiale per coprire superfici gigantesche (fino a 950 mm). Spot laser ultra-fine da 0.06 mm basato sulla tecnologia a fascio compresso LD+FAC per incisioni fotografiche nitidissime su grandi lastre.",
    specs: {
      "Area utile di lavoro": "410 × 950 mm (Area estesa Y per grandi formati ed insegne)",
      "Sorgente & Potenza": "Laser a diodo da 5,5W reali (potenza ottica a fascio compresso LD+FAC)",
      "Precisione dello spot": "Spot ultra-fine da 0,06 mm con accuratezza dell'incisione a 0,01 mm",
      "Capacità di taglio": "Legno tenero fino a 15 mm e acrilico fino a 10 mm (in passate multiple)",
      "Telaio & Cavi": "Profilo rigido in alluminio esteso con cinghie e cavi speciali per massima stabilità"
    },
    badge: "GRANDE FORMATO",
    materials: ["Legno", "Acrilico", "Pelle", "Cartone"],
    status: "IDLE"
  },
  {
    id: "metrox",
    name: "Revopoint MetroX",
    type: "Scansione 3D Metrologica",
    desc: "Scanner 3D professionale ibrido portatile (508 g). Combina una sorgente a laser blu multilinea (per scansione di precisione su superfici scure o lucide senza spray) e luce strutturata full-field a 62 linee per scansioni markerless veloci. Supporta la scansione a colori a 360° via piatto rotante.",
    specs: {
      "Precisione & Accuratezza": "Precisione single-frame fino a 0,01 mm | Accuratezza volumetrica: 0,03 mm + 0,1 mm/m",
      "Velocità di scansione": "Luce strutturata: fino a 7.000.000 punti/sec | Laser: fino a 800.000 punti/sec",
      "Tecnologia ibrida": "14 linee laser blu (Cross) + 7 linee laser (Parallel) + 62 linee (Luce strutturata)",
      "Distanza di lavoro": "Range ottimale tra 200 mm e 400 mm",
      "Texture & Colori": "Camera RGB HD da 2 MP per cattura colore a 360° (in modalità Auto Turntable)"
    },
    badge: "METROLOGIA CERTIFICATA",
    materials: ["Scansione opaca", "Scansione lucida/nera", "Reverse Engineering"],
    status: "ACTIVE"
  }
];

// Notizie del laboratorio (sentence case, eyebrow uppercase, no emoji)
export const NEWS: NewsItem[] = [
  {
    id: "p2s-to-x2d-upgrade",
    eyebrow: "— UPGRADE PARCO MACCHINE",
    category: "LAB",
    title: "Ceduta la P2S: entra in linea la Bambulab X2D a doppio ugello",
    date: "24 Giugno 2026",
    summary: "Dismessa la Bambulab P2S e completato l'upgrade alla nuova Bambulab X2D combo. Il salto chiave è il sistema a doppio ugello (Direct Drive + Bowden): un ugello dedicato ai supporti elimina lo spreco di spurgo dei cambi colore e rende immediata la rimozione dei supporti, alzando resa e pulizia delle superfici a sbalzo.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab X2D (combo)",
      fase: "Fase 4 - Dual-Nozzle",
      descrizione: "La X2D porta in laboratorio la stampa multimateriale reale a doppio ugello dentro una camera chiusa attiva a 65°C. Il secondo ugello Bowden gestisce il materiale di supporto senza torri di spurgo, mentre l'ugello principale Direct Drive spinge fino a 1000 mm/s con ugello a 300°C. L'AI detection sull'intero percorso del filamento e la compatibilità AMS estesa (fino a 24 slot) completano un sistema pensato per la produzione tecnica pulita.",
      stepList: [
        "Dismissione e ricollocazione della P2S, liberando la postazione CoreXY.",
        "Installazione e calibrazione del sistema a doppio ugello ibrido Direct Drive + Bowden.",
        "Taratura dell'offset tra ugello principale e ausiliario per il cambio senza tool-swap.",
        "Configurazione dei profili slicer per supporti dedicati e primi test multimateriale a 1000 mm/s."
      ]
    }
  },
  {
    id: "h2s-laser-kit",
    eyebrow: "— ESPANSIONE CAPACITÀ",
    category: "LAB",
    title: "Integrato il modulo laser 10W e rotary tool sull'ammiraglia H2S",
    date: "8 Aprile 2026",
    summary: "Installato con successo sull'ammiraglia H2S il kit ufficiale laser da 10W coadiuvato dal Rotary Tool. Questa integrazione hardware trasforma la stampante industriale in un sistema di fabbricazione ibrido, abilitando l'incisione rotativa ad altissima precisione su oggetti cilindrici, bicchieri e superfici curve.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab H2S (combo)",
      fase: "Fase 5 - Sistemi Ibridi",
      descrizione: "L'installazione del modulo laser a diodo da 10W (lunghezza d'onda 455 nm) con Air Assist attivo e del modulo a rulli rotativi consente la lavorazione a controllo numerico su supporti curvi e cilindrici. Il sistema di calibrazione a circuito chiuso della H2S garantisce un allineamento micrometrico del punto di origine laser.",
      stepList: [
        "Calibrazione dell'offset XY tra l'ugello di stampa e la lente focale del laser.",
        "Integrazione del cablaggio schermato per il segnale PWM del modulo laser a 455 nm.",
        "Configurazione del Rotary Tool su asse Y-rotativo all'interno dei profili macchina.",
        "Primi test di incisione vettoriale su bicchieri in acciaio anodizzato e supporti in legno cilindrici."
      ]
    }
  },
  {
    id: "sculpfun-s9-extended",
    eyebrow: "— NUOVA MACCHINA",
    category: "LAB",
    title: "Installato il laser Sculpfun S9 con kit di estensione area Y a 950 mm",
    date: "17 Dicembre 2025",
    summary: "Introdotto nel parco macchine il laser Sculpfun S9 equipaggiato con il kit ufficiale di estensione dell'asse Y. La superficie utile di lavoro raggiunge ora i 410 x 950 mm, consentendo la lavorazione su pannelli di grande formato, insegne pubblicitarie e componenti decorativi complessi ad alta definizione.",
    archetype: "PROCESSO",
    details: {
      macchina: "Sculpfun S9 Extended",
      fase: "Fase 4 - Grandi Formati",
      descrizione: "La sorgente laser da 5.5W reali con tecnologia di compressione del fascio LD+FAC genera uno spot ultrafine da soli 0.06 mm. L'estensione fisica della struttura in alluminio rigido ha richiesto un cablaggio strutturato speciale ed una calibrazione millimetrica delle cinghie di trasmissione per evitare giochi radiali.",
      stepList: [
        "Assemblaggio del telaio in alluminio esteso con cinghie rinforzate in acciaio.",
        "Taratura dello spot laser ultra-fine a compressione di fascio (0.06 mm).",
        "Allineamento micrometrico delle guide lungo l'estensione dell'asse Y a 950 mm.",
        "Test di taglio multiplo su legno tenero fino a 15 mm ed acrilico colato fino a 10 mm."
      ]
    }
  },
  {
    id: "h2s-arrival",
    eyebrow: "— AMMIRAGLIA LAB",
    category: "MATERIALI",
    title: "Entra in servizio l'ammiraglia industriale Bambulab H2S combo",
    date: "1 Dicembre 2025",
    summary: "Arriva nel laboratorio lo stato dell'arte della stampa 3D FDM: la Bambulab H2S combo. Questo sistema industriale con camera attiva riscaldata a 65°C e motori servo PMSM a circuito chiuso ci permette di stampare materiali tecnici avanzati come Nylon, PC e PA-CF con tolleranze accoppiamento impeccabili.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab H2S (combo)",
      fase: "Fase 4 - Produzione Tecnica",
      descrizione: "La H2S combo segna una svolta per i prototipi strutturali. La camera riscaldata attiva previene totalmente il warping dei polimeri ad alto ritiro termico, mentre i sensori a correnti parassite (Eddy Current) sull'ugello calibrano la pressione di estrusione in tempo reale a 20 kHz.",
      stepList: [
        "Calibrazione della camera attiva riscaldata a 65°C con monitoraggio termico.",
        "Configurazione dell'estrusore servo PMSM ad altissima coppia per filamenti caricati carbonio.",
        "Taratura fine dei profili slicer su OrcaSlicer per PA-CF, ASA, PC e Nylon.",
        "Primi stress-test di tolleranza dimensionale su accoppiamenti meccanici a ±0,2 mm."
      ]
    }
  },
  {
    id: "p2s-arrival",
    eyebrow: "— NUOVO SISTEMA",
    category: "LAB",
    title: "Ampliata la produzione multicolore con la nuova Bambulab P2S combo",
    date: "27 Ottobre 2025",
    summary: "Installata in laboratorio la stampante 3D CoreXY Bambulab P2S combo con sistema AMS 2 Pro. Questo cavallo di battaglia per la produzione rapida a camera chiusa ci permette di incrementare la capacità produttiva di parti complesse multicolore e multimateriale.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab P2S (combo)",
      fase: "Fase 4 - IoT Scalabilità",
      descrizione: "La P2S combo unisce una velocità di 600 mm/s ad un'affidabilità straordinaria. L'estrusore con sensore DynaSense monitora la spinta costante a 8.5 kg, mentre il sistema Adaptive Airflow regola la termica interna per isolare la camera a seconda delle necessità specifiche di materiali come l'ASA.",
      stepList: [
        "Configurazione del doppio sistema di livellamento piatto riscaldato.",
        "Collegamento e test di continuità con il sistema AMS 2 Pro a 4 canali.",
        "Taratura fine dell'Input Shaping per l'abbattimento delle risonanze a 600 mm/s.",
        "Test di eiezione automatica della coda di stampa tramite IoT locale."
      ]
    }
  },
  {
    id: "a1-mini-backup",
    eyebrow: "— FOCUS MACCHINE",
    category: "INSIGHTS",
    title: "Bambulab A1 Mini: il miglior rapporto qualità-prezzo del mercato",
    date: "21 Luglio 2025",
    summary: "Acquistata la compatta Bambulab A1 Mini come sistema di backup e copertura per i momenti di forte richiesta. La stabilità strutturale, la taratura automatica delle risonanze e la velocità core XY la rendono una macchina da battaglia formidabile, seconda solo alla sorella maggiore A1.",
    archetype: "SAPERE",
    details: {
      grandeNumero: "10/10",
      insight: "è il punteggio di rapporto qualità-prezzo e costanza operativa che assegniamo alla A1 Mini.",
      descrizione: "Nonostante il formato open-frame compatto, la A1 Mini è dotata di binari lineari interamente in metallo e di un sistema di calibrazione automatica del flusso in background. Questo la rende uno strumento infaticabile per la produzione in serie di piccoli componenti in PLA, PETG e TPU, garantendo la stessa qualità dimensionale dei sistemi ammiraglia con un costo di esercizio ridottissimo.",
      collegamentoText: "Vedi le specifiche nel Lab",
      collegamentoUrl: "#il-lab"
    }
  },
  {
    id: "xtool-m1-ultra-upgrade",
    eyebrow: "— UPGRADE LASER",
    category: "LAB",
    title: "Evoluzione ibrida: entra in laboratorio il sistema xTool M1 Ultra",
    date: "18 Aprile 2025",
    summary: "Fatto un balzo tecnologico introducendo xTool M1 Ultra, il primo sistema multifunzione 4-in-1. Questa macchina unisce la potenza di un laser a diodo da 20W reali, un carrello lame CNC rotative per materiali morbidi/pelle e la stampa Inkjet a colori direttamente sulle superfici.",
    archetype: "PROCESSO",
    details: {
      macchina: "xTool M1 Ultra",
      fase: "Fase 3 - Lavorazioni Ibride",
      descrizione: "L'M1 Ultra permette di combinare lavorazioni diverse in un unico flusso di lavoro coordinato. Ad esempio, è possibile stampare una grafica a colori Inkjet direttamente sul legno, inciderne i vettori decorativi col laser a 20W, e infine sagomare a lama i bordi con precisione Pinpoint.",
      stepList: [
        "Calibrazione della testa utensile a sgancio rapido per i moduli laser, lame e inkjet.",
        "Messa a punto del sistema di posizionamento fisico e fotografico Pinpoint.",
        "Test di taglio laser su legno di tiglio (basswood) da 10 mm in singola passata.",
        "Allineamento del modulo di stampa inkjet per la decorazione a colori su legno e cartone."
      ]
    }
  },
  {
    id: "xtool-f1-galvo",
    eyebrow: "— INNOVAZIONE LASER",
    category: "LAB",
    title: "Debuttano le lavorazioni laser in studio con il galvo xTool F1",
    date: "29 Marzo 2024",
    summary: "Introdotte per la prima volta le lavorazioni laser nel laboratorio con l'acquisto dell'ultra-rapido xTool F1. Dotato di doppia sorgente laser (diodo 455 nm + infrarosso 1064 nm) con tecnologia a specchi Galvo, consente marcatura e incisione in frazioni di secondo.",
    archetype: "PROCESSO",
    details: {
      macchina: "xTool F1 (Galvo)",
      fase: "Fase 2 - Introduzione Laser",
      descrizione: "Il laser xTool F1 rivoluziona la personalizzazione in studio grazie alla sua velocità straordinaria fino a 4000 mm/s. La sorgente infrarossa da 1064 nm permette la marcatura diretta ad altissima precisione su tutti i metalli, plastica ed anodizzati, mentre il diodo a 455 nm lavora legno, pelle e acrilico.",
      stepList: [
        "Taratura degli specchi galvanometrici ad alta velocità a 4000 mm/s.",
        "Messa a punto della doppia sorgente laser 455 nm (diodo) e 1064 nm (infrarosso).",
        "Creazione di dime fisiche per il posizionamento rapido e ripetibile di piccoli pezzi.",
        "Primi test di marcatura su metalli nudi, ottone, alluminio e incisione su legno."
      ]
    }
  },
  {
    id: "first-ams-arrival",
    eyebrow: "— AGGIORNAMENTO SISTEMI",
    category: "MATERIALI",
    title: "Stampa 3D multicolore reale: installato il primo sistema Bambulab AMS",
    date: "15 Gennaio 2024",
    summary: "Tarato e montato in laboratorio il primo modulo di cambio filamento automatico (AMS). Questo upgrade permette la stampa 3D multicolore e multimateriale reale in background, gestendo fino a 4 filamenti diversi per supporti solubili e grafiche integrate.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab P1S (combo)",
      fase: "Fase 2 - Multimateriale",
      descrizione: "L'AMS gestisce l'eiezione, il taglio, lo spurgo e il caricamento del filamento a controllo elettronico. Abbinato ai materiali di supporto dedicati (PLA/PETG Support), consente di ottenere superfici orizzontali a sbalzo perfettamente lucide e lisce rimuovendo i supporti con estrema facilità.",
      stepList: [
        "Montaggio e cablaggio bus del modulo AMS a 4 canali sulla stampante.",
        "Taratura dei tubi in PTFE e dei raccordi pneumatici ad alta scorrevolezza.",
        "Configurazione del database dei filamenti su slicer per la gestione del multicolore.",
        "Stress-test di cambio colore con calibrazione dei volumi di spurgo (flushing) nel cestino."
      ]
    }
  },
  {
    id: "p1p-to-p1s-upgrade",
    eyebrow: "— UPGRADE STRUTTURALE",
    category: "LAB",
    title: "La stampante P1P evolve in P1S con l'enclosure kit ufficiale",
    date: "20 Dicembre 2023",
    summary: "Installato l'enclosure kit ufficiale Bambulab per convertire la P1P in una stampante chiusa P1S. Questo upgrade strutturale introduce la ventilazione forzata della camera e filtri a carboni attivi, abilitando la stampa stabile e sicura di materiali tecnici sensibili al warping come l'ASA.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab P1S (Upgrade)",
      fase: "Fase 1 - Enclosure",
      descrizione: "La conversione in P1S chiusa stabilizza la temperatura della camera di stampa, eliminando gli sbalzi termici ambientali responsabili delle delaminazioni dello strato su materiali come l'ASA. Include la ventola di raffreddamento controllata dal firmware e il gruppo filtro aria.",
      stepList: [
        "Smontaggio dei pannelli laterali della P1P e montaggio delle pareti in vetro temprato.",
        "Installazione del gruppo ventola camera forzata e del filtro ai carboni attivi.",
        "Aggiornamento e ritaratura del firmware macchina per il profilo termico P1S.",
        "Primi test di stampa ASA a piatto caldo a 100°C con camera chiusa stabilizzata."
      ]
    }
  },
  {
    id: "a1-combo-arrival",
    eyebrow: "— NUOVA MACCHINA",
    category: "LAB",
    title: "Introdotto il multicolore rapido open-frame con la Bambulab A1 combo",
    date: "14 Dicembre 2023",
    summary: "Arriva in laboratorio la nuovissima Bambulab A1 combo corredata da sistema AMS lite. Questa macchina open-frame ad alte prestazioni introduce la calibrazione dinamica della portata del filamento e l'Input Shaping automatico in pochissimi secondi.",
    archetype: "PROCESSO",
    details: {
      macchina: "Bambulab A1 (combo)",
      fase: "Fase 1 - Multicolore rapido",
      descrizione: "La A1 combo con l'AMS lite a 4 canali semplifica il multicolore. Grazie alla calibrazione automatica in background della risonanza e alla lettura a correnti parassite della spinta dell'estrusore, riduce drasticamente i tempi di setup garantendo una costanza dimensionale pazzesca.",
      stepList: [
        "Assemblaggio del telaio a portale in alluminio rigido con guide lineari metalliche.",
        "Setup del sistema AMS lite con installazione sul portale superiore.",
        "Esecuzione della procedura di taratura dinamica dell'Input Shaping degli assi X/Y.",
        "Test di stampa multicolore in PLA Tough per verificar la fluidità dei cambi filamento."
      ]
    }
  },
  {
    id: "p1p-purchase",
    eyebrow: "— PIETRA MILIARE",
    category: "INSIGHTS",
    title: "Inizia la rivoluzione Bambulab nel Lab con la prima P1P",
    date: "25 Giugno 2023",
    summary: "L'acquisto della prima stampante CoreXY Bambulab P1P segna una pietra miliare per lo studio. L'architettura CoreXY e la compensazione attiva delle risonanze abbattono i tempi di stampa del 70% rispetto alle vecchie macchine cartesiane, portando la qualità a livelli industriali.",
    archetype: "SAPERE",
    details: {
      grandeNumero: "2018",
      insight: "è l'anno del nostro debutto nella stampa 3D; dopo 5 anni di sfide su cartesiane, la P1P segna un punto di svolta.",
      descrizione: "La Bambulab P1P rappresenta un taglio netto con il passato. L'introduzione dell'Input Shaping automatico, l'estrusore Direct Drive in acciaio temprato montato su CoreXY e la velocità di accelerazione di 20.000 mm/s² hanno incrementato la produttività dello studio del 300%. Questo ha permesso a Gabb di abbassare i costi per i clienti, riducendo a zero i tassi di fallimento e garantendo una ripetibilità dimensionale millimetrica.",
      collegamentoText: "Scopri il nostro Lab attuale",
      collegamentoUrl: "#il-lab"
    }
  }
];

// Modelli originali in mostra nel Lab (ordinati per likes)
// Fallback statico (usato solo se l'API MakerWorld è irraggiungibile): valori
// allineati all'ultimo dato reale noto. In esercizio arrivano da `lib/makerworld.ts`.
export const FEATURED_MODELS: { name: string; type: string; stampeProgetto: string; likes: string; link: string }[] = [
  { name: "Light Weight SKADIS IKEA", type: "Utility / Organizers", stampeProgetto: "29.802", likes: "8.595", link: "https://makerworld.com/it/models/58396" },
  { name: "Christmas Litophane ornament", type: "Art & Design", stampeProgetto: "2.563", likes: "618", link: "https://makerworld.com/it/models/64587" },
  { name: "Minimal pistachio smart bowl", type: "Utility / Organizers", stampeProgetto: "2.125", likes: "440", link: "https://makerworld.com/it/models/110574" },
  { name: "Luminosa.", type: "Lighting / Art & Design", stampeProgetto: "452", likes: "315", link: "https://makerworld.com/it/models/163384" },
  { name: "Beer Pong Winner #1 V.2", type: "Props / Games", stampeProgetto: "337", likes: "184", link: "https://makerworld.com/it/models/98219" }
];

// Badge reali ottenuti su MakerWorld
export const MAKERWORLD_BADGES = [
  { name: "Vincitore Concorso", desc: "1 premio vinto in un concorso di modelli." },
  { name: "Creatore in Evidenza", desc: "1 modello presentato ufficialmente da MakerWorld." },
  { name: "Modello Popolare", desc: "1 modello oltre 5.000 stampe riuscite." },
  { name: "Creatore Popolare", desc: "1.415 follower sul profilo." },
  { name: "Creatore Pioniere", desc: "145 modelli diversi stampati, 2.926 ore totali." }
];

// Capacità e lavorazioni del laboratorio
export const LAB_CAPABILITIES = [
  {
    title: "Stampa 3D FDM",
    detail: "Multicolore & Multimateriale",
    desc: "Stampa 3D ad alta precisione a controllo numerico con tolleranze di accoppiamento calibrate a ±0,2 mm.",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--accent)" }}>
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Taglio & Incisione Laser",
    detail: "Taglio, Incisione & Marcatura",
    desc: "Lavorazioni di precisione su legno, acrilici, cartoncino, feltro e marcatura in stile serigrafia su metalli e tessuti.",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--accent)" }}>
        <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />
        <path d="M12 8v8M8 12h8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    )
  },
  {
    title: "Stampa Inkjet CMY",
    detail: "Colore su Superficie",
    desc: "Stampa a getto d'inchiostro a colori UV-resistant direttamente su supporti in legno e piane.",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--accent)" }}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="9" cy="10" r="1.5" fill="currentColor" />
        <circle cx="15" cy="10" r="1.5" fill="currentColor" />
        <circle cx="12" cy="15.5" r="1.5" fill="currentColor" />
      </svg>
    )
  },
  {
    title: "Taglio Lama CNC",
    detail: "Sagomatura Meccanica",
    desc: "Taglio a lama rotante CNC per pellicole in vinile, pelle dura e cartoncino tecnico.",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--accent)" }}>
        <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 9h18M3 15h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
];

// Flusso operativo step-by-step
export const WORKFLOW_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Hai il file 3D?",
    description: "Trascina il tuo file (.stl, .3mf, .obj) direttamente nel preventivatore. Il motore di slicing del lab (OrcaSlicer) analizza pesi, supporti e geometrie in background, all'istante."
  },
  {
    number: "02",
    title: "Non hai il modello?",
    description: "Cerca tra milioni di progetti gratuiti sulle community online (MakerWorld, Printables, Thingiverse) tramite l'hub integrato nel portale, oppure richiedi a Gabb un progetto CAD su misura."
  },
  {
    number: "03",
    title: "Prezzo in tempo reale",
    description: "Senza attese: il sistema incrocia i costi vivi dei filamenti in magazzino e i tempi di slicing per mostrarti all'istante il prezzo trasparente calcolato al grammo."
  },
  {
    number: "04",
    title: "Conferma e stampa",
    description: "Confermi il preventivo con un'email già pronta e il pezzo entra nella coda reale delle stampanti del Lab, gestita dall'automazione IoT locale. Ritiro in zona o spedizione tracciata."
  }
];



