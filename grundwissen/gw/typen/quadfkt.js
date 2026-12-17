/* Grundwissen-Trainer – Jgst. 9 LB 2: Quadratische Funktionen und Gleichungen (Paket 9, 12/2026)
   k1 Scheitelform lesen, k2 Diskriminante, k3 Gleichung ohne Formel, kz Zuordnen Graph ↔ Term, kf Fehler finden,
   ke Entscheiden, ku Umkehraufgabe, k4 Parabel durch zwei Punkte, k5 Extremwert im Sachzusammenhang.
   Mitternachtsformel, Strategiewahl und quadratische Ergänzung üben die Selbsttests Mathe 9 (GW.mehr verlinkt dorthin).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, W = GW.W, M = '−';
  var X = '<i>x</i>', X2 = '<i>x</i><sup>2</sup>';

  function z(n) { return GW.q(Q(n)); }                       // Zahl mit echtem Minus
  function zk(n) { return GW.zk(Q(n)); }                     // negative Zahl in Klammern
  function qp(a, b, c) { return GW.summe([[a, X2], [b, X], [c, '']]); }   // a x² + b x + c
  function kl(d) { return d === 0 ? X : '(' + X + (d > 0 ? ' − ' + d : ' + ' + (-d)) + ')'; }     // (x − d)
  function kl2(d) { return d === 0 ? X2 : kl(d) + '<sup>2</sup>'; }
  function sf(a, d, e) { return GW.summe([[a, kl2(d)], [e, '']]); }        // a(x − d)² + e
  function nf(a, p, q) { return GW.summe([[a, kl(p) + (q === 0 ? ' · ' + X : ' · ' + kl(q))]]); }  // a(x − p)(x − q)
  function txtKl(d) { return d === 0 ? 'x' : '(x' + (d > 0 ? '-' + d : '+' + (-d)) + ')'; }      // Eingabe-Text
  function pkt(x, y) { return '(' + z(x) + ' | ' + z(y) + ')'; }
  function L(arr) { return arr.map(function (v) { return GW.istW(v) ? v : W(GW.istQ(v) ? v : Q(v)); }); }
  function sortL(l) { return l.slice().sort(function (a, b) { return a.val() - b.val(); }); }
  function mengeH(l) { return GW.mengeH(sortL(L(l))); }
  function ks(fs, pk) { return GW.svgKS({ fs: fs, x0: -7, x1: 7, y0: -7, y1: 7, S: 18, pkt: pk || [], label: 'Parabel im Koordinatensystem' }); }
  function parab(a, d, e) { var A = a.val ? a.val() : a; return function (x) { return A * (x - d) * (x - d) + e; }; }
  var MENGE = { id: 'a', art: 'menge', mehr: true, reell: true, ohneAlle: true };
  var SELBST = [['Mitternachtsformel', '../m09/m09.2.5_Mitternachtsformel-Selbsttest.html'], ['Lösungsstrategie wählen', '../m09/m09.2.5_Loesungsstrategie-Selbsttest.html']];

  /* mehrere Zahlfelder: spec = [{ id, soll (Q), tipp(u) → Text oder '' }] */
  function zahlFelder(w, spec, rest) {
    var falsch = [], tipp = '';
    for (var i = 0; i < spec.length; i++) {
      var r = GW.pruefZahl(w[spec[i].id], spec[i].soll);
      if (r.ungueltig) return { ungueltig: true, leer: r.leer, tipp: r.tipp };
      if (!r.ok) { falsch.push(spec[i].id); if (!tipp) tipp = spec[i].tipp(r.z.q) || ''; }
    }
    if (rest) { var rr = rest(); if (rr.ungueltig) return rr; if (rr.falsch) { falsch = falsch.concat(rr.falsch); if (!tipp) tipp = rr.tipp; } }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipp } : { ok: true };
  }

  /* ===== k1 – Parabel aus der Scheitelform lesen (M9 LB 2.1) =====
     p = { a: [z, n], d, e } */
  function nst(a, e) { return e === 0 ? 1 : (a > 0) === (e > 0) ? 0 : 2; }
  function k1(p) {
    var a = Q(p.a[0], p.a[1]), d = p.d, e = p.e, n = nst(a.val(), e), oben = a.n > 0;
    var felder = [{ id: 'xs', art: 'zahl', vor: 'Scheitel S(' }, { id: 'ys', art: 'zahl', vor: '|', nach: ')' },
      GW.wahl('o', 'Die Parabel ist geöffnet nach', [{ w: 'oben', h: 'oben' }, { w: 'unten', h: 'unten' }], { klein: true, beamer: false }),
      GW.wahl('n', 'Anzahl der Nullstellen', [{ w: '0', h: '0' }, { w: '1', h: '1' }, { w: '2', h: '2' }], { klein: true, beamer: false })];
    var lage = e === 0 ? 'auf der x-Achse' : e > 0 ? 'über der x-Achse' : 'unter der x-Achse';
    return {
      frage: 'Scheitel, Öffnung und Anzahl der Nullstellen angeben:', term: '<i>y</i> = ' + sf(a, d, e), felder: felder,
      tipp: 'Scheitelform <i>y</i> = <i>a</i>(<i>x</i> − <i>x</i><sub>S</sub>)<sup>2</sup> + <i>y</i><sub>S</sub>: Scheitel S(<i>x</i><sub>S</sub> | <i>y</i><sub>S</sub>), das Vorzeichen von <i>a</i> gibt die Öffnung.',
      pruefe: function (w) {
        return zahlFelder(w, [
          { id: 'xs', soll: Q(d), tipp: function (u) { return u.eq(Q(-d)) ? 'Vorzeichen: Die Klammer ' + kl(d) + ' wird 0 für <i>x</i> = ' + z(d) + ' – dort liegt der Scheitel.' : 'Für welches <i>x</i> wird die Klammer 0? Das ist die <i>x</i>-Koordinate des Scheitels.'; } },
          { id: 'ys', soll: Q(e), tipp: function (u) { return 'Die <i>y</i>-Koordinate des Scheitels ist die Zahl, die hinter der Klammer addiert wird' + (u.eq(Q(-e)) ? ' – mit ihrem Vorzeichen.' : '.'); } }
        ], function () {
          var r = GW.pruefWahl(w, felder.slice(2), { o: oben ? 'oben' : 'unten', n: String(n) }, function (f) {
            if (f.indexOf('o') >= 0) return 'Die Öffnung hängt nur vom Faktor vor der Klammer ab: <i>a</i> = ' + GW.q(a) + (oben ? ' > 0' : ' < 0') + '.';
            return 'Scheitel ' + lage + (e === 0 ? '' : ', Parabel nach ' + (oben ? 'oben' : 'unten') + ' geöffnet') + ' – eine Skizze zeigt, wie oft sie die x-Achse trifft.';
          });
          return r.ok ? {} : r;
        });
      },
      loesung: 'S' + pkt(d, e) + ', nach ' + (oben ? 'oben' : 'unten') + ' geöffnet, ' + (n === 0 ? 'keine Nullstelle' : n === 1 ? 'eine Nullstelle' : 'zwei Nullstellen'),
      weg: [ks([parab(a, d, e)], [[d, e]]), 'Klammer ' + kl(d) + ' = 0 für <i>x</i> = ' + z(d) + ', dazu <i>y</i> = ' + z(e) + ': S' + pkt(d, e),
        '<i>a</i> = ' + GW.q(a) + (oben ? ' > 0: nach oben geöffnet' : ' < 0: nach unten geöffnet'),
        e === 0 ? 'Der Scheitel liegt auf der x-Achse: genau eine Nullstelle.' : 'Scheitel ' + lage + ' und nach ' + (oben ? 'oben' : 'unten') + ' geöffnet: ' + (n === 0 ? 'keine Nullstelle.' : 'zwei Nullstellen.')],
      muster: { xs: String(d), ys: String(e), o: oben ? 'oben' : 'unten', n: String(n) }, sig: 'k1|' + JSON.stringify(p), daten: p
    };
  }
  var AS = [[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1]];
  GW.typ({ id: 'k1', op: 'angeben', afb: 'I', k: ['K4', 'K5'], fehler: ['Vorzeichen der x-Koordinate des Scheitels falsch (x + 2 → x = 2)', 'Öffnung am Vorzeichen von e statt am Faktor a abgelesen', 'Anzahl der Nullstellen nur aus der Lage des Scheitels geschlossen, ohne die Öffnung'],
    nr: 95, titel: 'Scheitelform lesen', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: k1,
    gen: function (r) { var d; do { d = r.int(-5, 5); } while (d === 0 && r.chance(0.7)); return k1({ a: r.pick(AS), d: d, e: r.chance(0.12) ? 0 : r.intNZ(-6, 6) }); } });

  /* ===== k2 – Diskriminante und Anzahl der Lösungen (M9 LB 2.1) =====
     p = { a, b, c } – a x² + b x + c = 0 */
  function k2(p) {
    var a = p.a, b = p.b, c = p.c, D = b * b - 4 * a * c, n = D > 0 ? 2 : D === 0 ? 1 : 0;
    var felder = [{ id: 'd', art: 'zahl', vor: '<i>D</i> =' }, GW.wahl('n', 'Anzahl der Lösungen', [{ w: '0', h: '0' }, { w: '1', h: '1' }, { w: '2', h: '2' }], { klein: true, beamer: false })];
    var fallen = [[b * b + 4 * a * c, 'Formel: <i>D</i> = <i>b</i><sup>2</sup> − 4<i>ac</i> – hier mit Minus.'], [-b * b - 4 * a * c, 'Das Quadrat einer negativen Zahl ist positiv: ' + zk(b) + '<sup>2</sup> = ' + b * b + '.'],
      [b * b - 4 * a * Math.abs(c), 'Vorzeichen von <i>c</i> mitnehmen: <i>c</i> = ' + z(c) + '.'], [b * b - 4 * Math.abs(a) * c, 'Vorzeichen von <i>a</i> mitnehmen: <i>a</i> = ' + z(a) + '.'], [b - 4 * a * c, '<i>b</i> wird quadriert.'], [b * b - a * c, 'Die 4 nicht vergessen: <i>D</i> = <i>b</i><sup>2</sup> − 4<i>ac</i>.']];
    return {
      frage: 'Die Diskriminante berechnen und die Anzahl der Lösungen angeben:', term: qp(a, b, c) + ' = 0', felder: felder,
      tipp: '<i>D</i> = <i>b</i><sup>2</sup> − 4<i>ac</i> mit <i>a</i> = ' + z(a) + ', <i>b</i> = ' + z(b) + ', <i>c</i> = ' + z(c) + '.',
      pruefe: function (w) {
        return zahlFelder(w, [{ id: 'd', soll: Q(D), tipp: function (u) { for (var i = 0; i < fallen.length; i++) if (u.eq(Q(fallen[i][0]))) return fallen[i][1]; return 'Noch einmal einsetzen: ' + zk(b) + '<sup>2</sup> − 4 · ' + zk(a) + ' · ' + zk(c) + '.'; } }], function () {
          var r = GW.pruefWahl(w, felder.slice(1), { n: String(n) }, function () { return '<i>D</i> > 0: zwei Lösungen, <i>D</i> = 0: eine Lösung, <i>D</i> < 0: keine Lösung.'; });
          return r.ok ? {} : r;
        });
      },
      loesung: '<i>D</i> = ' + z(D) + ' – ' + (n === 2 ? 'zwei Lösungen' : n === 1 ? 'genau eine Lösung' : 'keine Lösung'),
      weg: ['<i>a</i> = ' + z(a) + ', <i>b</i> = ' + z(b) + ', <i>c</i> = ' + z(c), '<i>D</i> = ' + zk(b) + '<sup>2</sup> − 4 · ' + zk(a) + ' · ' + zk(c) + ' = ' + b * b + ' ' + (4 * a * c < 0 ? '+ ' + (-4 * a * c) : '− ' + 4 * a * c) + ' = ' + z(D),
        '<i>D</i> ' + (D > 0 ? '> 0: zwei Lösungen' : D === 0 ? '= 0: genau eine Lösung' : '< 0: keine Lösung')],
      muster: { d: String(D), n: String(n) }, sig: 'k2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'k2', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['D = b² + 4ac statt b² − 4ac', 'Quadrat einer negativen Zahl negativ gerechnet: (−5)² = −25', 'Vorzeichen von a oder c verloren', 'Anzahl der Lösungen aus dem Vorzeichen von D falsch geschlossen'],
    nr: 96, titel: 'Diskriminante: Anzahl der Lösungen', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: k2,
    gen: function (r) {
      for (;;) {
        var a = r.pick([1, 1, 1, -1, 2, -2, 3]), b, c;
        if (r.chance(0.25)) { var s = r.intNZ(-4, 4); if (Math.abs(a) > 1 && Math.abs(s) > 2) continue; b = -2 * a * s; c = a * s * s; }   // D = 0
        else { b = r.int(-8, 8); c = r.intNZ(-9, 9); }
        if (Math.abs(b) > 12 || Math.abs(c) > 16) continue;
        return k2({ a: a, b: b, c: c });
      }
    } });

  /* ===== k3 – Quadratische Gleichung ohne Lösungsformel (M9 LB 2.1) =====
     p = { f: 'q' (a x² + c = 0 bzw. x² = c) | 'v' ((x − p)² = q) | 'f' ((x − p)(x − q) = 0) | 'k' (a x² + b x = 0), … } */
  function k3(p) {
    var term, soll, fallen = [], weg, tipp;
    if (p.f === 'q') {   // a x² = c  bzw. a x² − c = 0
      var c = p.c, a = p.a, rad = Q(c, a), s = rad.n < 0 ? [] : rad.isZero() ? [W(0)] : [GW.Wsqrt(rad), GW.Wsqrt(rad).neg()];
      term = p.form === 'gl' ? GW.summe([[a, X2]]) + ' = ' + z(c) : GW.summe([[a, X2], [-c, '']]) + ' = 0';
      soll = s; var hS = GW.summe([[1, X2]]) + ' = ' + GW.q(rad);
      if (s.length === 2) fallen = [[[s[0]], 'Es gibt noch eine zweite Lösung: Auch (' + M + GW.wH(s[0]) + ')<sup>2</sup> = ' + GW.q(rad) + '.'], [[s[1]], 'Auch die positive Zahl löst die Gleichung.']];
      if (rad.n < 0) fallen = [[[GW.Wsqrt(rad.neg()), GW.Wsqrt(rad.neg()).neg()], 'Probe: Ein Quadrat ist nie negativ – ' + X2 + ' = ' + GW.q(rad) + ' hat keine Lösung.'], [[GW.Wsqrt(rad.neg())], 'Probe: Ein Quadrat ist nie negativ.']];
      weg = [(a !== 1 || p.form !== 'gl' ? term + ' ⇔ ' + hS : hS), s.length === 2 ? X + ' = ' + GW.wH(s[0]) + ' oder ' + X + ' = ' + M + GW.wH(s[0]) : s.length ? X + ' = 0' : 'Ein Quadrat ist nie negativ: keine Lösung', mengeH(s)];
      tipp = 'Nach ' + X2 + ' auflösen, dann die Wurzel ziehen – positive und negative Lösung.';
    } else if (p.f === 'v') {   // (x − d)² = k²
      term = kl2(p.d) + ' = ' + p.k * p.k; soll = L([p.d + p.k, p.d - p.k]);
      fallen = [[L([p.d + p.k]), 'Es gibt zwei Lösungen: ' + kl(p.d) + ' = ' + p.k + ' oder ' + kl(p.d) + ' = ' + M + p.k + '.'], [L([-p.d + p.k, -p.d - p.k]), 'Vorzeichen: Aus ' + kl(p.d) + ' = … folgt ' + X + ' = … ' + (p.d > 0 ? '+ ' + p.d : M + ' ' + (-p.d)) + '.'], [L([p.k, -p.k]), 'Die Zahl in der Klammer nicht vergessen: ' + X + ' = ' + z(p.d) + ' ± ' + p.k + '.']];
      weg = [kl(p.d) + ' = ' + p.k + ' oder ' + kl(p.d) + ' = ' + M + p.k, X + ' = ' + z(p.d + p.k) + ' oder ' + X + ' = ' + z(p.d - p.k), mengeH(soll)];
      tipp = 'Wurzel ziehen: Die Klammer ist ' + p.k + ' oder ' + M + p.k + '.';
    } else if (p.f === 'f') {   // (x − p)(x − q) = 0 bzw. x(x − p) = 0
      term = (p.p === 0 ? X + ' · ' + kl(p.q) : kl(p.p) + ' · ' + kl(p.q)) + ' = 0'; soll = L(p.p === p.q ? [p.p] : [p.p, p.q]);
      fallen = [[L([-p.p, -p.q].filter(function (v, i, a) { return a.indexOf(v) === i; })), 'Vorzeichen: ' + kl(p.q) + ' = 0 ergibt ' + X + ' = ' + z(p.q) + '.']];
      if (p.p === 0) fallen.push([L([p.q]), 'Ein Produkt ist 0, wenn <b>ein</b> Faktor 0 ist – auch ' + X + ' = 0 ist eine Lösung.']);
      weg = ['Ein Produkt ist 0, wenn ein Faktor 0 ist:', (p.p === 0 ? X + ' = 0' : kl(p.p) + ' = 0') + ' oder ' + kl(p.q) + ' = 0', mengeH(soll)];
      tipp = 'Satz vom Nullprodukt: Jeden Faktor einzeln gleich 0 setzen.';
    } else {   // a x² + b x = 0
      var s0 = Q(-p.b, p.a);
      term = GW.summe([[p.a, X2], [p.b, X]]) + ' = 0'; soll = L([0, s0]);
      fallen = [[L([s0]), 'Nicht durch ' + X + ' teilen – dabei geht die Lösung ' + X + ' = 0 verloren. Besser ' + X + ' ausklammern.'], [L([0, s0.neg()]), 'Vorzeichen: ' + GW.summe([[p.a, X], [p.b, '']]) + ' = 0 ergibt ' + X + ' = ' + GW.q(s0) + '.']];
      weg = [X + ' ausklammern: ' + X + ' · (' + GW.summe([[p.a, X], [p.b, '']]) + ') = 0', X + ' = 0 oder ' + GW.summe([[p.a, X], [p.b, '']]) + ' = 0', X + ' = 0 oder ' + X + ' = ' + GW.q(s0), mengeH(soll)];
      tipp = X + ' ausklammern, dann den Satz vom Nullprodukt anwenden.';
    }
    return {
      frage: 'Die Gleichung ohne Lösungsformel lösen und die Lösungsmenge angeben:', term: term, felder: [MENGE], tipp: tipp,
      pruefe: function (w) { return GW.pruefMenge(w.a, soll, fallen, tipp); },
      loesung: mengeH(soll), weg: weg, muster: { a: soll.length ? sortL(soll).map(GW.wText).join('; ') : 'LEER' }, sig: 'k3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'k3', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Nur die positive Lösung angegeben (x² = 9 → x = 3)', 'Durch x geteilt und die Lösung x = 0 verloren', 'Vorzeichenfehler beim Nullprodukt: (x − 2) = 0 → x = −2', 'x² = −4 trotzdem gelöst'],
    nr: 97, titel: 'Quadratische Gleichungen ohne Formel', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: k3,
    gen: function (r) {
      var f = r.pick(['q', 'q', 'v', 'f', 'k']), p = { f: f };
      if (f === 'q') {
        p.a = r.pick([1, 1, 2, 3]); p.form = r.pick(['gl', 'null']);
        var art = r.pick(['qz', 'qz', 'qz', 'wz', 'neg', 'null']);
        p.c = art === 'qz' ? p.a * Math.pow(r.int(1, 12), 2) : art === 'wz' ? p.a * r.pick([2, 3, 5, 6, 7, 8, 12, 18, 20]) : art === 'neg' ? -p.a * r.int(1, 9) : 0;
        if (p.a * p.c > 600) p.c = p.a * r.int(1, 9) * r.int(1, 2);
      } else if (f === 'v') { p.d = r.intNZ(-6, 6); p.k = r.int(1, 7); }
      else if (f === 'f') { p.p = r.chance(0.4) ? 0 : r.intNZ(-7, 7); do { p.q = r.intNZ(-7, 7); } while (p.q === p.p || p.q === -p.p); }
      else { p.a = r.pick([1, 1, 2, 3, -1]); p.b = p.a * r.intNZ(-6, 6); }
      return k3(p);
    } });

  /* ===== kz – Zuordnen: Term (drei Formen) ↔ Parabel (M9 LB 2.1) =====
     p = { g: [[form, a, x, y], …] (4 Parabeln, die letzte bleibt übrig), mix }; form 's' Scheitel (x, y), 'n' Nullstellen (x, y), 'a' allgemein (Scheitel x, y) */
  function kzF(g) { var a = g[1]; return g[0] === 'n' ? function (x) { return a * (x - g[2]) * (x - g[3]); } : parab(a, g[2], g[3]); }
  function kzT(g) {
    var a = Q(g[1] * 2, 2);
    if (g[0] === 's') return '<i>y</i> = ' + sf(a, g[2], g[3]);
    if (g[0] === 'n') return '<i>y</i> = ' + nf(a, g[2], g[3]);
    return '<i>y</i> = ' + qp(a, a.mul(Q(-2 * g[2])), a.mul(Q(g[2] * g[2])).add(Q(g[3])));
  }
  function kzS(g) { return g[0] === 'n' ? [(g[2] + g[3]) / 2, g[1] * -Math.pow(g[2] - g[3], 2) / 4] : [g[2], g[3]]; }
  function kz(p) {
    var gs = p.g;
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Term die passende Parabel zuordnen (eine Parabel bleibt übrig):',
      links: gs.slice(0, 3).map(kzT),
      rechts: gs.map(function (g, i) { return { h: GW.svgKS({ fs: [kzF(g)], x0: -6, x1: 6, y0: -6, y1: 6, S: 14, schritt: 2 }), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Öffnung (Vorzeichen von <i>a</i>), Scheitel bzw. Nullstellen oder den Schnittpunkt mit der <i>y</i>-Achse (<i>x</i> = 0) vergleichen.',
      weg: gs.slice(0, 3).map(function (g, i) {
        var S = kzS(g), oben = g[1] > 0;
        return '(' + (i + 1) + ') ' + (g[0] === 's' ? 'Scheitel S' + pkt(S[0], S[1]) : g[0] === 'n' ? 'Nullstellen ' + z(g[2]) + ' und ' + z(g[3]) : 'Schnitt mit der y-Achse bei ' + GW.q(Q(g[1] * g[2] * g[2] * 2 + g[3] * 2, 2))) + ', nach ' + (oben ? 'oben' : 'unten') + ' geöffnet';
      }),
      sig: 'kz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'kz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Vorzeichen in der Klammer: Scheitel bzw. Nullstellen gespiegelt abgelesen', 'Öffnung nicht beachtet', 'Allgemeine Form nicht über den y-Achsenabschnitt c geprüft'],
    nr: 98, titel: 'Zuordnen: Term und Parabel', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: kz,
    gen: function (r) {
      for (;;) {
        var forms = r.shuffle(['s', 'n', 'a']), gs = [];
        forms.forEach(function (f) {
          if (f === 'n') { var p0 = r.int(-4, 3), q0 = p0 + r.int(2, 4); gs.push(['n', r.pick([1, -1, 0.5, -0.5]), p0, q0]); }
          else gs.push([f, r.pick([1, -1, 1, -1, 0.5, -0.5]), r.int(-4, 4), r.int(-4, 4)]);
        });
        var j = r.int(0, 2), b = gs[j], ds = b[0] === 'n' ? ['n', b[1], -b[3], -b[2]] : r.chance(0.5) ? [b[0], b[1], -b[2], b[3]] : [b[0], -b[1], b[2], b[3]];
        gs.push(ds);
        var sig = gs.map(function (g) { var f = kzF(g); return [-2, 0, 1, 3].map(function (x) { return Math.round(f(x) * 4); }).join(','); });
        if (sig.some(function (s, i) { return sig.indexOf(s) !== i; })) continue;
        if (gs.some(function (g) { var S = kzS(g); return Math.abs(S[0]) > 4.5 || Math.abs(S[1]) > 4.5 || Math.abs(kzF(g)(0)) > 5.5 && g[0] === 'a'; })) continue;
        return kz({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== kf – Fehler finden: quadratische Gleichungen (M9 LB 2.1) =====
     p = { v: 'quad' (a x² − a k² = 0) | 'faktor' (x² = k x), a, k, err } */
  var ARTEN_K = [{ w: 'vorzeichen', h: 'Vorzeichenfehler' }, { w: 'rechnen', h: 'Rechenfehler' }, { w: 'verloren', h: 'Eine Lösung vergessen' }, { w: 'teilen', h: 'Durch x geteilt (dabei geht x = 0 verloren)' }];
  function oder(a, b) { return X + ' = ' + a + ' oder ' + X + ' = ' + b; }
  function kfZeilen(p, err) {
    var a = p.a, k = p.k, Z;
    if (p.v === 'quad') {
      var c = a * k * k;
      if (err === 'vorzeichen') return [GW.summe([[a, X2]]) + ' = ' + M + c].concat(a === 1 ? [] : [X2 + ' = ' + M + k * k], [X2 + ' kann nicht negativ sein: keine Lösung', '<i>L</i> = { }']);
      var q2 = err === 'rechnen' ? c - a : k * k, w = GW.Wsqrt(Q(q2));
      Z = a === 1 ? [X2 + ' = ' + c] : [GW.summe([[a, X2]]) + ' = ' + c, X2 + ' = ' + q2];   // bei a = 1 entfällt das Teilen
      if (err === 'verloren') return Z.concat([X + ' = ' + GW.wH(w), GW.mengeH([w])]);
      return Z.concat([oder(GW.wH(w), M + GW.wH(w)), GW.mengeH([w.neg(), w])]);
    }
    if (err === 'teilen') return [X + ' = ' + z(k), GW.mengeH(L([k]))];
    var kk = err === 'vorzeichen' ? -k : k;
    Z = [GW.summe([[1, X2], [-k, X]]) + ' = 0', X + ' · ' + kl(kk) + ' = 0'];
    if (err === 'verloren') return Z.concat([X + ' = ' + z(kk), GW.mengeH(L([kk]))]);
    return Z.concat([oder('0', z(kk)), GW.mengeH(sortL(L([0, kk])))]);
  }
  function kf(p) {
    var term = 'Lösen: ' + (p.v === 'quad' ? GW.summe([[p.a, X2], [-p.a * p.k * p.k, '']]) + ' = 0' : X2 + ' = ' + GW.summe([[p.k, X]])), k = { vorzeichen: p.v === 'quad' ? 1 : 2, rechnen: 2, verloren: p.v === 'quad' && p.a === 1 ? 2 : 3, teilen: 1 }[p.err];
    return GW.fehlerAufgabe({ term: term, schritte: kfZeilen(p, p.err), k: k, art: p.err, arten: ARTEN_K, richtig: kfZeilen(p, ''), sig: 'kf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'kf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Beim Wurzelziehen die negative Lösung vergessen', 'Durch x geteilt und x = 0 verloren', 'Vorzeichenfehler beim Seitenwechsel oder Ausklammern'],
    nr: 99, titel: 'Fehler finden: quadratische Gleichungen', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: kf,
    gen: function (r) {
      var v = r.pick(['quad', 'faktor']), p = { v: v };
      if (v === 'quad') { p.a = r.pick([1, 2, 2, 3, 4]); p.k = r.int(2, 6); p.err = r.pick(p.a === 1 ? ['vorzeichen', 'verloren'] : ['vorzeichen', 'rechnen', 'verloren']); }
      else { p.a = 1; p.k = r.intNZ(-7, 7); p.err = r.pick(['teilen', 'vorzeichen', 'verloren']); }
      return kf(p);
    } });

  /* ===== ke – Entscheiden und begründen: quadratische Funktionen (M9 LB 2.1) ===== */
  function ke(p) {
    var o = { sig: 'ke|' + JSON.stringify(p), daten: p };
    if (p.t === 'keine') {
      var c = p.c;
      o.aussage = 'Die Gleichung ' + X2 + ' ' + (c > 0 ? '+ ' + c : '− ' + (-c)) + ' = 0 hat keine Lösung.'; o.wahr = c > 0;
      o.R = c > 0 ? X2 + ' ist nie negativ, also ist ' + X2 + ' + ' + c + ' immer mindestens ' + c + ' – nie 0.' : X + ' = ' + Math.sqrt(-c) + ' ist eine Lösung: ' + (-c) + ' − ' + (-c) + ' = 0.';
      o.G = c > 0 ? 'Jede quadratische Gleichung hat zwei Lösungen, nämlich ±√' + c + '.' : 'Auf der linken Seite steht eine Summe mit ' + X2 + ' – die ist immer positiv.';
      o.S = c > 0 ? 'Die Gleichung enthält kein lineares Glied ' + X + '.' : 'Die Zahl ' + (-c) + ' ist eine Quadratzahl.';
      o.warumS = c > 0 ? 'Das allein entscheidet nichts – ' + X2 + ' − 4 = 0 hat auch kein lineares Glied, aber Lösungen.' : 'Das stimmt, begründet aber nichts – entscheidend ist, dass eine Zahl die Gleichung erfüllt.';
    } else if (p.t === 'yachse') {
      o.aussage = 'Jede Parabel mit der Gleichung <i>y</i> = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> schneidet die <i>y</i>-Achse.'; o.wahr = true;
      o.R = 'Für <i>x</i> = 0 ergibt sich <i>y</i> = <i>c</i> – der Punkt (0 | <i>c</i>) liegt immer auf der Parabel.';
      o.G = 'Eine nach oben geöffnete Parabel mit Scheitel über der <i>x</i>-Achse schneidet keine Achse.';
      o.S = 'Jede Parabel ist achsensymmetrisch.';
      o.warumS = 'Die Symmetrie hat mit dem Schnitt mit der y-Achse nichts zu tun. Entscheidend ist, dass x = 0 immer eingesetzt werden kann.';
    } else if (p.t === 'xachse') {
      o.aussage = 'Jede Parabel mit der Gleichung <i>y</i> = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> schneidet die <i>x</i>-Achse.'; o.wahr = false;
      o.R = 'Gegenbeispiel: <i>y</i> = ' + X2 + ' + 1 liegt ganz über der <i>x</i>-Achse (<i>y</i> ≥ 1).';
      o.G = 'Für <i>x</i> = 0 ergibt sich <i>y</i> = <i>c</i> – also gibt es immer einen Schnittpunkt.';
      o.S = 'Parabeln können nach oben oder nach unten geöffnet sein.';
      o.warumS = 'Das stimmt, sagt aber nichts darüber, ob die Parabel die x-Achse trifft. Ein Gegenbeispiel entscheidet.';
    } else if (p.t === 'scheitel') {
      var d = p.d, e = p.e;
      o.aussage = 'Die Parabel <i>y</i> = ' + sf(Q(1), d, e) + ' hat den Scheitel S' + pkt(-d, e) + '.'; o.wahr = false;
      o.R = 'Die Klammer ' + kl(d) + ' wird für <i>x</i> = ' + z(d) + ' zu 0 – der Scheitel ist S' + pkt(d, e) + '.';
      o.G = 'In der Klammer steht ' + (d > 0 ? M + ' ' + d : '+ ' + (-d)) + ', also liegt der Scheitel bei <i>x</i> = ' + z(-d) + '.';
      o.S = 'Die <i>y</i>-Koordinate des Scheitels ist ' + z(e) + '.';
      o.warumS = 'Das stimmt, entscheidet aber nichts: Falsch ist hier die x-Koordinate.';
    } else if (p.t === 'zwei') {
      var a = p.a, b = p.b, c2 = p.c, D = b * b - 4 * a * c2;
      o.aussage = 'Die Gleichung ' + qp(a, b, c2) + ' = 0 hat zwei Lösungen.'; o.wahr = D > 0;
      o.R = '<i>D</i> = ' + zk(b) + '<sup>2</sup> − 4 · ' + zk(a) + ' · ' + zk(c2) + ' = ' + z(D) + (D > 0 ? ' > 0: zwei Lösungen.' : D === 0 ? ' = 0: nur eine Lösung.' : ' < 0: keine Lösung.');
      o.G = D > 0 ? 'Die Gleichung hat keine Lösung, weil ' + (c2 > 0 ? 'das Absolutglied ' + c2 + ' positiv ist – dann liegt die Parabel ganz über der x-Achse.' : 'das Absolutglied ' + z(c2) + ' negativ ist.') : 'Eine quadratische Gleichung hat immer zwei Lösungen.';
      o.S = 'Der Faktor vor ' + X2 + ' ist ' + (a > 0 ? 'positiv' : 'negativ') + '.';
      o.warumS = 'Das allein entscheidet nichts. Erst die Diskriminante zeigt die Anzahl der Lösungen.';
    } else {
      o.aussage = 'Die Gleichung ' + X2 + ' = <i>c</i> hat für jede Zahl <i>c</i> zwei Lösungen.'; o.wahr = false;
      o.R = 'Gegenbeispiele: ' + X2 + ' = ' + M + p.c + ' hat keine Lösung, ' + X2 + ' = 0 hat nur die Lösung 0.';
      o.G = '(' + M + '3)<sup>2</sup> = 3<sup>2</sup> – zu jeder Lösung gehört ihre Gegenzahl.';
      o.S = X2 + ' = 9 hat die zwei Lösungen 3 und ' + M + '3.';
      o.warumS = 'Ein einzelnes Beispiel, das passt, beweist keine Aussage über jede Zahl.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ke', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Jede quadratische Gleichung hat angeblich zwei Lösungen', 'Scheitel aus der Klammer mit falschem Vorzeichen', 'Schnitt mit der y-Achse und mit der x-Achse verwechselt'],
    nr: 100, titel: 'Entscheiden und begründen: Parabeln', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: ke,
    gen: function (r) {
      var t = r.pick(['keine', 'keine', 'yachse', 'xachse', 'scheitel', 'zwei', 'zwei', 'quadrat']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'keine') p.c = r.chance(0.5) ? r.int(1, 9) : -Math.pow(r.int(1, 6), 2);
      else if (t === 'scheitel') { p.d = r.intNZ(-5, 5); p.e = r.int(-5, 5); }
      else if (t === 'zwei') { p.a = r.pick([1, 1, -1, 2]); p.b = r.int(-6, 6); p.c = r.intNZ(-8, 8); }
      else if (t === 'quadrat') p.c = r.int(1, 9);
      return ke(p);
    } });

  /* ===== ku – Umkehraufgabe: Funktion zu Nullstellen bzw. Scheitel (M9 LB 2.1) =====
     p = { v: 'nst' (Nullstellen p, q) | 'scheitel' (S(d | e), nach unten geöffnet) | 'eine' (genau eine Nullstelle d), p, q, d, e } */
  function ku(p) {
    var frage, mu, stoer, weg, loes, tipp, test;
    if (p.v === 'nst') {
      frage = 'Eine quadratische Funktion angeben, die genau die Nullstellen <b>' + z(p.p) + '</b> und <b>' + z(p.q) + '</b> hat.';
      mu = txtKl(p.p) + '*' + txtKl(p.q); stoer = txtKl(-p.p) + '*' + txtKl(-p.q);
      test = function (f) { return f.grad === 2 && f.w(p.p).isZero() && f.w(p.q).isZero(); };
      loes = '<i>y</i> = ' + nf(Q(1), p.p, p.q) + ' (auch mit einem Faktor <i>a</i> ≠ 0 davor)';
      weg = ['Nullstellenform: <i>y</i> = <i>a</i>(<i>x</i> − <i>x</i><sub>1</sub>)(<i>x</i> − <i>x</i><sub>2</sub>), z. B. mit <i>a</i> = 1', 'Probe: Für <i>x</i> = ' + z(p.p) + ' und <i>x</i> = ' + z(p.q) + ' wird ein Faktor 0.'];
      tipp = 'Nullstellenform verwenden: Für <i>x</i> = ' + z(p.p) + ' muss ein Faktor 0 werden.';
    } else if (p.v === 'scheitel') {
      frage = 'Eine quadratische Funktion angeben, deren Parabel den Scheitel <b>S' + pkt(p.d, p.e) + '</b> hat und <b>nach unten</b> geöffnet ist.';
      mu = '-' + txtKl(p.d) + '^2' + (p.e < 0 ? '-' + (-p.e) : '+' + p.e); stoer = txtKl(p.d) + '^2' + (p.e < 0 ? '-' + (-p.e) : '+' + p.e);
      test = function (f) { return f.grad === 2 && f.a.n < 0 && f.b.eq(f.a.mul(Q(-2 * p.d))) && f.w(p.d).eq(Q(p.e)); };
      loes = '<i>y</i> = ' + sf(Q(-1), p.d, p.e) + ' (oder ein anderer negativer Faktor vor der Klammer)';
      weg = ['Scheitelform: <i>y</i> = <i>a</i>(<i>x</i> − <i>x</i><sub>S</sub>)<sup>2</sup> + <i>y</i><sub>S</sub>', 'Nach unten geöffnet: <i>a</i> < 0, z. B. <i>a</i> = ' + M + '1'];
      tipp = 'Scheitelform verwenden – für die Öffnung nach unten ein negativer Faktor vor der Klammer.';
    } else {
      frage = 'Eine quadratische Funktion angeben, deren Parabel die <i>x</i>-Achse nur im Punkt <b>' + pkt(p.d, 0) + '</b> berührt.';
      mu = txtKl(p.d) + '^2'; stoer = txtKl(-p.d) + '^2';
      test = function (f) { return f.grad === 2 && f.w(p.d).isZero() && f.b.mul(f.b).eq(f.a.mul(f.c).mul(Q(4))); };
      loes = '<i>y</i> = ' + kl2(p.d) + ' (Scheitel auf der <i>x</i>-Achse)';
      weg = ['Berührt die Parabel die x-Achse nur einmal, liegt dort der Scheitel: S' + pkt(p.d, 0), 'Scheitelform mit <i>y</i><sub>S</sub> = 0: <i>y</i> = <i>a</i>' + kl2(p.d)];
      tipp = 'Berühren heißt: Der Scheitel liegt auf der x-Achse.';
    }
    function lies(t) {
      var r = GW.versuchParse(t, ['x']); if (r.fehler) return { fehler: r.fehler };
      var pl = GW.polyOder(r.ast); if (!pl || P.vars(pl).some(function (v) { return v !== 'x'; })) return { fehler: 'Nur einen Term mit x eingeben' };
      var a = P.koef(pl, 'x2'), b = P.koef(pl, 'x1'), c = P.koef(pl, '');
      return { grad: P.grad(pl, 'x'), a: a, b: b, c: c, w: function (x) { return a.mul(Q(x * x)).add(b.mul(Q(x))).add(c); } };
    }
    return {
      frage: frage, term: '', felder: [{ id: 'a', art: 'term', vars: ['x'], vor: '<i>y</i> =' }], tipp: tipp,
      pruefe: function (w) {
        var t = GW.norm(w.a || '').replace(/^y\s*=/, '');
        if (!t.trim()) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        var f = lies(t); if (f.fehler) return { ungueltig: true, tipp: f.fehler + '.' };
        if (f.grad !== 2) return { ok: false, tipp: 'Gesucht ist eine <b>quadratische</b> Funktion: ' + X2 + ' muss vorkommen (und keine höhere Potenz).' };
        if (test(f)) return { ok: true };
        if (p.v === 'nst') return { ok: false, tipp: 'Probe: ' + (f.w(p.p).isZero() ? 'Für <i>x</i> = ' + z(p.q) : 'Für <i>x</i> = ' + z(p.p)) + ' kommt nicht 0 heraus. ' + tipp };
        if (p.v === 'scheitel') return { ok: false, tipp: f.a.n > 0 && f.b.eq(f.a.mul(Q(-2 * p.d))) && f.w(p.d).eq(Q(p.e)) ? 'Der Scheitel stimmt, aber die Parabel ist nach oben geöffnet.' : 'Der Scheitel stimmt noch nicht. ' + tipp };
        return { ok: false, tipp: f.w(-p.d).isZero() ? 'Vorzeichen: Die Klammer muss für <i>x</i> = ' + z(p.d) + ' zu 0 werden.' : tipp };
      },
      loesung: loes, weg: weg, muster: { a: mu }, stoer: { a: stoer }, sig: 'ku|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ku', op: 'angeben', afb: 'III', k: ['K5', 'K1'], fehler: ['Vorzeichen in der Klammer: Nullstelle 2 → (x + 2)', 'Nach unten geöffnet ohne negativen Faktor', 'Berühren nicht als Scheitel auf der x-Achse erkannt'],
    nr: 101, titel: 'Umkehraufgabe: Parabel angeben', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: ku,
    gen: function (r) {
      var v = r.pick(['nst', 'nst', 'scheitel', 'eine']), p = { v: v };
      if (v === 'nst') { p.p = r.intNZ(-6, 6); do { p.q = r.intNZ(-6, 6); } while (p.q === p.p || p.q === -p.p); }
      else if (v === 'scheitel') { p.d = r.intNZ(-5, 5); p.e = r.intNZ(-5, 5); }
      else p.d = r.intNZ(-6, 6);
      return ku(p);
    } });

  /* ===== k4 – Parabel durch zwei Punkte: y = x² + bx + c (M9 LB 2.2) =====
     p = { b, c, x1, x2 } */
  function k4(p) {
    var f = function (x) { return x * x + p.b * x + p.c; }, y1 = f(p.x1), y2 = f(p.x2);
    var g1 = y1 - p.x1 * p.x1, g2 = y2 - p.x2 * p.x2;   // b·x + c = g
    var gl = function (x, g) { return GW.summe([[x, '<i>b</i>'], [1, '<i>c</i>']]) + ' = ' + z(g); };
    return {
      frage: 'Die Parabel <i>y</i> = ' + X2 + ' + <i>bx</i> + <i>c</i> geht durch die Punkte P' + pkt(p.x1, y1) + ' und Q' + pkt(p.x2, y2) + '. <i>b</i> und <i>c</i> berechnen:', term: '',
      felder: [{ id: 'b', art: 'zahl', vor: '<i>b</i> =' }, { id: 'c', art: 'zahl', vor: '<i>c</i> =' }],
      tipp: 'Beide Punkte einsetzen: Das ergibt zwei Gleichungen für <i>b</i> und <i>c</i> – ein LGS.',
      pruefe: function (w) {
        var r = zahlFelder(w, [{ id: 'b', soll: Q(p.b), tipp: function () { return ''; } }, { id: 'c', soll: Q(p.c), tipp: function () { return ''; } }]);
        if (r.ok || r.ungueltig) return r;
        var B = GW.leseZahl(w.b).q, C = GW.leseZahl(w.c).q, ok1 = B.mul(Q(p.x1)).add(C).eq(Q(g1)), ok2 = B.mul(Q(p.x2)).add(C).eq(Q(g2));
        if (B.eq(Q(p.c)) && C.eq(Q(p.b))) r.tipp = '<i>b</i> und <i>c</i> vertauscht? <i>b</i> steht vor <i>x</i>, <i>c</i> ist die Zahl allein.';
        else if (ok1 && !ok2) r.tipp = 'P passt, aber Q nicht: Probe mit Q' + pkt(p.x2, y2) + '.';
        else if (ok2 && !ok1) r.tipp = 'Q passt, aber P nicht: Probe mit P' + pkt(p.x1, y1) + '.';
        else r.tipp = 'Probe: Mit diesen Werten liegt keiner der Punkte auf der Parabel. Beim Einsetzen auch ' + X2 + ' berechnen.';
        return r;
      },
      loesung: '<i>b</i> = ' + z(p.b) + ', <i>c</i> = ' + z(p.c) + ' – also <i>y</i> = ' + qp(1, p.b, p.c),
      weg: ['P einsetzen: ' + z(y1) + ' = ' + zk(p.x1) + '<sup>2</sup> + <i>b</i> · ' + zk(p.x1) + ' + <i>c</i> ⇔ ' + gl(p.x1, g1), 'Q einsetzen: ' + z(y2) + ' = ' + zk(p.x2) + '<sup>2</sup> + <i>b</i> · ' + zk(p.x2) + ' + <i>c</i> ⇔ ' + gl(p.x2, g2),
        'Subtrahieren: ' + GW.summe([[p.x1 - p.x2, '<i>b</i>']]) + ' = ' + z(g1 - g2) + ' ⇒ <i>b</i> = ' + z(p.b), 'Einsetzen: <i>c</i> = ' + z(g1) + ' − ' + zk(p.b * p.x1) + ' = ' + z(p.c)],
      muster: { b: String(p.b), c: String(p.c) }, sig: 'k4|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'k4', op: 'berechnen', afb: 'II', k: ['K5', 'K3'], fehler: ['Beim Einsetzen x² vergessen oder Vorzeichen von x² bei negativem x falsch', 'Nur einen Punkt verwendet', 'b und c vertauscht'],
    nr: 102, titel: 'Parabel durch zwei Punkte', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: k4,
    gen: function (r) {
      for (;;) {
        var p = { b: r.int(-6, 6), c: r.int(-6, 6), x1: r.int(-3, 3), x2: r.int(-3, 3) };
        if (p.x1 >= p.x2 || p.b === p.c) continue;
        var f = function (x) { return x * x + p.b * x + p.c; };
        if (Math.abs(f(p.x1)) > 30 || Math.abs(f(p.x2)) > 30) continue;
        return k4(p);
      }
    } });

  /* ===== k5 – Extremwert im Sachzusammenhang (M9 LB 2.2) =====
     p = { v: 'rechteck' (Umfang U) | 'zaun' (Zaunlänge Z, Hauswand als vierte Seite) | 'wurf' (h(t) = −5t² + v t + h0) } */
  function k5(p) {
    var frage, fx, felder, xs, ys, weg, einh, tippX;
    if (p.v === 'rechteck') {
      var s = p.U / 2; xs = s / 2; ys = xs * xs; einh = ['cm', 'cm²'];
      frage = 'Ein Rechteck hat den Umfang ' + p.U + ' cm. Für eine Seitenlänge <i>x</i> (in cm) gilt für den Flächeninhalt <i>A</i>(<i>x</i>) = ' + X + ' · (' + s + ' − ' + X + '). Für welches <i>x</i> ist der Flächeninhalt am größten, und wie groß ist er?';
      weg = ['<i>A</i>(<i>x</i>) = ' + X + ' · (' + s + ' − ' + X + ') = ' + qp(-1, s, 0) + ' ist eine nach unten geöffnete Parabel mit den Nullstellen 0 und ' + s + '.', 'Der Scheitel liegt in der Mitte: <i>x</i> = ' + s + ' : 2 = ' + GW.zahl(xs) + ' cm', '<i>A</i>(' + GW.zahl(xs) + ') = ' + GW.zahl(xs) + ' · ' + GW.zahl(s - xs) + ' = ' + GW.zahl(ys) + ' cm² – das Rechteck ist ein Quadrat.'];
      tippX = 'Nullstellen von <i>A</i>(<i>x</i>) sind 0 und ' + s + ' – der Scheitel liegt genau in der Mitte.';
    } else if (p.v === 'zaun') {
      xs = p.Z / 4; ys = xs * (p.Z - 2 * xs); einh = ['m', 'm²'];
      frage = 'Mit ' + p.Z + ' m Zaun wird an einer Hauswand ein rechteckiges Beet abgegrenzt (die Wand bildet die vierte Seite). Für die Breite <i>x</i> (in m) gilt <i>A</i>(<i>x</i>) = ' + X + ' · (' + p.Z + ' − 2' + X + '). Für welches <i>x</i> ist die Fläche am größten, und wie groß ist sie?';
      weg = ['<i>A</i>(<i>x</i>) = ' + qp(-2, p.Z, 0) + ': nach unten geöffnete Parabel mit den Nullstellen 0 und ' + GW.zahl(p.Z / 2) + '.', 'Scheitel in der Mitte: <i>x</i> = ' + GW.zahl(p.Z / 2) + ' : 2 = ' + GW.zahl(xs) + ' m', '<i>A</i>(' + GW.zahl(xs) + ') = ' + GW.zahl(xs) + ' · ' + GW.zahl(p.Z - 2 * xs) + ' = ' + GW.zahl(ys) + ' m²'];
      tippX = 'Nullstellen: <i>x</i> = 0 und ' + p.Z + ' − 2<i>x</i> = 0. Der Scheitel liegt in der Mitte dazwischen.';
    } else {
      xs = p.v0 / 10; ys = -5 * xs * xs + p.v0 * xs + p.h0; einh = ['s', 'm'];
      frage = 'Ein Ball wird senkrecht nach oben geworfen. Seine Höhe (in m) nach <i>t</i> Sekunden ist <i>h</i>(<i>t</i>) = ' + GW.summe([[-5, '<i>t</i><sup>2</sup>'], [p.v0, '<i>t</i>'], [p.h0, '']]) + '. Wann ist der Ball am höchsten, und wie hoch ist er dann?';
      weg = ['Ausklammern: <i>h</i>(<i>t</i>) = ' + M + '5<i>t</i> · (<i>t</i> − ' + p.v0 / 5 + ')' + (p.h0 ? ' + ' + p.h0 : '') + ' – die Werte ohne ' + (p.h0 ? '+ ' + p.h0 : 'Summand') + ' sind 0 bei <i>t</i> = 0 und <i>t</i> = ' + p.v0 / 5 + '.', 'Scheitel in der Mitte: <i>t</i> = ' + GW.zahl(xs) + ' s', '<i>h</i>(' + GW.zahl(xs) + ') = ' + M + '5 · ' + GW.zahl(xs * xs) + ' + ' + p.v0 + ' · ' + GW.zahl(xs) + (p.h0 ? ' + ' + p.h0 : '') + ' = ' + GW.zahl(ys) + ' m'];
      tippX = 'Den Scheitel der Parabel bestimmen, z. B. über die Mitte zwischen den Stellen mit gleicher Höhe (<i>t</i> = 0 und <i>t</i> = ' + p.v0 / 5 + ').';
    }
    felder = [{ id: 'x', art: 'zahl', vor: p.v === 'wurf' ? '<i>t</i> =' : '<i>x</i> =', nach: einh[0] }, { id: 'y', art: 'zahl', vor: p.v === 'wurf' ? '<i>h</i> =' : '<i>A</i> =', nach: einh[1] }];
    return {
      frage: frage, term: '', satz: true, felder: felder, tipp: tippX,
      pruefe: function (w) {
        var r = zahlFelder(w, [{ id: 'x', soll: Q(xs * 2, 2), tipp: function (u) { return u.val() === 2 * xs ? 'Das ist die zweite Nullstelle – der Scheitel liegt in der Mitte.' : tippX; } },
          { id: 'y', soll: Q(ys * 2, 2), tipp: function () { return 'Den gefundenen Wert in die Funktion einsetzen.'; } }]);
        if (!r.ok && !r.ungueltig && r.falsch.length === 1 && r.falsch[0] === 'y') r.tipp = 'Die Stelle stimmt. Jetzt ' + GW.zahl(xs) + ' in die Funktion einsetzen.';
        return r;
      },
      loesung: (p.v === 'wurf' ? '<i>t</i> = ' : '<i>x</i> = ') + GW.zahl(xs) + ' ' + einh[0] + ', ' + (p.v === 'wurf' ? '<i>h</i> = ' : '<i>A</i> = ') + GW.zahl(ys) + ' ' + einh[1],
      weg: weg, muster: { x: GW.zahl(xs), y: GW.zahl(ys) }, sig: 'k5|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'k5', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Nullstelle statt Scheitel als Extremstelle genommen', 'Nur die Stelle, nicht den größten Wert angegeben', 'Beim Einsetzen Vorzeichen von −5t² falsch'],
    nr: 103, titel: 'Größter Wert im Sachzusammenhang', jg: 9, lb: '2', thema: 'Quadratische Funktionen', make: k5,
    gen: function (r) {
      var v = r.pick(['rechteck', 'zaun', 'wurf']), p = { v: v };
      if (v === 'rechteck') p.U = 4 * r.int(3, 15);
      else if (v === 'zaun') p.Z = 4 * r.int(3, 12);
      else { p.v0 = 10 * r.int(1, 3); p.h0 = r.int(0, 2); }
      return k5(p);
    } });

  GW.mehr = GW.mehr || {};
  ['k2', 'k3', 'kf', 'ke'].forEach(function (t) { GW.mehr[t] = SELBST; });
  GW.mehr.k1 = [['Normalparabel verschieben', '../m09/m09.2.2_Normalparabel-verschieben.html'], ['Gestreckt und gestaucht', '../m09/m09.2.4_Gestreckt-gestaucht.html']];
  GW.mehr.kz = [['Allgemeine Parabel', '../m09/m09.2.5_Allgemeine-Parabel.html'], ['Quadratische Ergänzung', '../m09/m09.2.3_Quadratische-Ergaenzung.html']];
  GW.mehr.ku = GW.mehr.k1;
})(typeof window !== 'undefined' ? window : globalThis);
