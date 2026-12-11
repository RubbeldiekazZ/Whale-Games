# Whale Inc. – Prototyp (Akt 1)

Serious Game über Mikrotransaktionen und Dark Patterns für Jugendliche ab 12. Man leitet das Publishing eines kleinen Games-Publishers, gibt vier Quartale lang Spiele in Auftrag und entscheidet, womit sie Geld verdienen. Am Ende deckt das Spiel auf, wer dafür bezahlt hat.

## Spielen

- **Einzeldatei:** `dist/whale-inc.html` per Doppelklick öffnen. Läuft offline, ohne Installation.
- **Entwicklerfassung:** `index.html` per Doppelklick öffnen (lädt `css/` und `js/`).
- Dauer: ca. 15–20 Minuten. Der Spielstand wird im Browser gespeichert („Weiterspielen“).

## Dateien

| Datei | Inhalt |
| --- | --- |
| `js/config.js` | Alle Zahlenwerte (Balancing nur hier) |
| `js/content.js` | Alle Texte: Karten, Ereignisse, Szenen, Enthüllung. Ohne Programmierkenntnisse änderbar |
| `js/sprites.js` | Pixel-Grafiken als Zeichen-Raster, 16-Farben-Palette |
| `js/game.js` | Spiellogik und Zustand (läuft auch in Node) |
| `js/ui.js` | Darstellung |
| `tools/simulate.js` | Balancing-Simulation: `node tools/simulate.js 500` |
| `tools/build.js` | Baut die Einzeldatei: `node tools/build.js` |

## Balancing (500 Runden je Strategie)

Siehe Ausgabe von `node tools/simulate.js`. Ziele aus der CLAUDE.md: Dark-Pattern-Strategie bringt etwa 2–3× so viel wie die faire, die faire geht nicht pleite und verfehlt die Aktionärsziele knapp, eine Mischstrategie liegt dazwischen.

Alle Firmen, Marken und Spiele im Spiel sind erfunden. Keine echten Käufe, keine Daten, keine Verbindung ins Internet.
