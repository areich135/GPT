# Journey: Startseite V2 → Kategorie Rundtöpfe V2 → VCG V13

Stand: 02.12.2026 · Ausgangsbasis: `e5e865b343e5f5d13680b43c82fbc7addd9d0d22`.

## Einstieg und Archiv

| Bereich | Aktueller Einstieg | Archiv des vorherigen Einstiegs |
|---|---|---|
| Startseite | `startseite/?version=v2` | `startseite/v1.html?version=v1` |
| Kategorie Rundtöpfe | `kategorie-rundtoepfe/?version=v2` | `kategorie-rundtoepfe/v1.html?version=v1` |
| VCG | `?version=v13` | `v12.html?version=v12` |

Die drei Archiv-HTML-Dateien entsprechen bytegleich den bisherigen Einstiegen. Gemeinsame Produktdaten, Basis-Styles und bisherige Runtime-Dateien sind unverändert. Neue Funktionen liegen in eigenen V2-/V13-Dateien; keine Änderungen an BP/ST/Zubehörfunktionen. Der geteilte Versionsumschalter ergänzt nur Versionen/Routen und übernimmt vorhandene Queryparameter sowie Anker.

## Verhalten

### Seriensuche

`home-v2.js` verwendet den vorhandenen Rundtopfkatalog und vorhandene Kategorie-/Dummyziele. Gruppen: Rundtöpfe, Vierkanttöpfe, Trays, Anzuchtpaletten, Ampeln/Schalen/Dekorgefäße, Zubehör. Das Eingabefeld filtert Gruppen- und Seriennamen. Groß-/Kleinschreibung, Diakritika, Leerzeichen und Bindestriche sind für den Vergleich unerheblich. „M-A-K“ findet MAK. Keine erfundenen neuen Produktdaten oder Serienziele.

Suchen wird erst nach Auswahl eines Treffers aktiv. Bearbeitung der Eingabe verwirft die alte Auswahl. Pfeiltasten bewegen die aktive Option, Enter wählt, Escape/Tab schließen; erst der Suchbutton bzw. erneutes Enter navigiert. Leere Ergebnisse werden angezeigt. Rundtopfserien öffnen Kategorie V2 mit `serie=…`.

### Kategorie V2

`category-v2.js/css` ergänzen das bisherige Raster. Die Ergebnisspalte bleibt ab 621 px sticky innerhalb des gemeinsamen Filter-/Ergebnisrasters. Bei hohen Ergebnissen ist der Sticky-Topwert so negativ, dass das Raster zuerst vollständig durchgescrollt werden kann, bevor sein unteres Ende mitläuft. Kurze Ergebnislisten bleiben bei 20 px sichtbar und überschreiten die Filterunterkante nicht. Ist das Raster höher als der Filter, bestimmt es selbst die Gesamthöhe. Ein ResizeObserver aktualisiert den Wert auch nach Filtern, Aufklappen, Nachladen und Formularänderungen. Mobil stehen Filter und Ergebnisse weiterhin untereinander.

Jede weiße Serienkarte besitzt eine eigene Detailverlinkung und zwei magentafarbene Buttons nebeneinander: „Muster anfordern“, „Angebot anfordern“. Kein verschachteltes Button-in-Link-Markup. `category-request.js` öffnet davor eine Demoanfrage mit vorhandener Artikel-/Farbauswahl und zwei Schritten. Die Auswahl ist auf die aktuell passenden Artikel/Varianten der Karte begrenzt. Mengen sind editierbar, beide Anfragearten kombinierbar, X/Abbrechen schließen. VCG-Detailverlinkung führt mit den bisherigen Filterparametern zu V13; andere Serien behalten ihre Originalverlinkungen.

### VCG V13

- `v13-selection.js` ersetzt für diesen Einstieg `v3.js`. Artikel-/Farbschlüssel bleiben `Artikelindex:Variantenindex`; identische Varianten werden nicht dupliziert.
- `v13-request.js` ersetzt `inline-request.js`. Kontakt-/Adressvalidierung, zweistufige Anfrage und Darstellung am Anfang der SKU-Spalte bleiben erhalten.
- `v13-journey.js/css` ergänzen große Merkliste und Sticky-Filter. Desktop/Tablet ab 701 px: ausgeklappter und kompakter Filter innerhalb des SKU-Bereichs. Kurze Filter stehen bei 20 px Abstand; hohe Filter haben ihre vollständige natürliche Höhe und scrollen mit der Seite, bis das untere Ende sichtbar ist. Danach greift ein entsprechend negativer Sticky-Offset. Kein eigener Scrollbereich, keine Höhenbegrenzung. Der Host ist mindestens so hoch wie der Filter, auch bei wenigen SKU-Treffern. Mobil: kompakte Leiste bei 12 px sticky, ausgeklappter Filter im bestehenden einspaltigen Raster oberhalb der Artikel.
- „Merkliste aufrufen“ öffnet eine große Karte am Formularplatz. Originalbilder, Artikelnamen/Farben, Entfernen und beschriftete Muster-/Angebotsaktionen ersetzen die unklaren kleinen Icons für diese Ansicht. Anfrage und große Merkliste sind gegenseitig exklusiv sichtbar. X/Abbrechen und in der Merkliste auch Escape schließen. Alle drei Footerbuttons sind einheitlich 38 px hoch, ohne oberen Außenabstand.
- Nur Merklisten-Schlüssel werden lokal gespeichert (`localStorage`, `teku-vcg-v13-favorites`). Wiederherstellung validiert die Schlüssel gegen die vorhandenen Produktdaten und verwendet deren Bilder/Texte. Kein Export, keine Kontaktdatenspeicherung, kein Backend. Storage-Fehler beeinträchtigen die Sitzungsliste nicht.
- Sichtbare Anfragen erhalten neue Artikel/Anfragearten unmittelbar über `teku:selection-change`. Mengen und Kontakte werden nicht neu aufgebaut; nur die Artikelliste wird aktualisiert. Ist Schritt 2 aktiv, wird Schritt 1 ohne Scrollsprung wieder editierbar, die Adresse bleibt erhalten.
- Arten werden je Variante geführt. Zwei Angebotsartikel und ein neuer Musterartikel bleiben genau so zugeordnet. Die passenden globalen Checkboxen werden aktiviert. Globale Checkboxen wenden ausdrücklich gewählte Änderungen auf alle Artikel an; Zeilen-Checkboxen erlauben abweichende Arten pro Artikel. Mindestens eine Art pro Artikel ist erforderlich.
- Checkout ergänzt bestehende Entwürfe. Der Abschluss zeigt die tatsächlichen Mengen und entfernt nur die abgeschlossenen Vormerkungen aus Muster/Angebot. Die Merkliste bleibt erhalten und lässt erneute Anfragen zu.

