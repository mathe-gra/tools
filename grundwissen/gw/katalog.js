/* Grundwissen-Trainer – Themenbaum nach LehrplanPLUS Mathematik Gymnasium Bayern (G9).
   Jgst. → Lernbereich → Aufgabentypen (ids aus gw/typen/*.js). Lernbereiche ohne gebaute Typen erscheinen grau („kommt“);
   „plan“ nennt vorgesehene Aufgabentypen für den Ausbau (ebenfalls grau).
   Lernbereichs-Titel sinngemäß gekürzt, Quelle: lehrplanplus.bayern.de. Code: MIT · mathe-gra (GRA). */
(function (G) {
  var GW = G.GW = G.GW || {};
  GW.katalog = [
    { jg: 5, lbs: [
      { lb: '1', titel: 'Natürliche und ganze Zahlen: Addition und Subtraktion', typen: ['aa', 'ab', 'ac', 'ad', 'ag', 'ah', 'ai', 'aj', 'ak', 'al', 'am'] },
      { lb: '2', titel: 'Geometrische Figuren und Lagebeziehungen', typen: ['ha', 'hb', 'hc', 'hd', 'hg', 'hh', 'hi', 'hj'] },
      { lb: '3', titel: 'Natürliche und ganze Zahlen: Multiplikation und Division', typen: ['ta', 'tb', 'tc', 'td', 'tg', 'th', 'ti', 'tj', 'tk', 'tl', 'tm', 'tn'] },
      { lb: '4.1', titel: 'Größen: Geld, Länge, Masse, Zeit', typen: ['e1', 'e2', 'em', 'ef', 'ee'] },
      { lb: '4.2', titel: 'Größen: Flächeninhalt', typen: ['ma', 'mb', 'mc', 'md', 'mg', 'mh', 'mi', 'mj'] } ] },
    { jg: 6, lbs: [
      { lb: '1.1', titel: 'Bruchteile', typen: ['b1'] },
      { lb: '1.2', titel: 'Dezimalbrüche', typen: ['bp', 'bq', 'br', 'bs', 'bt', 'bv', 'bw', 'bx'] },
      { lb: '1.3', titel: 'Addition und Subtraktion rationaler Zahlen', typen: ['b2', 'bu'] },
      { lb: '1.4', titel: 'Multiplikation und Division rationaler Zahlen', typen: ['b3', 'be'] },
      { lb: '1.5', titel: 'Verbindung der Grundrechenarten', typen: ['b4', 'bf'] },
      { lb: '2.1', titel: 'Flächeninhalt', typen: ['a1', 'a2', 'af', 'ae', 'au'] },
      { lb: '2.2', titel: 'Volumen', typen: ['v1', 'v2', 've', 'vz'] },
      { lb: '3', titel: 'Prozentrechnung, Daten und Diagramme', typen: ['p1', 'p2', 'p3', 'p4', 'pe', 'pz', 'pu'] } ] },
    { jg: 7, lbs: [
      { lb: '1.1', titel: 'Terme aufstellen und interpretieren', typen: ['tz', 'q1', 'qu'] },
      { lb: '1.2', titel: 'Terme umformen', typen: ['t1', 't2', 't3', 't4', 'tf', 'q2', 'qf', 'qe'] },
      { lb: '2', titel: 'Symmetrie und Winkel', typen: ['ya', 'yb', 'yc', 'yd', 'yg', 'yh', 'yi', 'yj', 'yk', 'yl', 'ym', 'yn', 'yo', 'yp'] },
      { lb: '3', titel: 'Lineare Gleichungen, Vertiefung Prozentrechnung', typen: ['g1', 'g2', 'p5', 'gf', 'gu', 'ge'] },
      { lb: '4', titel: 'Kenngrößen von Daten', typen: ['d1', 'd2', 'df', 'de', 'dz', 'du', 'bz', 'bd', 'bk'] },
      { lb: '5', titel: 'Kongruenz, besondere Dreiecke, Konstruktionen', typen: ['ka', 'kb', 'kc', 'kd', 'kg', 'kh', 'ki', 'kj', 'kk', 'kl', 'km', 'kn', 'ko', 'kp', 'kq'] } ] },
    { jg: 8, lbs: [
      { lb: '1', titel: 'Funktion und Term', typen: ['xa', 'xb', 'xc', 'xd', 'xg', 'xh', 'xi', 'xj', 'xk', 'xl'] },
      { lb: '2', titel: 'Lineare Funktionen', typen: ['f1', 'f2', 'f3', 'f4', 'f5', 'fz', 'fe', 'fu', 'r1', 're'] },
      { lb: '3', titel: 'Gebrochen-rationale Funktionen', typen: ['r2', 'rz', 'ru'] },
      { lb: '4', titel: 'Bruchterme und Bruchgleichungen', typen: ['q3', 'oa', 'ob', 'oc', 'od', 'og', 'oh', 'oi'] },
      { lb: '5', titel: 'Laplace-Experimente', typen: ['w1', 'w2', 'wf', 'we', 'wz', 'wu'] },
      { lb: '6', titel: 'Lineare Gleichungssysteme', typen: ['l1', 'lg', 'ls', 'l2', 'lf', 'le', 'lz', 'lu'] },
      { lb: '7', titel: 'Kreis und Zylinder', typen: ['j1', 'j2', 'j3', 'j4'] } ] },
    { jg: 9, lbs: [
      { lb: '1', titel: 'Quadratwurzeln', typen: ['s1', 's2', 's3', 's4', 'sf', 'se', 'su'] },
      { lb: '2', titel: 'Quadratische Funktionen und Gleichungen', typen: ['k1', 'k2', 'k3', 'kz', 'kf', 'ke', 'ku', 'k4', 'k5'] },
      { lb: '3', titel: 'Wahrscheinlichkeit verknüpfter Ereignisse', typen: ['u1', 'u2', 'u3', 'uz', 'uf', 'ue'] },
      { lb: '4', titel: 'Ähnlichkeit und Strahlensatz', typen: ['h1', 'h2', 'h3', 'hf', 'he'] },
      { lb: '5', titel: 'Potenzfunktionen, Erweiterung des Potenzbegriffs', typen: ['n1', 'n2', 'n3', 'n4', 'nf'] },
      { lb: '6', titel: 'Satz des Pythagoras', typen: ['y1', 'y2', 'y3', 'yf', 'ye', 'yu'] },
      { lb: '7.1', titel: 'Trigonometrie am rechtwinkligen Dreieck', typen: ['o1', 'o2', 'o3', 'o4', 'of', 'ou'] },
      { lb: '7.2', titel: 'Einheitskreis, Sinus- und Kosinussatz', typen: ['o5', 'o6'] } ] },
    { jg: 10, lbs: [
      { lb: '1', titel: 'Exponentielles Wachstum und Logarithmus', typen: ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'xz', 'xf', 'xe', 'xu'] },
      { lb: '2', titel: 'Zusammengesetzte Zufallsexperimente', typen: ['z1', 'z2', 'z3', 'z4', 'z5', 'zz', 'zf', 'ze', 'zu'] },
      { lb: '3', titel: 'Sinus- und Kosinusfunktion', typen: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'cz', 'cf', 'ce', 'cu'] },
      { lb: '4', titel: 'Ganzrationale Funktionen', typen: ['i1', 'i2', 'i3', 'i4', 'i5', 'iz', 'if', 'ie', 'iu'] },
      { lb: '5', titel: 'Raumgeometrie', typen: ['m1', 'mz', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'mf', 'me', 'mu'] } ] },
    { jg: 11, lbs: [
      { lb: '1', titel: 'Spezielle Eigenschaften von Funktionen', typen: ['fa', 'fb', 'fc', 'fd', 'fg', 'fh', 'fi', 'fj', 'fk', 'fl', 'fm', 'fo', 'fp'] },
      { lb: '2', titel: 'Gebrochen-rationale Funktionen: Grenzwerte und Asymptoten', typen: ['qa', 'qb', 'qc', 'qd', 'qg', 'qh', 'qi', 'qj', 'qk', 'ql', 'qm', 'qn', 'qo'] },
      { lb: '3', titel: 'Bedingte Wahrscheinlichkeit, Unabhängigkeit', typen: ['ua', 'ub', 'uc', 'ud', 'ug', 'uh', 'ui', 'uj', 'uk', 'ul', 'um', 'un', 'uo'] },
      { lb: '4.1', titel: 'Lokales und globales Differenzieren', typen: ['da', 'dl', 'dm', 'db', 'dc', 'dn', 'dd', 'dp', 'dq', 'dk'] },
      { lb: '4.2', titel: 'Untersuchung ganzrationaler Funktionen mit der Ableitung', typen: ['dg', 'dh', 'dr', 'ds', 'dt', 'dw', 'dx', 'dy', 'dj', 'dv'] } ] },
    { jg: 12, lbs: [
      { lb: '1.1', titel: 'Ganzrationale Funktionen mit Parametern, Stammfunktion', typen: ['g6', 'g7', 'g8', 'g9', 'gz', 'gk', 'gj', 'gw'] },
      { lb: '1.2', titel: 'Natürliche Exponentialfunktion, Produkt- und Kettenregel', typen: ['ea', 'eb', 'ec', 'ed', 'eg', 'eh', 'ez', 'ek', 'ej', 'eu'] },
      { lb: '1.3', titel: 'Sinus- und Kosinusfunktion ableiten', typen: ['c7', 'c8', 'c9', 'cg', 'ch'] },
      { lb: '2', titel: 'Zufallsgrößen und Binomialverteilung', typen: ['ba', 'bb', 'bc', 'bg', 'bh', 'bi', 'bj', 'bl', 'bm', 'bn', 'bo'] },
      { lb: '3', titel: 'Einseitiger Signifikanztest', typen: ['sa', 'sb', 'sc', 'sd', 'sg', 'sh', 'si', 'sj'] },
      { lb: '4.1', titel: 'Gebrochen-rationale Funktionen, Quotientenregel', typen: ['ra', 'rb', 'rc', 'rd', 'rg'] },
      { lb: '4.2', titel: 'Wurzelfunktion, Umkehrfunktion', typen: ['wa', 'wb', 'wc', 'wd', 'wy', 'wg', 'wh'] },
      { lb: '4.3', titel: 'Natürliche Logarithmusfunktion', typen: ['na', 'nb', 'nc', 'nd', 'ng', 'nh', 'ni'] },
      { lb: '5', titel: 'Koordinatengeometrie im Raum', typen: ['va', 'vb', 'vc', 'vd', 'vg', 'vh', 'vi', 'vj', 'vk', 'vl', 'vm', 'vn'] } ] },
    { jg: 13, lbs: [
      { lb: '1', titel: 'Flächeninhalt und bestimmtes Integral', typen: ['ia', 'ib', 'ic', 'id', 'ig', 'ih', 'ij', 'ik', 'il', 'im', 'io', 'ip', 'iq', 'ir', 'it'] },
      { lb: '2', titel: 'Normalverteilung', typen: ['nj', 'nk', 'nl', 'nm', 'no', 'np', 'nq', 'ns', 'nt', 'nv', 'nw', 'nx'] },
      { lb: '3', titel: 'Geraden und Ebenen im Raum', typen: ['ja', 'jb', 'jc', 'jd', 'jg', 'jh', 'ji', 'jk', 'jl', 'jm', 'jn', 'jp', 'jq', 'jr', 'js', 'jt', 'ju', 'jv', 'jw', 'jx', 'jy', 'jz'] },
      { lb: '4', titel: 'Anwendungen der Differential- und Integralrechnung', typen: ['la', 'lb', 'lc', 'ld', 'lh', 'li', 'lj', 'lk', 'lm', 'lo'] } ] }
  ];
  /* Buchkapitel (Lambacher Schweizer) je Jgst. und Lernbereich – wird beim Bauen der Seite aus der
     Kapitelzuordnung der Seite erzeugt (gw/kapitel.js); hier nur der Platzhalter. */
  GW.kapitel = GW.kapitel || {};

  /* Selbst üben (Luca 22.12.2026, Fragebogen A5/B1): Themen quer über die Jahrgangsstufen und typische Fehler.
     Themen gehen nach Lernbereich („Jgst|LB“, LB auch nur Hauptnummer); jeder Lernbereich mit Aufgaben braucht ein Thema (Test). */
  GW.themen = [
    { id: 'zahl', name: 'Zahlen, Größen, Prozent', lb: ['5|1', '5|3', '5|4.1', '6|1', '6|3'] },
    { id: 'term', name: 'Terme und Gleichungen', lb: ['7|1', '7|3', '8|4', '8|6', '9|1'] },
    { id: 'fkt', name: 'Funktionen und Ableitung', lb: ['8|1', '8|2', '8|3', '9|2', '9|5', '10|1', '10|3', '10|4', '11|1', '11|2', '11|4', '12|1', '12|4', '13|1', '13|4'] },
    { id: 'geo', name: 'Geometrie und Vektoren', lb: ['5|2', '5|4.2', '6|2', '7|2', '7|5', '8|7', '9|4', '9|6', '9|7', '10|5', '12|5', '13|3'] },
    { id: 'sto', name: 'Daten und Zufall', lb: ['7|4', '8|5', '9|3', '10|2', '11|3', '12|2', '12|3', '13|2'] }
  ];
  GW.themaVon = function (jg, lb) {
    var a = jg + '|' + lb, b = jg + '|' + String(lb).split('.')[0], r = null;
    GW.themen.forEach(function (t) { if (t.lb.indexOf(a) >= 0 || t.lb.indexOf(b) >= 0) r = t.id; });
    return r;
  };
  /* Typische Fehler: Aufgabentypen, in denen genau diese Falle steckt („Fehler finden“ mit dieser Fehlerart
     oder Aufgaben, deren Prüfung die typische Falschantwort erkennt). Geübt wird nur im gewählten Jgst.-Bereich. */
  GW.fehlerArten = [
    { id: 'vz', name: 'Vorzeichen und Minus vor der Klammer', typen: 'ag ah al ta tc tm b2 t1 t2 tf g1 g2 gf l1 lf k3 kf i2 i3 if c3 cf cg c7 vc vl ia ib ja jd ji jv jx fc fd fh fm qb qg qj' },
    { id: 'br', name: 'Brüche (Kehrwert, Hauptnenner, Kürzen)', typen: 'b1 b2 b3 b4 br bs bw bf be bu q3 s3 n3 n4 nf hf w1 wf uf zf ra rd' },
    { id: 'kl', name: 'Klammern und Punkt vor Strich', typen: 'ah ti tm tn b4 bf t1 t2 tf g2 gf l1 lf q1 q2 eb ek' },
    { id: 'bi', name: 'Quadrat und binomische Formeln', typen: 't3 t4 tf s4 sf y1 yf k1 k3 mf vd vl' },
    { id: 'wu', name: 'Wurzeln', typen: 's1 s2 s3 s4 sf se su y1 yf n3 nf wb wc wg vd vl jr js jx' },
    { id: 'po', name: 'Potenzen und Logarithmus', typen: 'tc q1 q2 q3 qf qe qu n3 n4 nf x4 x5 xf na ng' },
    { id: 'gl', name: 'Gleichungen umformen (durch x geteilt, Lösung verloren)', typen: 'ai tk g1 g2 gf gu l1 lf n2 k3 kf i3 i4 if x5 xf of ec nc qa qk ql qm' },
    { id: 'ei', name: 'Einheiten', typen: 'e1 e2 ef ee ma mi em v1 v2 vz a1 a2 af j1 j2 j3 j4 m2 m3 m4 mf c1' },
    { id: 'ws', name: 'Wahrscheinlichkeit (Pfadregeln, Gegenereignis)', typen: 'w1 w2 wf u2 u3 uf z1 z3 z4 zf bh bi bm sh nm no np nv ua ub ud ug uh um' },
    { id: 'ab', name: 'Ableiten (innere Ableitung, Produkt-, Quotientenregel)', typen: 'db dc dk ea eb ek c7 c8 cg ra rc rd wb wc wg nb ng g6 gk la lb lm dl dq dy' },
    { id: 'in', name: 'Integrieren (Stammfunktion, Grenzen, Vorzeichen der Fläche)', typen: 'g6 g7 gk ia ib ic id ik il ip iq lk' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
