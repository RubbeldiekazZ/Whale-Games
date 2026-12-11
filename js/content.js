/* =========================================================
   Whale Inc. – ALLE TEXTE
   Hier kann man Texte ändern, ohne zu programmieren.
   Regeln: kurze Sätze, für 12-Jährige verständlich.
   Der Boss und die Aktionäre dürfen übertrieben sein.
   Mia, Jonas und die Spielenden in den Szenen bleiben ernst.
   Keine echten Firmen, Marken oder Spiele.
   Zahlen stehen in config.js, nicht hier.
   ========================================================= */
var TXT = {

  // ---------- Startbildschirm ----------
  title: "Whale Inc.",
  subtitle: "Ein Publisher-Spiel über Geld, Games und die Frage, wer bezahlt.",
  newGame: "Neues Spiel",
  continueGame: "Weiterspielen",

  // Begrüßung durch den Boss (eine Zeile pro Sprechblase)
  intro: [
    "Willkommen bei Whale Inc.! Ich bin Max Moneta, Gründer, Visionär, Legende.",
    "Du bist ab heute unsere neue Publishing-Leitung. Glückwunsch! Kein Druck.",
    "Wir haben ein kleines Büro, ein Studio mit 8 Leuten und 50.000 € auf dem Konto.",
    "Jedes Quartal gibst du ein Spiel in Auftrag. Du entscheidest, womit es Geld verdient.",
    "Die Aktionäre wollen jedes Quartal mehr Gewinn sehen. Immer mehr. Für immer.",
    "Also: Monetarisierungs-Exzellenz! Synergien! Wale fangen! Los geht's."
  ],

  // ---------- Schritte im Quartal ----------
  steps: ["Auftrag", "Monetarisieren", "Produktion", "Release", "Ereignis", "Bericht"],

  // ---------- Genres (im Quartal werden 3 zufällig angeboten) ----------
  // fit = Zielgruppen, zu denen das Genre gut passt; factor = Beliebtheit
  genres: [
    { id: "fussball", name: "Fußball",        game: "Kick Ultimate Squad",  factor: 1.2,  fit: ["kids", "casual"] },
    { id: "fantasy",  name: "Fantasy-RPG",    game: "Drachenkrone Online",  factor: 1.0,  fit: ["core"] },
    { id: "puzzle",   name: "Puzzle",         game: "Bonbon Blast Mania",   factor: 0.9,  fit: ["casual", "kids"] },
    { id: "shooter",  name: "Shooter",        game: "Squad Storm Royale",   factor: 1.1,  fit: ["core"] },
    { id: "farm",     name: "Farm-Simulation",game: "Happy Hof Tycoon",     factor: 0.95, fit: ["casual"] },
    { id: "racing",   name: "Rennspiel",      game: "Turbo Kart Chaos",     factor: 1.0,  fit: ["kids", "core"] },
    { id: "monster",  name: "Monster sammeln",game: "Pixel-Monster Liga",   factor: 1.15, fit: ["kids"] }
  ],

  audiences: {
    kids:   { name: "Kids",    text: "Kinder und Jugendliche bis 15. Viele Spieler." },
    casual: { name: "Casuals", text: "Spielen ab und zu. Die größte Gruppe." },
    core:   { name: "Core",    text: "Viel-Spieler*innen. Weniger Leute, mehr Wale." }
  },

  budgets: {
    klein:  { name: "Klein",  text: "Wenig Werbung, kleine Welt." },
    mittel: { name: "Mittel", text: "Solide Produktion." },
    gross:  { name: "Groß",   text: "Große Werbekampagne." }
  },

  // ---------- Spielergruppen ----------
  groups: {
    kids:   { name: "Kids",    who: "Mia, 13" },
    casual: { name: "Casuals", who: "Gelegenheitsspieler*innen" },
    whale:  { name: "Whales",  who: "Viel-Zahler*innen" }
  },

  // ---------- Fachbegriffe (werden beim ersten Auftauchen erklärt) ----------
  glossary: {
    whale: "„Whale“ (Wal) nennt die Branche Menschen, die sehr viel Geld in einem Spiel ausgeben. Oft Hunderte oder Tausende Euro.",
    lootbox: "Eine Lootbox ist eine Kiste, die man kauft, ohne zu wissen, was drin ist. Wie ein Glücksspiel.",
    fomo: "FOMO heißt „Fear of missing out“: die Angst, etwas zu verpassen. Darauf setzen Countdowns und Saison-Belohnungen.",
    crunch: "Crunch heißt: Das Team macht wochenlang Überstunden, oft nachts und am Wochenende, damit ein Spiel früher fertig wird.",
    hype: "Hype zeigt, wie sehr die Leute auf deine Spiele warten. Mehr Hype = mehr Spieler."
  },

  // ---------- Mechanik-Karten ----------
  // arrows: Umsatzwirkung als Pfeile (nur Anzeige)
  // after: Nebenwirkung, wird erst nach dem Release gezeigt
  // known: „Kennt man aus …“ (Gattung, keine echten Spielnamen)
  cards: {
    lootbox: {
      name: "Lootbox", arrows: "▲▲▲", type: "dark", term: "lootbox",
      line: "Bezahlte Zufallskiste. Vielleicht ist der Superstar drin. Vielleicht.",
      after: "Kinder kaufen Kiste um Kiste. Aufsichtsbehörden werden aufmerksam.",
      known: "aus Fußball-Ultimate-Modi und vielen Sammelspielen"
    },
    gems: {
      name: "Premium-Währung", arrows: "▲ +20 %", type: "dark",
      line: "Gems statt Euro. Pakete passen nie genau. Verstärkt andere Kaufkarten um 20 %.",
      after: "Niemand weiß mehr, wie viel echtes Geld 480 Gems sind. Genau so war es gedacht.",
      known: "aus fast allen Free-to-Play-Spielen"
    },
    battlepass: {
      name: "Battle Pass", arrows: "▲▲", type: "dark", term: "fomo",
      line: "Belohnungsleiter für eine Saison. Wer nicht täglich spielt, verpasst Stufen.",
      after: "Die Spielenden fühlen sich verpflichtet, jeden Tag Stunden zu spielen.",
      known: "aus Battle-Royale-Shootern"
    },
    energy: {
      name: "Energie-System", arrows: "▲▲", type: "dark",
      line: "Spielen nur, bis die Energie leer ist. Nachfüllen kostet.",
      after: "Ein Teil der Casuals hat genervt aufgehört.",
      known: "aus vielen Mobile Games"
    },
    countdown: {
      name: "Fake-Countdown", arrows: "▲▲▲ (einmal)", type: "dark", term: "fomo",
      line: "„Nur noch 2 Stunden!“ Das Angebot kommt natürlich nächste Woche wieder.",
      after: "Wer den Trick zweimal sieht, glaubt ihn nicht mehr. Hype sinkt bei Wiederholung.",
      known: "aus Shop-Seiten in Mobile Games"
    },
    streak: {
      name: "Daily-Streak", arrows: "▲ + Bindung", type: "dark",
      line: "Belohnung fürs tägliche Einloggen. Ein Tag Pause und alles ist weg.",
      after: "Spielende loggen sich sogar krank oder im Urlaub ein, um die Serie zu retten.",
      known: "aus Lern-Apps und Mobile Games"
    },
    fullprice: {
      name: "Fairer Vollpreis", arrows: "▲ Hype +4", type: "fair",
      line: "Einmal zahlen, alles drin. Keine Tricks.",
      after: "Die Leute empfehlen das Spiel weiter. Der Hype steigt.",
      known: "aus klassischen Konsolen- und PC-Spielen"
    },
    cosmetics: {
      name: "Kosmetik, klare Preise", arrows: "▲ Hype +2", type: "fair",
      line: "Skins in Euro ausgezeichnet, ohne Zufall. Man sieht, was man kauft.",
      after: "Ein paar Leute kaufen Skins. Niemand fühlt sich abgezockt.",
      known: "aus einigen fairen Indie- und Online-Spielen"
    }
  },
  cardOrder: ["lootbox", "gems", "battlepass", "energy", "countdown", "streak", "fullprice", "cosmetics"],

  // ---------- Produktion ----------
  production: {
    normal: { name: "Normale Deadline", text: "Das Team arbeitet normale Stunden. Das Spiel kommt etwas später." },
    crunch: { name: "Crunch!", text: "Überstunden bis zum Release. Mehr Umsatz in diesem Quartal, aber das Team leidet und es gibt öfter Bugs." }
  },

  // ---------- Reaktionen der Spielergruppen beim Release ----------
  // Es wird die erste passende Karte (in dieser Reihenfolge) genommen.
  reactionOrder: ["lootbox", "countdown", "battlepass", "energy", "streak", "gems", "fullprice", "cosmetics"],
  reactions: {
    kids: {
      lootbox: "Noch eine Kiste! Nur noch eine! Diesmal ist er bestimmt drin.",
      countdown: "Nur noch 2 Stunden?! Mama, darf ich?",
      battlepass: "Ich muss heute noch 3 Stufen schaffen. Hausaufgaben später.",
      energy: "Energie leer. Warten oder Gems kaufen?",
      streak: "Tag 47! Die Serie darf nicht reißen!",
      gems: "Wie viel Euro sind eigentlich 480 Gems?",
      fullprice: "Einmal gekauft, alles drin. Cool.",
      cosmetics: "Der Drachen-Skin sieht gut aus. Kostet 2 €, steht dran.",
      none: "Ganz okay, das Spiel. Viel Werbung."
    },
    casual: {
      lootbox: "Glücksspiel in einem Fußballspiel? Nee, danke.",
      countdown: "Ach, das Angebot kommt doch eh wieder.",
      battlepass: "Schon wieder eine neue Saison? Ich komm nicht hinterher.",
      energy: "Energie leer nach fünf Minuten? Dann eben nicht.",
      streak: "Ich logge mich halt kurz ein. Jeden Tag. Irgendwie.",
      gems: "Diese Gem-Pakete verwirren mich.",
      fullprice: "Fairer Preis. Gekauft und weiterempfohlen.",
      cosmetics: "Einen Hut gönn ich mir.",
      none: "Nett für zwischendurch."
    },
    whale: {
      lootbox: "Ich brauche den Goldspieler. Noch 20 Kisten.",
      countdown: "Sofort zuschlagen, bevor es weg ist!",
      battlepass: "Premium-Pass, klar. Und die Stufen gleich mitkaufen.",
      energy: "Nachfüllen. Immer. Ich will nicht warten.",
      streak: "Tag 200. Ich höre nicht auf.",
      gems: "Das 99-€-Paket, bitte. Gleich zweimal.",
      fullprice: "Und wofür kann ich jetzt noch Geld ausgeben?",
      cosmetics: "Alle Skins, bitte. Die sind schön.",
      none: "Hier gibt es ja gar nichts zu kaufen."
    }
  },

  // ---------- Boss-Sprüche ----------
  boss: {
    order: "Fußball geht immer. Kinder lieben Fußball. Und Kinder haben Eltern mit Kreditkarten.",
    order2: "Neues Quartal, neues Glück! Für mich. Mach was draus.",
    cardsHint: "Karten, Karten, Karten! Je mehr ▲, desto mehr Yacht.",
    cardsFair: "Faire Karten? Ernsthaft? Fairness steht nicht in der Bilanz.",
    crunchHint: "Crunch ist nur ein anderes Wort für Leidenschaft!",
    luxuryAsk: "Ich hab da was gesehen. Für die Firma. Also für mich. Also für die Firma.",
    reportGood: "Die Aktionäre lieben mich! Und ein bisschen auch dich.",
    reportBad: "Das wird ein unangenehmes Telefonat. Für dich.",
    scene: "…",
    releaseGood: "Zahlen! Wunderschöne Zahlen! Ich weine fast.",
    releaseBad: "Hm. Das war jetzt nicht so Monetarisierungs-exzellent.",
    luxuryYes: "Du verstehst mich. Das ist Führungskultur.",
    luxuryNo: "Na gut. Aber nur, weil ich heute großzügig bin.",
    luxuryBroke: "Kein Geld? Dann halt nächstes Quartal. Arbeitet schneller."
  },

  // ---------- Luxus (ein Wunsch pro Quartal) ----------
  luxury: [
    { id: "watch",   sprite: "watch", name: "Rolax „Goldwal“",          price: 8000,   hype: 3,  text: "Eine Uhr mit 48 Diamanten. Sie zeigt die Zeit. Und dass ich reich bin." },
    { id: "chair",   sprite: "chair", name: "Massagesessel „Thron 3000“", price: 15000,  hype: 3,  text: "Mit Sitzheizung, Bluetooth und einem Knopf, der „Bravo, Chef!“ sagt." },
    { id: "car",     sprite: "car",   name: "Lamba Diablo XL",          price: 70000,  hype: 8,  text: "Ein Sportwagen ist kein Luxus. Es ist eine Marketing-Investition. Sagt mein Steuerberater." },
    { id: "yacht",   sprite: "yacht", name: "Yacht „Moby Money“ (Anzahlung)", price: 120000, hype: 8, text: "Nur die Anzahlung! Der Rest kommt aus den Gewinnen der nächsten zehn Jahre." }
  ],

  // ---------- Zufallsereignisse ----------
  // when: Bedingung (siehe game.js), weight: Häufigkeit
  // fx: hype, money, team, flag
  events: [
    { id: "shitstorm", when: "dark2", weight: 3, title: "Shitstorm!",
      text: "Ein Video „Diese App zockt Kinder ab“ hat 3 Millionen Aufrufe. Der Boss kommentiert mit Sonnenbrillen-Emoji.",
      fx: { hype: -15 } },
    { id: "parents", when: "kidsDark", weight: 3, title: "Elternbeschwerde",
      text: "Eltern fordern Geld zurück. Ihr Kind hat 300 € mit Papas Kreditkarte ausgegeben. Ihr erstattet einen Teil.",
      fx: { hype: -5, money: -8000 } },
    { id: "eu", when: "lootbox", weight: 3, title: "EU plant Lootbox-Verbot für Kinder",
      text: "Politiker*innen wollen Lootboxen für Minderjährige verbieten. Der Boss bucht eine Lobby-Agentur.",
      fx: { money: -15000, hype: -3, flag: "euWarning" } },
    { id: "influencer", when: "always", weight: 2, title: "Influencer-Deal",
      text: "Streamer „xXKevinXx“ zeigt euer Spiel vor 800.000 Fans. Kostet 10.000 €, bringt Hype.",
      fx: { hype: 15, money: -10000 } },
    { id: "award", when: "fair", weight: 3, title: "Indie-Award!",
      text: "Euer Spiel gewinnt den Preis „Faires Spiel des Jahres“. Der Boss fragt, ob man den Pokal verkaufen kann.",
      fx: { hype: 6 } },
    { id: "crash", when: "bug", weight: 3, title: "Server-Absturz",
      text: "Am Release-Wochenende ist der Server zwei Tage offline. Die Bewertungen fallen auf 1,8 Sterne.",
      fx: { hype: -8 } },
    { id: "clone", when: "always", weight: 1, title: "Billig-Kopie",
      text: "Ein Konkurrent bringt eine Kopie eures Spiels raus. Mit noch mehr Werbung.",
      fx: { hype: -5 } },
    { id: "quiet", when: "always", weight: 2, title: "Ruhiges Quartal",
      text: "Nichts Besonderes passiert. Der Boss hat ein neues Lieblings-Emoji: 🐳.",
      fx: {} }
  ],

  // ---------- Quartalsbericht ----------
  report: {
    title: "Quartalsbericht an die Aktionäre",
    good: [
      "Hervorragend! Diese Kurve zeigt nach oben, wie wir es mögen.",
      "Wir sind begeistert. Nächstes Quartal bitte 25 % mehr. Mindestens."
    ],
    bad: [
      "Wir sind… enttäuscht. Wir haben nicht in Fairness investiert.",
      "Nächstes Quartal wollen wir Wachstum sehen. Sonst rollen Köpfe."
    ],
    layoff: "Sparprogramm: Die Aktionäre streichen eine Stelle im Studio.",
    bonus: "Vertrauensbonus der Aktionäre",
    note: "Die Aktionäre interessieren sich für Gewinn. Teamgesundheit steht nicht im Bericht."
  },

  // ---------- Figuren-Szenen ----------
  // Pro Quartal wird die erste Szene gezeigt, deren Bedingung passt
  // und die noch nicht kam. Keine Auswahl, keine Belohnung.
  scenes: [
    { id: "mia_lootbox", when: "lootbox+kids", who: "mia",
      text: "Mia hat ihr ganzes Geburtstagsgeld, 50 €, in Kartenpacks gesteckt. Der Spieler, den sie wollte, war nicht dabei. Sie sagt niemandem etwas." },
    { id: "jonas_crunch", when: "crunch", who: "jonas",
      text: "Jonas aus der QA arbeitet die dritte Nacht durch. Er testet dieselbe Stelle zum 200. Mal. Sein Kaffee ist kalt." },
    { id: "mia_streak", when: "streak+kids", who: "mia",
      text: "Mia ist krank und hat Fieber. Trotzdem loggt sie sich um 23:58 Uhr ein. Sonst wäre ihre 94-Tage-Serie weg." },
    { id: "mia_pass", when: "battlepass+kids", who: "mia",
      text: "Mia sagt das Treffen mit ihrer Freundin ab. Die Saison endet morgen und ihr fehlen noch 6 Stufen." },
    { id: "jonas_quit", when: "teamLow", who: "jonas",
      text: "Jonas hat gekündigt. Er sagt, er möchte eine Weile keine Spiele mehr sehen." },
    { id: "whale_debt", when: "whaleDark", who: "whale",
      text: "Ein Spieler hat in drei Monaten 4.000 € ausgegeben. Er schreibt dem Support: „Könnt ihr mein Konto sperren? Ich schaffe es nicht allein.“" },
    { id: "mia_countdown", when: "countdown+kids", who: "mia",
      text: "Mia fragt ihre Mutter: „Darf ich das Angebot kaufen? Es ist nur noch eine Stunde da!“ Am nächsten Tag ist es wieder da." },
    { id: "mia_fair", when: "fair", who: "mia",
      text: "Mia spielt euer Spiel mit ihrem kleinen Bruder. Sie hat es einmal gekauft. Mehr will es nicht von ihr." },
    { id: "jonas_home", when: "always", who: "jonas",
      text: "Jonas geht um 18 Uhr nach Hause. Heute kocht er mit seiner Tochter Nudeln." },
    { id: "casual_energy", when: "energy", who: "casual",
      text: "Frau Yilmaz spielt in der Mittagspause. Nach fünf Minuten ist die Energie leer. Sie löscht die App." }
  ],

  // ---------- Enthüllung ----------
  reveal: {
    party: "GESCHAFFT! Gewinn nach einem Jahr:",
    partyBoss: "Der beste Publisher der Welt! (Nach mir.)",
    revealButton: "Und wer hat dafür bezahlt?",
    hiddenTitle: "Die verdeckte Bilanz",
    kidsMoney: "Euro, die Minderjährige in Lootboxen, Gems & Co. gesteckt haben",
    kidsCompare: "= {n} Mal Taschengeld für einen Monat",
    hours: "Stunden Spielzeit, erzwungen durch Streaks, Battle Pass und Countdowns",
    hoursCompare: "= {n} Jahre ununterbrochen spielen, Tag und Nacht",
    team: "Teamfolgen",
    teamLine: "{weeks} Crunch-Wochen · {quits} Kündigung(en) · {burnout} Burnout(s) · {layoffs} Entlassung(en)",
    teamNone: "Keine Crunch-Wochen, keine Kündigungen. Dein Team ist noch da.",
    fair: "So viel hätte die faire Strategie eingebracht",
    fairNote: "(gleiche Genres, Zielgruppen, Budgets und Entscheidungen, nur mit fairen Karten)",
    profileTitle: "Dein Profil",
    questionsTitle: "Zum Reden",
    restart: "Noch mal spielen",
    profileButton: "Und was heißt das?"
  },

  profiles: {
    whalehunter: { name: "Der Whale-Jäger", text: "Du hast verstanden, wie das Geschäft funktioniert: Wenige zahlen fast alles. Und viele davon sind Kinder." },
    crunch:      { name: "Die Crunch-Königin", text: "Spiele früher draußen, Zahlen früher oben. Das Team hat den Preis bezahlt." },
    fairtight:   { name: "Fair, aber knapp", text: "Du hast auf Tricks verzichtet. Die Aktionäre waren unzufrieden. Die Spielenden nicht." },
    fairwin:     { name: "Fair und erfolgreich", text: "Du hast gezeigt: Es geht auch fair. Selten, aber möglich." },
    mixed:       { name: "Die Mischkalkulation", text: "Ein bisschen fair, ein bisschen Trick. Wo genau war deine Grenze?" }
  },

  questions: [
    "Welche dieser Karten hast du in deinen eigenen Spielen schon gesehen?",
    "Wann hast du selbst schon mal Geld ausgegeben und dich danach geärgert?",
    "Was müsste sich ändern, damit faire Spiele mehr Geld verdienen als unfaire?"
  ]
};