## Ausgeführte Prüfungen der Erstfassung

Im verbundenen Chromium-Browser mit lokaler statischer Vorschau:

- Suche „M-A-K“ → genau MAK; „Ampeln“ → passende Ampeloptionen; unbekannte Suche → keine Auswahl/Suchbutton deaktiviert. Auswahl per Enter und Suchbutton bis Kategorie V2/VCG V13.
- Kategorie-CTA: VCG 12 mit Circular ton/grau als Angebot ausgewählt, beide Formularschritte bis Dummy-Abschluss. VCL-Musteranfrage auch in der 390-px-Ansicht geöffnet.
- Kategorie mit einer Serie beim Scrollen: Ergebnisse bei `top:20px` sichtbar, während der Filter oben bereits aus dem Viewport lief. Die Begrenzung ist natives Sticky innerhalb des gemeinsamen Rasters.
- VCG: VCG 11/12 als Angebote, 2400/1000 Stück; nachträglich VCG 13 als Muster ergänzt, beide globalen Arten aktiv, bestehende Kontaktangabe/Mengen erhalten. In der Merkliste VCG 11 zusätzlich als Muster gewählt. Abschluss mit VCG 11 (2400 Angebot + 1 Muster), VCG 12 (1000 Angebot), VCG 13 (3 Muster); beide Vormerkungslisten danach leer, Merkliste erhalten, neue Musteranfrage erneut möglich.
- Ergänzung aus Schritt 2: Wechsel zu editierbarem Schritt 1, Firmenadresse erhalten. Musteranzahl 11 blockiert Weiter; X/erneuter Checkout erhalten korrigierte Mengen und Adresse.
- Merklistenartikel nach Reload wiederhergestellt, einschließlich ausgewähltem Herz. Große Ansicht mit klaren Statusbuttons und Originalbild visuell kontrolliert.
- VCG-Filter: in beiden Desktopzuständen sticky; am unteren SKU-Ende wurden identische Unterkanten von Filter und letztem Artikel gemessen. Keine Positionierung im Hero/Empfehlungsblock.
- Responsive Rendering in Iframes von 390/768/1440 px Breite: alle drei neuen Seiten ohne horizontalen Seitenüberlauf und ohne defekte geladene Bilder. VCG-Anfrage jeweils mit offenen/kompakten Filtern und neuen Artikeln geprüft, sichtbare Mengen-/Kontaktfelder innerhalb der Seitenbreite. Große Merkliste und Kategorieanfrage bei 390 px visuell kontrolliert. Dies ist eine Prüfung des responsiven Renderings, keine Touchgeräte-Emulation.
- Routing: `startseite/?version=v1`, Kategorie V1 samt `serie=VCG`, VCG V12 samt `#article-6`, BP V6 und Rückwechsel auf V13. Archivdateien behalten ihre bisherigen Laufzeitdateien.
- Keine prototypbezogenen JavaScript-/Warnmeldungen im geprüften Browserlauf; Browser-Erweiterungsmeldungen wurden getrennt betrachtet.
- `node --check` für alle sieben neuen/geänderten JS-Dateien und `git diff --check` bestanden. Archiv-HTMLs per Bytevergleich gegen den Ausgangscommit geprüft; neue lokale HTML-/CSS-/JS-Verweise auf Dateiexistenz geprüft. Keine Rechnerlogik geändert, deshalb keine erneuten Rechentests erforderlich.

Alle Anfragen bleiben Clickdummy-Simulationen ohne Versand. Die Merkliste ist auf VCG V13 im jeweiligen Browser begrenzt.

## Prüfung der Korrekturen am 02.12.2026

- Kategorie V2: alle 14 zunächst sichtbaren Musterbuttons tragen exakt „Muster anfordern“.
- VCG V13: ausgeklappter Filter im Chromium-Browser 1466 px hoch, `clientHeight == scrollHeight`, `max-height:none`, `overflow:visible`. Die untersten Gruppen einschließlich Volumen und Konizität sind vollständig im Dokument enthalten. Nach Seitenscrollen fluchten Filterunterkante und letzter SKU; kein eigener Filter-Scroller.
- Große Merkliste mit Muster- und Angebotsvormerkung: „Abbrechen“, „Musteranfrage öffnen“ und „Angebotsanfrage öffnen“ jeweils exakt 38 px hoch, oberer Außenabstand 0 px. Visuell kontrolliert.
- Syntaxprüfung der beiden geänderten JS-Dateien und Diff-Whitespace bestanden. Versionen bleiben Kategorie V2 und VCG V13; Archive und gemeinsame Basisdateien unverändert.
