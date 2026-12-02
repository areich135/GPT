# TEKU Produktseiten – Clickdummys

Die Kopfzeile führt zur Startseite, zu acht Produktdetail-Entwürfen und zur Kategorie Rundtöpfe.

- **Startseite:** V2 mit durchsuchbarem Kategorien-/Serien-Dropdown.
- **Kategorie Rundtöpfe:** V2 mit mitlaufenden Ergebnissen und direkten Muster-/Angebotsbuttons in den Serienkarten. V1 bleibt erreichbar.
- **Rundtöpfe / VCG:** V13 mit SKU-begrenztem Sticky-Filter, großer Merkliste und live ergänzter Anfrage; V1–V12 bleiben über den Versionsumschalter erreichbar.
- **Anzuchtpaletten / BP:** V6 mit 20 Artikeln, eigenem Rechteckrechner und animiertem Ausrichtungswechsel; V1–V5 bleiben erreichbar. Plug-, Tray- und Zellmaße sind separat benannt.
- **Trays / ST:** V1 mit 30 Transport- und Kulturtrays, eigenen Filtern, CC-Lagen-Werten und passenden Töpfen.

- **Ampeln / MAO:** V2 mit 5 Artikeln, 38 Varianten und Zubehörauswahl im Dialog. V1 bleibt über den Versionsumschalter erreichbar.
- **Untersetzer / MUK:** V1 mit 2 Artikeln, 4 Varianten und katalogbelegten MAK-Zuordnungen.
- **Hänger / MHB, MHI, A:** V1 mit 4 Artikeln, 34 Varianten und Erklärung des Haken-Durchmessers.
- **Stockhalter / SH:** V1 mit SH 17 und SH 19, Verpackungsdaten und je sechs Rundtopfkacheln.
- **Stützgitter / STG:** V1 mit 9 Artikeln, Durchmesser und Höhe, Verpackungsdaten und passenden Rundtöpfen.

Die aktuellen Produktdetail-Entwürfe enthalten die rechten Listen für Muster, Angebote und Merkliste. Anfragen werden nur simuliert. Der VCG-Stellflächenrechner berechnet die Stückzahl für Viereck- und Dreieckverband mit dem hinterlegten Durchmesser des gewählten VCG-Artikels.

