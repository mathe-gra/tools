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
  GW.typ({ id: 'f1', nr: 16, titel: 'm und t aus der Gleichung ablesen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f1,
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
  GW.typ({ id: 'f2', nr: 17, titel: 'Steigung aus zwei Punkten', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f2,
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
  GW.typ({ id: 'f3', nr: 18, titel: 'Geradengleichung durch zwei Punkte', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f3,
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
  GW.typ({ id: 'f4', nr: 19, titel: 'Nullstelle berechnen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f4,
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
  GW.typ({ id: 'f5', nr: 20, titel: 'm und t am Graphen ablesen', jg: 8, lb: '2', thema: 'Lineare Funktionen', make: f5,
    gen: function (r) {
      for (;;) {
        var m = r.chance(0.5) ? Q(r.intNZ(-3, 3)) : r.pick(MS.filter(function (q) { return q.d <= 3; })), t = Q(r.int(-4, 4));
        if (Math.abs(t.n + m.n * (m.d === 1 ? 2 : 1)) > 6) continue;
        return f5({ m: m, t: t });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
