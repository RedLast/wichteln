# Wichteln

Die Gäste öffnen ihre Losseite per QR-Code. Ein vollständiger Wisch nach rechts oder zehnmaliges Tippen auf das Geschenk zeigt die Nummer. Beim vorzeitigen Loslassen bleibt der durch Tippen erreichte Fortschritt erhalten. Auf der Tastatur öffnet die Eingabetaste das Los.

## Druckbögen

1. Öffne `public/generator.html` lokal oder starte die React-Anwendung für den direkten PDF-Export.
2. Prüfe Zieladresse, Gruppen und Nummernbereiche. Bestätige „QR-Codes erstellen“. Ohne Bestätigung entstehen keine neuen Druckbögen.
3. Speichere die zugehörige Kontrollliste und drucke in Originalgröße (100 %). Prüfe einen QR-Code auf dem Ausdruck.
4. „Neu mischen“ ändert nach Bestätigung die Reihenfolge innerhalb der Gruppen. Bei „Abbrechen“ bleibt die bisherige Auswahl erhalten. Layout und Geschenk-Etiketten lassen sich ohne Neumischen ändern.

Für Normalpapier eignet sich der 3×3-Bogen mit neun Losen. Für den PDF-Druck A4 und 100 % wählen. Beim direkten Browserdruck zusätzliche Browserränder sowie Kopf- und Fußzeilen ausschalten. Der Bogen enthält bereits Außenränder. Ein randloser Drucker und Hintergrundgrafiken sind für die QR-Karten nicht nötig. Bei Schwarz-Weiß-Druck kennzeichnet der Stern die rosa Gruppe und die Tanne die blaue. Vor dem Etikettendruck einen Bogen auf Normalpapier mit der Vorlage vergleichen.

Bei verfügbarem lokalem Speicher merkt sich der Browser die bestätigten Einstellungen und die Reihenfolge. Alte Installationen ohne gespeicherte Reihenfolge brauchen einmalig eine Bestätigung.

**Bereits gedruckte Lose bleiben gültig.** Gruppe und Nummer ergeben denselben vierstelligen Code. Die Prüfsumme fängt viele Tippfehler ab. Sie verhindert weder das Kopieren eines Links noch das erneute Öffnen eines Loses. Das Schaeffler-Logo, der Titel und der QR-Code stehen auf weißem Papier. Ein rosa Streifen mit Stern oder ein blauer Streifen mit Tanne kennzeichnet die Gruppe. Die gleichen Symbole erscheinen auf der Gastseite. Die Gruppennamen bleiben für Screenreader, in der Organisation, auf den Geschenk-Etiketten und in der Kontrollliste erhalten.

## Entwicklung

Mit `bun install --frozen-lockfile` die Abhängigkeiten installieren. Die Skripte verwenden Node.js.

- `npm run dev` startet die lokale Vorschau.
- `npm run pages` erzeugt `docs/index.html` und `public/generator.html`. Änderungen an den generierten Dateien gehen beim nächsten Lauf verloren.
- `npm run build` erzeugt beide HTML-Dateien und baut die React-Anwendung.
- `npm run lint` und `npm test` prüfen die Typen, die Loslogik und die Übereinstimmung der HTML-Dateien mit dem Quellcode.

Die Vorschau und die Gastseite verwenden dieselben Komponenten, Stile und Ereignisse aus `src/components/TicketRevealView.tsx` und `src/guest/`. Die eigenständige Gastseite enthält das Markup, das Skript und beide Schriften. Die SVG-Flächen des Geschenks drehen sich mit dem Regler. Die Polarlichter werden beim Laden gezeichnet. Lichtspuren und Feuerwerk laufen auf einem separaten Canvas. In der Christbaumkugel zeichnen Funken die tatsächliche Losnummer nach. Die Ziffern sind Vektorpfade und bleiben auch ohne Canvas lesbar. Ein Tipp auf die Kugel oder ein kurzes Ziehen lässt sie schwingen. Dabei bleibt die Nummer unverändert. Bei reduzierter Bewegung erscheint die Nummer direkt. Die Seite läuft ohne Serverlogik, Vibrationsfunktion und Bewegungssensoren. Für GitHub Pages ist nur der Ordner `docs/` vorgesehen.

## Kurztest vor der Feier

- Öffne `docs/index.html?l=imnh` (Damen, 7) und `docs/index.html?l=dkq4` (Herren, 14) über einen lokalen Webserver. Ein ungültiger Code wie `zzzz` darf keine Nummer anzeigen.
- Tippe neunmal, ziehe den Regler zurück und lasse los. Der zehnte Tipp öffnet das Los. „Los wieder verdecken“ setzt den Fortschritt zurück.
- Prüfe am Handy nach einem frischen Scan, dass vorzeitiges Loslassen das Los verdeckt lässt und ein vollständiger Wisch es öffnet.
- Vergleiche die CSV vor und nach einem abgebrochenen Neumischen. Sie muss bei unveränderten Druckeinstellungen identisch bleiben.