- [Startseite V2 öffnen](https://areich135.github.io/GPT/startseite/?version=v2)
- [Kategorie Rundtöpfe V2 öffnen](https://areich135.github.io/GPT/kategorie-rundtoepfe/?version=v2)
- [Rundtöpfe V13 öffnen](https://areich135.github.io/GPT/?version=v13)
- [Anzuchtpaletten BP V6 öffnen](https://areich135.github.io/GPT/bp/?version=v6)
- [Trays ST V1 öffnen](https://areich135.github.io/GPT/st/?version=v1)
- [ST-Quellen und Datenzuordnung](st/SOURCE.md)
- [Quellen, Datenzuordnung und tatsächliche Prüfungen](docs/sources-2026-10-22.md)

- [Ampeln MAO V2 öffnen](https://areich135.github.io/GPT/mao/?version=v2#article-3)
- [Ampeln MAO V1 öffnen](https://areich135.github.io/GPT/mao/v1.html?version=v1)
- [Untersetzer MUK V1 öffnen](https://areich135.github.io/GPT/muk/?version=v1)
- [Hänger V1 öffnen](https://areich135.github.io/GPT/mhb/?version=v1)
- [Stockhalter SH V1 öffnen](https://areich135.github.io/GPT/sh/?version=v1)
- [Stützgitter STG V1 öffnen](https://areich135.github.io/GPT/stg/?version=v1)
- [Neue Serien: Quellen und Kompatibilitäten](accessories/SOURCE.md)

## Changelog

### 02.12.2026 · Korrekturen in Kategorie V2 und VCG V13

- Kategoriekacheln: „Muster anfordern“ ohne „Jetzt“.
- VCG-Filter: volle natürliche Höhe ohne eigenen Scrollbalken oder abgeschnittene Gruppen. Lange Filter scrollen mit der Seite bis zum unteren Ende und laufen danach innerhalb des SKU-Bereichs mit. Bei kurzen SKU-Listen darf der vollständig geöffnete Filter darunter hinausreichen.
- Große Merkliste: „Abbrechen“, „Musteranfrage öffnen“ und „Angebotsanfrage öffnen“ sind einheitlich 38 px hoch; der bisherige obere Abstand von „Abbrechen“ entfällt.
- Die aktuellen Versionen V2/V13 wurden aktualisiert; keine neue Version.

### 02.12.2026 · Journey: Startseite V2, Kategorie V2 und VCG V13

- Seriensuche: alle sechs Hauptkategorien, vorhandene Rundtopfserien und die weiteren Dummy-Produktbereiche ergänzt. Direkt im Feld nach Kategorie oder Serie suchen; „M-A-K“ findet MAK. Leere Treffer, Tastaturwahl und getrennte Auswahl-/Suchaktion unterstützt.
- Kategorie V2: kurze Trefferlisten laufen bis zum Filterende mit; lange Raster dürfen den Filter überragen. Jede Serienkarte erhält nebeneinander magentafarbene Muster-/Angebotsbuttons mit einer Inline-Demoanfrage und Auswahl eines vorhandenen Artikels/Farbtons.
- VCG V13: linker Filter ausgeklappt und kompakt auf Desktop/Tablet bis zum letzten SKU sticky, ohne internen Scrollbereich; lange Filter werden vollständig nach unten dargestellt. Mobil bleibt der aufgeklappte Filter oberhalb der Artikel; die kompakte Leiste läuft innerhalb der SKU-Liste mit.
- „Merkliste aufrufen“ öffnet eine große Ansicht am Formularplatz, mit Produktbildern, Farbnamen, eindeutigen Muster-/Angebotsaktionen, X und Abbrechen. V13 merkt die Artikel-/Farbschlüssel lokal im Browser, ohne JSON-Download.
- Geöffnete Anfragen übernehmen neue Artikel und Anfragearten automatisch. Mengen und Kontakt-/Adressentwürfe bleiben erhalten; Anfrageart und Mengen werden je Artikel geführt. Nach dem Dummy-Abschluss werden nur die abgeschlossenen Muster-/Angebotsvormerkungen freigegeben; Merklistenartikel bleiben erneut anfragbar.
- Startseite V1, Kategorie V1 und VCG V12 als unveränderte HTML-Einstiege erhalten; neue Funktionen liegen in eigenen V2-/V13-Dateien. Der Versionswechsel erhält Queryparameter und Artikelanker.
- Browserprüfung: Journey bis zum kombinierten Abschluss und erneuter Anfrage, Artikelergänzung in Schritt 2, Mengenvalidierung, Merkliste nach Reload, SKU-/Filter-Scrollgrenzen sowie Archivrouting. Responsive Renderprüfung bei 390/768/1440 px in Iframes; keine horizontalen Überläufe oder defekten Bilder in den geprüften Ansichten. Syntax und Diff geprüft. Details: [Journey V2/V13](docs/journey-v2-v13.md).

### 01.12.2026 · PDP-Fluchten, Proportionen und Downloadtitel korrigiert

- Alle acht aktuellen PDPs: Marketingkarte und Galerie nutzen wieder das Raster der Filter-/SKU-Ebene. Links bündig mit dem Filter, rechts bündig mit dem SKU-Rand bei eingeklapptem Filter. Der Serienkopf bleibt beim Öffnen des Filters an seiner Position; die rechten Listen wechseln wie bisher auf die schmale Leiste.
- Karten, Titelgröße und Abstand entsprechen wieder den Proportionen der gelieferten Vorlage. Beide weißen Karten sind gleich groß, gemessenes Seitenverhältnis 637:560 (≈ 1,1375:1) aus der zuletzt markierten Vorlage. Die türkise Miniaturauswahl ist rechteckig im ebenfalls gemessenen Verhältnis 180:110 (≈ 1,6364:1).
- Downloadtitel wie „TEKU Onlinekatalog 2026 deutsch“ kräftiger und lesbarer: Aeonik Bold, responsiv 20–28 px. Downloads im selben Außenraster; Empfehlungen weiterhin an der SKU-Spalte ausgerichtet.
- Prüfung in Chromium: alle acht PDPs bei elf Breiten von 320 bis 1920 px, jeweils offener/kompakter Filter; Fluchten, beide Seitenverhältnisse, Downloadtypografie und kein horizontaler Seitenüberlauf. Miniaturwechsel, aktiver Rahmen nach Tab-/Filter-/Breitenwechsel, Bilddialog und automatisches Filtereinklappen geprüft; keine JavaScript-/Assetfehler. Bei 320 px bleiben längere Marketingtexte innerhalb der festen Kartenhöhe scrollbar.

### 01.12.2026 · Serienansichten, Vorteile und Downloads

- Alle acht aktuellen Produktdetailseiten richten den Marketingtext oben aus. Die erste Produktansicht ragt über die weiße Karte. Weitere Ansichten wechseln innerhalb der Karte, das große Bild öffnet die Vergrößerung.
- VCG und ST verwenden die Serienbilder der Live-Seiten. VCG zeigt die Originalillustrationen zu den Vorteilen. Die Vorteilskacheln stehen zentriert mit höchstens zwei Kacheln je Reihe.
- Downloads und der vorhandene Empfehlungsbereich nutzen dieselben Außenkanten wie die beiden Serienkarten.

### 01.12.2026 · Startseite V1 und quadratische Serienköpfe

- [Startseite V1](https://areich135.github.io/GPT/startseite/?version=v1) ergänzt die Journey mit Gretas Hero, sechs Kategorieeinstiegen und gruppierter Seriensuche. „Rundtöpfe“ zeigt die gesamte Kategorie. „VCG“ plus „Suchen“ öffnet dieselbe Kategorie mit der abwählbaren Serienauswahl.
- Filter aus der Kategorie werden beim Wechsel zu VCG V12 wie bisher auf Artikelebene übernommen. Die weiteren Kategorie-Kacheln führen zu den offiziellen TEKU-Kategorien.
- Beide weißen Serienkarten sind auf allen acht aktuellen Detailseiten gleich groß und quadratisch. Der Marketingtext läuft in kleinerer Schrift, VCG ist zusätzlich gekürzt. Bei schmaler Ansicht stehen die Karten untereinander.
- In Chromium geprüft: beide Kategorieeinstiege, Tastaturbedienung der Seriensuche und Filterübergabe bis VCG 12. Die Serienkarten wurden auf allen acht Detailseiten bei neun Breiten von 320 bis 1920 px vermessen und auf Textüberlauf geprüft.

### 01.12.2026 · Kategorie V1 nach Greta und Übergang zu VCG

- 100-%-Vorlagen für Schrift, Foto- und Icon-Größen, Filter und Kartenabstände umgesetzt. Aktive Nachhaltigkeits- und Verfahrensfilter zeigen ein grünes Quadrat. Circular360, Baseline und Recyclable erhalten verankerte Tooltips. Die aktiven Maßfilter sind grün gefüllt.
- Die VCG-Karte übergibt Farbe, Nachhaltigkeit, Verfahren, Durchmesser, Volumen, Konizität und Maßeinheit an VCG V12. Der kompakte Filter markiert die Auswahl. Die SKU-Liste zeigt die passenden Artikel.
- VCG zeigt im Technikbereich eine Bildkomposition mit Multilochprofilboden IV. Produkt, Boden und Rand bleiben im Bilddialog erreichbar. VCG, ST und BP verwenden abgestimmte Maß- und Verpackungszeilen. Verpackungsdaten bestehen aus ausgeschriebenen Zeilen.
- Acht aktuelle Produktseiten zeigen feste Marketingtexte und feste Serienbilder. Die Produktbilder im technischen Dialog gehören weiterhin zum ausgewählten Artikel. [Quellen der Serienbeschreibungen](docs/PROJECT_HANDOVER.md#94-serienköpfe-und-marketingquellen).
- In Chromium geprüft: Kategorie bei 390, 768, 1440 und 1949 px, Filterübergabe und Serienköpfe aller acht Detailseiten. Bilddialoge, Maßeinheiten und Verpackungsreiter von VCG, ST und BP geprüft.

### 01.12.2026 · Kategorie Rundtöpfe V1

- Neuer GitHub-Pages-Reiter „Kategorie Rundtöpfe“. Gretas XD-Zeichenfläche liefert die Reihenfolge der Filter, das Kartenraster und die grüne Beratungskarte. „Rundtöpfe“ ist in der Kategorie-Navigation weiß gefüllt.
- 19 Serien aus der Vorlage mit Filtern für Farbe, Nachhaltigkeitskategorie, Produktionsverfahren, Durchmesser, Volumen und Konizität. Der cm/inch-Schalter rechnet die Anzeige um. Farbtreffer zeigen das belegte Originalfoto der Variante, soweit verfügbar.
- VCG öffnet den bestehenden V12-Entwurf. Weitere Serien und die übrigen Kategorien verlinken auf die TEKU-Website. [Quellen und Datenlücken](kategorie-rundtoepfe/SOURCE.md).
- In Chromium bei 390, 768 und 1440 px geprüft. Filterkombinationen, Bildwechsel, Einheiten, Zurücksetzen, Tastaturbedienung, Nachladen und Versionsnavigation getestet.

### 30.11.2026 · Ampeln V2 mit Zubehörauswahl

- Bei MAO 25 und MAO 27 öffnet „Passendes Zubehör“ einen Dialog mit MHI 38 und MHI 45. Die Ampelfarbe bestimmt die Vorauswahl. Modell oder Farbe wechseln, Originalbild, Maße und Bestellnummer prüfen und die gewünschte Kombination direkt auf die Muster-/Angebotsliste oder Merkliste setzen.
- MAO 25 zeigt MUK 25 als optionalen, gekennzeichneten Demo-Untersetzer. Die Passung zu MAO 25 ist offen. Die Ampel lässt sich gemeinsam mit dem gewählten Zubehör vormerken.
- Ampeln V1 bleibt als eigener Entwurf erreichbar. Die übrigen Produktbereiche behalten ihre Versionen und Ansichten.
- Prüfung in Chromium bei 390, 768 und 1440 px. Farb- und Modellwechsel, Übernahme ohne Duplikate, alle drei Listen, Mengenfelder je Artikel, Dialogbedienung und Versionswechsel geprüft.

### 26.11.2026 · Stockhalter und Stützgitter V1

- SH und STG ergänzen die Bereichsauswahl. Beide verwenden das Zubehörlayout, Variantenkarten, ein Rundtopf-Karussell und zeilenweise Verpackungsdaten. Varianten und Rundtöpfe sind durch die einfarbigen TEKU-Piktogramme gekennzeichnet.
- SH 17 und SH 19 zeigen je sechs Topfkacheln. Bei SH 17 sind fünf im Katalog belegt. MCI 17 ergänzt als gekennzeichnete Demo-Zuordnung die Liste. STG übernimmt neun Artikel samt Originalbildern, 44 Topfzuordnungen, Durchmesser und Höhe in cm/inch und Recyclable moosgrün von der deutschen Produktseite.

### 24.11.2026 · Vertriebsreihenfolge und Artikelauswahl bei ST und BP

- ST und BP übernehmen die empfohlenen Positionen aus der Vertriebsumfrage für die Filtergruppen und den Reiter „Maße“. Die Maßeinheit bleibt über den Filtergruppen erreichbar. Die cm/inch-Anzeige ordnet die Werte über ihre Datenfelder zu.
- Der Stellflächenrechner startet mit dem angeklickten ST- oder BP-Artikel und zeigt „Gewählter Artikel“. „Weitere Varianten“ enthält alle Artikel des jeweiligen Sortiments. Länge und Breite sind fest mit dem gewählten Artikel verknüpft. Beim Wechsel wird auch die Anzahl Töpfe beziehungsweise Pflanzen je Artikel vorbelegt, während Stellfläche und Abstand erhalten bleiben.

### 24.11.2026 · Kompakte Zubehörkarten und Artikelauswahl im Stellflächenrechner

- Hänger, Untersetzer und Ampeln: Auswahlmarkierung, Bild, Bestellnummer, Herz und Siegel liegen innerhalb responsiver Variantenkarten.
- Passende Produkte heißen „Passende Ampeln“, „Passende Untersetzer“ und „Passende Hänger“. Einzelkarten und Gruppen bis drei Produkte stehen mittig und erhalten kompakte Anfragebuttons in Kartenbreite. Die untere Produktbereichs-Linkleiste entfällt.
- VCG V12: Der Stellflächenrechner zeigt „Gewählter Artikel“ und startet mit dem angeklickten Artikel. „Weitere Varianten“ öffnet eine Auswahl aller 14 VCG-Artikel. Der Durchmesser kommt aus dem gewählten Artikel, vorerst mit den bisherigen Katalogwerten.

### 20.11.2026 · Einheitliche SKU-Maße, Filter-Icons und kurze Listen

- Maßband-Symbol in allen sechs aktuellen Bereichen als echtes Bild eingebunden. Fehlerhafte relative URL-Auflösung aus CSS-Variablen unter `/GPT/bp/`, `/st/`, `/mao/`, `/muk/` und `/mhb/` beseitigt; das Icon bleibt bei Einheitenwechsel und Filter-Neuaufbau erhalten.
- Gretas einfarbiger Farbfächer ersetzt auf den aktuellen Seiten den bunten Fächer. Originalgeometrie und Kreisrahmen bleiben erhalten; historische Seiten behalten ihr bisheriges Asset.
- MAO/MUK/Hänger: SKU-Zeilen an VCG ausgerichtet – größere Produktansichten, Titel über den Maßen, Piktogramme über Wert und separater Einheit. Hänger nutzen zwei statt drei Maßspalten. Haken-Hilfe bleibt erreichbar, Maßeinheiten und Anfrageentwürfe bleiben erhalten. Größere Hero-/Vorschaubilder ohne Veränderung der Originalfotos.
- Kurze sichtbare SKU-Listen dürfen von den rechten Angebots-, Muster-, Merklisten- und Kontaktkarten nach unten überragt werden. In diesem Zustand normaler Dokumentfluss ohne inneren Scrollbalken. Längere SKU-Listen behalten ihre Begrenzung und das bisherige Sticky-Verhalten. Größen-/Filter-/Listenänderungen werden neu vermessen.
- Aktuelle Versionsnummern und Produktdaten unverändert; betroffene Skript-/CSS-Cacheparameter aktualisiert.
- Prüfung: DOM-Funktionsprüfungen aller sechs Bereiche bestanden. Live-Browser: Maßband nach cm/inch und Filter-Neuaufbau in allen Bereichen sichtbar; einfarbiger Fächer; MAO/MUK/Hänger bei 1363 px und bei Browserzoom mit ca. 909/454/340 CSS-Pixeln kontrolliert. Keine horizontal überlaufende Seite bei den geprüften neuen SKU-Ansichten. MUK-Seitenleiste vollständig ohne inneren Scrollbalken; Ausnahme auch bei einem gefilterten MAO-Artikel sowie Rückkehr zur normalen Begrenzung nach Detailöffnung geprüft. Die zusätzlichen Breiten wurden durch Browserzoom, nicht durch eine Geräteemulation erzeugt.

### 19.11.2026 · Drei neue Kategorien V1 und einheitliche technische Bilddialoge

- Ampeln MAO, Untersetzer MUK und Hänger MHB/MHI/A als V1 in der oberen Bereichsauswahl. Originalartikel, Farbvarianten mit Bestellnummern/Zertifikaten, Maß-/Farb-/Nachhaltigkeitsfilter, cm/inch, technische Daten, Verpackungszeilen und bestehende Listen-/Anfragefunktionen integriert. Haken-Durchmesser mit Original-Icon und Infohilfe; MAO/MUK mit Rundrechner.
- Artikelbezogenes Cross-Selling aus dem TEKU-Katalog; lokale Zubehörartikel lassen sich direkt zu Mustern oder Angeboten hinzufügen. MHI 38/45 passen laut Quelle zu MAO 25/27. MUK ist nur MAK zugeordnet: MAO-Untersetzerbereich nennt diese Lücke, statt eine Passung zu erfinden. Hänger/Untersetzer über gemeinsame MAK-Zuordnungen verknüpft, stets mit benannter Ampel.
- VCG: Topf, Rand- und Bodenkreis bilden eine einzige aus Originalfotos zusammengesetzte PNG. Ganze Bildfläche öffnet die Produktansicht; nummerierte Bildunterschriften führen direkt zu Rand/Boden. Der Dialog erklärt Kronenrand und Multilochprofilboden IV kurz. Blaue Pfeile entsprechen den übrigen Galerien.
- BP/ST: identischer Bilddialog mit wechselbaren Ansichten; technische Bodenansicht als Kreis. ST behält mangels artikelgenauem Foto die ausdrücklich gekennzeichnete originale Serienillustration. Maßband-Icon bleibt auch nach Filter-Neuaufbau sichtbar. Verpackungstabellen folgen dem Zeilenmuster der Rundtöpfe.
- Quellen, Konflikte und Datenlücken in `accessories/SOURCE.md`, bereinigte Produktextrakte und 65 lokale Originalassets mit Manifest. Aktuelle VCG-/BP-/ST-Versionen und historische Dateien bleiben erhalten.
- Prüfung: Syntax, lokale Asset-/Verlinkungsprüfung und DOM-Interaktionen aller sechs Bereiche einschließlich Einheiten, Verpackung, Bilddialogen, Varianten, Listen und Anfrageentwurf. VCG-Kompositionsbild separat kontrolliert. Lokaler visueller Chromium-Start durch Laufzeitumgebung blockiert; gerenderte Responsive-Prüfung deshalb offen.

### 17.11.2026 · Gestaltung nach Greta-Vorlage für VCG V12, BP V6 und ST V1

- Beide SKU-Anfragebuttons gleichwertig magenta/weiß; Aufklapppfeile rechts neben dem Text, schlichte blaue Galerie-Pfeile, überarbeiteter cm/inch-Schalter und Lineal-Icon.
- Anfrageformular in beiden Schritten nach Screenshot: grüne Auswahl, dezente Artikelzeilen, abgerundete Eingaben, kompakte Schließen-Schaltfläche und gleiche Farben. Bestehende Validierung, eigene Mengen, Entwurf und Fortschritt bleiben erhalten.
- Dunkelblaue runde Listenicons, magentafarbene Artikelzähler; bereits als Muster/Angebot gespeicherte Varianten zeigen grün/weiße Aktionsicons auf der Merkliste. Hinzufügen und Entfernen synchronisiert alle Anzeigen.
- „weitere Artikel“ mit weißem Text und Pfeil: VCG klappt die zusätzlichen Artikel auf; BP/ST zeigen jeweils acht weitere Treffer. Sticky-Grenze berücksichtigt nur sichtbare Artikel.
- BP: vorhandene artikelbezogene Bodenfotos auch im Hero-Karussell. BP/ST unterstützen zusätzliche, ausdrücklich je Artikel zugeordnete Detailbilder (`detailImages`).
- ST: vorhandene originale Bodenillustration sowie bei ST 2840 / ST 3156 die Etikettenschlitz-Illustration in Galerie und technischen Details; bewusst als **Serienillustration** gekennzeichnet. Artikelgenaue ST-Boden-/Etikettenschlitzfotos fehlen weiterhin. Sternchen „Mit Etikettenschlitz“ nur an diesen beiden öffentlich belegten Reihen; endgültige Artikelzuordnung durch TEKU/PIM abzustimmen.
- Rundtöpfe: VCG 12 D mit „PATENT PENDING“ und „D: Niedrige Ausführung“ nach Nutzer-Screenshot. Magentafarbene Neuheiten-Markierung am Multilochprofilboden IV von VCG 11 als explizites Designbeispiel, mit Erklärung beim Anklicken. Kronenrand bleibt ohne Neuheiten-Markierung. Keine pauschale Neuheitenbehauptung; TEKU-Freigabe offen. Kurzer Impuls nur bei Hover, reduzierte Bewegung berücksichtigt.
- Prüfung: JS-Syntax, `git diff --check`, DOM-Interaktionen aller drei Bereiche (Listen, Mengen, beide Formularschritte, Datenerhalt/Fortschritt, Einheiten, Galerien, Detailzoom, weitere Artikel). Lokale visuelle Browserprüfung durch die Umgebung blockiert; keine Aussage über geprüfte Pixelgleichheit oder responsive Abstände.


### 13.11.2026 · cm/inch bei BP und ST, kompakte Mengenzeilen

- Anzuchtpaletten BP V6 und Trays ST V1 erhalten denselben 110,5 × 25,5 px großen cm/inch-Schalter wie Rundtöpfe. Kurzmaße, Maßtabellen, Maßfilter und ausgewählte Hero-Infos stellen um; BP-Zellvolumen wechselt von ml zu in³. Filter bleiben auf den Originalwerten, Rechner und Stückzahlen unverändert.
- Rundtöpfe V12, BP V6 und ST V1: kompakte Anfragezeilen mit Artikel links und Mengen rechts auf Desktop. Muster- und Angebotsmenge bleiben auch auf Mobilgeräten nebeneinander mit umbrechenden Beschriftungen und bündigen Eingaben.
- Aktuelle Versionsnummern und Archive unverändert; übrige Produktdaten und Funktionen erhalten.

### 13.11.2026 · Artikelbezogene Anfragen und Trays ST V1

- Rundtöpfe V12 und Anzuchtpaletten BP V6: Anfrageformular beginnt mit Muster-/Angebotsauswahl und kompakten Artikelzeilen ohne Fotos. Jede gespeicherte Artikel-/Farbvariante hat eigene Muster- und Angebotsmengen; nur gewählte Anfragearten aktivieren die jeweiligen Felder. Kontaktdaten folgen darunter.
- BP verwendet jetzt ebenfalls das zweistufige Formular ganz oben vor allen SKU-Zeilen, mit laufendem Fortschritt, erhaltenem Entwurf und Abschlussübersicht je Artikel.
- Kategorie „Trays / Anzuchtpaletten“ getrennt in „Anzuchtpaletten“ und „Trays“. ST V1 ergänzt 30 Originalartikel, 30 Farbvarianten/Bestellnummern, 372 Zuordnungen passender Töpfe und 69 lokale Originalassets einschließlich Piktogrammen, Zertifikaten und Vorteilsbildern.
- ST bietet Filter für Farbe, Nachhaltigkeitskategorie, Außenmaße, Töpfe pro Tray und CC-Lage; ausgeschriebene Verpackungsdaten, Rechteckrechner mit Topfzahl und passende Töpfe mit seitlichen blauen Pfeilen, maximal fünf Kacheln und einem Produktschritt je Klick.
- Originalquelle vom 13.11.2026 dokumentiert; fehlende CC-Topfzahlen bei zwei ST-Artikeln bleiben „Keine Angabe“. Archive unverändert, aktuelle VCG-/BP-Versionsnummern beibehalten.

### 12.11.2026 · V12: Anfrage an erster Position und Mengen in Schritt 1

- Rundtopf-Anfrage steht wieder als erster Bereich der SKU-Spalte, vor sämtlichen Produktzeilen – unabhängig davon, welche Artikel und Farben angefragt werden. Filter und rechte Listen bleiben an ihrer bisherigen Position. Die ausgewählten Produkte bleiben im Formular sichtbar.
- Musteranzahl und gewünschte Angebotsstückzahl zu den Anfragearten in Schritt 1 verschoben. Nur ausgewählte Mengen sind aktiv und erforderlich; Prüfung und Fortschritt berücksichtigen die Mengen bereits dort.
- Formular bleibt bei Produkt-/Filteränderungen, Detailwechseln und erneutem Öffnen mit seinen Eingaben erhalten. BP V6 bleibt unverändert.

### 10.11.2026 · V12: cm-Anzeige und sichtbarer Produktbezug

- Maßeinheiten-Schalter auf cm ↔ inch umgestellt. Metrische Längen in Kurzmaßen, Maßtabellen, Produktinfo und Durchmesserfilter stehen wieder in cm; Größe des Schalters bleibt unverändert. Volumen bleibt l bzw. in³.
- Anfrageformular öffnet direkt unter der ersten angefragten SKU. Produktzeile bleibt darüber sichtbar; weißer Pfeil mittig unter der Gruppe aus Muster-/Angebotsbutton, auch beim Einstieg aus der rechten Liste.
- Ausgewählte Artikel mit Originalbild, Produktname und gespeicherter Farbe stehen dauerhaft sichtbar im Formular statt in einer kleinen Aufklappzeile. Mehrere Artikel/Farben bleiben vollständig erkennbar.
- Eingaben, Schritt und Fortschritt bleiben beim Neuaufbau der Produktliste erhalten. Andere Details desselben Artikels blenden die Anfrage mit Datenerhalt aus. Für herausgefilterte Anfragen bleibt ein Produktkopf sichtbar; die Filterwahl wird nicht zurückgesetzt.
- V12 aktualisiert; BP V6 und archivierte Entwürfe behalten ihr bisheriges Verhalten.

### 10.11.2026 · Rundtöpfe V12: Anfrage direkt in der Seite

- mm-/inch-Schalter in Breite und Höhe um 15 % verkleinert. Volumeneinheit in³ (Kubikzoll) und Faktor 0,016387064 l je in³ anhand NIST Handbook 44, Appendix C geprüft; Umrechnung unverändert.
- Zweistufiges Anfrageformular als weißer Bereich vor den SKU-Zeilen, in derselben Spalte. Filter und rechte Listen behalten ihre Platzierung. Klicks außerhalb und Escape schließen das Formular nicht.
- Muster-/Angebotsauswahl in Schritt 1 verschoben. Gültige Pflichtfelder erhöhen den Fortschritt laufend von 0 auf 50 % bzw. von 50 auf 100 %; vorbelegte Werte erzeugen keinen anfänglichen Fortschritt.
- X und Abbrechen blenden die Anfrage aus; erneutes Öffnen erhält Schritt und Eingaben bis zum Neuladen. Filter-/Listenaktionen entfernen den Entwurf nicht. Abschluss bleibt eine Simulation direkt in der Seite.
- V11 mit eigenständigen Laufzeitdateien und Assets archiviert. BP V6 behält das bisherige Modal und Formularverhalten.

### 10.11.2026 · Rundtöpfe V11: Maßeinheit

- Neue Filtergruppe „Maßeinheit“ vor Farbe, mit magentafarbenem mm-/inch-Schalter nach bereitgestellter KAPSTO-Vorlage und Zugang über die kompakte Filterleiste.
- Durchmesser und Höhe in Kurzmaßen, Maßtabelle und Produktinfo wechseln zwischen mm und inch. Volumen bleibt metrisch in Litern und wechselt bei inch zu Kubikzoll (in³); Durchmesser- und Volumenfilter zeigen dieselben Einheiten.
- Umrechnung immer aus den unveränderten Originalwerten (cm/Liter), auf höchstens zwei Nachkommastellen. Filterauswahl, offene Bereiche, Listen und Tray-Position bleiben beim Umschalten erhalten.
- Sprachunabhängig verfügbar; Zahlenformat folgt der Dokumentsprache. Der vorhandene Click-Dummy enthält weiterhin die deutsche Sprachfassung.
- V10 einschließlich eigenständiger Laufzeitdateien und Assets archiviert. BP bleibt V6.

### 05.11.2026 · Zweistufige Anfrage VCG V10 / BP V6

- Anfrage-Modale nach Vorlage in zwei Schritte aufgeteilt: Kontaktdaten sowie Firmen-/Lieferadresse mit Anfrageart und Mengen.
- Anrede, Vor-/Nachname, Funktion, Telefon sowie vollständige Adressfelder ergänzt; Umsatzsteuer-ID bleibt ein Pflichtfeld. Firmenzusatz und Bundesland/Region sind optional.
- Geschäftskunden-Abfrage entfernt. Muster und Angebot bleiben gemeinsam auswählbar; Eingaben bleiben beim Zurückgehen erhalten und werden pro Schritt geprüft.
- Breites responsives Modal mit runden Eingabefeldern, Fortschritt 0/50/100 % und erreichbarer Aktionsleiste. Der Anfrageabschluss bleibt simuliert.

### 05.11.2026 · Pfeilgestaltung VCG V10

- Pfeile bei „Passende Trays“ als schlichte blaue Winkel ohne Kreisrahmen gemäß Screenshot angepasst; Klickfläche und Navigation bleiben erhalten.

### 05.11.2026 · Neue Entwürfe VCG V10 / BP V6

- Linker Filter bleibt in beiden Zuständen am Anfang der SKU-Liste und scrollt mit der Seite weg. Rechte volle und kompakte Listen behalten ihr bisheriges Mitlaufen bis zum letzten SKU.
- Rundtöpfe „Passende Trays“: maximal fünf sichtbare Produkte, blaue Pfeile links/rechts neben den Produkten, exakt ein Produktschritt pro Klick. Pfeile an den Enden deaktiviert.
- Fortschrittsbalken füllt sich von links gemäß dem bereits sichtbaren Produktanteil. Ein einzelnes bzw. vollständig sichtbares Sortiment ergibt einen vollen Balken und deaktivierte Pfeile.
- Der untere Empfehlungsblock einschließlich Überschrift fluchtet mit der SKU-Spalte, auch bei Filter- und Breitenwechsel.
- VCG V9 und BP V5 sind mit ihren eigenen Laufzeitdateien und Assets archiviert.

### 05.11.2026 · Scrollverhalten V9 / BP V5

- Linker Filter läuft auf Desktop eingeklappt und aufgeklappt mit; lange Filter bleiben innerhalb der verfügbaren Höhe scrollbar.
- Filter sowie volle und kompakte rechte Anfrageleiste stoppen exakt am Ende der angezeigten SKUs. Die Grenze aktualisiert sich nach Filter- und Detailänderungen.
- Auf schmalen Ansichten läuft die kompakte Filterleiste mit; die mobilen Schnellzugriffe bleiben auf den sichtbaren SKU-Bereich begrenzt.

### 05.11.2026 · Rundtöpfe V9 / BP V5 aktualisiert

- „Details“ heißt in beiden Produktbereichen „Varianten“, auch im geöffneten BP-Bereich.
- Gemeinsames Anfrageformular: Muster und Angebot gleichzeitig auswählbar, mit getrennten Mengen; die gewählten Farbvarianten aus der rechten Liste bleiben erhalten.
- Pflichtbestätigung „Ich bin Geschäftskunde“ und Pflichtfeld „Umsatzsteuer-ID“ ergänzt. Mindestens eine Anfrageart muss gewählt sein.
- BP: „Muster anfordern“ jetzt als magentafarbener Primärbutton analog zu Rundtöpfen.

### 30.10.2026 · Rundtöpfe V9 / BP V5

- „Weitere technische Daten“ heißt in beiden Bereichen „Technische Daten“.
- Stellflächenrechner: Wechsel der runden Verbände bzw. der BP-Ausrichtungen in einer Sekunde animiert; reduzierte Bewegung wird berücksichtigt. Rechenlogik und CTA zum Öffnen bleiben erhalten.
- Kompakte Listenleiste bei offenem Filter: neben den Varianten, mit demselben Rasterabstand und Sticky-Begrenzung auf den Variantenbereich.
- Rundtöpfe „Passende Trays“: mittige Pfeile und ein bis fünf mitwandernde Punkte; auch längere Listen sind vollständig erreichbar.
- VCG V8 und BP V4 samt Laufzeitdateien und Assets vor der Änderung als eigene Archivstände gesichert.

## Stellflächenrechner V7

- [Zum Rechner-CTA von VCG 11](https://areich135.github.io/GPT/?version=v7&calculator=3)
- [Wiederverwendbarer Code](space-calculator/)
- [Einbindung, Formeln, Quellen und Prüfungen](docs/calculator-v7.md)
- Rechenprüfung: `node --test tests/space-engine.test.cjs`

Die neue Komponente besteht aus einer unabhängigen Rechenlogik und einem Custom Element. Der konkrete Klickdummy-Adapter bindet sie in die Produktdetailseite ein. Die Word-Formel ist die Grundlage; geometrische Randkorrekturen und Unterschiede zum umfangreicheren Excel-Makro sind dokumentiert.

## Beschreibung der bisherigen VCG-Basis

Eigenständiger interaktiver Nachbau des Adobe-XD-Entwurfs, Seite 20. Kein Zugriff auf das Pöppelmann-Repository oder Backend erforderlich.

Designgrundlage: Adobe-XD-Entwurf, Seite 20.

Produkte, Abmessungen, Original-Farbabbildungen, Verpackungszahlen, passende Trays und Downloads stammen von:
https://www.poeppelmann.com/de/teku/produkte/vcg-rundtoepfe-und-container-5-

Abruf: 6. Oktober 2026.

## Verhalten

- Anfangsansicht: Volumen 0,5–0,99 l und Tiefgezogen. Farbvorschau ton/grau ohne aktiven Farbfilter. Der weiße Informationsbereich bleibt wie in der XD-Vorlage zunächst frei und zeigt nach Artikelauswahl die Produktdaten.
- Farben, Durchmesser, Volumen, Produktionsverfahren und Konizität sind auswählbar. Andere Größen derselben Serie erscheinen separat unter „Weitere Artikel der Serie“.
- 12 Original-Farbabbildungen sind vorhanden. Hellgrün/grau, Baseline anthrazit und Recyclable transparent sind im XD-Entwurf angelegt, auf der aktuellen VCG-Seite aber nicht verfügbar: hierfür erscheint ein expliziter Leerzustand.
- Die beiden Boden-/Randansichten sind Originalfotos in ton/grau und werden nicht künstlich umgefärbt. Ihre Bildbezeichnungen geben dies an.
- Artikelgrößen, Farbverfügbarkeit, Verpackungszahlen und Tray-Zuordnungen stammen aus der tatsächlichen Produktseite; die Platzhalterzahlen der XD-Vorlage wurden nicht als Produktdaten verwendet.
- Muster- und Angebotsformulare simulieren den Ablauf; es gibt keine Übertragung, keine Speicherung und keine echte Bestellung.
- Merkzettel gilt nur für die laufende Sitzung. Der Stellflächenrechner ist eine vereinfachte Modellrechnung.
- Downloads und Empfehlungen öffnen die echte Produktwebsite; der Dummy erstellt keine weiteren Produktseiten.

Die Dateien im Repository-Stamm sind ohne Build mit GitHub Pages veröffentlichbar (Branch `main`, Ordner `/ (root)`). Alle Bilder, Schriften und Interface-Dateien sind lokal enthalten; PDF-Downloads und externe Produktlinks verbleiben auf der Originalwebsite.


## Entwurfsversionen

- **V1:** ursprünglicher Click-Dummy vor den Änderungen vom 6. Oktober 2026. HTML, CSS, JavaScript, Daten und Bilder sind als eigener Stand in `versions/v1` gesichert; lediglich der gemeinsame Versionsumschalter ist ergänzt.
- **V2:** Standardansicht im Repository-Stamm mit SVG-Filtericons, schmaler eingeklappter Filterleiste, an den Hero-Kästen ausgerichtetem Katalog und Bilddialog für Front, Boden und Rand.
- Umschalten über die Auswahl oben links. Direkte Einstiege: `?version=v1` bzw. `?version=v2`.
- Der Farbfächer verwendet die Original-SVG von Pöppelmann, mit den Farben aus der Referenz. Durchmesser und Volumen basieren auf den Original-Topfpiktogrammen. Recycling, Produktionsverfahren, Konizität und das Auf-/Zuklappen wurden als SVGs anhand der gelieferten Screenshots nachgezeichnet.
- Boden-/Randbilder bleiben Originalfotos in Circular ton/grau; die gewählte Farbe gilt für die Frontansicht.
