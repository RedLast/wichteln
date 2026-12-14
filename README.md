# Wichteln

Die Gäste öffnen ihre Losseite per QR-Code. Ein vollständiger Wisch nach rechts oder zehnmaliges Tippen auf das Geschenk zeigt die Nummer. Beim vorzeitigen Loslassen bleibt der durch Tippen erreichte Fortschritt erhalten. Auf der Tastatur öffnet die Eingabetaste das Los.

## Druckbögen

1. Öffne `public/generator.html` lokal oder starte die React-Anwendung für den direkten PDF-Export.
2. Prüfe Zieladresse, Gruppen und Nummernbereiche. Bestätige „QR-Codes erstellen“. Ohne Bestätigung entstehen keine neuen Druckbögen.
3. Speichere die zugehörige Kontrollliste und drucke in Originalgröße (100 %). Prüfe einen QR-Code auf dem Ausdruck.
4. „Neu mischen“ ändert nach Bestätigung die Reihenfolge innerhalb der Gruppen. Bei „Abbrechen“ bleibt die bisherige Auswahl erhalten. Layout und Geschenk-Etiketten lassen sich ohne Neumischen ändern.

Bei verfügbarem lokalem Speicher merkt sich der Browser die bestätigten Einstellungen und die Reihenfolge. Alte Installationen ohne gespeicherte Reihenfolge brauchen einmalig eine Bestätigung.

**Bereits gedruckte Lose bleiben gültig.** Gruppe und Nummer ergeben denselben vierstelligen Code. Die Prüfsumme fängt viele Tippfehler ab. Sie verhindert weder das Kopieren eines Links noch das erneute Öffnen eines Loses. Die Gruppenbezeichnungen auf der Gastseite sind „Damen“ und „Herren“. Individuelle Beschriftungen gelten für die Druckbögen und die Kontrollliste.

## Entwicklung

Mit `bun install --frozen-lockfile` die Abhängigkeiten installieren. Die Skripte verwenden Node.js.

- `npm run dev` startet die lokale Vorschau.
- `npm run pages` erzeugt `docs/index.html` und `public/generator.html`. Änderungen an den generierten Dateien gehen beim nächsten Lauf verloren.
- `npm run build` erzeugt beide HTML-Dateien und baut die React-Anwendung.
- `npm run lint` und `npm test` prüfen die Typen, die Loslogik und die Übereinstimmung der HTML-Dateien mit dem Quellcode.

Die Vorschau und die Gastseite verwenden dieselben Komponenten, Stile und Ereignisse aus `src/components/TicketRevealView.tsx` und `src/guest/`. Die eigenständige Gastseite enthält das Markup, das Skript und die Schrift. Für GitHub Pages ist nur der Ordner `docs/` vorgesehen.

## Kurztest vor der Feier

- Öffne `docs/index.html?l=imnh` (Damen, 7) und `docs/index.html?l=dkq4` (Herren, 14) über einen lokalen Webserver. Ein ungültiger Code wie `zzzz` darf keine Nummer anzeigen.
- Tippe neunmal, ziehe den Regler zurück und lasse los. Der zehnte Tipp öffnet das Los. „Los wieder verdecken“ setzt den Fortschritt zurück.
- Prüfe am Handy nach einem frischen Scan den ersten Wisch und danach die einzelnen Tipps. Android kann die Vibration bis zum ersten Loslassen blockieren. Auf dem iPhone entscheidet WebKit über den Impuls des nativen Schalters. Das Los öffnet sich auch ohne Vibration.
- Vergleiche die CSV vor und nach einem abgebrochenen Neumischen. Sie muss bei unveränderten Druckeinstellungen identisch bleiben.
