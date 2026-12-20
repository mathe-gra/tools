# Bestandteile Dritter

| Bestandteil | Lizenz / Hinweis |
|---|---|
| Schriften Rye, Source Sans 3, Source Serif 4, JetBrains Mono, Inter, STIX Two Math, Atkinson Hyperlegible, Space Grotesk, Sora, Barlow, Barlow Condensed (Ordner `fonts/`; STIX Two Math als Teilmenge der genutzten Zeichen, erzeugt mit `werkzeuge/schrift_teilmenge.py`) | SIL Open Font License 1.1 (Lizenztexte in `fonts/licenses/`). Die Schriften werden lokal geladen, ohne Verbindung zu Google oder anderen Fremdservern. |
| morphdom 2.7.8 (Patrick Steele-Idem, `technik/morphdom.min.js`) | MIT-Lizenz, unverändert übernommen, Lizenztext unten. Wird lokal geladen. |
| Noten der Klassiker-Hörbeispiele (`technik/klassik.js`) | Aus Notenvorlagen des [Mutopia Project](https://www.mutopiaproject.org), gemeinfrei bzw. unter CC BY 3.0 / CC BY-SA 3.0 / 4.0 (je Stück unten). Übernommen sind nur die Noten der gewählten Ausschnitte; der Klang wird im Browser aus den Instrumententönen (siehe unten) zusammengesetzt. Die Notendaten stehen unter derselben Lizenz wie ihre Vorlage. |
| Instrumententöne der Hörbeispiele (`technik/klang/*.m4a`) | Aus „VSCO 2: Community Edition“ von Versilian Studios (Sam Gossner, Simon Dalzell), Lizenz [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.de) (gemeinfrei). Ausgewählt, gekürzt und neu kodiert mit `werkzeuge/samples_bauen.py`. |
| Sprecher der Fehlersuche im Tonpult (`technik/klang/sprecher_a.m4a`, `sprecher_b.m4a`) | Goethe, „Erlkönig“, gelesen von Freiwilligen des [LibriVox](https://librivox.org)-Projekts (Sammlung deutscher Gedichte 020 und 014, archive.org), gemeinfrei ([Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/deed.de)). Ausschnitt ohne Ansage, Lautheit angeglichen mit `werkzeuge/sprache_bauen.py`. |
| pdf.js 6.5.438 (Mozilla Foundation, `werkstatt/pdfjs/pdf.min.mjs`, `pdf.worker.min.mjs`, Paket `pdfjs-dist`, „legacy“-Fassung) | Apache-Lizenz 2.0, unverändert übernommen, Lizenztext in `werkstatt/pdfjs/LICENSE`. Wird lokal geladen, erst wenn in der Geometrie-Tafel ein PDF geöffnet wird. |
| GeoGebra (Software) | Nicht Teil dieses Angebots. Wird erst nach Klick auf „GeoGebra laden“ von geogebra.org geladen und unterliegt den Bedingungen der GeoGebra GmbH. Die .ggb-Dateien selbst sind eigene Materialien. |

KI-generiert und vom Autor erstellt sind: Logo, Banner, die Illustrationen im Ziegenproblem (Ziege, Auto) und die Illustrationen von Würfelkäfig und Spielbrett in Chuck-a-Luck.

Verlinkt (nicht eingebunden) werden: ISB Bayern (Abituraufgaben), abiturloesung.de und serlo.org (Lösungen), geogebra.org, singingbanana.com (Würfel nach James Grime).
Der Abitur-Katalog enthält nur eigene Kurzbeschreibungen der Aufgaben, keine Aufgabentexte.
Angaben zum Lambacher Schweizer (Kapitel, Abschnitte, Seiten) dienen nur der Orientierung; „Lambacher Schweizer“ ist ein Titel des Ernst Klett Verlags. Dieses Angebot steht in keiner Verbindung zum Verlag.
Das Foto der Mehrzweckhalle und das Foto des Tonpults (`technik/m32_foto_*.jpg`) im Bereich Technik-Team sind eigene Aufnahmen (ohne Personen, ohne Ortsdaten). Gerätenamen (Midas, ETC, Crown u. a.) dienen nur der Beschreibung der Anlage. Die Sicherheitsregeln sind eigene Zusammenfassungen; DGUV, sichere-schule.de und die Versammlungsstättenverordnung Bayern werden nur verlinkt.

## Notenvorlagen der Klassiker-Hörbeispiele

| Komponist | Titel | Lizenz | Gesetzt von | Mutopia-ID |
|---|---|---|---|---|
| BachJS | Air | Creative Commons Attribution-ShareAlike 3.0 | jeff covey | Mutopia-2008/10/28-242 |
| GriegE | In the Hall of the Mountain King | Public Domain | Coyau | Mutopia-2013/12/07-1888 |
| StraussJJ | The Blue Danube Waltz (main theme) | Creative Commons Attribution-ShareAlike 4.0 | Nikos Kouremenos | Mutopia-2014/03/24-519 |
| BeethovenLv | Für Elise | Public Domain | Stelios Samelis | Mutopia-2015/08/18-931 |
| VivaldiA | La Primavera  /  Spring | Creative Commons Attribution-ShareAlike 3.0 | Mutopia Project (Setzer in der Vorlage nicht angegeben) | Mutopia-2010/02/08-301 |
| HandelGF | Messiah | Creative Commons Attribution 3.0 | Nicolas Sceaux | Mutopia-2009/12/15-1732 |
| DvorakA | Symphony No. 9 in E minor | Creative Commons Attribution-ShareAlike 3.0 | Keith OHara | Mutopia-2011/10/03-1793 |
| BachJS | Toccata and Fugue in D Minor | Public Domain | Anonymous | Mutopia-2011/09/11-1780 |
| MozartWA | Sonate Opus KV 331 - Rondo Alla Turca | Public Domain | Rune Zedeler and Chris Sawer | Mutopia-2015/08/13-108 |
| MozartWA | Eine kleine Nachtmusik (1st movement) | Public Domain | Anonymous | Mutopia-2007/01/01-900 |
| BeethovenLv | Ode to Joy (Satz für vier Stimmen) | Public Domain | Peter Chubb | Mutopia-2009/08/05-528 |

Lizenzen: [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.de), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.de), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de).

## Lizenztext morphdom

```
The MIT License (MIT)

Copyright (c) Patrick Steele-Idem <pnidem@gmail.com> (psteeleidem.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.```
