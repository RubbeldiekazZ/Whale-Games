# Whale Inc. in Claude Code starten (Desktop-App)

## 1. Vorbereiten (einmalig, ca. 10 Minuten)

1. Auf deinem Rechner einen Ordner anlegen, z. B. `Dokumente/whale-inc`.
2. Die Datei `CLAUDE.md` aus diesem Paket in den Ordner legen. Claude Code liest sie bei jedem Start automatisch.
3. Auf GitHub ein **privates** Repository `whale-inc` anlegen (leer, ohne README). Alternativ macht Claude Code das im ersten Schritt selbst, wenn die GitHub-CLI auf deinem Rechner angemeldet ist.
4. In der Claude-Desktop-App den Bereich **Code** öffnen und den Ordner `whale-inc` auswählen.

## 2. Erster Prompt (zum Reinkopieren)

```
Lies die CLAUDE.md. Baue daraus das spielbare Grundgerüst von Whale Inc.:
ein vollständiges Quartal von Auftrag bis Quartalsbericht, mit allen 8 Karten,
schlichten Pixel-Sprites für Büro, Boss und Karten-Icons und der Balancing-
Simulation in tools/simulate.js. Das Spiel muss per Doppelklick auf index.html
offline laufen. Richte danach git ein und verbinde das private GitHub-Repository
whale-inc. Zeig mir am Ende, wie ich das Spiel öffne, und berichte das Ergebnis
der Simulation.
```

## 3. Folge-Prompts (je eine Sitzung)

1. `Erweitere auf alle 4 Quartale mit Ereignissen, Luxuskäufen und den Figuren-Szenen von Mia und Jonas.`
2. `Baue die Enthüllung am Ende mit verdeckter Bilanz, Fair-Vergleich und Profilen. Der Bildschirm muss am Beamer lesbar sein.`
3. `Überarbeite alle Pixel-Sprites: mehr Details, kleine Animationen (tippende Entwickler, Geld regnet, Lamba fährt vor).`
4. `Lass die Simulation 500 Runden je Strategie laufen und gleiche config.js an die Balancing-Ziele an.`
5. `Spiel das Spiel einmal komplett durch und liste alles auf, was für 12-Jährige unklar sein könnte. Dann korrigiere die Texte.`

Vor dem Testlauf mit Jugendlichen: `Erstelle einen einseitigen Feedbackbogen (PDF-tauglich, als HTML) für die Testgruppe und einen Moderationszettel für die Fachkraft.`

## 4. Tipps zu Kosten und Ablauf

- Neue Sitzung pro großem Schritt starten, das hält den Kontext klein und spart Token.
- Wenn etwas nicht gefällt, konkret sagen, was („Die Lootbox-Karte bringt zu wenig, verdopple den Whale-Faktor“), statt „mach besser“.
- Das Spiel öffnest du jederzeit per Doppelklick auf `index.html`.
