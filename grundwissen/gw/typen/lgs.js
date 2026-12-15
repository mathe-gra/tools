/* Grundwissen-Trainer – Lineare Gleichungssysteme (Themen-Ausbau Paket 6, M8 LB 6).
   LehrplanPLUS: Sachzusammenhänge mit einem LGS beschreiben; LGS mit zwei Unbekannten graphisch und rechnerisch
   (z. B. Einsetzungsverfahren) lösen; Aussagen zur Lösbarkeit und Lösungsvielfalt formulieren und veranschaulichen.
   Typen nr 71–78: l1 rechnerisch lösen (Einsetzungs-, Gleichsetzungs-, Additionsverfahren), lg graphisch lösen,
   ls Sachaufgabe, l2 Anzahl der Lösungen, lf Fehler finden, le Entscheiden, lz Zuordnen LGS ↔ Geradenpaar, lu Umkehraufgabe.
   Lösungen ganzzahlig (ohne Taschenrechner). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, z = GW.zahl, X = GW.var('x'), Y = GW.var('y');
  function q(v) { return GW.istQ(v) ? v : Q(v); }
  /* Gleichungen als HTML */
  function allg(a, b, c) { return GW.summe([[a, X], [b, Y]]) + ' = ' + GW.q(q(c)); }          // a·x + b·y = c
  function yForm(m, t) { return Y + ' = ' + GW.summe([[m, X], [t, '']]); }                       // y = m·x + t
  function sys(e1, e2) { return 'I: ' + e1 + '<br>II: ' + e2; }
  function pkt(x, y) { return '(' + z(x) + ' | ' + z(y) + ')'; }
  function wert(a, b, x, y) { return q(a).mul(q(x)).add(q(b).mul(q(y))); }
  function plus(t) { return t < 0 ? ' − ' + -t : t > 0 ? ' + ' + t : ''; }
  function rnd(r, a, b, ohne) { for (;;) { var v = r.int(a, b); if (v !== 0 && (!ohne || ohne.indexOf(v) < 0)) return v; } }

  /* zwei Zahlfelder x, y lesen (leer/ungültig zählt nicht) */
  function zwei(w, ids) {
    ids = ids || ['x', 'y']; var v = [], leer = 0;
    for (var i = 0; i < 2; i++) {
      var r = GW.pruefZahl(w[ids[i]], Q(0));
      if (r.ungueltig) { if (r.leer) { leer++; continue; } return { fehler: r }; }
      v.push(r.z.q);
    }
    if (leer === 2) return { fehler: { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } };
    if (leer) return { fehler: { ungueltig: true, tipp: 'Bitte beide Felder ausfüllen.' } };
    return { v: v };
  }
  /* Prüfung eines Zahlenpaars gegen ein LGS: E = [[a, b, c], [a, b, c]] (a x + b y = c) */
  function pruefPaar(w, E, x0, y0, extra) {
    var e = zwei(w); if (e.fehler) return e.fehler;
    var u = e.v[0], v = e.v[1];
    if (u.eq(q(x0)) && v.eq(q(y0))) return { ok: true };
    if (extra) { var t = extra(u, v); if (t) return { ok: false, tipp: t }; }
    if (u.eq(q(y0)) && v.eq(q(x0))) return { ok: false, falsch: ['x', 'y'], tipp: 'x und y vertauscht: Das Zahlenpaar heißt (x | y).' };
    var ok = E.map(function (g) { return wert(g[0], g[1], u, v).eq(q(g[2])); });
    if (u.eq(q(x0))) return { ok: false, falsch: ['y'], tipp: 'x stimmt. y durch Einsetzen von x = ' + z(x0) + ' in eine der Gleichungen berechnen.' };
    if (ok[0] !== ok[1]) return { ok: false, tipp: 'Probe: ' + pkt(u, v) + ' erfüllt Gleichung ' + (ok[0] ? 'I' : 'II') + ', aber nicht ' + (ok[0] ? 'II' : 'I') + '. Die Lösung muss <b>beide</b> Gleichungen erfüllen.' };
    if (u.eq(q(x0).neg())) return { ok: false, falsch: ['x', 'y'], tipp: 'Vorzeichen von x prüfen – Probe in beiden Gleichungen.' };
    return { ok: false, tipp: 'Probe: ' + pkt(u, v) + ' in beide Gleichungen einsetzen – beide müssen stimmen.' };
  }

  /* ===== l1 – LGS rechnerisch lösen (M8 LB 6) ===== */
  function l1(p) {
    var x0 = p.x, y0 = p.y, e1, e2, E, weg, tipp;
    if (p.v === 'einsetz') {   // I: a x + b y = c, II: y = m x + t
      var t = y0 - p.m * x0, c = p.a * x0 + p.b * y0, k = p.a + p.b * p.m;
      e1 = allg(p.a, p.b, c); e2 = yForm(p.m, t); E = [[p.a, p.b, c], [-p.m, 1, t]];
      tipp = 'Einsetzungsverfahren: Den Term für y aus II in Gleichung I einsetzen, nach x auflösen, dann y berechnen.';
      weg = ['II in I einsetzen: ' + GW.summe([[p.a, X]]) + ' ' + (p.b < 0 ? '− ' + (p.b === -1 ? '' : -p.b + ' · ') : '+ ' + (p.b === 1 ? '' : p.b + ' · ')) + '(' + GW.summe([[p.m, X], [t, '']]) + ') = ' + z(c),
        GW.summe([[k, X], [p.b * t, '']]) + ' = ' + z(c) + ' ⇒ ' + GW.summe([[k, X]]) + ' = ' + z(c - p.b * t) + ' ⇒ ' + X + ' = ' + z(x0),
        'In II: ' + Y + ' = ' + z(p.m) + ' · ' + GW.zk(x0) + plus(t) + ' = ' + z(y0)];
    } else if (p.v === 'gleich') {   // I: y = m1 x + t1, II: y = m2 x + t2
      var t1 = y0 - p.m1 * x0, t2 = y0 - p.m2 * x0;
      e1 = yForm(p.m1, t1); e2 = yForm(p.m2, t2); E = [[-p.m1, 1, t1], [-p.m2, 1, t2]];
      tipp = 'Gleichsetzungsverfahren: Beide Terme für y gleichsetzen, nach x auflösen, dann y berechnen.';
      weg = ['Gleichsetzen: ' + GW.summe([[p.m1, X], [t1, '']]) + ' = ' + GW.summe([[p.m2, X], [t2, '']]),
        GW.summe([[p.m1 - p.m2, X]]) + ' = ' + z(t2 - t1) + ' ⇒ ' + X + ' = ' + z(x0),
        'In I: ' + Y + ' = ' + z(p.m1) + ' · ' + GW.zk(x0) + plus(t1) + ' = ' + z(y0)];
    } else {   // Additionsverfahren: I: a1 x + b y = c1, II: a2 x − b y = c2
      var c1 = p.a1 * x0 + p.b * y0, c2 = p.a2 * x0 - p.b * y0;
      e1 = allg(p.a1, p.b, c1); e2 = allg(p.a2, -p.b, c2); E = [[p.a1, p.b, c1], [p.a2, -p.b, c2]];
      tipp = 'Additionsverfahren: Die y-Glieder heben sich beim Addieren von I und II weg. Dann x berechnen und in I einsetzen.';
      weg = ['I + II: ' + GW.summe([[p.a1 + p.a2, X]]) + ' = ' + z(c1 + c2) + ' ⇒ ' + X + ' = ' + z(x0),
        'In I: ' + GW.summe([[p.a1 * x0, ''], [p.b, Y]]) + ' = ' + z(c1) + ' ⇒ ' + GW.summe([[p.b, Y]]) + ' = ' + z(c1 - p.a1 * x0) + ' ⇒ ' + Y + ' = ' + z(y0)];
    }
    weg.push('L = {' + pkt(x0, y0) + '}  (Probe in I und II ✓)');
    return {
      frage: 'Das lineare Gleichungssystem lösen:', term: sys(e1, e2),
      felder: [{ id: 'x', art: 'zahl', vor: 'x =' }, { id: 'y', art: 'zahl', vor: 'y =' }], tipp: tipp,
      pruefe: function (w) { return pruefPaar(w, E, x0, y0); },
      loesung: 'L = {' + pkt(x0, y0) + '}', weg: weg, muster: { x: String(x0), y: String(y0) }, sig: 'l1|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'l1', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['x und y vertauscht', 'Nur eine Gleichung geprüft (Probe fehlt)', 'Beim Einsetzen Klammer bzw. Vorzeichen vergessen'],
    nr: 71, titel: 'LGS rechnerisch lösen', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: l1,
    gen: function (r) {
      for (;;) {
        var x = r.int(-5, 5), y = r.int(-5, 5), v = r.pick(['einsetz', 'einsetz', 'gleich', 'add']), p = { v: v, x: x, y: y };
        if (x === y || (x === 0 && y === 0)) continue;
        if (v === 'einsetz') { p.m = rnd(r, -3, 3); p.a = rnd(r, -5, 5); p.b = rnd(r, -4, 4); if (p.a + p.b * p.m === 0 || Math.abs(y - p.m * x) > 12) continue; }
        else if (v === 'gleich') { p.m1 = rnd(r, -3, 3); p.m2 = rnd(r, -3, 3, [p.m1]); if (Math.abs(y - p.m1 * x) > 12 || Math.abs(y - p.m2 * x) > 12) continue; }
        else { p.a1 = rnd(r, -4, 5); p.a2 = rnd(r, -4, 5); p.b = rnd(r, -4, 4); if (p.a1 + p.a2 === 0) continue; }
        return l1(p);
      }
    } });

  /* ===== lg – LGS graphisch lösen (M8 LB 6) ===== */
  function zweiGeraden(m1, t1, m2, t2) {
    var s1 = GW.svgGerade(m1, t1, false), s2 = GW.svgGerade(m2, t2, false);
    var l2 = s2.match(/<line [^>]*class="gr"\/>/)[0].replace('class="gr"', 'class="gr g2"');
    return s1.replace('</svg>', l2 + '</svg>').replace('aria-label="Gerade im Koordinatensystem"', 'aria-label="Zwei Geraden im Koordinatensystem"');
  }
  GW.svgZweiGeraden = zweiGeraden;
  function lg(p) {
    var m1 = Q(p.m1[0], p.m1[1]), m2 = Q(p.m2[0], p.m2[1]), t1 = Q(p.t1), t2 = Q(p.t2);
    var E = [[m1.neg(), 1, t1], [m2.neg(), 1, t2]], x0 = Q(p.x), y0 = Q(p.y);
    return {
      frage: 'Die Geraden zu den beiden Gleichungen eines LGS sind gezeichnet. Die Lösung des LGS ablesen:', term: '', bild: zweiGeraden(m1, t1, m2, t2),
      felder: [{ id: 'x', art: 'zahl', vor: 'x =' }, { id: 'y', art: 'zahl', vor: 'y =' }],
      tipp: 'Die Lösung ist der Schnittpunkt der beiden Geraden: x-Wert und y-Wert ablesen.',
      pruefe: function (w) {
        return pruefPaar(w, E, x0, y0, function (u, v) {
          if (u.isZero() && (v.eq(t1) || v.eq(t2))) return 'Das ist der Schnittpunkt einer Geraden mit der y-Achse. Gesucht ist der Schnittpunkt der beiden Geraden miteinander.';
          return '';
        });
      },
      loesung: 'Schnittpunkt ' + pkt(x0, y0) + ', also L = {' + pkt(x0, y0) + '}',
      weg: ['Die beiden Geraden schneiden sich im Punkt ' + pkt(x0, y0) + '.', 'Probe mit den Geradengleichungen I: ' + yForm(m1, t1) + ' und II: ' + yForm(m2, t2) + ' – beide ergeben für x = ' + z(x0) + ' den Wert y = ' + z(y0) + ' ✓'],
      muster: { x: String(p.x), y: String(p.y) }, sig: 'lg|' + JSON.stringify(p), daten: p
    };
  }
  var MG = [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [0, 1]];
  GW.typ({ id: 'lg', op: 'graphisch lösen', afb: 'I', k: ['K4'], fehler: ['x und y beim Ablesen vertauscht', 'Schnittpunkt mit der y-Achse statt Schnittpunkt der Geraden abgelesen'],
    nr: 72, titel: 'LGS graphisch lösen', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: lg,
    gen: function (r) {
      for (;;) {
        var x = r.int(-5, 5), y = r.int(-5, 5), a = r.pick(MG), b = r.pick(MG);
        if (a[0] * b[1] === b[0] * a[1] || x === y) continue;
        var t1 = Q(y).sub(Q(a[0], a[1]).mul(Q(x))), t2 = Q(y).sub(Q(b[0], b[1]).mul(Q(x)));
        if (!t1.isInt() || !t2.isInt() || Math.abs(t1.n) > 6 || Math.abs(t2.n) > 6 || t1.eq(t2)) continue;
        if (x === 0) continue;   // Schnittpunkt nicht auf der y-Achse (sonst wäre der Achsen-Fehler richtig)
        return lg({ m1: a, t1: t1.n, m2: b, t2: t2.n, x: x, y: y });
      }
    } });

  /* ===== ls – Sachaufgabe mit LGS (M8 LB 6) ===== */
  function ls(p) {
    var frage, f, E, x0, y0, weg, tipp, extra = null;
    if (p.k === 'hof') {
      x0 = p.h; y0 = p.k2; var K = x0 + y0, B = 2 * x0 + 4 * y0;
      frage = 'Auf einem Hof leben Hühner und Kaninchen, zusammen ' + K + ' Tiere mit ' + B + ' Beinen. Wie viele Hühner und wie viele Kaninchen sind es?';
      f = [{ id: 'x', art: 'zahl', vor: 'Hühner:' }, { id: 'y', art: 'zahl', vor: 'Kaninchen:' }]; E = [[1, 1, K], [2, 4, B]];
      tipp = 'x Hühner, y Kaninchen: I: x + y = ' + K + ' (Tiere), II: 2x + 4y = ' + B + ' (Beine).';
      weg = ['x Hühner, y Kaninchen: I: x + y = ' + K + ', II: 2x + 4y = ' + B, 'Aus I: x = ' + K + ' − y, in II: 2(' + K + ' − y) + 4y = ' + B + ' ⇒ 2y = ' + (B - 2 * K) + ' ⇒ y = ' + y0, 'x = ' + K + ' − ' + y0 + ' = ' + x0 + ': ' + x0 + ' Hühner, ' + y0 + ' Kaninchen'];
    } else if (p.k === 'kino') {
      x0 = p.e; y0 = p.ki; var N = x0 + y0, S = p.pe * x0 + p.pk * y0;
      frage = 'Ein Kino hat an einem Nachmittag ' + N + ' Karten verkauft: Erwachsene zahlen ' + p.pe + ' €, Kinder ' + p.pk + ' €. Die Einnahmen betragen ' + S + ' €. Wie viele Karten für Erwachsene und wie viele für Kinder wurden verkauft?';
      f = [{ id: 'x', art: 'zahl', vor: 'Erwachsene:' }, { id: 'y', art: 'zahl', vor: 'Kinder:' }]; E = [[1, 1, N], [p.pe, p.pk, S]];
      tipp = 'x Erwachsene, y Kinder: I: x + y = ' + N + ' (Karten), II: ' + p.pe + 'x + ' + p.pk + 'y = ' + S + ' (Euro).';
      weg = ['x Erwachsene, y Kinder: I: x + y = ' + N + ', II: ' + p.pe + 'x + ' + p.pk + 'y = ' + S, 'Aus I: y = ' + N + ' − x, in II: ' + p.pe + 'x + ' + p.pk + '(' + N + ' − x) = ' + S + ' ⇒ ' + (p.pe - p.pk) + 'x = ' + (S - p.pk * N) + ' ⇒ x = ' + x0, 'y = ' + N + ' − ' + x0 + ' = ' + y0];
    } else {   // zwei Zahlen: Summe und Differenz
      x0 = p.a; y0 = p.b;
      frage = 'Die Summe zweier Zahlen ist ' + (x0 + y0) + ', ihre Differenz (größere minus kleinere) ist ' + (x0 - y0) + '. Wie heißen die beiden Zahlen?';
      f = [{ id: 'x', art: 'zahl', vor: 'größere Zahl:' }, { id: 'y', art: 'zahl', vor: 'kleinere Zahl:' }]; E = [[1, 1, x0 + y0], [1, -1, x0 - y0]];
      tipp = 'x größere, y kleinere Zahl: I: x + y = ' + (x0 + y0) + ', II: x − y = ' + (x0 - y0) + '. Additionsverfahren: I + II.';
      weg = ['I: x + y = ' + (x0 + y0) + ', II: x − y = ' + (x0 - y0), 'I + II: 2x = ' + 2 * x0 + ' ⇒ x = ' + x0, 'y = ' + (x0 + y0) + ' − ' + x0 + ' = ' + y0];
      extra = function (u, v) { return u.eq(Q(x0 - y0)) && v.eq(Q(y0)) ? 'Die Differenz ist nicht die größere Zahl – zwei Gleichungen aufstellen: x + y und x − y.' : ''; };
    }
    if (p.k !== 'zahl') extra = function (u, v) { return u.add(v).eq(Q(E[0][2])) && !(u.eq(Q(y0)) && v.eq(Q(x0))) ? 'Die Gesamtzahl ' + E[0][2] + ' stimmt, die zweite Angabe (' + (p.k === 'hof' ? 'Beine' : 'Einnahmen') + ') aber nicht. Beide Gleichungen müssen erfüllt sein.' : ''; };
    var ids = ['x', 'y'];
    return {
      frage: frage, term: '', felder: f, tipp: tipp,
      pruefe: function (w) {
        var e = zwei(w, ids); if (e.fehler) return e.fehler;
        if (e.v.some(function (v) { return !v.isInt() || v.n < 0; }) && p.k !== 'zahl') return { ok: false, tipp: 'Anzahlen sind natürliche Zahlen. ' + tipp };
        if (p.k !== 'zahl' && e.v[0].eq(Q(y0)) && e.v[1].eq(Q(x0))) return { ok: false, falsch: ['x', 'y'], tipp: 'Vertauscht: Probe mit den ' + (p.k === 'hof' ? 'Beinen' : 'Einnahmen') + ' machen – welche Zahl gehört zu welcher Angabe?' };
        return pruefPaar(w, E, x0, y0, extra);
      },
      loesung: f[0].vor + ' ' + x0 + ', ' + f[1].vor + ' ' + y0, weg: weg, muster: { x: String(x0), y: String(y0) }, sig: 'ls|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ls', op: 'Sachaufgabe modellieren und lösen', afb: 'II', k: ['K3', 'K5'], fehler: ['Nur eine Gleichung aufgestellt', 'Variablen beim Antworten vertauscht', 'Zweite Bedingung (Beine, Einnahmen) nicht geprüft'],
    nr: 73, titel: 'Sachaufgabe mit LGS', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: ls,
    gen: function (r) {
      var k = r.pick(['hof', 'kino', 'zahl']);
      for (;;) {
        if (k === 'hof') { var h = r.int(3, 20), k2 = r.int(2, 15); if (h === k2) continue; return ls({ k: k, h: h, k2: k2 }); }
        if (k === 'kino') { var e = r.int(5, 40), ki = r.int(5, 40), pe = r.int(7, 12), pk = r.int(3, pe - 2); if (e === ki) continue; return ls({ k: k, e: e, ki: ki, pe: pe, pk: pk }); }
        var a = r.int(5, 40), b = r.int(1, a - 1); if (a - b === b) continue; return ls({ k: k, a: a, b: b });
      }
    } });

  /* ===== l2 – Anzahl der Lösungen (M8 LB 6) ===== */
  var ANZ = [{ w: 'eine', h: 'genau eine Lösung' }, { w: 'keine', h: 'keine Lösung' }, { w: 'unendlich', h: 'unendlich viele Lösungen' }];
  function l2(p) {
    // Grundgerade y = m x + t; II: k · (−m x + y) = k · t + d (d ≠ 0: parallel) bzw. andere Steigung
    var m = p.m, t = p.t, e1 = p.yf ? yForm(m, t) : allg(-m * p.k1, p.k1, t * p.k1), e2, art = p.art, m2 = art === 'eine' ? p.m2 : m, t2;
    t2 = art === 'unendlich' ? t : art === 'keine' ? t + p.d : p.t2;
    e2 = allg(-m2 * p.k2, p.k2, t2 * p.k2);
    var felder = [GW.wahl('n', 'Das LGS hat', ANZ)];
    var beschr = art === 'eine' ? 'verschiedene Steigungen (' + z(m) + ' und ' + z(m2) + ') ⇒ die Geraden schneiden sich in genau einem Punkt ⇒ genau eine Lösung'
      : art === 'keine' ? 'gleiche Steigung ' + z(m) + ', verschiedene y-Achsenabschnitte ⇒ parallele Geraden ⇒ keine Lösung' : 'gleiche Steigung und gleicher y-Achsenabschnitt ⇒ dieselbe Gerade ⇒ unendlich viele Lösungen';
    return {
      frage: 'Wie viele Lösungen hat das lineare Gleichungssystem?', term: sys(e1, e2), felder: felder,
      tipp: 'Beide Gleichungen nach y auflösen und Steigung und y-Achsenabschnitt vergleichen.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { n: art }, function () {
          if (w.n === 'eine') return 'Nach y aufgelöst haben beide Gleichungen dieselbe Steigung ' + z(m) + ' – die Geraden schneiden sich nicht in genau einem Punkt.';
          if (art === 'eine') return 'Nach y aufgelöst sind die Steigungen verschieden – die Geraden schneiden sich.';
          return w.n === 'keine' ? 'Gleiche Steigung – aber auch der y-Achsenabschnitt ist gleich: Es ist dieselbe Gerade.' : 'Gleiche Steigung, aber verschiedene y-Achsenabschnitte: Die Geraden sind parallel.';
        });
      },
      loesung: 'Das LGS hat ' + ANZ.filter(function (a) { return a.w === art; })[0].h + '.',
      weg: ['Nach y auflösen: I: ' + yForm(m, t) + ', II: ' + yForm(m2, t2), beschr],
      muster: { n: art }, sig: 'l2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'l2', op: 'entscheiden (Lösbarkeit)', afb: 'II', k: ['K1', 'K4'], fehler: ['Gleichungen nicht nach y aufgelöst und deshalb Vielfache nicht erkannt', 'Parallele und identische Geraden verwechselt'],
    nr: 74, titel: 'Anzahl der Lösungen eines LGS', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: l2,
    gen: function (r) {
      for (;;) {
        var p = { art: r.pick(['eine', 'keine', 'unendlich']), m: rnd(r, -3, 3), t: r.int(-6, 6), yf: r.chance(0.4), k1: rnd(r, -2, 3), k2: rnd(r, -3, 3, [1]) };
        if (p.art === 'eine') { p.m2 = rnd(r, -3, 3, [p.m]); p.t2 = r.int(-6, 6); }
        if (p.art === 'keine') p.d = rnd(r, -4, 4);
        return l2(p);
      }
    } });

  /* ===== lf – Fehler finden: Einsetzungsverfahren (M8 LB 6) ===== */
  var ARTEN_L = [{ w: 'klammer', h: 'Klammer falsch aufgelöst' }, { w: 'zusammen', h: 'Falsch zusammengefasst' }, { w: 'seite', h: 'Vorzeichenfehler beim Seitenwechsel' }, { w: 'zweite', h: 'Zweite Unbekannte falsch berechnet' }];
  function schritteL(p, err) {
    var a = p.a, b = p.b, m = p.m, t = p.t, c = p.c, S = [];
    var bt = err === 'klammer' ? t : b * t, k = a + b * m + (err === 'zusammen' ? p.d : 0), rechts = err === 'seite' ? c + bt : c - bt;
    var x = Q(rechts, k), y = Q(m).mul(x).add(Q(t)).add(Q(err === 'zweite' ? p.d : 0));
    S.push(GW.summe([[a, X]]) + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' · (' + GW.summe([[m, X], [t, '']]) + ') = ' + z(c));
    S.push(GW.summe([[a, X], [b * m, X], [bt, '']]) + ' = ' + z(c));
    S.push(GW.summe([[k, X], [bt, '']]) + ' = ' + z(c));
    S.push(GW.summe([[k, X]]) + ' = ' + z(rechts));
    S.push(X + ' = ' + z(x));
    S.push(Y + ' = ' + z(m) + ' · ' + (x.n < 0 ? '(' + z(x) + ')' : z(x)) + plus(t) + ' = ' + z(y));
    return { S: S, x: x, y: y };
  }
  function lf(p) {
    var f = schritteL(p, p.err), ok = schritteL(p, ''), k = { klammer: 2, zusammen: 3, seite: 4, zweite: 6 }[p.err];
    return GW.fehlerAufgabe({ term: 'Einsetzungsverfahren für I: ' + allg(p.a, p.b, p.c) + ', II: ' + yForm(p.m, p.t), schritte: f.S, k: k, art: p.err, arten: ARTEN_L, richtig: ok.S.concat(['L = {' + pkt(ok.x, ok.y) + '}']),
      sig: 'lf|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  function nettQ(x) { return (x.n * 100) % x.d === 0; }
  GW.typ({ id: 'lf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Beim Ausmultiplizieren nur das erste Glied der Klammer multipliziert', 'Vorzeichen beim Seitenwechsel vergessen', 'y mit falschem Wert berechnet'],
    nr: 75, titel: 'Fehler finden: Einsetzungsverfahren', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: lf,
    gen: function (r) {
      for (;;) {
        var x = r.int(-4, 5), y = r.int(-5, 5), p = { m: rnd(r, -3, 3), a: rnd(r, -4, 5), b: rnd(r, -4, 4, [1, -1]), err: r.pick(['klammer', 'klammer', 'zusammen', 'seite', 'seite', 'zweite']), d: r.pick([-2, -1, 1, 2]) };
        p.t = y - p.m * x; p.c = p.a * x + p.b * y;
        if (Math.abs(p.t) > 9 || p.t === 0 || p.a + p.b * p.m === 0) continue;
        if (p.err === 'zusammen' && p.a + p.b * p.m + p.d === 0) continue;
        var f = schritteL(p, p.err);
        if (!isFinite(f.x.val()) || !nettQ(f.x) || f.x.eq(Q(x)) && p.err !== 'zweite') continue;
        if (p.err === 'seite' && p.b * p.t === 0) continue;
        return lf(p);
      }
    } });

  /* ===== le – Entscheiden und begründen: LGS (M8 LB 6) ===== */
  function le(p) {
    var o = { sig: 'le|' + JSON.stringify(p), daten: p };
    if (p.t === 'probe') {
      var c1 = p.a1 * p.x + p.b1 * p.y, c2 = p.a2 * p.x + p.b2 * p.y, u = p.x, v = p.wahr ? p.y : p.y + p.d;
      // falsche Variante: (u|v) erfüllt nur I → I so wählen, dass b1 = 0? Stattdessen: c1 passend zu (u|v)
      if (!p.wahr) c1 = p.a1 * u + p.b1 * v;
      var w1 = p.a1 * u + p.b1 * v, w2 = p.a2 * u + p.b2 * v;
      o.aussage = 'Das Zahlenpaar ' + pkt(u, v) + ' ist die Lösung des LGS  I: ' + allg(p.a1, p.b1, c1) + ',  II: ' + allg(p.a2, p.b2, c2) + '.';
      o.wahr = p.wahr;
      o.R = p.wahr ? 'Einsetzen: I: ' + z(w1) + ' = ' + z(c1) + ' ✓, II: ' + z(w2) + ' = ' + z(c2) + ' ✓ – beide Gleichungen sind erfüllt.' : 'Einsetzen: I: ' + z(w1) + ' = ' + z(c1) + ' ✓, aber II: ' + z(w2) + ' ≠ ' + z(c2) + ' – Gleichung II ist nicht erfüllt.';
      o.G = p.wahr ? 'Ein LGS aus zwei Gleichungen hat zwei Lösungen – eine pro Gleichung.' : 'Einsetzen in Gleichung I ergibt ' + z(c1) + ' – also ist ' + pkt(u, v) + ' die Lösung.';
      o.S = p.wahr ? 'Gleichung I ist erfüllt.' : 'Die beiden Zahlen ' + z(u) + ' und ' + z(v) + ' sind verschieden.';
      o.warumS = p.wahr ? 'Das reicht nicht – die Lösung muss beide Gleichungen erfüllen. Entscheidend ist die Probe in I und II.' : 'Das spielt keine Rolle. Entscheidend ist, ob beide Gleichungen erfüllt sind.';
    } else if (p.t === 'immer') {
      o.aussage = 'Jedes lineare Gleichungssystem mit zwei Gleichungen und zwei Unbekannten hat genau eine Lösung.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: I: ' + yForm(p.m, p.t1) + ', II: ' + yForm(p.m, p.t2) + ' – gleiche Steigung, parallele Geraden, keine Lösung.';
      o.G = 'Zwei Geraden schneiden sich immer in genau einem Punkt.';
      o.S = 'Manche Gleichungssysteme haben Lösungen mit Brüchen.';
      o.warumS = 'Das stimmt, hat aber mit der Anzahl der Lösungen nichts zu tun. Ein Gegenbeispiel mit parallelen Geraden widerlegt die Aussage.';
    } else if (p.t === 'mal') {
      o.aussage = 'Multipliziert man im LGS  I: ' + allg(p.a1, p.b1, p.a1 * p.x + p.b1 * p.y) + ',  II: ' + allg(p.a2, p.b2, p.a2 * p.x + p.b2 * p.y) + '  die Gleichung I mit ' + p.k + ', dann ändert sich die Lösung des LGS.';
      o.wahr = false;
      o.R = 'Beide Seiten mit derselben Zahl (≠ 0) multiplizieren ist eine Äquivalenzumformung: Gerade I bleibt dieselbe, die Lösung ' + pkt(p.x, p.y) + ' bleibt.';
      o.G = 'Alle Zahlen in Gleichung I werden ' + p.k + '-mal so groß – also auch die Lösung.';
      o.S = 'Gleichung I sieht danach anders aus.';
      o.warumS = 'Anders aussehen heißt nicht andere Lösung. Entscheidend ist, dass eine Äquivalenzumformung die Lösungsmenge nicht ändert.';
    } else {   // parallel
      o.aussage = 'Das LGS  I: ' + yForm(p.m, p.t1) + ',  II: ' + yForm(p.m2, p.t2) + '  hat keine Lösung.';
      o.wahr = p.m === p.m2;
      o.R = o.wahr ? 'Gleiche Steigung ' + z(p.m) + ', verschiedene y-Achsenabschnitte: Die Geraden sind parallel und schneiden sich nicht.' : 'Die Steigungen ' + z(p.m) + ' und ' + z(p.m2) + ' sind verschieden – die Geraden schneiden sich in genau einem Punkt.';
      o.G = o.wahr ? 'Gleichsetzen ergibt ' + GW.summe([[p.m, X], [p.t1, '']]) + ' = ' + GW.summe([[p.m, X], [p.t2, '']]) + ' – das kann man immer nach x auflösen.' : 'Die y-Achsenabschnitte ' + p.t1 + ' und ' + p.t2 + ' sind verschieden, also gibt es keinen gemeinsamen Punkt.';
      o.S = o.wahr ? 'Die y-Achsenabschnitte sind verschieden.' : 'Die beiden Gleichungen sind verschieden.';
      o.warumS = o.wahr ? 'Verschiedene y-Achsenabschnitte allein reichen nicht – bei verschiedener Steigung gibt es trotzdem einen Schnittpunkt. Entscheidend ist die gleiche Steigung.' : 'Auch verschiedene Gleichungen können keine Lösung haben (parallele Geraden). Entscheidend sind die Steigungen.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'le', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Probe nur in einer Gleichung', 'Gemeint, jedes LGS habe genau eine Lösung', 'Äquivalenzumformung für lösungsverändernd gehalten'],
    nr: 76, titel: 'Entscheiden und begründen: Gleichungssysteme', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: le,
    gen: function (r) {
      var t = r.pick(['probe', 'probe', 'immer', 'mal', 'parallel', 'parallel']), p = { t: t, mix: r.int(0, 1e9) };
      for (;;) {
        p.x = r.int(-4, 5); p.y = r.int(-4, 5); p.a1 = rnd(r, -3, 4); p.b1 = rnd(r, -3, 4); p.a2 = rnd(r, -3, 4); p.b2 = rnd(r, -3, 4);
        if (p.a1 * p.b2 === p.a2 * p.b1) continue;
        if (t === 'probe') { p.wahr = r.chance(0.5); p.d = rnd(r, -2, 2); if (!p.wahr && p.b2 * p.d === 0) continue; }
        if (t === 'mal') p.k = r.int(2, 5);
        if (t === 'immer' || t === 'parallel') { p.m = rnd(r, -3, 3); p.t1 = r.int(-5, 5); p.t2 = r.int(-5, 5); if (p.t1 === p.t2) continue; p.m2 = r.chance(0.6) ? p.m : rnd(r, -3, 3, [p.m]); }
        return le(p);
      }
    } });

  /* ===== lz – Zuordnen: LGS ↔ Geradenpaar (M8 LB 6) ===== */
  function lz(p) {
    var L = p.g.map(function (s) { return s.map(function (g) { return { m: Q(g[0], g[1]), t: Q(g[2]) }; }); });
    var yDez = function (m, t) {   // Steigung als Dezimalzahl (eine Zeile, auch am Beamer), z. B. y = −1,5x + 2
      var mt = m.eq(Q(1)) ? '' : m.eq(Q(-1)) ? '−' : z(m), xt = m.isZero() ? '' : mt + X;
      return '<span class="nw">' + Y + ' = ' + (xt ? xt + (t.isZero() ? '' : plus(t.n)) : z(t)) + '</span>';
    };
    var links = L.slice(0, 3).map(function (s) { return yDez(s[0].m, s[0].t) + ' und ' + yDez(s[1].m, s[1].t); });
    var rechts = L.map(function (s, i) { return { h: zweiGeraden(s[0].m, s[0].t, s[1].m, s[1].t), zu: i < 3 ? i : -1 }; });
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Gleichungssystem das passende Geradenpaar zuordnen (ein Bild bleibt übrig):', links: links, rechts: rechts, bildKarten: true,
      tipp: 'Für jede Gleichung y-Achsenabschnitt und Steigung ablesen und mit den Geraden vergleichen – beide Geraden müssen passen.',
      weg: L.slice(0, 3).map(function (s, i) { return '(' + (i + 1) + ') Geraden durch (0 | ' + z(s[0].t) + ') mit Steigung ' + z(s[0].m) + ' und durch (0 | ' + z(s[1].t) + ') mit Steigung ' + z(s[1].m); }).concat(['Das übrige Bild passt zu keinem Gleichungssystem.']),
      sig: 'lz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'lz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Nur eine der beiden Geraden verglichen', 'Vorzeichen der Steigung verwechselt'],
    nr: 77, titel: 'Zuordnen: Gleichungssystem und Geradenpaar', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: lz,
    gen: function (r) {
      for (;;) {
        var gs = [], ok = true, schl = {};
        var neu = function () { var a = r.pick(MG.filter(function (g) { return g[0] !== 0 || r.chance(0.3); })); return [a[0], a[1], r.int(-4, 4)]; };
        for (var i = 0; i < 4 && ok; i++) {
          var g1 = neu(), g2 = neu();
          if (i === 3) { g1 = gs[0][0].slice(); g2 = neu(); }   // übriges Bild: eine Gerade wie bei (1), die andere anders
          if (g1[0] * g2[1] === g2[0] * g1[1]) { ok = false; break; }   // Geraden sollen sich schneiden
          var s = [JSON.stringify(g1), JSON.stringify(g2)].sort().join();
          if (schl[s]) { ok = false; break; } schl[s] = 1;
          gs.push([g1, g2]);
        }
        if (!ok) continue;
        var key = function (g) { return Q(g[0], g[1]) + '|' + g[2]; }, alle = {};
        gs.slice(0, 3).forEach(function (s) { s.forEach(function (g) { alle[key(g)] = (alle[key(g)] || 0) + 1; }); });
        if (Object.keys(alle).length < 6) continue;   // keine Gerade doppelt in den drei Systemen
        if (gs[3].some(function (g, j) { return key(g) === key(gs[0][1]); })) continue;
        return lz({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== lu – Umkehraufgabe: LGS mit vorgegebener Lösungsmenge (M8 LB 6) ===== */
  function linear(g) {
    var d = P.add(g.L, P.neg(g.R)), ks = Object.keys(d);
    if (ks.some(function (k) { return k !== 'x1' && k !== 'y1' && k !== ''; })) return null;
    return { a: P.koef(d, 'x1'), b: P.koef(d, 'y1'), c: P.koef(d, '').neg() };
  }
  function lu(p) {
    var ziel = p.art === 'eine' ? 'genau die Lösung ' + pkt(p.x, p.y) : p.art === 'keine' ? '<b>keine</b> Lösung' : '<b>unendlich viele</b> Lösungen';
    var mu = p.art === 'eine' ? { a: 'x+y=' + (p.x + p.y), b: 'x-y=' + (p.x - p.y) } : p.art === 'keine' ? { a: 'x+y=1', b: 'x+y=2' } : { a: 'x+y=3', b: '2x+2y=6' };
    var st = p.art === 'eine' ? { a: 'x+y=' + (p.x + p.y), b: '2x+2y=' + 2 * (p.x + p.y) } : p.art === 'keine' ? { a: 'x+y=1', b: 'x-y=1' } : { a: 'x+y=1', b: 'x+y=2' };
    return {
      frage: 'Ein lineares Gleichungssystem aus zwei Gleichungen mit <i>x</i> und <i>y</i> angeben, das ' + ziel + ' hat. (Es gibt viele richtige Antworten.)', term: '',
      felder: [{ id: 'a', art: 'gleichung', vars: ['x', 'y'], vor: 'I:' }, { id: 'b', art: 'gleichung', vars: ['x', 'y'], vor: 'II:' }],
      tipp: p.art === 'eine' ? 'Zwei Geraden mit verschiedener Steigung durch den Punkt ' + pkt(p.x, p.y) + ' – z. B. x + y = … und x − y = … mit den passenden Zahlen.' : p.art === 'keine' ? 'Zwei parallele Geraden: gleiche Steigung, verschiedener y-Achsenabschnitt.' : 'Zweimal dieselbe Gerade, z. B. die zweite Gleichung als Vielfaches der ersten.',
      pruefe: function (w) {
        var g1 = GW.leseGleichung(w.a, ['x', 'y']), g2 = GW.leseGleichung(w.b, ['x', 'y']);
        if (g1.ungueltig && g1.leer && g2.ungueltig && g2.leer) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (g1.ungueltig) return g1.leer ? { ungueltig: true, tipp: 'Gleichung I fehlt noch.' } : { ungueltig: true, tipp: 'Gleichung I: ' + g1.tipp };
        if (g2.ungueltig) return g2.leer ? { ungueltig: true, tipp: 'Gleichung II fehlt noch.' } : { ungueltig: true, tipp: 'Gleichung II: ' + g2.tipp };
        var e1 = linear(g1), e2 = linear(g2);
        if (!e1 || !e2) return { ok: false, tipp: 'Nur lineare Gleichungen: keine Produkte wie x · y, kein x².' };
        if ((e1.a.isZero() && e1.b.isZero()) || (e2.a.isZero() && e2.b.isZero())) return { ok: false, tipp: 'In jeder Gleichung muss x oder y vorkommen.' };
        var D = e1.a.mul(e2.b).sub(e2.a.mul(e1.b)), art, sx, sy;
        if (!D.isZero()) { art = 'eine'; sx = e1.c.mul(e2.b).sub(e2.c.mul(e1.b)).div(D); sy = e1.a.mul(e2.c).sub(e2.a.mul(e1.c)).div(D); }
        else art = (e1.a.mul(e2.c).sub(e2.a.mul(e1.c)).isZero() && e1.b.mul(e2.c).sub(e2.b.mul(e1.c)).isZero()) ? 'unendlich' : 'keine';
        if (art === p.art && (art !== 'eine' || (sx.eq(Q(p.x)) && sy.eq(Q(p.y))))) return { ok: true };
        var hat = art === 'eine' ? 'genau die Lösung ' + pkt(sx, sy) : art === 'keine' ? 'keine Lösung (parallele Geraden)' : 'unendlich viele Lösungen (dieselbe Gerade)';
        return { ok: false, tipp: 'Dieses LGS hat ' + hat + '. ' + (p.art === 'eine' ? 'Probe: ' + pkt(p.x, p.y) + ' muss beide Gleichungen erfüllen, und die Geraden dürfen nicht parallel sein.' : p.art === 'keine' ? 'Gleiche Steigung, aber verschiedener y-Achsenabschnitt.' : 'Gleiche Steigung und gleicher y-Achsenabschnitt.') };
      },
      loesung: 'z. B. I: ' + mu.a.replace(/-/g, ' − ').replace(/\+/g, ' + ').replace('=', ' = ') + ', II: ' + mu.b.replace(/-/g, ' − ').replace(/\+/g, ' + ').replace('=', ' = '),
      weg: p.art === 'eine' ? ['x + y = ' + z(p.x + p.y) + ' und x − y = ' + z(p.x - p.y) + ' gehen beide durch ' + pkt(p.x, p.y) + ' und haben verschiedene Steigungen (−1 und 1) ✓']
        : p.art === 'keine' ? ['x + y = 1 und x + y = 2: gleiche Steigung −1, verschiedene y-Achsenabschnitte ⇒ parallel ⇒ keine Lösung ✓'] : ['x + y = 3 und 2x + 2y = 6: Die zweite Gleichung ist das Doppelte der ersten ⇒ dieselbe Gerade ⇒ unendlich viele Lösungen ✓'],
      muster: mu, stoer: st, sig: 'lu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'lu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Zwei Gleichungen derselben Geraden für „genau eine Lösung“ angegeben', 'Für „keine Lösung“ verschiedene Steigungen gewählt'],
    nr: 78, titel: 'Umkehraufgabe: LGS zu einer Lösungsmenge', jg: 8, lb: '6', thema: 'Gleichungssysteme', make: lu,
    gen: function (r) { var art = r.pick(['eine', 'eine', 'keine', 'unendlich']); for (;;) { var x = r.int(-5, 5), y = r.int(-5, 5); if (art !== 'eine' || x !== y) return lu({ art: art, x: art === 'eine' ? x : 0, y: art === 'eine' ? y : 0 }); } } });
})(typeof window !== 'undefined' ? window : globalThis);
