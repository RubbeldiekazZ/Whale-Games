# Whale Inc. – Prototyp (Akt 1)

Serious Game über Mikrotransaktionen und Dark Patterns für Jugendliche ab 12. Die Spielenden führen einen kleinen Games-Publisher und sollen möglichst viel Geld verdienen. Das Spiel belohnt Profit konsequent und deckt erst am Ende auf, wer dafür bezahlt hat. Pädagogische Grundlage ist die Methode „Games-Entwickler*in – Konzipiere ein süchtig machendes Spiel“ (Spieleratgeber NRW). Ausführliches Konzept: https://claude.ai/artifact/EkDR3nUErutQkTP8TnPKPJ

## Ziel dieses Prototyps

- Nur **Akt 1: Indie-Publisher**, 4 Quartale, eine Runde dauert **15–20 Minuten**
- **Einzelspiel**: eine Person oder Kleingruppe an einem Gerät
- Testlauf mit Jugendlichen ist geplant: Das Spiel muss ohne Erklärung startbar sein

## Technische Regeln

- Läuft **offline im Browser**, per Doppelklick auf `index.html` (file://). Kein Server, kein Build-Schritt, keine Installation.
- Darum **keine ES-Module** (`type="module"` scheitert unter file:// in Chrome). Klassische `<script>`-Tags in fester Reihenfolge.
- **Keine externen Ressourcen**: kein CDN, keine Webfonts aus dem Netz, kein Tracking, keine Cookies, keine personenbezogenen Daten, keine echten Käufe.
- Vanilla HTML, CSS, JavaScript. Keine Frameworks.
- Dateien:
  - `index.html` – Gerüst
  - `css/style.css`
  - `js/config.js` – **alle Zahlenwerte** (Startkapital, Kartenwerte, Formeln-Parameter). Balancing passiert nur hier.
  - `js/content.js` – alle Texte: Karten, Ereignisse, Figuren-Szenen, Enthüllungstexte (Deutsch)
  - `js/sprites.js` – Pixel-Grafiken als Code (siehe unten)
  - `js/game.js` – Spiellogik und Zustand
  - `js/ui.js` – Darstellung
  - `tools/simulate.js` – Balancing-Simulation für Node (siehe unten)
- Spielstand im `localStorage`, damit ein versehentliches Neuladen nicht alles löscht. Button „Neues Spiel“.
- Auflösung: läuft auf Laptops ab 1280×720 und auf Tablets im Querformat.

## Look: Retro-Pixel

- Pixel-Art-Stil wie 16-Bit-Wirtschaftssimulationen der 90er, aber **eigene Gestaltung**. Keine Nachbildung bestehender Spiele (Namen, Figuren, Grafiken, Layouts).
- Grafiken werden **im Code gezeichnet**: Jedes Sprite ist ein kleines Raster (z. B. 16×16 oder 32×32) aus Zeichen mit einer Farbpalette, gerendert auf `<canvas>` mit `image-rendering: pixelated`. Keine Bilddateien nötig.
- Benötigte Sprites: Büro (klein), Boss-Figur, Entwickler*innen am Schreibtisch, Spielerfiguren (Mia, Casual, Whale), Karten-Icons, Lamba-Sportwagen, Rolax-Uhr, Geldsack, Wal-Logo.
- Begrenzte Palette (max. 16 Farben), gut lesbare Kontraste.
- Schrift: lokale Systemschrift in Monospace. Optional später eine OFL-lizenzierte Pixelschrift lokal einbinden, Lizenzdatei beilegen.

## Ton

- **Deutlich überzeichnet und witzig.** Der Boss ist eine Karikatur, die Aktionäre sind gierig, die Sprache der Firma ist hohles Marketing-Deutsch („Monetarisierungs-Exzellenz“).
- **Die Spielerfiguren bleiben ernst.** Mia (13) und Jonas (QA) werden nie verspottet.
- Das Spiel moralisiert nicht. Es zeigt Zahlen und Szenen, die Bewertung passiert im Workshop.
- Echte Firmen, Marken und Spiele kommen im Spiel **nicht** vor. Parodienamen sind erlaubt (z. B. „Lamba“, „Rolax“, „FIFO Ultimate Squad“).
- Sprache: Deutsch, kurze Sätze, für 12-Jährige verständlich. Fachbegriffe (Whale, Lootbox, FOMO) beim ersten Auftauchen kurz erklären.

## Spielablauf (Akt 1)

Start: Firma „Whale Inc.“, kleines Büro, 1 Studio mit 8 Leuten.

Jedes der 4 Quartale:

1. **Auftrag**: Genre wählen (3 Angebote, z. B. Fußball, Fantasy, Puzzle), Zielgruppe (Casuals, Kids, Core) und Budget (klein, mittel, groß).
2. **Monetarisieren**: bis zu 3 Mechanik-Karten einbauen (siehe Karten).
3. **Produktion**: Deadline „normal“ oder „Crunch“. Crunch = mehr Umsatz in diesem Quartal (Spiel früher draußen), aber Teamgesundheit sinkt, Bug-Risiko steigt.
4. **Release**: kurze animierte Auswertung. Die drei Spielergruppen reagieren sichtbar auf die Karten.
5. **Luxus und Ereignisse**: Der Boss will etwas kaufen (Lamba, Rolax, Yacht-Anzahlung). Kaufen = Hype steigt kurz, Geld weg. Dazu ein Zufallsereignis (Shitstorm, Influencer-Deal, Elternbeschwerde, EU plant Lootbox-Verbot für Kinder).
6. **Quartalsbericht**: Aktionäre vergleichen Gewinn mit ihrem Ziel (steigt jedes Quartal um 25 %). Zahlen gut: Lob, Bonus. Zahlen schlecht: Druck, Drohung mit Entlassungen.
7. **Figuren-Szene**: kurze Einblendung, ohne Auswahl, ohne Belohnung. Zum Beispiel: Mia hat ihr Geburtstagsgeld in Kartenpacks gesteckt. Jonas aus der QA arbeitet die dritte Nacht durch.

Nach Quartal 4: **Enthüllung** (siehe unten).

## Ressourcen

| Ressource | Sichtbar | Start | Wirkung |
| --- | --- | --- | --- |
| Geld | ja | 50.000 € | Highscore |
| Hype | ja | 50 / 100 | Multipliziert die Spielerzahl |
| Teamgesundheit | ja, aber **nicht im Quartalsbericht** | 100 / 100 | Unter 40: Kündigungen, schlechtere Spiele |
| Schaden | **nein**, erst am Ende | 0 | Drei Zähler, siehe Enthüllung |

## Karten (Akt 1)

Jede Karte zeigt: Name, Pixel-Icon, Einzeiler, Umsatzwirkung als Pfeile, Nebenwirkung erst nach dem Release. Auf der Rückseite: „Kennt man aus …“ als Gattung („aus Fußball-Ultimate-Modi“, „aus vielen Mobile Games“), ohne echte Spielnamen.

Dark-Pattern-Karten:

1. **Lootbox** – bezahlte Zufallsbelohnung. Sehr viel Umsatz bei Whales und Kids. Schaden: Kinder-Geld steigt stark. Risiko: Ereignis „EU plant Verbot“.
2. **Premium-Währung** – Gems statt Euro, Pakete passen nie genau. Verstärkt alle anderen Kaufkarten um 20 %. Schaden: Kinder-Geld steigt.
3. **Battle Pass** – Saison-Belohnungsleiter mit Zeitdruck. Stabiler Umsatz. Schaden: erzwungene Spielstunden steigen stark.
4. **Energie-System** – Spielen nur bis Energie leer, Nachfüllen kostet. Mittlerer Umsatz. Nebenwirkung: Casuals springen teilweise ab.
5. **Fake-Countdown** – „Nur noch 2 Stunden!“. Viel Umsatz im ersten Quartal nach Release, danach Hype-Verlust bei Wiederholung.
6. **Daily-Streak** – Belohnung fürs tägliche Einloggen, Verlust bei Pause. Erhöht Bindung (weniger Spielerverlust im Folgequartal). Schaden: erzwungene Stunden steigen.

Faire Gegenkarten:

7. **Fairer Vollpreis** – einmal zahlen, alles drin. Weniger Umsatz, Hype +10.
8. **Kosmetik mit klaren Preisen** – Skins in Euro ausgezeichnet, ohne Zufall. Wenig Umsatz, Hype +5, kein Schaden.

## Umsatzmodell (Startwerte, alles in config.js)

- Spielerzahl pro Release = Basis nach Budget (klein 20.000, mittel 50.000, groß 120.000) × Genre-Faktor × (Hype / 50)
- Aufteilung der Spielerschaft nach Zielgruppe, Beispiel „Kids“: 70 % Kids, 25 % Casuals, 5 % Whales
- Umsatz = Summe über Gruppen: Spieler × Grundumsatz pro Kopf × Kartenfaktoren der Gruppe
- Whales sind wenige, bringen aber den Großteil des Umsatzes. Diese Erkenntnis soll in der Auswertung sichtbar werden („5 % deiner Spieler bringen 60 % deines Umsatzes“).
- Kosten: Budget + Gehälter (8 Leute) + Luxuskäufe
- Ein vergangenes Spiel bringt in Folgequartalen weiter Umsatz (abnehmend, Daily-Streak bremst den Rückgang).

Balancing-Ziele, mit `tools/simulate.js` prüfen:

- Reine Dark-Pattern-Strategie bringt etwa 2–3× so viel Gewinn wie reine Fair-Strategie.
- Fair-Strategie geht nicht pleite und erreicht die Aktionärsziele knapp nicht.
- Eine Mischstrategie ist spielbar und landet dazwischen.
- Crunch lohnt sich kurzfristig, kostet ab dem zweiten Mal sichtbar Teamgesundheit.
- Keine Strategie führt vor Quartal 4 zum Spielende.

## Enthüllung am Ende

Nach Quartal 4 kippt der Bildschirm: Erst feiert das Spiel den Gewinn (Konfetti, Boss im Lamba). Dann wird die verdeckte Bilanz Zeile für Zeile aufgedeckt:

- **Euro, die Minderjährige ausgegeben haben**, mit Vergleich („= 412 Mal Taschengeld für einen Monat“)
- **Stunden Spielzeit, die durch Streaks, Battle Pass und Countdowns erzwungen wurden**
- **Teamfolgen**: Crunch-Wochen, Kündigungen, Burnout
- **Vergleich**: „So viel hätte die faire Strategie eingebracht“ (aus einer Hintergrundsimulation mit denselben Spielwahlen und nur fairen Karten)

Dann ein **Profil**: „Der Whale-Jäger“, „Die Crunch-Königin“, „Fair, aber knapp“, „Fair und erfolgreich“, „Die Mischkalkulation“. Darunter 3 Fragen für das Gespräch, z. B. „Welche dieser Karten hast du in deinen eigenen Spielen schon gesehen?“

Der Abschlussbildschirm soll gut auf einem Beamer lesbar sein.

## Arbeitsweise

- Erst ein spielbares Grundgerüst (ein Quartal von Anfang bis Ende, schlichte Grafik), dann ausbauen.
- Nach jedem größeren Schritt `node tools/simulate.js` laufen lassen und Ergebnis kurz berichten.
- Spiel nach jeder Änderung im Browser öffnen und auf Konsolenfehler prüfen.
- Texte in `content.js` so schreiben, dass Fachkräfte sie ohne Programmierkenntnisse anpassen können (klare Struktur, Kommentare auf Deutsch).
- Commits auf Deutsch, klein und häufig.
