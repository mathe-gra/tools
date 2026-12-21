/* Grundwissen-Trainer – Hintergrund für Lehrkräfte und Verweise zum Wiederholen (Ausbau 2).
   - GW.lp: Lehrplanbezug je Jgst./Lernbereich – Link auf den Fachlehrplan (lehrplanplus.bayern.de, Anker aus dem
     Inhaltsverzeichnis, geprüft 12.12.2026) und die Kompetenzerwartung SINNGEMÄSS (eigene Kurzfassung, kein Zitat).
   - GW.serlo: je Aufgabentyp frei zugängliche Erklärungen/Übungen auf serlo.org (CC BY-SA 4.0, nur verlinkt;
     Links geprüft 12.12.2026 mit tests/grundwissen_links.py).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW = G.GW || {};
  var LP = 'https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/';
  GW.lpUrl = function (jg, lb) {
    var e = (GW.lp[jg] || {})[lb] || (GW.lp[jg] || {})[String(lb).split('.')[0]];
    return LP + jg + '/mathematik' + (jg === 12 ? '/regulaer' : '') + (e && e.a ? '#' + e.a : '');   // Jgst. 12: ohne /regulaer leitet die Seite auf die Startseite um
  };
  GW.lp = {
    5: {
      '1': { a: '213078' }, '1.1': { a: '213080' }, '1.2': { a: '213086' }, '2': { a: '213085' },
      '3': { a: '213084' }, '3.1': { a: '213095' }, '3.2': { a: '213101' }, '4': { a: '213109' },
      '4.1': { a: '213115', ke: 'Geld, Längen, Massen und Zeitspannen in andere Einheiten umrechnen, bei Geld, Länge und Masse auch in Kommaschreibweise; mit Größen rechnen und Ergebnisse durch Schätzen prüfen; Sachaufgaben mit Schlussrechnung (Dreisatz) strukturiert lösen; Maßstab.' },
      '4.2': { a: '213120' }
    },
    6: {
      '1': { a: '196953' },
      '1.1': { a: '196956', ke: 'Anteile darstellen und bestimmen, Brüche erweitern und kürzen, Brüche vergleichen und ordnen.' },
      '1.2': { a: '196960' },
      '1.3': { a: '196952', ke: 'Brüche, gemischte Zahlen und Dezimalbrüche addieren und subtrahieren – auch mit Rechenvorteilen und Überschlag; Termstruktur beachten.' },
      '1.4': { a: '196954', ke: 'Rationale Zahlen multiplizieren und dividieren und dabei Grundvorstellungen nutzen (Anteil von, Verteilen, Aufteilen).' },
      '1.5': { a: '196957', ke: 'Terme mit allen Grundrechenarten strukturiert berechnen, Distributivgesetz nutzen, Sachprobleme lösen.' },
      '2': { a: '196961' },
      '2.1': { a: '196950', ke: 'Ausgehend vom Rechteck die Flächenformeln für Parallelogramm, Dreieck und Trapez durch Zerlegen und Ergänzen begründen; die Formeln flexibel anwenden und dabei die passenden Strecken (Grundseite und zugehörige Höhe) erkennen; Flächen in Sachsituationen näherungsweise bestimmen; Oberflächen einfacher Körper planen und berechnen.' },
      '2.2': { a: '196955', ke: 'Die Volumenformel des Quaders über das Auslegen mit Einheitswürfeln plausibel machen; Volumeneinheiten einschließlich Liter und Milliliter umrechnen und die Umrechnung begründen; die Quaderformel flexibel anwenden; Volumina von Alltagsgegenständen sinnvoll schätzen; Volumina durch Zerlegen und Ergänzen bestimmen.' },
      '3': { a: '196958', ke: 'Prozentaufgaben mit der Grundgleichung oder mit Schlussrechnung lösen; Prozent und Prozentpunkte unterscheiden.' }
    },
    7: {
      '1': { a: '214360' },
      '1.1': { a: '214338', ke: 'Terme aus Texten, Zahlen und Bildern aufstellen und interpretieren; die Struktur eines Terms benennen; Werte von Termen berechnen, auch mit Potenzen mit ganzzahligen Exponenten.' },
      '1.2': { a: '214349', ke: 'Terme vereinfachen und Äquivalenz begründen; Produkte von Potenzen (gleiche Basis oder gleicher Exponent) und Potenzen von Potenzen mit natürlichen Exponenten zu einer Potenz zusammenfassen; ausmultiplizieren, ausklammern; binomische Formeln begründen und anwenden.' },
      '2': { a: '214351' },
      '3': { a: '214348', ke: 'Lineare Gleichungen aufstellen und mit Äquivalenzumformungen lösen, Lösungsmenge angeben, Probe; auch komplexere Prozentaufgaben.' },
      '4': { a: '214355', ke: 'Neben dem arithmetischen Mittel den Median als weiteren Mittelwert verwenden und die Aussagekraft beider im Sachzusammenhang kritisch vergleichen; Spannweite und Quartile bestimmen, Boxplots erstellen und aus Kenngrößen und Boxplots Informationen über Datensätze gewinnen, auch vergleichend.' }, '5': { a: '214346' }
    },
    8: {
      '1': { a: '215560' },
      '2': { a: '215539', ke: 'Lineare Funktionen y = mx + t deuten (Steigung, y-Achsenabschnitt), Geradengleichungen aufstellen, Nullstellen und Schnittpunkte bestimmen, Sachzusammenhänge beschreiben; direkte Proportionalität als Spezialfall y = k · x erkennen (Graph: Ursprungsgerade), auch in Sachzusammenhängen.' },
      '3': { a: '215563', ke: 'Einfache gebrochen-rationale Funktionen untersuchen; indirekte Proportionalität als Spezialfall y = a/x verstehen (Produkt x · y konstant), am Graphen erläutern und in Sachzusammenhängen erkennen.' },
      '4': { a: '215546', ke: 'Bruchterme erweitern, kürzen und mit ihnen rechnen, Bruchgleichungen lösen, Formeln umstellen; Rechengesetze für Potenzen mit ganzzahligen Exponenten plausibel machen und in einfachen Fällen anwenden.' }, '5': { a: '215555', ke: 'Zufallsexperimente mit Fachbegriffen (Ergebnis, Ergebnismenge, Ereignis, Gegenereignis) beschreiben; relative Häufigkeiten als Schätzwerte für Wahrscheinlichkeiten nutzen (Gesetz der großen Zahlen); Laplace-Experimente von Experimenten ohne gleich wahrscheinliche Ergebnisse abgrenzen; Laplace-Wahrscheinlichkeiten berechnen, auch mit Zählprinzip und Baumdiagramm.' }, '6': { a: '215550', ke: 'Sachzusammenhänge mit einem System linearer Gleichungen beschreiben und das Vorgehen erläutern; LGS mit zwei Unbekannten graphisch und rechnerisch (z. B. Einsetzungsverfahren) lösen, begründen, dass die Umformungen die Lösungsmenge erhalten, Verfahren vergleichen und Ergebnisse im Sachzusammenhang deuten; Aussagen zur Lösbarkeit und Lösungsvielfalt formulieren und veranschaulichen.' }, '7': { a: '215551', ke: 'Die Formeln für Umfang und Flächeninhalt des Kreises plausibel machen und anwenden, auch bei einfachen Kreisteilen (Bogen, Sektor, Ring) und in Sachsituationen; gerade Prismen und Kreiszylinder im Schrägbild und Netz darstellen, Volumen (V = G · h) und Oberflächeninhalt begründen und berechnen.' }
    },
    9: {
      '1': { a: '217169', ke: 'Quadratwurzeln definieren und im Kopf bestimmen bzw. abschätzen; Wurzeln als Beispiele irrationaler Zahlen erkennen; Produkte, Quotienten, Summen und Differenzen von Wurzeln zusammenfassen, auch Potenzen von Wurzeltermen; teilweise radizieren und Nenner rational machen; Wurzelterme mit Variablen vereinfachen, falls nötig mit Betrag.' },
      '2': { a: '217174', ke: 'An Termen der Form a(x + d)² + e beschreiben, wie a, d und e die Parabel verändern, und daraus Scheitel und Anzahl der Nullstellen bestimmen; Scheitel auch aus ax² + bx + c ermitteln; allgemeine, Scheitel- und Nullstellenform situationsgerecht nutzen; quadratische Gleichungen je nach Form mit Lösungsformel oder geschickter (z. B. Ausklammern) lösen und Aussagen zur Lösbarkeit begründen; Funktionsterme aus Parabelpunkten bestimmen (LGS) und Extremwertprobleme mit quadratischen Funktionen lösen.' }, '2.1': { a: '217149' }, '2.2': { a: '217156' }, '3': { a: '217177' }, '4': { a: '217171' },
      '3': { a: '217177', ke: 'Verknüpfte Ereignisse als Schnitt- und Vereinigungsmengen darstellen, mit Mengendiagramm und Vierfeldertafel veranschaulichen und zwischen sprachlicher und formaler Beschreibung übersetzen; aus Vierfeldertafeln mit Anzahlen Wahrscheinlichkeiten bestimmen, den Additionssatz P(A ∪ B) = P(A) + P(B) − P(A ∩ B) begründen und anwenden.' },
      '4': { a: '217171', ke: 'Ähnlichkeit anschaulich erklären und prüfen, ob zwei Figuren (besonders Dreiecke) ähnlich sind; die Strahlensätze innermathematisch und in Sachsituationen anwenden und die entstehenden Bruchgleichungen lösen; an Beispielen begründen, wie sich Flächeninhalt und Volumen beim maßstäblichen Vergrößern oder Verkleinern ändern, und das anwenden.' },
      '5': { a: '217170', ke: 'Den Verlauf und die Symmetrie der Graphen von a · xⁿ abhängig von a und n beschreiben; mit der allgemeinen (n-ten) Wurzel Gleichungen der Form xⁿ = c lösen und die Anzahl der Lösungen mit einer Skizze begründen; Potenzen mit rationalen Exponenten als Wurzeln verstehen, beide Schreibweisen ineinander umwandeln und Produkte und Quotienten mit den Potenzgesetzen zusammenfassen.' },
      '6': { a: '217150', ke: 'Satz des Pythagoras beweisen und von seiner Umkehrung unterscheiden; fehlende Seiten in rechtwinkligen Dreiecken flexibel berechnen; Anwendungsaufgaben (z. B. Diagonalen, Höhen, Abstände) mit dem Satz und seiner Umkehrung lösen und mit Skizzen erläutern.' },
      '7': { a: '217160', ke: 'Seitenverhältnisse im rechtwinkligen Dreieck als Sinus, Kosinus und Tangens eines spitzen Winkels deuten und damit Seiten und Winkel berechnen; Zusammenhänge wie (sin α)² + (cos α)² = 1 begründen; Sinus und Kosinus am Einheitskreis bis 360° veranschaulichen; Sinus- und Kosinussatz anwenden.' }, '7.1': { a: '217159', ke: 'Erkennen, dass im rechtwinkligen Dreieck ein Seitenverhältnis die Winkel festlegt; die Verhältnisse als Sinus, Kosinus und Tangens des zugehörigen spitzen Winkels benennen und flexibel für Berechnungen nutzen; die Zusammenhänge (sin α)² + (cos α)² = 1 sowie cos α = sin(90° − α) und sin α = cos(90° − α) begründen; Anwendungsaufgaben mit Skizze rechnerisch lösen.' }, '7.2': { a: '217163', ke: 'Sinus- und Kosinuswerte für Winkel von 0° bis 360° am Einheitskreis veranschaulichen und das Vorzeichen sicher bestimmen; alle Winkel zu einem gegebenen Sinus- oder Kosinuswert angeben und negative Taschenrechnerwinkel richtig deuten; Sinus- und Kosinussatz anwenden und den Satz des Pythagoras als Sonderfall des Kosinussatzes deuten.' }
    },
    10: {
      '1': { a: '218856', ke: 'Exponentielle Zu- und Abnahme beschreiben und von linearem Wachstum abgrenzen; an Termen b · aˣ den Graphen (y-Achsenabschnitt, Asymptote, Monotonie) beschreiben; den Logarithmus als Exponenten verstehen und in einfachen Fällen ohne Taschenrechner bestimmen; einfache Exponentialgleichungen lösen; Wachstums- und Zerfallsvorgänge modellieren und das Modell kritisch beurteilen.' },
      '2': { a: '218841', ke: 'Zusammengesetzte Zufallsexperimente mit Baumdiagrammen strukturieren, auch als Urnenmodell; Pfadregeln plausibel machen und anwenden; Wahrscheinlichkeiten, die man noch nicht berechnen kann, durch Simulation schätzen und berechnete Werte durch Simulation überprüfen; π mit der Monte-Carlo-Methode annähern.' },
      '3': { a: '218844', ke: 'Winkel im Bogenmaß angeben und zwischen Grad- und Bogenmaß wechseln; Sinus- und Kosinuswerte zwischen 0 und 2π am Einheitskreis veranschaulichen (Vorzeichen), Winkel zu gegebenen Werten bestimmen, Werte für größere und negative Winkel zurückführen; die Graphen von Sinus und Kosinus herleiten und die Wirkung der Parameter in a · sin(b(x + c)) + d beschreiben; Graph und Term ineinander übersetzen; periodische Vorgänge modellieren.' },
      '4': { a: '218864', ke: 'Ganzrationale Funktionen als Summen von Potenzfunktionen verstehen; das Verhalten an den Rändern am Term begründen; Nullstellen und ihre Vielfachheit bestimmen (auch durch Ausklammern und Substitution bei biquadratischen Gleichungen) und damit den Graphen skizzieren; vom Graphen auf Grad und Term schließen; Achsen- und Punktsymmetrie am Term prüfen.' },
      '5': { a: '218853', ke: 'Pyramide und Kegel im Schrägbild und Netz darstellen und mit Fachbegriffen beschreiben; Zylinder, Kegel und Kugel als Rotationskörper deuten; die Formeln für Oberfläche und Volumen von Kegel, Pyramide und Kugel plausibel machen (u. a. Cavalieri); Volumina, Oberflächen, Längen und Winkel auch in Sachzusammenhängen berechnen, mit Pythagoras, Trigonometrie und Strahlensatz.' }
    },
    11: {
      '1': { a: '290959' }, '2': { a: '290962' }, '3': { a: '290968' }, '4': { a: '290960' },
      '4.1': { a: '290961', ke: 'Differenzenquotienten als mittlere Änderungsrate und Sekantensteigung deuten (auch im Sachkontext); den Differentialquotienten als Tangentensteigung bzw. lokale Änderungsrate verstehen; vom Graphen einer Funktion auf den Graphen der Ableitung schließen; ganzrationale Funktionen mit Faktor- und Summenregel ableiten; Tangentengleichungen aufstellen.' },
      '4.2': { a: '290967', ke: 'Mit der ersten Ableitung Monotonie und Extremstellen ganzrationaler Funktionen untersuchen; Krümmung als Monotonie von f′ deuten und Wendestellen bestimmen; notwendige und hinreichende Bedingungen unterscheiden (f′(x₀) = 0 ist notwendig, nicht hinreichend).' }
    },
    12: {
      '1': { a: '307220' }, '1.1': { a: '307213', ke: 'Ganzrationale Funktionen, auch mit Parametern (Funktionenscharen), mit der Differentialrechnung untersuchen; vom Graphen einer Funktion auf den Graphen einer Stammfunktion schließen und Stammfunktionen ganzrationaler Funktionen aus dem Term bestimmen.' },
      '1.2': { a: '307218', ke: 'Die natürliche Exponentialfunktion als Funktion verstehen, deren Ableitung mit ihr übereinstimmt; mit Produkt- und Kettenregel ableiten; Grenzwerte im Vergleich mit Potenzfunktionen; Exponentialgleichungen mit dem natürlichen Logarithmus lösen; Wachstums- und Abklingvorgänge modellieren.' },
      '1.3': { a: '307219', ke: 'Die Ableitungen der Sinus- und der Kosinusfunktion graphisch plausibel machen; einfache Verknüpfungen mit linearen Funktionen mit der Differentialrechnung untersuchen.' }, '2': { a: '307214', ke: 'Zufallsgrößen und ihre Wahrscheinlichkeitsverteilung (auch als Histogramm) verstehen; Erwartungswert, Varianz und Standardabweichung bestimmen und deuten; Anzahlen mit Urnenmodellen und Binomialkoeffizienten bestimmen; mit Bernoulli-Ketten und der Binomialverteilung rechnen, μ und σ aus n und p.' }, '3': { a: '307216', ke: 'Vorgehen beim einseitigen Signifikanztest: Nullhypothese passend zur Zielsetzung wählen, Ablehnungsbereich zum Signifikanzniveau bestimmen, Fehler 1. und 2. Art berechnen, Ergebnisse im Sachzusammenhang deuten – ein Test sagt nichts über die Wahrscheinlichkeit der Nullhypothese.' }, '4': { a: '307221' },
      '4.1': { a: '307223' }, '4.2': { a: '307224' }, '4.3': { a: '307225' }, '5': { a: '307222' }
    }
  };
  var S = 'https://de.serlo.org/mathe/';
  var K = {
    abl: ['Ableitung', S + '1795/ableitung'], ablB: ['Ableitung berechnen', S + '2215/ableitung-berechnen'], diffQ: ['Differenzenquotient', S + '1669/differenzenquotient'],
    diffA: ['Aufgaben zu Differenzen- und Differentialquotient', S + '91817/aufgaben-zum-differenzen-und-differentialquotient'], summR: ['Summenregel', S + '1799/summenregel'],
    steigG: ['Aufgaben zur Steigung anhand des Graphen', S + '91818/aufgaben-zu-steigung-und-differenzierbarkeit-anhand-des-graphen'], diffQt: ['Differentialquotient', S + '18529/differentialquotient'],
    extr: ['Extrema berechnen', S + '1845/extrema-berechnen'], mono: ['Monotonieverhalten berechnen', S + '1701/monotonieverhalten-berechnen'], monoA: ['Aufgaben zur Monotonie', S + '91822/aufgaben-zur-monotonie'],
    wende: ['Wendepunkte und Terrassenpunkte', S + '1653/wendepunkte-und-terrassenpunkte'], kruemm: ['Krümmungsverhalten', S + '1649/kruemmungsverhalten-eines-funktionsgraphen'],
    kurvA: ['Aufgaben zur Kurvendiskussion', S + '63324/aufgaben-zur-kurvendiskussion'], extrW: ['Extremum', S + '1579/extremum'],
    stamm: ['Stammfunktion finden', S + '1571/stammfunktion-finden'], stammA: ['Aufgaben zu Integral und Stammfunktionen', S + '85756/aufgaben-zu-integral-und-stammfunktionen'],
    kette: ['Kettenregel', S + '1797/kettenregel'], prod: ['Produktregel', S + '1803/produktregel'], prodA: ['Aufgaben zur Produkt- und Quotientenregel', S + '91828/aufgaben-zur-produkt-und-quotientenregel'],
    erw: ['Erwartungswert', S + '1591/erwartungswert'], erwA: ['Aufgaben zum Erwartungswert', S + '24547/aufgaben-zum-erwartungswert'], vari: ['Varianz', S + '1593/varianz'], sabw: ['Standardabweichung', S + '1635/standardabweichung'],
    variA: ['Aufgaben zu Varianz und Standardabweichung', S + '24548/aufgaben-zu-varianz-und-standardabweichung'], kombi: ['Kombinatorik', S + '1751/kombinatorik'], kombiA: ['Aufgaben zur Kombinatorik', S + '25621/aufgaben-zur-kombinatorik-im-typischen-sinn'],
    binkoeff: ['Binomialkoeffizienten', S + '1410/binomialkoeffizienten'], urne: ['Urnenmodell', S + '1997/urnenmodell'], hyper: ['Hypergeometrische Verteilung', S + '231848/hypergeometrische-verteilung'],
    binv: ['Binomialverteilung', S + '1587/binomialverteilung'], bkette: ['Bernoulli-Kette', S + '2015/bernoulli-kette'], binA: ['Aufgaben zu Bernoulli-Kette und Binomialverteilung', S + '25631/aufgaben-zu-bernoulli-kette-und-binomialverteilung'],
    mind: ['„Dreimal-mindestens“-Aufgaben', S + '93374/dreimal-mindestens-aufgaben'], hyp: ['Nullhypothese und Gegenhypothese', S + '2001/nullhypothese-und-gegenhypothese'], hypArt: ['Arten von Hypothesentests', S + '2007/hypothesentest-arten'],
    eregel: ['Entscheidungsregel eines Hypothesentests', S + '2025/entscheidungsregel-eines-hypothesentests'], fehler12: ['Fehler erster und zweiter Art', S + '2027/fehler-erster-art-und-fehler-zweiter-art'], hypA: ['Aufgaben zu Hypothesentests', S + '25632/aufgaben-zu-hypothesentests'],
    efkt: ['e-Funktion', S + '1601/e-funktion'], efktA: ['Aufgaben zu e-Funktion und ln-Funktion', S + '92240/aufgaben-zu-e-funktion-und-ln-funktion'], eln: ['Aufgaben zum Rechnen mit e und ln', S + '92241/aufgaben-zum-rechnen-mit-e-und-ln'],
    wachs: ['Exponentielles Wachstum', S + '2035/exponentielles-wachstum'], trigA: ['Gemischte Aufgaben zur Ableitung von sin, cos, Wurzel und zur Kettenregel', S + '91920/gemischte-aufgaben-zur-ableitung-von-sin-cos-wurzel-und-zur-kettenregel'],
    integ: ['Bestimmtes und unbestimmtes Integral', S + '1829/bestimmtes-und-unbestimmtes-integral'], steckb: ['Steckbriefaufgabe', S + '2157/steckbriefaufgabe'],
    kuerzen: ['Brüche kürzen und erweitern', S + '1509/brueche-kuerzen-und-erweitern'], kuerzenA: ['Aufgaben zum Kürzen', S + '25771/aufgaben-zum-kuerzen-von-bruechen'],
    addB: ['Brüche addieren und subtrahieren', S + '1619/brueche-addieren-und-subtrahieren'], addBA: ['Aufgaben dazu', S + '25769/aufgaben-zur-addition-und-subtraktion-von-bruechen'],
    mulB: ['Brüche multiplizieren', S + '1527/brueche-multiplizieren'], divB: ['Brüche dividieren', S + '54317/brueche-dividieren'],
    divBA: ['Aufgaben zur Division', S + '25799/aufgaben-zur-division-von-bruechen'], gemB: ['Gemischte Aufgaben zum Rechnen mit Brüchen', S + '132201/gemischte-aufgaben-zum-rechnen-mit-bruechen'],
    proz: ['Prozentrechnung mit Formeln', S + '2193/prozentrechnung-mittels-formeln'], prozA: ['Aufgaben zu Grundwert, Prozentwert, Prozentsatz', S + '38456/aufgaben-zu-grundwert-prozentwert-und-prozentsatz'],
    pp: ['Prozent und Prozentpunkte', S + '37054/prozent-und-prozentpunkte'], ppA: ['Aufgaben dazu', S + '174192/aufgaben-zu-prozent-und-prozentpunkten'],
    verm: ['Verminderter und vermehrter Grundwert', S + '116824/der-verminderte-und-vermehrte-grundwert'], vermA: ['Aufgaben dazu', S + '38457/aufgaben-zu-vermehrtem-und-vermindertem-grundwert'],
    aufst: ['Terme aufstellen', S + '1345/terme-aufstellen'], aufstA: ['Aufgaben dazu', S + '169873/aufgaben-zum-aufstellen-von-termen-aus-zahlen'],
    ausm: ['Klammern ausmultiplizieren', S + '1525/klammern-ausmultiplizieren'], ausmA: ['Aufgaben zum Ausmultiplizieren', S + '24491/aufgaben-zum-ausmultiplizieren'],
    ausk: ['Ausklammern', S + '51468/ausklammern'], auskA: ['Aufgaben zum Ausklammern', S + '24492/aufgaben-zum-ausklammern'],
    binom: ['Binomische Formeln', S + '1499/binomische-formeln'], binomA: ['Aufgaben dazu', S + '26312/aufgaben-zu-den-binomischen-formeln'],
    aequ: ['Äquivalenzumformungen', S + '1847/aequivalenzumformungen'], linglA: ['Aufgaben zu linearen Gleichungen', S + '26258/aufgaben-zu-linearen-gleichungen'],
    linf: ['Lineare Funktion', S + '2005/lineare-funktion'], linfA: ['Aufgaben: Geraden im Koordinatensystem', S + '31911/aufgaben-zu-linearen-funktionen-als-geraden-im-koordinatensystem'],
    steig: ['Geradensteigung', S + '1785/geradensteigung'], gerg: ['Geradengleichung', S + '1747/geradengleichung'], gergA: ['Aufgaben zum Aufstellen der Geradengleichung', S + '172264/aufgaben-zum-aufstellen-der-geradengleichung'],
    laenge: ['Längeneinheiten mit der Einheitentabelle', S + '35632/umrechnen-von-metern-zentimetern-kilometern-einheitentabelle'], laengeA: ['Aufgaben zum Umrechnen von Längeneinheiten', S + '24382/aufgaben-zum-umrechnen-von-laengeneinheiten'],
    masse: ['Masseeinheiten', S + '1683/masseeinheiten-gewichtseinheiten'], zeit: ['Zeiteinheiten', S + '77998/zeiteinheiten'], geld: ['Rechnen mit Größen: Euro und Cent', S + '18582/ueberblick-zu-rechnen-mit-groessen'],
    einh: ['Rechnen mit Einheiten', S + '71315/rechnen-mit-einheiten'], drei: ['Dreisatz', S + '1769/dreisatz'], dreiA: ['Aufgaben zum Dreisatz', S + '66809/aufgaben-zum-dreisatz'],
    pot: ['Potenzen', S + '1663/potenzen'], potA: ['Aufgaben zu einfachen Potenzen', S + '23662/aufgaben-zu-einfachen-potenzen'],
    potG: ['Potenzgesetze', S + '1867/potenzgesetze'], potGA: ['Aufgaben zu den Potenzgesetzen', S + '23665/aufgaben-zu-den-potenzgesetzen'],
    negE: ['Negative Exponenten (Kurs)', S + '162011/negative-exponenten'], negEA: ['Aufgaben zu Potenzen mit ganzzahligen Exponenten', S + '23767/aufgaben-zu-potenzen-mit-ganzzahligen-exponenten'],
    dirP: ['Direkte Proportionalität', S + '1771/direkte-proportionalitaet'], dirPA: ['Aufgaben zur direkten Proportionalität', S + '24367/aufgaben-zur-direkten-proportionalitaet'],
    dirPG: ['Direkte Proportionalität – graphisch', S + '65044/direkte-proportionalitaet-graphisch'], indP: ['Indirekte Proportionalität', S + '1967/indirekte-proportionalitaet'],
    indPA: ['Aufgaben zur indirekten Proportionalität', S + '24368/aufgaben-zur-indirekten-proportionalitaet'], indD: ['Dreisatz bei indirekter Proportionalität', S + '215074/dreisatz-bei-indirekter-proportionalitaet'],
    rechP: ['Rechnen mit Proportionalitäten', S + '1837/rechnen-mit-proportionalitaeten'], vglP: ['Direkte und indirekte Proportionalität', S + '196516/direkte-und-indirekte-proportionalitaet'],
    gemP: ['Gemischte Aufgaben zu Proportionalität und Dreisatz', S + '24369/gemischte-aufgaben-zu-proportionalitaet-und-dreisatz'],
    flF: ['Flächenformeln ebener Figuren', S + '36520/flaechenformeln-ebener-figuren'], flA: ['Aufgaben zu Flächen von Dreiecken und Vierecken', S + '55248/aufgaben-zu-flaechen-von-dreiecken-und-vierecken'],
    trapA: ['Aufgaben zum Trapez', S + '24394/aufgaben-zum-trapez'], oberA: ['Aufgaben zu Oberfläche und Volumen von Würfel und Quader', S + '50462/aufgaben-zu-oberflaeche-und-volumen-von-wuerfel-und-quader'],
    volE: ['Einführung in die Raummessung (Volumeneinheiten)', S + '19212/umwandeln-von-volumeneinheiten'], volEA: ['Aufgaben zum Umrechnen von Volumeneinheiten', S + '24386/aufgaben-zum-umrechnen-von-volumeneinheiten'],
    quaV: ['Rauminhalt von Würfel und Quader (Kurs)', S + '131901/rauminhalt-von-wuerfel-und-quader'], quaA: ['Aufgaben zum Quader', S + '24430/aufgaben-zum-quader'],
    med: ['Median', S + '2105/median'], medA: ['Aufgaben zum Median', S + '55372/aufgaben-zum-median'], mitA: ['Aufgaben zum arithmetischen Mittel', S + '55373/aufgaben-zum-arithmetischen-mittel'],
    kenn: ['Daten und Kenngrößen (Themenbereich)', S + '22834/daten-und-kenngroessen'],
    lap: ['Laplace-Experimente', S + '16098/laplace-experimente'], lapA: ['Aufgaben zu Laplace-Wahrscheinlichkeiten', S + '63369/aufgaben-zum-thema-laplace-wahrscheinlichkeiten'],
    lapB: ['Aufgaben zur Berechnung von Laplace-Wahrscheinlichkeiten', S + '78913/aufgaben-zur-berechnung-von-laplace-wahrscheinlichkeiten'], zaehl: ['Zählprinzip', S + '29910/zaehlprinzip'],
    relH: ['Relative Häufigkeit und Wahrscheinlichkeit', S + '22779/relative-haeufigkeit-und-wahrscheinlichkeit'], lapE: ['Aufgaben zum Thema Laplace-Experiment', S + '25627/aufgaben-zum-thema-laplace-experiment'],
    lgsK1: ['Einführung in lineare Gleichungssysteme (Kurs, Teil 1)', S + '71996/einfuehrung-in-lineare-gleichungssysteme-teil-1'], lgsK2: ['Einführung in lineare Gleichungssysteme (Kurs, Teil 2)', S + '72174/einfuehrung-in-lineare-gleichungssysteme-teil-2'],
    lgsA: ['Aufgaben zum Lösen linearer Gleichungssysteme', S + '78918/aufgaben-zum-loesen-linearer-gleichungssysteme'], lgsL: ['Aufgaben zur Lösbarkeit linearer Gleichungssysteme', S + '135629/aufgaben-zur-loesbarkeit-linearer-gleichungssysteme'],
    lgsS: ['Aufgaben mit zwei Unbekannten', S + '24468/aufgaben-mit-zwei-unbekannten'], lgsT: ['Aufgaben zu linearen Gleichungssystemen (Themenbereich)', S + '40769/aufgaben-zu-linearen-gleichungssystemen'],
    qfS: ['Scheitelform einer quadratischen Funktion', S + '164142/scheitelform-einer-quadratischen-funktion'], qfSA: ['Aufgaben zum Scheitelpunkt', S + '155979/aufgaben-zum-scheitelpunkt'],
    qfN: ['Zusammenhang von Nullstellen- und Scheitelform', S + '112566/zusammenhang-der-nullstellen-und-scheitelpunktsform'], qfNA: ['Aufgaben zur Nullstellenform', S + '100328/aufgaben-zur-nullstellenform'],
    qfG: ['Gemischte Aufgaben zu quadratischen Funktionen', S + '1412/gemischte-aufgaben-zu-quadratischen-funktionen'], qfT: ['Funktionsterm aufstellen für quadratische Funktionen', S + '2201/funktionsterm-aufstellen-fuer-quadratische-funktionen'],
    qfAnw: ['Anwendungsaufgaben zu quadratischen Funktionen', S + '160062/anwendungsaufgaben-zu-quadratischen-funktionen'], qfExt: ['Extremwertaufgabe mit quadratischer Ergänzung', S + '54682/extremwertaufgabe-mittels-quadratischer-ergaenzung-loesen'],
    diskr: ['Diskriminante', S + '1513/diskriminante'], qgl: ['Quadratische Gleichungen lösen', S + '82343/quadratische-gleichungen-loesen'], qglA: ['Aufgaben zu quadratischen Gleichungen', S + '26259/aufgaben-zu-quadratischen-gleichungen'],
    vft: ['Vierfeldertafel', S + '1875/vierfeldertafel'], vftH: ['Vierfeldertafel mit Häufigkeiten', S + '66166/vierfeldertafel-mit-haeufigkeiten'], vftA: ['Aufgaben zur Vierfeldertafel', S + '25618/aufgaben-zur-vierfeldertafel'],
    ereig: ['Ereignis und Gegenereignis', S + '1505/ereignis-und-gegenereignis'], ereigA: ['Aufgaben zum Thema Ereignisse', S + '25615/aufgaben-zum-thema-ereignisse'], schnittM: ['Schnittmenge', S + '1609/schnittmenge'], vereinM: ['Vereinigungsmenge', S + '1991/vereinigungsmenge'], wkt: ['Wahrscheinlichkeit', S + '1753/wahrscheinlichkeit'],
    aehn: ['Ähnlichkeit', S + '1929/aehnlichkeit'], aehnA: ['Aufgaben zu Kongruenz und Ähnlichkeit von Dreiecken', S + '167486/aufgaben-zu-kongruenz-und-aehnlichkeit-von-dreiecken'], strahl: ['Strahlensatz (Vierstreckensatz)', S + '1971/strahlensatz-vierstreckensatz'], strahlA: ['Aufgaben zum Strahlensatz', S + '69539/aufgaben-zum-strahlensatz-oder-vierstreckensatz'], zStr: ['Zentrische Streckung', S + '1931/zentrische-streckung-abbildungsgleichung'],
    trigD: ['Sinus, Kosinus und Tangens im rechtwinkligen Dreieck', S + '229053/sinus-kosinus-und-tangens-im-rechtwinkligen-dreieck'], sct: ['Sinus, Kosinus und Tangens', S + '1565/sinus-kosinus-und-tangens'], kath: ['Kathete', S + '1543/kathete'], trigBez: ['Beziehungen trigonometrischer Funktionen', S + '53031/beziehungen-trigonometrischer-funktionen'], ekreis: ['Trigonometrie am Einheitskreis', S + '1961/trigonometrie-am-einheitskreis'], ekreisB: ['Einheitskreis', S + '55637/einheitskreis'], sinKos: ['Sinussatz und Kosinussatz im allgemeinen Dreieck', S + '2057/sinussatz-und-kosinussatz-im-allgemeinen-dreieck'], sinKosA: ['Dreiecksberechnung mit Sinus- und Kosinussatz', S + '298759/dreiecksberechnung-mit-sinus-und-kosinussatz'],
    potF: ['Potenzfunktionen mit natürlichen Exponenten', S + '51404/potenzfunktionen-mit-natuerlichen-exponenten'], potFA: ['Aufgaben zu Potenz- und Wurzelfunktionen', S + '26402/aufgaben-zu-potenz-und-wurzelfunktionen'],
    nWz: ['Beliebige n-te Wurzeln', S + '23675/beliebige-n-te-wurzeln'], nWzA: ['Aufgaben zu n-ten Wurzeln', S + '25486/aufgaben-zu-beliebigen-n-ten-wurzeln'], potG: ['Potenzgesetze', S + '1867/potenzgesetze'], potGA: ['Aufgaben zu den Potenzgesetzen', S + '23665/aufgaben-zu-den-potenzgesetzen'],
    wurz: ['Quadratwurzel (Wurzel ziehen und vereinfachen)', S + '24050/quadratwurzel-wurzelziehen-und-wurzel-vereinfachen'], wurzR: ['Rechnen mit Quadratwurzeln', S + '1511/rechnen-mit-quadratwurzeln'],
    wurzA: ['Aufgaben zum Rechnen mit Quadratwurzeln', S + '111507/aufgaben-zum-rechnen-mit-quadratwurzeln'], wurzN: ['Aufgaben zum Rationalmachen von Nennern', S + '111516/aufgaben-zum-rationalmachen-von-nennern'],
    wurzT: ['Aufgaben zu Termen mit Quadratwurzeln', S + '111518/aufgaben-zu-termen-mit-quadratwurzeln'], wurzV: ['Rechen- und Verständnisaufgaben zur Quadratwurzel', S + '25481/rechen-und-verstaendnisaufgaben-zur-quadratwurzel'],
    wurzS: ['Aufgaben zum Schätzen von Quadratwurzeln', S + '281060/aufgaben-zum-schaetzen-von-quadratwurzeln'], reell: ['Reelle Zahlen', S + '84842/reelle-zahlen'],
    pyth: ['Satz des Pythagoras', S + '1515/satz-des-pythagoras'], pythU: ['Kehrsatz des Satzes des Pythagoras', S + '169702/kehrsatz-des-satz-des-pythagoras'],
    pythB: ['Beispielrechnungen mit dem Satz des Pythagoras', S + '59467/beispielrechnungen-mit-dem-satz-des-pythagoras'], pythA: ['Aufgaben zur Satzgruppe des Pythagoras', S + '30678/aufgaben-zur-satzgruppe-des-pythagoras'],
    null: ['Nullstellen berechnen', S + '1531/nullstellen-berechnen'], nullA: ['Aufgaben zu Nullstellen und Achsenschnittpunkten', S + '26396/aufgaben-zu-linearen-funktionen-nullstellen-achsenschnittpunkten-ua'],
    /* Jgst. 10 (Paket 12, 18.12.2026) */
    baum: ['Baumdiagramm und Pfadregeln', S + '1721/baumdiagramm-und-pfadregeln'], zusA: ['Aufgaben zu zusammengesetzten Zufallsexperimenten', S + '105183/aufgaben-zu-zusammengesetzten-zufallsexperimenten'],
    urne: ['Urnenmodell', S + '1997/urnenmodell'], ggZ: ['Gesetz der großen Zahlen', S + '29577/gesetz-der-grossen-zahlen'], simZ: ['Simulation von Zufallsexperimenten', S + '186075/simulation-von-zufallsexperimenten'],
    wktA: ['Aufgaben zur Berechnung von Wahrscheinlichkeiten', S + '63558/aufgaben-zur-berechnung-von-wahrscheinlichkeiten'],
    expF: ['Exponentialfunktion', S + '2143/exponentialfunktion'], expW: ['Exponentielles Wachstum', S + '2035/exponentielles-wachstum'], wachZ: ['Wachstum und Zerfall', S + '65943/wachstum-und-zerfall'],
    expG: ['Funktionsgraphen der Exponentialfunktionen', S + '65945/funktionsgraphen-der-exponentialfunktionen'], expLin: ['Unterschied exponentielles, quadratisches und lineares Wachstum', S + '65948/unterschied-exponentielles-quadratisches-und-lineares-wachstum'],
    expA: ['Aufgaben zu Exponentialfunktionen', S + '58876/aufgaben-zu-exponentialfunktionen'], expWA: ['Aufgaben zum exponentiellen Wachstum', S + '78869/aufgaben-zum-exponentiellen-wachstum'],
    kegel: ['Kegel', S + '1561/kegel'], pyr: ['Pyramide', S + '1629/pyramide'], kugel: ['Kugel', S + '1563/kugel'], zyl: ['Zylinder', S + '1555/zylinder'], prisma: ['Prisma', S + '1625/prisma'],
    mantelL: ['Die Mantellinie', S + '1559/die-mantellinie'], netze: ['Schrägbilder und Körpernetze', S + '24435/schraegbilder-und-koerpernetze'], grundK: ['Wichtige Grundkörper', S + '60730/wichtige-grundkoerper'],
    kegelA: ['Aufgaben zum Kegel', S + '62627/aufgaben-zum-kegel'], pyrA: ['Aufgaben zur Pyramide', S + '65267/aufgaben-zur-pyramide'], kugelA: ['Aufgaben zur Kugel', S + '78865/aufgaben-zur-kugel'],
    kegelVA: ['Aufgaben zum Volumen eines Kegels', S + '59401/aufgaben-zum-volumen-eines-kegels'], pyrVA: ['Aufgaben zum Volumen einer Pyramide', S + '59402/aufgaben-zum-volumen-einer-pyramide'], pyrVO: ['Volumen und Oberfläche einer Pyramide', S + '44840/volumen-und-oberflaeche-einer-pyramide'],
    rotK: ['Rotationskörper', S + '2187/rotationskoerper'], grundKA: ['Aufgaben zu den Grundkörpern', S + '60957/aufgaben-zu-den-grundkoerpern'], koerperS: ['Schwierigere Aufgaben zu einzelnen Grundkörpern', S + '62625/schwierigere-aufgaben-zu-einzelnen-grundkoerpern'], oberF: ['Oberflächenformeln', S + '64697/oberflaechenformeln'],
    kreis: ['Kreis', S + '16120/kreis'], kreisT: ['Kreisbogen, Kreissektor und Kreisring', S + '1553/kreisbogen-kreissektor-und-kreisring'], kreisA: ['Aufgaben zu Kreisen und Kreisteilen', S + '78864/aufgaben-zu-kreisen-und-kreisteilen'], zylA: ['Aufgaben zum Zylinder', S + '63588/aufgaben-zum-zylinder'],
    bogen: ['Bogenmaß', S + '1963/bogenmass'], sinKosE: ['Sinus und Kosinus am Einheitskreis', S + '46013/sinus-und-kosinus-am-einheitskreis'], ekreisA: ['Aufgaben zum Sinus und Kosinus am Einheitskreis', S + '78866/aufgaben-zum-sinus-und-kosinus-am-einheitskreis'],
    sinF: ['Sinusfunktion und Kosinusfunktion', S + '1909/sinusfunktion-und-kosinusfunktion'], periode: ['Periode (einer Funktion)', S + '2113/periode-einer-funktion'], amp: ['Amplitude und Ruhelage der trigonometrischen Funktionen', S + '1569/amplitude-und-ruhelage-der-trigonometrischen-funktionen'],
    sinV: ['Verschieben und Strecken von trigonometrischen Funktionen', S + '54038/verschieben-und-strecken-von-trigonometrischen-funktionen'], sinA: ['Aufgaben zur allgemeinen Sinusfunktion', S + '112676/aufgaben-zur-allgemeinen-sinusfunktion'], sinE: ['Aufgaben zur Entstehung der allgemeinen Sinusfunktion', S + '145399/aufgaben-zur-entstehung-der-allgemeinen-sinusfunktion'],
    log: ['Rechnen mit Logarithmus', S + '1551/rechnen-mit-logarithmus'], logA: ['Aufgaben zum Rechnen mit Logarithmen', S + '23768/aufgaben-zum-rechnen-mit-logarithmen'],
    expGl: ['Exponentialgleichung', S + '2003/exponentialgleichung'], expGlA: ['Aufgaben zu Exponential- und Logarithmusgleichungen', S + '26262/aufgaben-zu-exponential-und-logarithmusgleichungen'],
    ganzF: ['Ganzrationale Funktionen (Polynomfunktionen)', S + '51369/ganzrationale-funktionen-polynomfunktionen'], ganzG: ['Graphen ganzrationaler Funktionen', S + '51512/graphen-ganzrationaler-funktionen'],
    ganzN: ['Berechnungsmethoden – Nullstellen von Polynomfunktionen', S + '51979/berechnungsmethoden-nullstellen-von-polynomfunktionen'], vielf: ['Vielfachheit von Nullstellen', S + '53852/vielfachheit-von-nullstellen'],
    vielfA: ['Aufgaben zur Vielfachheit von Nullstellen', S + '273164/aufgaben-zur-vielfachheit-von-nullstellen'], ganzA: ['Aufgaben zur Polynomfunktion', S + '26405/aufgaben-zur-polynomfunktion'],
    subst: ['Substitution', S + '1857/substitution'], substA: ['Aufgaben zur Bestimmung von Nullstellen mittels Substitution', S + '122106/aufgaben-zur-bestimmung-von-nullstellen-mittels-substitution'],
    symG: ['Symmetrie von Graphen', S + '1745/symmetrie-von-graphen'], symGA: ['Aufgaben zur Symmetrie von Graphen', S + '26411/aufgaben-zur-symmetrie-von-graphen']
  };
  GW.serloAlle = K;
  GW.serlo = {
    b1: [K.kuerzen, K.kuerzenA], b2: [K.addB, K.addBA], b3: [K.mulB, K.divB, K.divBA], b4: [K.gemB],
    p1: [K.proz, K.prozA], p2: [K.proz, K.prozA], p3: [K.proz, K.prozA], p4: [K.pp, K.ppA], p5: [K.verm, K.vermA],
    t1: [K.ausm, K.ausmA], t2: [K.ausk, K.auskA], t3: [K.binom, K.binomA], t4: [K.binom, K.binomA],
    g1: [K.aequ, K.linglA], g2: [K.aequ, K.linglA],
    f1: [K.linf, K.linfA], f2: [K.steig], f3: [K.gerg, K.gergA], f4: [K.null, K.nullA], f5: [K.linf, K.linfA],
    bf: [K.addB, K.divB, K.gemB], be: [K.mulB, K.divB], bu: [K.addB, K.addBA],
    pe: [K.pp, K.proz], pz: [K.proz, K.prozA], pu: [K.proz, K.prozA],
    tz: [K.aufst, K.aufstA], tf: [K.ausm, K.binom],
    gf: [K.aequ, K.linglA], gu: [K.aequ], ge: [K.verm, K.aequ],
    fz: [K.linf, K.linfA], fe: [K.linf, K.steig], fu: [K.gerg, K.gergA],
    e1: [K.laenge, K.masse, K.zeit, K.laengeA], e2: [K.drei, K.dreiA], ef: [K.einh, K.laenge, K.zeit], ee: [K.laenge, K.zeit, K.drei],
    q1: [K.pot, K.negE, K.negEA], qu: [K.negE, K.negEA], q2: [K.potG, K.potGA], qf: [K.potG, K.potGA], qe: [K.potG, K.pot], q3: [K.negE, K.negEA, K.potGA],
    r1: [K.dirP, K.rechP, K.dirPA], re: [K.dirP, K.dirPG], r2: [K.indP, K.indD, K.indPA], rz: [K.vglP, K.rechP, K.gemP], ru: [K.indP, K.rechP],
    a1: [K.flF, K.flA], a2: [K.oberA, K.quaA], af: [K.flF, K.flA], ae: [K.flF, K.trapA], au: [K.flF, K.trapA],
    v1: [K.volE, K.volEA], v2: [K.quaV, K.quaA], ve: [K.volE, K.quaV], vz: [K.volE, K.quaV],
    d1: [K.med, K.mitA, K.medA], d2: [K.med, K.kenn], df: [K.med, K.medA, K.mitA], de: [K.med, K.kenn], dz: [K.med, K.kenn], du: [K.med, K.mitA], bz: [K.med, K.kenn], bd: [K.med, K.kenn], bk: [K.med, K.kenn],
    w1: [K.lap, K.lapA, K.lapB], w2: [K.zaehl, K.lapB], wf: [K.lap, K.lapB], we: [K.lap, K.relH, K.lapE], wz: [K.lap, K.lapA], wu: [K.lap, K.lapA],
    l1: [K.lgsK2, K.lgsA], lg: [K.lgsK1, K.lgsT], ls: [K.lgsS, K.lgsK1], l2: [K.lgsL, K.lgsK2], lf: [K.lgsK2, K.lgsA], le: [K.lgsL, K.lgsK2], lz: [K.lgsK1, K.lgsL], lu: [K.lgsL, K.lgsT],
    k1: [K.qfS, K.qfSA], k2: [K.diskr, K.qglA], k3: [K.qgl, K.qglA], kz: [K.qfN, K.qfNA, K.qfG], kf: [K.qgl, K.qglA], ke: [K.qfS, K.diskr, K.qfG], ku: [K.qfN, K.qfT], k4: [K.qfT, K.qfG], k5: [K.qfAnw, K.qfExt],
    u1: [K.vftH, K.vft, K.vftA], u2: [K.vftH, K.vftA], u3: [K.wkt, K.vereinM], uz: [K.schnittM, K.vereinM, K.ereigA], uf: [K.wkt, K.vftA], ue: [K.ereig, K.wkt],
    h1: [K.strahl, K.strahlA], h2: [K.aehn, K.aehnA], h3: [K.zStr, K.aehn], hf: [K.strahl, K.strahlA], he: [K.aehn, K.strahl],
    o1: [K.trigD, K.kath], o2: [K.trigD, K.sct], o3: [K.sct, K.ekreis], o4: [K.trigBez, K.sct], of: [K.trigD, K.kath], ou: [K.trigD, K.sct], o5: [K.ekreis, K.ekreisB], o6: [K.sinKos, K.sinKosA],
    n1: [K.potF, K.potFA], n2: [K.nWz, K.nWzA], n3: [K.nWz, K.nWzA], n4: [K.potG, K.potGA, K.nWz], nf: [K.nWz, K.potG],
    s1: [K.wurz, K.wurzS, K.wurzV], s2: [K.wurzR, K.wurzA], s3: [K.wurzR, K.wurzN], s4: [K.wurzR, K.wurzT], sf: [K.wurzR, K.wurzA, K.wurzT], se: [K.wurz, K.reell, K.wurzV], su: [K.wurzR, K.wurzA],
    y1: [K.pyth, K.pythB, K.pythA], y2: [K.pythU, K.pyth], y3: [K.pythB, K.pythA], yf: [K.pyth, K.pythB], ye: [K.pythU, K.pyth], yu: [K.pyth, K.pythA],
    x1: [K.wachZ, K.expW], x2: [K.expLin, K.expW], x3: [K.expW, K.expWA, K.expA], x4: [K.log, K.logA], x5: [K.expGl, K.expGlA], x6: [K.wachZ, K.expWA], xz: [K.expG, K.expF], xf: [K.expGl, K.wachZ], xe: [K.expF, K.log], xu: [K.expG, K.expA],
    c1: [K.bogen, K.ekreisB], c2: [K.sinKosE, K.ekreisA], c3: [K.ekreis, K.ekreisA], c4: [K.sinKosE, K.ekreisA], c5: [K.sinV, K.periode], c6: [K.amp, K.sinA], cz: [K.sinF, K.sinV], cf: [K.sinV, K.periode], ce: [K.sinF, K.trigBez], cu: [K.sinE, K.sinA],
    z1: [K.baum, K.zusA], z2: [K.baum, K.zusA], z3: [K.urne, K.zusA], z4: [K.ereig, K.wktA], z5: [K.ggZ, K.simZ], zz: [K.baum, K.ereig], zf: [K.baum, K.urne], ze: [K.baum, K.wktA], zu: [K.urne, K.zusA],
    i1: [K.ganzG, K.ganzF], i2: [K.vielf, K.vielfA], i3: [K.ganzN, K.ganzA], i4: [K.subst, K.substA], i5: [K.symG, K.symGA], iz: [K.ganzG, K.vielf], 'if': [K.ganzN, K.substA], ie: [K.ganzF, K.symG], iu: [K.vielf, K.ganzA],
    m1: [K.pyr, K.kegel, K.mantelL], mz: [K.netze, K.grundK], m2: [K.pyrVA, K.kegelVA], m3: [K.kegel, K.mantelL, K.kegelA], m4: [K.kugel, K.kugelA], m5: [K.pyrA, K.kegelA, K.mantelL], m6: [K.kegel, K.kegelA],
    m7: [K.grundKA, K.koerperS], mf: [K.kegelVA, K.oberF, K.kugelA], me: [K.grundK, K.rotK], mu: [K.kegelVA, K.pyrVO],
    j1: [K.kreis, K.kreisA], j2: [K.kreisT, K.kreisA], j3: [K.zyl, K.zylA], j4: [K.zyl, K.zylA],
    da: [K.diffQ, K.diffA], db: [K.ablB, K.summR], dc: [K.abl, K.diffA], dd: [K.steigG, K.abl], dk: [K.abl, K.ablB], dg: [K.extr, K.mono], dh: [K.wende, K.kruemm], dj: [K.extrW, K.wende], dv: [K.steckb, K.kurvA],
    g6: [K.stamm, K.stammA], g7: [K.stamm, K.stammA], g8: [K.kurvA, K.abl], g9: [K.kurvA, K.stamm], gz: [K.stamm, K.integ], gk: [K.stamm, K.stammA], gj: [K.stamm, K.integ], gw: [K.stamm, K.extr],
    ba: [K.erw, K.erwA], bb: [K.vari, K.sabw, K.variA], bc: [K.kombi, K.binkoeff, K.kombiA], bg: [K.urne, K.hyper], bh: [K.bkette, K.binv], bi: [K.binv, K.binA], bj: [K.binv, K.sabw], bl: [K.binv, K.binA], bm: [K.binv, K.binA], bn: [K.bkette, K.binv], bo: [K.binv, K.binA],
    sa: [K.hyp, K.hypArt], sb: [K.eregel, K.hypA], sc: [K.fehler12, K.hypA], sd: [K.fehler12, K.hypA], sg: [K.eregel, K.fehler12], sh: [K.eregel, K.hypA], si: [K.fehler12, K.hyp], sj: [K.eregel, K.fehler12],
    ea: [K.kette, K.efkt], eb: [K.prod, K.prodA], ec: [K.eln, K.efkt], ed: [K.efkt, K.efktA], eg: [K.efktA, K.extr], eh: [K.wachs, K.eln], ez: [K.efkt, K.efktA], ek: [K.prodA, K.kette], ej: [K.efktA, K.efkt], eu: [K.efktA, K.extr],
    c7: [K.trigA, K.kette], c8: [K.trigA, K.extr], c9: [K.trigA, K.abl], cg: [K.trigA, K.kette], ch: [K.trigA, K.kette]
  };
})(typeof window !== 'undefined' ? window : globalThis);
