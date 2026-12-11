/* =========================================================
   Whale Inc. – ALLE ZAHLENWERTE
   Balancing passiert nur hier. Nach Änderungen:
   node tools/simulate.js  (prüft die Balancing-Ziele)
   ========================================================= */
var CFG = {
  quarters: 4,               // Akt 1 = 4 Quartale
  startMoney: 50000,         // Startkapital in Euro
  startHype: 50,             // 0–100
  startTeam: 100,            // Teamgesundheit 0–100
  startStaff: 8,             // Leute im Studio
  salaryPerHead: 4000,       // Gehalt pro Person und Quartal

  // Aktionärsziel: Gewinn im 1. Quartal, danach +25 % pro Quartal
  targetStart: 280000,
  targetGrowth: 1.25,
  targetBonus: 10000,        // Bonus, wenn das Ziel erreicht wird
  missTeam: -10,             // Druck auf das Team, wenn das Ziel verfehlt wird
  missLayoffAfter: 2,        // so viele verfehlte Ziele in Folge -> 1 Entlassung

  // Budget: Kosten und Basis-Spielerzahl
  budgets: {
    klein:  { cost: 15000, players: 20000 },
    mittel: { cost: 40000, players: 50000 },
    gross:  { cost: 90000, players: 100000 }
  },

  // Zielgruppe: Aufteilung der Spielerschaft und Reichweite
  audiences: {
    kids:   { split: { kids: 0.70, casual: 0.25, whale: 0.05 }, reach: 1.0 },
    casual: { split: { kids: 0.15, casual: 0.80, whale: 0.05 }, reach: 1.15 },
    core:   { split: { kids: 0.10, casual: 0.65, whale: 0.25 }, reach: 0.6 }
  },

  // Genre passt zur Zielgruppe -> mehr Spieler
  fitBonus: 1.2,

  // Grundumsatz pro Kopf ohne Karten (Werbung)
  baseRev: { kids: 0.3, casual: 0.5, whale: 1.5 },

  // Kartenwerte: Umsatz pro Kopf je Gruppe, erzwungene Stunden pro Spieler,
  // Hype-Wirkung, Bindung (Anteil Umsatz, der ins nächste Quartal mitgeht)
  cards: {
    lootbox:   { rev: { kids: 2.2, casual: 0.5, whale: 32 }, dark: true, boostable: true, hours: 0.5 },
    gems:      { rev: { kids: 0.4, casual: 0.2, whale: 4 },  dark: true, boost: 1.2, hours: 0 },
    battlepass:{ rev: { kids: 1.0, casual: 1.0, whale: 8 },  dark: true, boostable: true, hours: 6, retention: 0.1 },
    energy:    { rev: { kids: 0.7, casual: 0.6, whale: 7 },  dark: true, boostable: true, hours: 1, casualLoss: 0.2 },
    countdown: { rev: { kids: 0.9, casual: 0.7, whale: 11 }, dark: true, boostable: true, hours: 1.5, repeatHype: -8, noRetention: true },
    streak:    { rev: { kids: 0.3, casual: 0.3, whale: 2 },  dark: true, hours: 4, retention: 0.2 },
    fullprice: { rev: { kids: 3.0, casual: 4.0, whale: 6 },  dark: false, hype: 4, playerFactor: 0.45 },
    cosmetics: { rev: { kids: 0.4, casual: 0.6, whale: 6 },  dark: false, hype: 2 }
  },
  maxCards: 3,

  // Bindung: Anteil des Umsatzes, der im Folgequartal weiterläuft
  retentionBase: 0.25,

  // Crunch
  crunch: {
    revBonus: 1.35,          // Spiel früher draußen -> mehr Umsatz
    teamFirst: -20,          // Teamgesundheit beim 1. Crunch
    teamRepeat: -30,         // ab dem 2. Crunch
    bugChance: 0.30,
    weeks: 6                 // Crunch-Wochen pro Crunch
  },
  normalBugChance: 0.08,
  bugFactor: 0.8,            // Umsatz bei Bugs
  bugHype: -5,
  teamRecover: 10,           // Erholung pro Quartal ohne Crunch
  teamLow: 40,               // darunter: Kündigungen, schlechtere Spiele
  teamCritical: 20,
  lowFactor: 0.85,
  critFactor: 0.7,
  burnoutBelow: 30,          // Teamgesundheit, unter der ein Crunch Burnout auslöst

  // Hype
  hypeMin: 5,
  hypeMax: 100,
  hypeDrift: 0.25,           // pro Quartal zurück Richtung 50

  // Für die Enthüllung
  pocketMoney: 25,           // Taschengeld pro Monat (ca. 12–13 Jahre)
  hoursPerYear: 8760         // Stunden in einem Jahr
};
