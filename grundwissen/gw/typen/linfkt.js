/* Grundwissen-Trainer – Lineare Funktionen (M8 LB 2). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−';
  var MS = [Q(-3), Q(-2), Q(-1), Q(-1, 2), Q(1, 2), Q(1), Q(2), Q(3), Q(2, 3), Q(-2, 3), Q(3, 2), Q(-3, 2), Q(1, 3), Q(-1, 3), Q(1, 4), Q(-3, 4)];
  function gl(m, t, tausch) { // HTML „y = mx + t“
    var a = [m, '<i>x</i>'], b = [t, ''];
    return '<i>y</i> = ' + GW.summe(tausch && !t.isZero() ? [b, a] : [a, b]);
  }
  function punkt(x, y) { return '(' + GW.zahl(x) + ' | ' + GW.zahl(y) + ')'; }
  function zwei(w, mS, tS) { // zwei Zahlfelder m und t
    var zm = GW.leseZahl(w.m), zt = GW.leseZahl(w.t);
    if (!GW.norm(w.m) || !GW.norm(w.t)) return { ungueltig: true, leer: true, tipp: 'Beide Felder ausfüllen: m und t.' };
    if (!zm || zm.fehler || !zt || zt.fehler) return { ungueltig: true, tipp: 'Nur Zahlen eintragen, z. B. ' + M + '2 oder 1/2.' };
    return { m: zm.q, t: zt.q, okM: zm.q.eq(mS), okT: zt.q.eq(tS) };
  }

  /* f1 – m und t aus der Gleichung ablesen */
  function f1(p) {
    var m = p.m, t = p.t;
    return {
      frage: 'Steigung m und y-Achsenabschnitt t ablesen:', term: gl(m, t, p.tausch),
      felder: [{ id: 'm', art: 'zahl', vor: 'm =' }, { id: 't', art: 'zahl', vor: 't =' }],
      tipp: 'In <i>y</i> = <i>m</i> <i>x</i> + <i>t</i> ist m der Faktor vor x (mit Vorzeichen), t die Zahl ohne x.',
      pruefe: function (w) {
        var r = zwei(w, m, t); if (r.ungueltig) return r;
        if (r.okM && r.okT) return { ok: true };
        if (r.m.eq(t) && r.t.eq(m)) return { ok: false, falsch: ['m', 't'], tipp: 'm und t vertauscht: m steht vor dem <i>x</i>.' };
        if (!r.okM && r.m.eq(m.neg())) return { ok: false, falsch: ['m'], tipp: 'Vorzeichen von m: Das Rechenzeichen vor dem <i>x</i>-Glied gehört zu m.' };
        if (!r.okM) return { ok: false, falsch: r.okT ? ['m'] : ['m', 't'], tipp: 'm ist der Faktor vor <i>x</i>' + (m.isZero() ? ' – steht kein x da, ist m = 0.' : '.') };
        return { ok: false, falsch: ['t'], tipp: 't ist die Zahl ohne <i>x</i>' + (t.isZero() ? ' – steht keine da, ist t = 0.' : ' (mit Vorzeichen).') };
      },
      loesung: 'm = ' + GW.q(m) + ', t = ' + GW.q(t),
      weg: (p.tausch && !t.isZero() ? [gl(m, t, true) + ' = ' + gl(m, t, false).replace('<i>y</i> = ', '')] : []).concat(['m = ' + GW.q(m) + ' (Faktor vor x), t = ' + GW.q(t) + ' (y-Achsenabschnitt, Punkt ' + punkt(0, t) + ')']),
      muster: { m: m.toString(), t: t.toString() }, sig: 'f1|' + m + '|' + t + '|' + p.tausch, daten: p
    };
  }
  GW.typ({ id: 'f1', op: 'ablesen', afb: 'I', k: ['K4', 'K5'], fehler: ['m und t vertauscht', 'Vorzeichen von m nicht mitgenommen'], nr: 16, titel: 'm und t aus der Gleichung ablesen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f1,
    gen: function (r) {
      var m = r.chance(0.1) ? Q(0) : r.chance(0.6) ? Q(r.intNZ(-6, 6)) : r.pick(MS), t = r.chance(0.12) ? Q(0) : Q(r.intNZ(-9, 9));
      if (m.isZero() && t.isZero()) t = Q(3);
      return f1({ m: m, t: t, tausch: r.chance(0.3) });
    } });

  /* f2 – Steigung aus zwei Punkten */
  function f2(p) {
    var dx = p.x2 - p.x1, dy = p.y2 - p.y1, m = Q(dy, dx);
    return {
      frage: 'Steigung der Geraden durch die Punkte A und B berechnen:', term: 'A' + punkt(p.x1, p.y1) + ' · B' + punkt(p.x2, p.y2),
      felder: [{ id: 'a', art: 'zahl', vor: 'm =' }],
      tipp: 'm = (y-Unterschied) : (x-Unterschied) = ' + GW.frac('<i>y</i><sub>B</sub> ' + M + ' <i>y</i><sub>A</sub>', '<i>x</i><sub>B</sub> ' + M + ' <i>x</i><sub>A</sub>'),
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, m); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (dy !== 0 && u.eq(Q(dx, dy))) return { ok: false, tipp: 'Kehrwert erwischt: y-Unterschied im <b>Zähler</b>, x-Unterschied im Nenner.' };
        if (u.eq(m.neg())) return { ok: false, tipp: 'Vorzeichen: Im Zähler und im Nenner dieselbe Reihenfolge der Punkte (B minus A).' };
        return { ok: false, tipp: 'm = ' + GW.frac('<i>y</i><sub>B</sub> ' + M + ' <i>y</i><sub>A</sub>', '<i>x</i><sub>B</sub> ' + M + ' <i>x</i><sub>A</sub>') + ' – negative Zahlen in Klammern setzen.' };
      },
      loesung: 'm = ' + GW.q(m),
      weg: ['m = ' + GW.frac(GW.zahl(p.y2) + ' ' + M + ' ' + GW.zk(Q(p.y1)), GW.zahl(p.x2) + ' ' + M + ' ' + GW.zk(Q(p.x1))) + ' = ' + GW.frac(GW.zahl(dy), GW.zahl(dx)) + (Q(dy, dx).d !== Math.abs(dx) || dx < 0 ? ' = ' + GW.q(m) : '')],
      muster: { a: m.toString() }, sig: 'f2|' + [p.x1, p.y1, p.x2, p.y2].join(','), daten: p
    };
  }
  GW.typ({ id: 'f2', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Kehrwert (Δx : Δy)', 'Punkte in Zähler und Nenner in verschiedener Reihenfolge'], nr: 17, titel: 'Steigung aus zwei Punkten', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f2,
    gen: function (r) {
      var p; do { p = { x1: r.int(-6, 6), y1: r.int(-6, 6), x2: r.int(-6, 6), y2: r.int(-6, 6) }; } while (p.x1 === p.x2 || p.y1 === p.y2 || Math.abs(p.x2 - p.x1) === Math.abs(p.y2 - p.y1) && r.chance(0.6));
      return f2(p);
    } });

  /* f3 – Geradengleichung durch zwei Punkte */
  function f3(p) {
    var m = p.m, t = p.t, soll = P.add(P.mul(P.var('x'), P.konst(m)), P.konst(t));
    return {
      frage: 'Gleichung der Geraden durch die Punkte A und B in der Form <i>y</i> = <i>m</i><i>x</i> + <i>t</i> angeben:', term: 'A' + punkt(p.x1, p.y1) + ' · B' + punkt(p.x2, p.y2),
      felder: [{ id: 'a', art: 'term', vor: '<i>y</i> =', vars: ['x'] }],
      tipp: 'Erst m = Δy : Δx berechnen, dann einen Punkt in <i>y</i> = <i>m</i><i>x</i> + <i>t</i> einsetzen und nach t auflösen.',
      pruefe: function (w) {
        var r = GW.leseTerm(w.a, ['x']); if (r.ungueltig) return r;
        if (P.grad(r.p, 'x') > 1) return { ok: false, tipp: 'Eine Gerade hat die Form <i>m</i><i>x</i> + <i>t</i> – kein x² o. Ä.' };
        if (P.eq(r.p, soll)) return GW.formAusmultipliziert(r.ast) ? { ok: false, tipp: 'Gleichwertig – aber bitte in der Form <i>m</i><i>x</i> + <i>t</i> angeben (ohne Klammern, zusammengefasst).' } : { ok: true };
        var um = P.koef(r.p, 'x1'), ut = P.koef(r.p, '');
        if (um.eq(m)) return { ok: false, tipp: 'Die Steigung stimmt. Für t einen der Punkte einsetzen und nach t auflösen.' };
        if (ut.eq(t)) return { ok: false, tipp: 't stimmt. Steigung nochmal: m = Δy : Δx.' };
        if (!m.isZero() && um.eq(m.inv())) return { ok: false, tipp: 'Kehrwert: m = Δy : Δx, nicht Δx : Δy.' };
        if (um.eq(t) && ut.eq(m)) return { ok: false, tipp: 'm und t vertauscht: m gehört vor das <i>x</i>.' };
        return { ok: false, tipp: 'Probe: Beide Punkte müssen die Gleichung erfüllen.' };
      },
      loesung: gl(m, t),
      weg: ['m = ' + GW.frac(GW.zahl(p.y2) + ' ' + M + ' ' + GW.zk(Q(p.y1)), GW.zahl(p.x2) + ' ' + M + ' ' + GW.zk(Q(p.x1))) + ' = ' + GW.q(m),
        p.x1 === 0 ? 'A liegt auf der y-Achse ⇒ t = ' + GW.q(t) : 'A einsetzen: ' + GW.zahl(p.y1) + ' = ' + GW.koef(m, true) + (m.abs().eq(Q(1)) ? '' : ' · ') + GW.zk(Q(p.x1)) + ' + <i>t</i> ⇒ <i>t</i> = ' + GW.q(t),
        gl(m, t)],
      muster: { a: m.toString() + '*x+(' + t.toString() + ')' }, sig: 'f3|' + [p.x1, p.y1, p.x2, p.y2].join(','), daten: p
    };
  }
  GW.typ({ id: 'f3', op: 'aufstellen', afb: 'II', k: ['K5'], fehler: ['t nicht durch Einsetzen eines Punkts bestimmt', 'Steigung als Kehrwert'], nr: 18, titel: 'Geradengleichung durch zwei Punkte', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f3,
    gen: function (r) {
      for (;;) {
        var m = r.chance(0.5) ? Q(r.intNZ(-4, 4)) : r.pick(MS), t = Q(r.int(-6, 6));
        var k1 = r.chance(0.3) ? 0 : r.intNZ(-3, 3), k2 = r.intNZ(-3, 3);
        if (k1 === k2) continue;
        var x1 = k1 * m.d, x2 = k2 * m.d, y1 = m.mul(Q(x1)).add(t), y2 = m.mul(Q(x2)).add(t);
        if (Math.abs(x1) > 8 || Math.abs(x2) > 8 || Math.abs(y1.n) > 12 || Math.abs(y2.n) > 12) continue;
        if (x1 > x2 && r.chance(0.7)) { var tx = x1; x1 = x2; x2 = tx; var ty = y1; y1 = y2; y2 = ty; }
        return f3({ m: m, t: t, x1: x1, y1: y1.n, x2: x2, y2: y2.n });
      }
    } });

  /* f4 – Nullstelle */
  function f4(p) {
    var m = p.m, t = p.t, x0 = t.neg().div(m);
    return {
      frage: 'Nullstelle der Funktion berechnen:', term: gl(m, t).replace('<i>y</i>', '<i>f</i>(<i>x</i>)'),
      felder: [{ id: 'a', art: 'zahl', vor: '<i>x</i><sub>0</sub> =' }],
      tipp: 'Nullstelle: f(x) = 0 setzen und nach x auflösen.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, x0); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(x0.neg())) return { ok: false, tipp: 'Vorzeichen: Aus 0 = m x + t wird m x = ' + M + 't.' };
        if (!t.isZero() && u.eq(m.neg().div(t))) return { ok: false, tipp: 'Nach <i>x</i> auflösen: erst t auf die andere Seite, dann durch m teilen.' };
        if (u.eq(t)) return { ok: false, tipp: 't ist der y-Achsenabschnitt. Gesucht ist die Stelle, an der f(x) = 0 ist.' };
        return { ok: false, tipp: '0 = ' + gl(m, t).replace('<i>y</i> = ', '') + ' nach <i>x</i> auflösen.' };
      },
      loesung: '<i>x</i><sub>0</sub> = ' + GW.q(x0),
      weg: ['0 = ' + gl(m, t).replace('<i>y</i> = ', '') + '  | ' + (t.n < 0 ? '+ ' : M + ' ') + GW.q(t.abs()),
        GW.q(t.neg()) + ' = ' + GW.koef(m, true) + '<i>x</i>' + (m.eq(Q(1)) ? '' : '  | : ' + GW.zk(m)), '<i>x</i><sub>0</sub> = ' + GW.q(x0)],
      muster: { a: x0.toString() }, sig: 'f4|' + m + '|' + t, daten: p
    };
  }
  GW.typ({ id: 'f4', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Vorzeichenfehler beim Auflösen', 't als Nullstelle angegeben'], nr: 19, titel: 'Nullstelle berechnen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f4,
    gen: function (r) {
      for (;;) {
        var m = r.chance(0.6) ? Q(r.intNZ(-6, 6)) : r.pick(MS), t = Q(r.intNZ(-12, 12)), x0 = t.neg().div(m);
        if (x0.d > 4 || Math.abs(x0.val()) > 15) continue;
        return f4({ m: m, t: t });
      }
    } });

  /* f5 – m und t am Graphen ablesen */
  var W = 7; // Koordinatensystem −7 … 7
  function svg(m, t, dreieck) {
    var S = 22, O = W * S, g = '', i;
    function X(x) { return (O + x * S).toFixed(1); } function Y(y) { return (O - y * S).toFixed(1); }
    for (i = -W; i <= W; i++) g += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + 2 * O + '" class="gl"/><line x1="0" y1="' + Y(i) + '" x2="' + 2 * O + '" y2="' + Y(i) + '" class="gl"/>';
    g += '<line x1="0" y1="' + O + '" x2="' + (2 * O) + '" y2="' + O + '" class="ax"/><line x1="' + O + '" y1="0" x2="' + O + '" y2="' + 2 * O + '" class="ax"/>';
    g += '<path d="M' + (2 * O - 8) + ' ' + (O - 5) + 'L' + 2 * O + ' ' + O + 'L' + (2 * O - 8) + ' ' + (O + 5) + 'M' + (O - 5) + ' 8L' + O + ' 0L' + (O + 5) + ' 8" class="ax" fill="none"/>';
    g += '<text x="' + (2 * O - 10) + '" y="' + (O + 18) + '" class="lb">x</text><text x="' + (O + 8) + '" y="14" class="lb">y</text>';
    for (i = -W + 1; i < W; i++) if (i && i % 2 === 0) g += '<text x="' + X(i) + '" y="' + (O + 16) + '" class="nb" text-anchor="middle">' + (i < 0 ? M : '') + Math.abs(i) + '</text><text x="' + (O - 5) + '" y="' + (+Y(i) + 4) + '" class="nb" text-anchor="end">' + (i < 0 ? M : '') + Math.abs(i) + '</text>';
    // Gerade am Rand abschneiden
    var pts = [], mv = m.val(), tv = t.val();
    [-W, W].forEach(function (x) { var y = mv * x + tv; if (y >= -W && y <= W) pts.push([x, y]); });
    if (mv) [-W, W].forEach(function (y) { var x = (y - tv) / mv; if (x > -W && x < W) pts.push([x, y]); });
    pts.sort(function (a, b) { return a[0] - b[0]; });
    if (pts.length >= 2) g += '<line x1="' + X(pts[0][0]) + '" y1="' + Y(pts[0][1]) + '" x2="' + X(pts[pts.length - 1][0]) + '" y2="' + Y(pts[pts.length - 1][1]) + '" class="gr"/>';
    if (dreieck) {
      var d = m.d, n = m.n, k = 1;
      if (d === 1 && Math.abs(n) <= 1) k = 2; // kleine Steigungen: größeres Dreieck
      var x2 = d * k, y1 = tv, y2 = tv + n * k;
      g += '<path d="M' + X(0) + ' ' + Y(y1) + 'H' + X(x2) + 'V' + Y(y2) + '" class="dr"/>';
      g += '<text x="' + ((+X(0) + +X(x2)) / 2) + '" y="' + (+Y(y1) + (n > 0 ? 17 : -7)) + '" class="dt" text-anchor="middle">' + x2 + '</text>';
      g += '<text x="' + (+X(x2) + 6) + '" y="' + ((+Y(y1) + +Y(y2)) / 2 + 5) + '" class="dt">' + (n * k < 0 ? M : '') + Math.abs(n * k) + '</text>';
      g += '<circle cx="' + X(0) + '" cy="' + Y(tv) + '" r="5" class="pt"/>';
    }
    return '<svg class="ks" viewBox="0 0 ' + 2 * O + ' ' + 2 * O + '" role="img" aria-label="Gerade im Koordinatensystem">' + g + '</svg>';
  }
  GW.svgGerade = svg;
  function f5(p) {
    var m = p.m, t = p.t;
    return {
      frage: 'Steigung m und y-Achsenabschnitt t am Graphen ablesen:', term: '', bild: svg(m, t, false),
      felder: [{ id: 'm', art: 'zahl', vor: 'm =' }, { id: 't', art: 'zahl', vor: 't =' }],
      tipp: 't: Wo schneidet die Gerade die y-Achse? m: Steigungsdreieck – 1 (oder mehr) nach rechts, wie viel nach oben/unten?',
      pruefe: function (w) {
        var r = zwei(w, m, t); if (r.ungueltig) return r;
        if (r.okM && r.okT) return { ok: true };
        if (r.m.eq(t) && r.t.eq(m)) return { ok: false, falsch: ['m', 't'], tipp: 'm und t vertauscht: t ist der Schnittpunkt mit der y-Achse.' };
        if (!r.okM && r.m.eq(m.neg())) return { ok: false, falsch: ['m'], tipp: 'Vorzeichen von m: Fällt die Gerade von links nach rechts, ist m negativ.' };
        if (!r.okM && !m.isZero() && r.m.eq(m.inv())) return { ok: false, falsch: ['m'], tipp: 'Kehrwert: m = (nach oben) : (nach rechts).' };
        if (!r.okM) return { ok: false, falsch: r.okT ? ['m'] : ['m', 't'], tipp: 'Steigungsdreieck an zwei Gitterpunkten der Geraden einzeichnen: m = (nach oben) : (nach rechts).' };
        return { ok: false, falsch: ['t'], tipp: 't ist der y-Wert des Schnittpunkts mit der y-Achse.' };
      },
      loesung: 'm = ' + GW.q(m) + ', t = ' + GW.q(t) + ' · ' + gl(m, t),
      weg: [svg(m, t, true), 'Schnittpunkt mit der y-Achse: ' + punkt(0, t) + ' ⇒ t = ' + GW.q(t), (function () { var k = m.d === 1 && Math.abs(m.n) <= 1 ? 2 : 1, r = m.d * k, h = m.n * k; return 'Steigungsdreieck: ' + r + ' nach rechts, ' + Math.abs(h) + ' nach ' + (h < 0 ? 'unten' : 'oben') + ' ⇒ m = ' + GW.frac(GW.zahl(h), r) + (Math.abs(h) === Math.abs(r) || r === 1 || k === 2 ? ' = ' + GW.q(m) : ''); })()],
      muster: { m: m.toString(), t: t.toString() }, sig: 'f5|' + m + '|' + t, daten: p
    };
  }
  GW.typ({ id: 'f5', op: 'ablesen', afb: 'I', k: ['K4'], fehler: ['Vorzeichen von m bei fallender Gerade', 'm als Kehrwert abgelesen', 'm und t vertauscht'], nr: 20, titel: 'm und t am Graphen ablesen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f5,
    gen: function (r) {
      for (;;) {
        var m = r.chance(0.5) ? Q(r.intNZ(-3, 3)) : r.pick(MS.filter(function (q) { return q.d <= 3; })), t = Q(r.int(-4, 4));
        if (Math.abs(t.n + m.n * (m.d === 1 ? 2 : 1)) > 6) continue;
        return f5({ m: m, t: t });
      }
    } });

  /* ===== Ausbau 2: AFB II/III ===== */
  /* fz – Zuordnen: Gleichung ↔ Graph (3 Gleichungen, 4 Graphen) */
  function fz(p) {
    var L = p.g.map(function (x) { return { m: Q(x[0], x[1]), t: Q(x[2]) }; });
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jeder Gleichung den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: L.slice(0, 3).map(function (g) { return gl(g.m, g.t); }),
      rechts: L.map(function (g, i) { return { h: svg(g.m, g.t, false), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Zuerst t vergleichen (Schnitt mit der y-Achse), dann m: steigt oder fällt die Gerade, wie steil?',
      weg: L.slice(0, 3).map(function (g, i) { return '(' + (i + 1) + ') ' + gl(g.m, g.t) + ': schneidet die y-Achse bei ' + GW.q(g.t) + ', ' + (g.m.isZero() ? 'waagrecht' : g.m.n > 0 ? 'steigt' : 'fällt') + ' mit m = ' + GW.q(g.m); }),
      sig: 'fz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'fz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Nur t oder nur m verglichen', 'Vorzeichen von m (steigt/fällt) verwechselt'],
    nr: 32, titel: 'Zuordnen: Gleichung und Graph', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: fz,
    gen: function (r) {
      for (;;) {
        var m0 = r.pick([[1, 1], [2, 1], [1, 2], [3, 1], [2, 3], [1, 3]]), t0 = r.intNZ(-3, 3), t1 = r.int(-3, 3);
        var g = [[m0[0], m0[1], t0], [-m0[0], m0[1], t0], [m0[0], m0[1], t1], r.chance(0.5) ? [-m0[0], m0[1], t1] : [m0[0] * (m0[1] === 1 ? 2 : 1), m0[1] === 1 ? 1 : m0[1] / GW.ggt(m0[1], 2) , t0]];
        if (t0 === t1) continue;
        var sigs = g.map(function (x) { return Q(x[0], x[1]) + '|' + x[2]; });
        if (sigs.some(function (s, i) { return sigs.indexOf(s) !== i; })) continue;
        return fz({ g: r.shuffle(g.slice(0, 3)).concat([g[3]]), mix: r.int(0, 1e9) });
      }
    } });

  /* fe – Entscheiden und begründen: lineare Funktionen */
  function fe(p) {
    var m = Q(p.m[0], p.m[1]), t = Q(p.t), o = { sig: 'fe|' + JSON.stringify(p), daten: p }, G0 = gl(m, t);
    if (p.a === 'steigt') {
      o.aussage = 'Der Graph von ' + G0 + ' steigt.'; o.wahr = m.n > 0;
      o.R = 'm = ' + GW.q(m) + ' ist ' + (m.n > 0 ? 'positiv' : 'negativ') + ' – die Gerade ' + (m.n > 0 ? 'steigt' : 'fällt') + '.';
      o.G = 't = ' + GW.q(t) + ' ist ' + (t.n > 0 ? 'positiv' : 'negativ') + ', also ' + (t.n > 0 ? 'steigt' : 'fällt') + ' die Gerade.';
      o.S = 'Die Gerade schneidet die y-Achse ' + (t.n > 0 ? 'oberhalb' : 'unterhalb') + ' der x-Achse.';
      o.warumS = 'Wo die Gerade die y-Achse schneidet, sagt nichts über steigen oder fallen. Das zeigt nur das Vorzeichen von m.';
    } else if (p.a === 'punkt') {
      var y = m.mul(Q(p.x)).add(t), ist = Q(p.y);
      o.aussage = 'Der Punkt P(' + GW.zahl(p.x) + ' | ' + GW.zahl(p.y) + ') liegt auf der Geraden ' + G0 + '.'; o.wahr = y.eq(ist);
      o.R = 'Punktprobe: ' + GW.koef(m, true) + (m.abs().eq(Q(1)) ? '' : ' · ') + GW.zk(Q(p.x)) + (t.n < 0 ? ' − ' : ' + ') + GW.q(t.abs()) + ' = ' + GW.q(y) + (o.wahr ? ' – das ist die y-Koordinate von P.' : ' ≠ ' + GW.zahl(p.y) + '.');
      o.G = o.wahr ? 'Die y-Koordinate von P ist nicht ' + GW.q(t) + ', also liegt P nicht auf der Geraden.' : 'Die x-Koordinate von P ist ' + (p.x > 0 ? 'positiv' : 'negativ') + ' – dort verläuft die Gerade, also liegt P darauf.';
      o.S = o.wahr ? 'P liegt im ' + (p.x > 0 ? (p.y > 0 ? 'I.' : 'IV.') : (p.y > 0 ? 'II.' : 'III.')) + ' Quadranten.' : 'Die Koordinaten von P sind ganze Zahlen.';
      o.warumS = 'Das allein entscheidet nichts. Nur die Punktprobe (x einsetzen, y vergleichen) zeigt es.';
    } else if (p.a === 'parallel') {
      var m2 = Q(p.m2[0], p.m2[1]), t2 = Q(p.t2), G2 = gl(m2, t2);
      o.aussage = 'Die Geraden ' + G0 + ' und ' + G2 + ' sind parallel.'; o.wahr = m.eq(m2);
      o.R = o.wahr ? 'Beide haben die Steigung ' + GW.q(m) + ' (und verschiedene t) – also parallel.' : 'Die Steigungen ' + GW.q(m) + ' und ' + GW.q(m2) + ' sind verschieden – die Geraden schneiden sich.';
      o.G = o.wahr ? 'Die y-Achsenabschnitte ' + GW.q(t) + ' und ' + GW.q(t2) + ' sind verschieden, also schneiden sie sich.' : 'Beide Geraden ' + (m.n * m2.n > 0 ? (m.n > 0 ? 'steigen' : 'fallen') : 'sind Geraden') + ' – also sind sie parallel.';
      o.S = o.wahr ? 'Beide Gleichungen haben die Form y = mx + t.' : 'Die y-Achsenabschnitte sind verschieden.';
      o.warumS = 'Für parallel oder nicht zählt nur die Steigung m.';
    } else { // Nullstelle = t?
      var x0 = t.neg().div(m);
      o.aussage = 'Die Gerade ' + G0 + ' schneidet die x-Achse bei <i>x</i> = ' + GW.q(t) + '.'; o.wahr = x0.eq(t);
      o.R = 'Nullstelle: 0 = ' + G0.replace('<i>y</i> = ', '') + ' ⇒ x = ' + GW.q(x0) + '.';
      o.G = o.wahr ? 'Die Nullstelle ist immer ' + M + 't, hier also ' + GW.q(t.neg()) + '.' : 't gibt an, wo die Gerade die x-Achse schneidet.';
      o.S = o.wahr ? 'Weil m negativ ist.' : 'Die Gerade schneidet die x-Achse bei x = m = ' + GW.q(m) + '.';
      o.warumS = o.wahr ? 'Das allein reicht nicht – erst die Rechnung 0 = mx + t zeigt die Nullstelle.' : 'Auch das ist falsch. Die Nullstelle ergibt sich aus 0 = mx + t.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'fe', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['t statt m für steigen/fallen herangezogen', 't mit der Nullstelle verwechselt', 'Parallelität an t statt an m festgemacht'],
    nr: 33, titel: 'Entscheiden und begründen: lineare Funktionen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: fe,
    gen: function (r) {
      for (;;) {
        var a = r.pick(['steigt', 'punkt', 'punkt', 'parallel', 'null']), mm = r.pick([[1, 1], [2, 1], [3, 1], [1, 2], [2, 3], [3, 2]]), p = { a: a, m: [mm[0] * r.sign(), mm[1]], t: r.intNZ(-6, 6), mix: r.int(0, 1e9) };
        var m = Q(p.m[0], p.m[1]);
        if (a === 'steigt') { if ((m.n > 0) === (p.t > 0)) continue; return fe(p); }   // t passt nicht zum Steigen → G/S lassen sich unterscheiden
        if (a === 'punkt') { p.x = r.intNZ(-4, 4) * m.d; var y = m.mul(Q(p.x)).add(Q(p.t)); p.y = y.n + (r.chance(0.5) ? 0 : r.intNZ(-2, 2)); if (!p.y) continue; return fe(p); }
        if (a === 'parallel') { var gleich = r.chance(0.5); p.m2 = gleich ? p.m : [-p.m[0], p.m[1]]; p.t2 = r.intNZ(-6, 6); if (p.t2 === p.t) continue; return fe(p); }
        if (r.chance(0.3)) { p.m = [-1, 1]; }   // m = −1: Nullstelle = t (wahr)
        return fe(p);
      }
    } });

  /* fu – Umkehraufgabe: Gerade durch P mit einer Eigenschaft angeben */
  function fu(p) {
    var B = { faellt: 'die <b>fällt</b>', flach: 'die steigt, aber <b>flacher</b> als die Gerade <i>y</i> = <i>x</i>', unten: 'die die y-Achse <b>unterhalb</b> von 0 schneidet' }[p.b];
    var P0 = punkt(p.x, p.y), mm = p.b === 'faellt' ? Q(-1) : p.b === 'flach' ? Q(1, 2) : Q(p.y + 1, p.x), tt = Q(p.y).sub(mm.mul(Q(p.x)));
    function erfuellt(m, t) { return p.b === 'faellt' ? m.n < 0 : p.b === 'flach' ? m.n > 0 && m.cmp(Q(1)) < 0 : t.n < 0; }
    return {
      frage: 'Gleichung einer Geraden angeben, die durch P' + P0 + ' verläuft und ' + B + '. (Es gibt viele richtige Antworten.)', term: '',
      felder: [{ id: 'a', art: 'term', vor: '<i>y</i> =', vars: ['x'] }],
      tipp: 'Erst eine passende Steigung m wählen, dann t so bestimmen, dass P auf der Geraden liegt: ' + GW.zahl(p.y) + ' = m · ' + GW.zk(Q(p.x)) + ' + t.',
      pruefe: function (w) {
        var r = GW.leseTerm(w.a, ['x']); if (r.ungueltig) return r;
        if (P.grad(r.p, 'x') > 1) return { ok: false, tipp: 'Eine Gerade hat die Form <i>m</i><i>x</i> + <i>t</i> – kein x².' };
        var m = P.koef(r.p, 'x1'), t = P.koef(r.p, ''), y = m.mul(Q(p.x)).add(t);
        if (!y.eq(Q(p.y))) return { ok: false, tipp: 'P liegt nicht auf dieser Geraden: Für x = ' + GW.zahl(p.x) + ' ergibt sich y = ' + GW.q(y) + ' statt ' + GW.zahl(p.y) + '. t anpassen.' };
        if (!erfuellt(m, t)) return { ok: false, tipp: p.b === 'faellt' ? 'Die Gerade geht durch P, fällt aber nicht: m muss negativ sein.' : p.b === 'flach' ? 'Flacher als <i>y</i> = <i>x</i> und steigend heißt: 0 < m < 1.' : 'Der y-Achsenabschnitt t soll negativ sein.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + gl(mm, tt),
      weg: ['Steigung wählen: m = ' + GW.q(mm) + (p.b === 'unten' ? ' (so gewählt, dass t = −1 wird)' : ''), 'P einsetzen: ' + GW.zahl(p.y) + ' = ' + GW.q(mm) + ' · ' + GW.zk(Q(p.x)) + ' + t ⇒ t = ' + GW.q(tt), gl(mm, tt)],
      muster: { a: mm.toString() + '*x+(' + tt.toString() + ')' }, stoer: { a: mm.toString() + '*x+(' + tt.add(Q(1)).toString() + ')' },
      sig: 'fu|' + p.b + '|' + p.x + '|' + p.y, daten: p
    };
  }
  GW.typ({ id: 'fu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2'], fehler: ['Bedingung erfüllt, aber P liegt nicht auf der Geraden (t nicht angepasst)', '„flacher“ mit negativer Steigung verwechselt'],
    nr: 34, titel: 'Umkehraufgabe: Gerade durch einen Punkt', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: fu,
    gen: function (r) { return fu({ b: r.pick(['faellt', 'flach', 'unten']), x: r.intNZ(-4, 4) * 2, y: r.int(-5, 5) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
