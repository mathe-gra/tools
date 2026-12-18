/* Grundwissen-Trainer – Jgst. 10 LB 4: Ganzrationale Funktionen (Paket 12, 12/2026)
   i1 Verhalten an den Rändern, i2 Nullstellen aus der faktorisierten Form, i3 Ausklammern, i4 biquadratische Gleichungen,
   i5 Symmetrie, iz Zuordnen Graph ↔ Term, if Fehler finden, ie Entscheiden + Begründen, iu Umkehraufgabe.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, W = GW.W, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', UNE = '+∞', MUNE = M + '∞';

  function z(n) { return GW.q(GW.istQ(n) ? n : Q(n)); }
  function xp(k) { return k === 0 ? '' : k === 1 ? X : X + '<sup>' + k + '</sup>'; }
  /* Polynom als Liste c[k] (Koeffizient von x^k, ganze Zahlen) */
  function mulL(a, b) { var o = []; for (var i = 0; i < a.length + b.length - 1; i++) o.push(0); a.forEach(function (u, i) { b.forEach(function (v, j) { o[i + j] += u * v; }); }); return o; }
  function ausRoots(a, roots, quad) {   // a · Π (x − r)^m · (x² + quad)
    var c = [a];
    roots.forEach(function (rm) { for (var k = 0; k < rm[1]; k++) c = mulL(c, [-rm[0], 1]); });
    if (quad) c = mulL(c, [quad, 0, 1]);
    return c;
  }
  function grad(c) { for (var k = c.length - 1; k >= 0; k--) if (c[k]) return k; return -1; }
  function polyH(c, ord) {   // ord: Reihenfolge der Exponenten (Standard: absteigend)
    var ks = ord || c.map(function (_, k) { return k; }).reverse();
    return GW.summe(ks.map(function (k) { return [Q(c[k] || 0), xp(k)]; }));
  }
  function polyTxt(c) { return polyH(c).replace(/<sup>(\d+)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/−/g, '-').replace(/\s/g, ''); }
  function wertL(c, x) { var v = Q(0), p = Q(1); for (var k = 0; k < c.length; k++) { v = v.add(Q(c[k]).mul(p)); p = p.mul(x); } return v; }
  function linF(r) { return r === 0 ? X : '(' + X + (r > 0 ? ' − ' + r : ' + ' + (-r)) + ')'; }
  function faktH(a, roots, quad) {   // a · x^m · (x − r)^m · (x² + quad)
    var s = a === 1 ? '' : a === -1 ? M : z(a);
    var teile = roots.slice().sort(function (u, v) { return (u[0] === 0 ? -1 : 0) - (v[0] === 0 ? -1 : 0); }).map(function (rm) {
      if (rm[0] === 0) return xp(rm[1]);
      return linF(rm[0]) + (rm[1] > 1 ? '<sup>' + rm[1] + '</sup>' : '');
    });
    if (quad) teile.push('(' + X + '<sup>2</sup> + ' + quad + ')');
    return s + teile.join('');
  }
  function L(arr) { return arr.map(function (v) { return GW.istW(v) ? v : W(GW.istQ(v) ? v : Q(v)); }); }
  function sortL(l) { return l.slice().sort(function (a, b) { return a.val() - b.val(); }); }
  function wz(n) { var s = GW.sqf(n); return s[1] === 1 ? W(Q(s[0])) : GW.Wsqrt(Q(n)); }    // √n exakt
  var MENGE = { id: 'a', art: 'menge', mehr: true, reell: true, ohneAlle: true };
  var GTR = [['Funktionenplotter (GeoGebra)', 'https://www.geogebra.org/graphing']];

  /* ===== i1 – Verhalten an den Rändern des Definitionsbereichs (M10 LB 4) =====
     p = { c (Koeffizienten), ord (Anzeige-Reihenfolge) } oder { fakt: [a, roots] } */
  function i1(p) {
    var c = p.fakt ? ausRoots(p.fakt[0], p.fakt[1]) : p.c, n = grad(c), a = c[n];
    var plus = a > 0 ? UNE : MUNE, minus = (n % 2 === 0) === (a > 0) ? UNE : MUNE;
    var term = FX + ' = ' + (p.fakt ? faktH(p.fakt[0], p.fakt[1]) : polyH(c, p.ord));
    var opt = [{ w: 'p', h: UNE }, { w: 'm', h: MUNE }];
    var felder = [GW.wahl('r', 'Für ' + X + ' → +∞ gilt ' + FX + ' →', opt, { klein: true, beamer: false }), GW.wahl('l', 'Für ' + X + ' → ' + M + '∞ gilt ' + FX + ' →', opt, { klein: true, beamer: false })];
    var hoechst = p.fakt ? 'Ausmultipliziert beginnt der Term mit ' + GW.summe([[Q(a), xp(n)]]) : 'Der Summand mit der höchsten Potenz ist ' + GW.summe([[Q(a), xp(n)]]);
    var tipp = 'Für große |' + X + '| entscheidet nur der Summand mit der höchsten Potenz: Grad gerade oder ungerade, Vorzeichen des Leitkoeffizienten.';
    return {
      frage: 'Das Verhalten des Graphen an den Rändern angeben:', term: term, felder: felder, tipp: tipp,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { r: a > 0 ? 'p' : 'm', l: minus === UNE ? 'p' : 'm' }, function (f) {
          if (f.length === 2 && w.r === w.l) return hoechst + '. Grad ' + n + (n % 2 ? ' ist ungerade: Die beiden Ränder gehen in verschiedene Richtungen.' : ' ist gerade: Beide Ränder gehen in dieselbe Richtung.');
          if (f.indexOf('r') >= 0) return hoechst + ' – das Vorzeichen des Leitkoeffizienten ' + z(a) + ' entscheidet für ' + X + ' → +∞.';
          return 'Für ' + X + ' → ' + M + '∞: ' + GW.zk(Q(-2)) + '<sup>' + n + '</sup> ist ' + (n % 2 ? 'negativ' : 'positiv') + '. ' + hoechst + '.';
        });
      },
      loesung: X + ' → +∞: ' + FX + ' → ' + plus + '; ' + X + ' → ' + M + '∞: ' + FX + ' → ' + minus,
      weg: [hoechst + ' (Grad ' + n + ', Leitkoeffizient ' + z(a) + ')', 'Grad ' + (n % 2 ? 'ungerade' : 'gerade') + ', ' + (a > 0 ? 'positiv' : 'negativ') + ': rechts ' + plus + ', links ' + minus],
      muster: { r: a > 0 ? 'p' : 'm', l: minus === UNE ? 'p' : 'm' }, sig: 'i1|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'i1', op: 'angeben', afb: 'I', k: ['K1', 'K5'], fehler: ['Den ersten statt den höchsten Summanden genommen', 'Bei ungeradem Grad beide Ränder gleich', 'Vorzeichen des Leitkoeffizienten übersehen'],
    nr: 138, titel: 'Verhalten an den Rändern', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: i1,
    gen: function (r) {
      if (r.chance(0.3)) { var rs = [], n = 0; while (n < 3) { var m = r.int(1, 2), x0 = r.int(-4, 4); if (rs.some(function (q) { return q[0] === x0; })) continue; rs.push([x0, m]); n += m; } return i1({ fakt: [r.pick([1, -1, 2, -2, -3]), rs] }); }
      for (;;) {
        var g = r.int(3, 5), c = [];   // Grad ≥ 3 (Parabeln sind Jgst. 9)
        for (var k = 0; k <= g; k++) c.push(r.chance(0.6) ? r.int(-6, 6) : 0);
        c[g] = r.intNZ(-5, 5); if (c.filter(function (v) { return v; }).length < 2) continue;
        var ks = []; for (k = g; k >= 0; k--) if (c[k]) ks.push(k);
        var ord = r.chance(0.5) ? ks : r.shuffle(ks);
        return i1({ c: c, ord: ord });
      }
    } });

  /* ===== i2 – Nullstellen und Vielfachheit aus der faktorisierten Form (M10 LB 4) =====
     p = { a, roots: [[r, m], …], quad (x² + quad ohne Nullstelle, 0 = keiner), q (Index der abgefragten Nullstelle) } */
  function i2(p) {
    var soll = L(p.roots.map(function (rm) { return rm[0]; })), rq = p.roots[p.q], ber = rq[1] % 2 === 0;
    var felder = [MENGE, GW.wahl('b', 'Bei ' + X + ' = ' + z(rq[0]) + ' wird die ' + X + '-Achse', [{ w: 's', h: 'geschnitten (Vorzeichenwechsel)' }, { w: 'b', h: 'berührt (kein Vorzeichenwechsel)' }], { beamer: false })];
    var fallen = [[L(p.roots.map(function (rm) { return -rm[0]; })), 'Vorzeichen: (' + X + ' − 2) wird 0 für ' + X + ' = 2, (' + X + ' + 2) für ' + X + ' = ' + M + '2.']];
    var tipp = 'Satz vom Nullprodukt: Jeder Faktor einzeln = 0. Der Exponent eines Faktors ist die Vielfachheit der Nullstelle.';
    return {
      frage: 'Die Nullstellen von <i>f</i> angeben und entscheiden, wie der Graph die ' + X + '-Achse an der genannten Stelle trifft:', term: FX + ' = ' + faktH(p.a, p.roots, p.quad), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r1 = GW.pruefMenge(w.a, soll, fallen, tipp); if (r1.ungueltig) return r1;
        var r2 = GW.pruefWahl(w, [felder[1]], { b: ber ? 'b' : 's' }); if (r2.ungueltig) return r2;
        if (r1.ok && r2.ok) return { ok: true };
        var f = []; if (!r1.ok) f.push('a'); if (!r2.ok) f.push('b');
        if (!r1.ok) return { ok: false, falsch: f, tipp: r1.tipp + (p.quad ? ' Der Faktor (' + X + '<sup>2</sup> + ' + p.quad + ') wird nie 0.' : '') };
        return { ok: false, falsch: f, tipp: 'Der Faktor zu ' + X + ' = ' + z(rq[0]) + ' hat den Exponenten ' + rq[1] + ': ' + (ber ? 'gerade Vielfachheit – der Graph berührt die x-Achse.' : 'ungerade Vielfachheit – der Graph schneidet die x-Achse.') };
      },
      loesung: GW.mengeH(sortL(soll)) + '; bei ' + X + ' = ' + z(rq[0]) + (ber ? ' berührt' : ' schneidet') + ' der Graph die x-Achse (' + rq[1] + '-fache Nullstelle)',
      weg: p.roots.map(function (rm) { return (rm[0] === 0 ? xp(rm[1]) : rm[1] > 1 ? linF(rm[0]) + '<sup>' + rm[1] + '</sup>' : linF(rm[0]).replace(/^\(|\)$/g, '')) + ' = 0 ⇒ ' + X + ' = ' + z(rm[0]) + ' (' + (rm[1] === 1 ? 'einfache' : rm[1] === 2 ? 'doppelte' : 'dreifache') + ' Nullstelle)'; })
        .concat(p.quad ? ['(' + X + '<sup>2</sup> + ' + p.quad + ') = 0 hat keine Lösung, weil ' + X + '<sup>2</sup> ≥ 0.'] : []),
      muster: { a: sortL(soll).map(GW.wText).join('; '), b: ber ? 'b' : 's' }, sig: 'i2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'i2', op: 'angeben', afb: 'I', k: ['K5', 'K4'], fehler: ['Vorzeichen der Nullstelle aus der Klammer falsch abgelesen', 'Faktor (x² + c) als Nullstelle gedeutet', 'Gerade Vielfachheit nicht als Berühren erkannt'],
    nr: 139, titel: 'Nullstellen und Vielfachheit', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: i2,
    gen: function (r) {
      for (;;) {
        var anz = r.int(2, 3), rs = [], n = 0;
        while (rs.length < anz) { var x0 = r.int(-5, 5); if (rs.some(function (q) { return q[0] === x0; })) continue; var m = r.pick([1, 1, 2, 2, 3]); rs.push([x0, m]); n += m; }
        var quad = r.chance(0.2) ? r.pick([1, 2, 4, 9]) : 0;
        if (n + (quad ? 2 : 0) > 6 || rs.every(function (q) { return q[1] === 1; }) && r.chance(0.6)) continue;
        return i2({ a: r.pick([1, 1, -1, 2, -2, 3]), roots: rs, quad: quad, q: r.int(0, rs.length - 1) });
      }
    } });

  /* ===== i3 – Gleichungen durch Ausklammern lösen (M10 LB 4) =====
     p = { a, j (Potenz von x vor der Klammer), v: 'quad' (x² − s) | 'lin' (x − d), s, d } */
  function i3c(p) { return mulL(ausRoots(p.a, [[0, p.j]]), p.v === 'quad' ? [-p.s, 0, 1] : [-p.d, 1]); }
  function i3(p) {
    var c = i3c(p), term = polyH(c) + ' = 0', soll;
    var wS = p.v === 'quad' && p.s > 0 ? wz(p.s) : null;
    soll = L(p.v === 'quad' ? (p.s > 0 ? [Q(0), wS, W(Q(-1)).mul(wS)] : [Q(0)]) : [Q(0), Q(p.d)]);
    var ohne0 = soll.filter(function (w) { return !w.eq(W(Q(0))); }), fallen = [[ohne0, 'Die Lösung ' + X + ' = 0 fehlt: Nicht durch ' + X + ' teilen, sondern ' + xp(p.j) + ' ausklammern.']];
    if (wS) fallen.push([L([Q(0), wS]), 'Bei ' + X + '<sup>2</sup> = ' + p.s + ' gibt es zwei Lösungen: auch die negative.']);
    if (p.v === 'lin') fallen.push([L([Q(0), Q(-p.d)]), 'Vorzeichen: ' + linF(p.d) + ' = 0 für ' + X + ' = ' + z(p.d) + '.']);
    var tipp = 'Die höchste gemeinsame Potenz von ' + X + ' ausklammern, dann den Satz vom Nullprodukt verwenden.';
    var innen = p.v === 'quad' ? '(' + X + '<sup>2</sup> ' + (p.s > 0 ? M + ' ' + p.s : '+ ' + (-p.s)) + ')' : linF(p.d);
    return {
      frage: 'Die Gleichung lösen und die Lösungsmenge angeben:', term: term, felder: [MENGE], tipp: tipp,
      pruefe: function (w) { return GW.pruefMenge(w.a, soll, fallen, tipp); },
      loesung: GW.mengeH(sortL(soll)),
      weg: [faktH(p.a, [[0, p.j]]) + innen + ' = 0', (p.j > 1 ? xp(p.j) + ' = 0 ⇒ ' : '') + X + ' = 0' + (p.v === 'quad' ? (p.s > 0 ? '; ' + X + '<sup>2</sup> = ' + p.s + ' ⇒ ' + X + ' = ±' + GW.wH(wS) : '; ' + X + '<sup>2</sup> = ' + M + (-p.s) + ' hat keine Lösung') : '; ' + linF(p.d).replace(/^\(|\)$/g, '') + ' = 0 ⇒ ' + X + ' = ' + z(p.d)), GW.mengeH(sortL(soll))],
      muster: { a: sortL(soll).map(GW.wText).join('; ') }, sig: 'i3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'i3', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Durch x geteilt und die Lösung 0 verloren', 'Bei x² = c nur die positive Lösung', 'x² = −c trotzdem gelöst'],
    nr: 140, titel: 'Gleichungen durch Ausklammern lösen', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: i3,
    gen: function (r) {
      var v = r.chance(0.65) ? 'quad' : 'lin', p = { a: r.pick([1, 1, 2, 3, -1, -2]), j: r.pick([1, 1, 2]), v: v };
      if (v === 'quad') p.s = r.pick([1, 4, 9, 16, 25, 4, 9, 2, 3, 5, 7, -4, -1]); else p.d = r.intNZ(-6, 6);
      return i3(p);
    } });

  /* ===== i4 – Biquadratische Gleichungen durch Substitution (M10 LB 4) =====
     p = { a, z1, z2 } – a(x⁴ − (z1 + z2)x² + z1·z2) = 0 */
  function i4(p) {
    var c = [p.a * p.z1 * p.z2, 0, -p.a * (p.z1 + p.z2), 0, p.a], term = polyH(c) + ' = 0', soll = [];
    [p.z1, p.z2].forEach(function (zz) { if (zz > 0) soll.push(wz(zz), W(Q(-1)).mul(wz(zz))); else if (zz === 0) soll.push(W(Q(0))); });
    var zs = [p.z1, p.z2].sort(function (u, v) { return u - v; });
    var fallen = [[L(zs.filter(function (v, i, a) { return a.indexOf(v) === i; })), 'Das sind die Lösungen für <i>z</i>. Noch zurück-substituieren: ' + X + '<sup>2</sup> = <i>z</i>.'],
      [soll.filter(function (w) { return w.val() >= 0; }), 'Bei ' + X + '<sup>2</sup> = <i>z</i> (<i>z</i> > 0) gibt es zwei Lösungen: ±√<i>z</i>.']];
    var tipp = 'Substitution <i>z</i> = ' + X + '<sup>2</sup>: quadratische Gleichung in <i>z</i> lösen, dann ' + X + '<sup>2</sup> = <i>z</i> für jedes <i>z</i> lösen (negatives <i>z</i>: keine Lösung).';
    var zc = [c[0], c[2], c[4]], zH = GW.summe([[Q(zc[2]), '<i>z</i><sup>2</sup>'], [Q(zc[1]), '<i>z</i>'], [Q(zc[0]), '']]);
    return {
      frage: 'Die Gleichung lösen und die Lösungsmenge angeben:', term: term, felder: [MENGE], tipp: tipp,
      pruefe: function (w) { return GW.pruefMenge(w.a, soll, fallen.filter(function (f) { return f[0].length && !GW.gleicheMenge(f[0], soll); }), tipp); },
      loesung: GW.mengeH(sortL(soll)),
      weg: ['<i>z</i> = ' + X + '<sup>2</sup>: ' + zH + ' = 0', '<i>z</i><sub>1</sub> = ' + z(zs[0]) + ', <i>z</i><sub>2</sub> = ' + z(zs[1]),
        zs.map(function (zz) { return X + '<sup>2</sup> = ' + z(zz) + (zz > 0 ? ' ⇒ ' + X + ' = ±' + GW.wH(wz(zz)) : zz === 0 ? ' ⇒ ' + X + ' = 0' : ': keine Lösung'); }).join('; '), GW.mengeH(sortL(soll))],
      muster: { a: soll.length ? sortL(soll).map(GW.wText).join('; ') : 'LEER' }, sig: 'i4|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'i4', op: 'lösen', afb: 'II', k: ['K5'], fehler: ['Rücksubstitution vergessen (z-Werte als Lösung)', 'Nur die positiven Wurzeln angegeben', 'Aus negativem z eine Wurzel gezogen'],
    nr: 141, titel: 'Biquadratische Gleichungen', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: i4,
    gen: function (r) {
      for (;;) {
        var zz = [1, 4, 9, 16, 25, 2, 3, 5, -1, -4, -9], z1 = r.pick(zz), z2 = r.pick(zz);
        if (z1 === z2 || z1 < 0 && z2 < 0 && r.chance(0.7) || z1 + z2 === 0) continue;
        if ((z1 === 2 || z1 === 3 || z1 === 5) && (z2 === 2 || z2 === 3 || z2 === 5)) continue;
        return i4({ a: r.pick([1, 1, 1, 2, -1]), z1: z1, z2: z2 });
      }
    } });

  /* ===== i5 – Symmetrie am Funktionsterm (M10 LB 4) =====
     p = { c, ord, fakt: [a, roots, quad] (optional) } */
  function symArt(c) {
    var g = false, u = false; c.forEach(function (v, k) { if (v) { if (k % 2) u = true; else g = true; } });
    return g && !u ? 'achse' : u && !g ? 'punkt' : 'keine';
  }
  function i5(p) {
    var c = p.fakt ? ausRoots(p.fakt[0], p.fakt[1], p.fakt[2]) : p.c, art = symArt(c);
    var term = FX + ' = ' + (p.fakt ? faktH(p.fakt[0], p.fakt[1], p.fakt[2]) : polyH(c, p.ord));
    var felder = [GW.wahl('a', 'Der Graph ist', [{ w: 'achse', h: 'achsensymmetrisch zur <i>y</i>-Achse' }, { w: 'punkt', h: 'punktsymmetrisch zum Ursprung' }, { w: 'keine', h: 'weder noch' }])];
    var tipp = 'Nur gerade Exponenten (auch die Konstante, ' + X + '<sup>0</sup>): achsensymmetrisch. Nur ungerade Exponenten: punktsymmetrisch. Gemischt: keine dieser Symmetrien.';
    var exps = []; c.forEach(function (v, k) { if (v) exps.push(k); });
    return {
      frage: 'Welche Symmetrie hat der Graph?' + (p.fakt ? ' (Erst ausmultiplizieren.)' : ''), term: term, felder: felder, tipp: tipp,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: art }, function (f, w) {
          if (art === 'keine' && c[0] && exps.every(function (k) { return k === 0 || k % 2; })) return 'Die Konstante ' + z(c[0]) + ' gehört zu ' + X + '<sup>0</sup> – einem geraden Exponenten. Gemischt: keine Symmetrie.';
          return tipp;
        });
      },
      loesung: { achse: 'achsensymmetrisch zur y-Achse', punkt: 'punktsymmetrisch zum Ursprung', keine: 'weder achsen- noch punktsymmetrisch' }[art],
      weg: (p.fakt ? [FX + ' = ' + polyH(c)] : []).concat(['Exponenten: ' + exps.slice().reverse().join(', ') + (art === 'achse' ? ' – alle gerade: ' + FX.replace('<i>x</i>', M + X) + ' = ' + FX : art === 'punkt' ? ' – alle ungerade: ' + FX.replace('<i>x</i>', M + X) + ' = ' + M + FX : ' – gerade und ungerade gemischt')]),
      muster: { a: art }, sig: 'i5|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'i5', op: 'entscheiden', afb: 'I', k: ['K1', 'K5'], fehler: ['Konstante nicht als gerader Exponent (x⁰) erkannt', 'Bei ungeraden Exponenten achsensymmetrisch angegeben', 'Faktorisierte Form nicht ausmultipliziert'],
    nr: 142, titel: 'Symmetrie am Funktionsterm', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: i5,
    gen: function (r) {
      if (r.chance(0.25)) {
        var f = r.pick([[1, [[2, 1], [-2, 1]], 0], [1, [[0, 1], [1, 1]], 0], [1, [[0, 2], [3, 1]], 0], [-1, [[0, 1], [3, 1], [-3, 1]], 0], [2, [[0, 2]], 1], [1, [[0, 1]], 4], [1, [[1, 2]], 0], [1, [[1, 1], [-1, 1]], 1], [1, [[0, 1], [2, 2]], 0]]);
        return i5({ fakt: [f[0] * r.pick([1, -1]), f[1], f[2]] });
      }
      for (;;) {
        var art = r.pick(['achse', 'punkt', 'keine', 'keine']), g = r.int(3, 6), c = [];
        for (var k = 0; k <= g; k++) c.push(r.chance(0.55) ? r.intNZ(-7, 7) : 0);
        if (art === 'achse') { if (g % 2) g--; c = c.map(function (v, k) { return k % 2 ? 0 : v; }); }
        if (art === 'punkt') { if (!(g % 2)) g++; c = c.map(function (v, k) { return k % 2 ? v : 0; }); while (c.length <= g) c.push(0); }
        c = c.slice(0, g + 1); if (!c[g]) c[g] = r.intNZ(-4, 4);
        if (art === 'keine' && r.chance(0.5)) { c = c.map(function (v, k) { return k % 2 && k ? v : 0; }); c[0] = r.intNZ(-6, 6); if (!c.some(function (v, k) { return k % 2 && v; })) c[1] = r.intNZ(-5, 5); }
        if (c.filter(function (v) { return v; }).length < 2 || symArt(c) !== art) continue;
        var ks = []; for (k = c.length - 1; k >= 0; k--) if (c[k]) ks.push(k);
        return i5({ c: c, ord: r.chance(0.6) ? ks : r.shuffle(ks) });
      }
    } });

  /* ===== iz – Zuordnen: faktorisierte Terme ↔ Graph (M10 LB 4) =====
     p = { g: [[a2, roots], …] (a2 = 2a), mix } */
  function izF(g) { var c = ausRoots(1, g[1]); return function (x) { var v = 0; for (var k = c.length - 1; k >= 0; k--) v = v * x + c[k]; return v * g[0] / 2; }; }
  function izT(g) { var a = Q(g[0], 2); return FX + ' = ' + (a.eq(Q(1)) ? '' : a.eq(Q(-1)) ? M : z(a)) + faktH(1, g[1]); }
  function iz(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Funktionsterm den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: p.g.slice(0, 3).map(izT),
      rechts: p.g.map(function (g, i) { return { h: GW.svgKS({ fs: [izF(g)], x0: -4, x1: 4, y0: -5, y1: 5, S: 18, schritt: 2 }), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Nullstellen aus den Klammern ablesen, gerade Vielfachheit heißt berühren. Grad und Vorzeichen des Leitkoeffizienten geben das Verhalten an den Rändern.',
      weg: p.g.slice(0, 3).map(function (g, i) {
        var n = g[1].reduce(function (s, q) { return s + q[1]; }, 0);
        return '(' + (i + 1) + ') Nullstellen ' + g[1].map(function (q) { return z(q[0]) + (q[1] > 1 ? ' (' + (q[1] === 2 ? 'doppelt' : 'dreifach') + ')' : ''); }).join(', ') + '; Grad ' + n + ', rechts ' + (g[0] > 0 ? UNE : MUNE);
      }),
      sig: 'iz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'iz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Nullstellen mit falschem Vorzeichen abgelesen', 'Doppelte Nullstelle (Berühren) übersehen', 'Verhalten an den Rändern nicht geprüft'],
    nr: 143, titel: 'Zuordnen: ganzrationale Funktion und Graph', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: iz,
    gen: function (r) {
      for (;;) {
        var gs = [];
        for (var i = 0; i < 4; i++) {
          var rs = [], n = 0, ziel = r.pick([3, 3, 4]);
          while (n < ziel) { var x0 = r.int(-3, 3), m = Math.min(r.pick([1, 1, 2]), ziel - n); if (rs.some(function (q) { return q[0] === x0; })) continue; rs.push([x0, m]); n += m; }
          rs.sort(function (u, v) { return u[0] - v[0]; });
          var f0 = izF([2, rs]), mx = 0; for (var x = -3.5; x <= 3.5; x += 0.25) mx = Math.max(mx, Math.abs(f0(x)));
          var a2 = mx > 30 ? 1 : 2; gs.push([r.chance(0.5) ? a2 : -a2, rs]);
        }
        var sig = gs.map(function (g) { return [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map(function (x) { var v = izF(g)(x); return Math.round(Math.max(-5, Math.min(5, v)) * 2); }).join(','); });
        if (sig.some(function (s, i) { return sig.indexOf(s) !== i; })) continue;
        return iz({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== if – Fehler finden: Nullstellen ganzrationaler Funktionen (M10 LB 4) =====
     p = { v: 'teilen' | 'minus' | 'ruecksub' | 'vorzeichen', k, z1, z2, p, q } */
  var ARTEN_I = [{ w: 'teilen', h: 'Durch ' + X + ' geteilt – Lösung 0 verloren' }, { w: 'minus', h: 'Negative Lösung vergessen' }, { w: 'ruecksub', h: 'Rücksubstitution vergessen' }, { w: 'vorzeichen', h: 'Nullstelle mit falschem Vorzeichen abgelesen' }];
  function mengeZ(arr) { return '<i>L</i> = {' + (arr.length ? ' ' + arr.slice().sort(function (a, b) { return a - b; }).map(function (v) { return z(v); }).join('; ') + ' ' : ' ') + '}'; }
  function oder(arr) { return arr.map(function (v) { return X + ' = ' + z(v); }).join(' oder '); }
  function ifZ(p, f) {
    var k = p.k;
    if (p.v === 'teilen') {
      var kx = (k * k === 1 ? '' : k * k) + X, t = X + '<sup>3</sup> = ' + kx;
      return { term: 'Lösen: ' + t, z: f ? [X + '<sup>2</sup> = ' + (k * k), oder([-k, k]), mengeZ([-k, k])] : [X + '<sup>3</sup> − ' + kx + ' = 0', X + '(' + X + '<sup>2</sup> − ' + (k * k) + ') = 0', oder([0, -k, k]), mengeZ([-k, 0, k])] };
    }
    if (p.v === 'minus') {
      var c = Math.pow(k, 4);
      return { term: 'Lösen: ' + X + '<sup>4</sup> = ' + c, z: [X + '<sup>2</sup> = ' + (k * k), f ? X + ' = ' + k : oder([-k, k]), mengeZ(f ? [k] : [-k, k])] };
    }
    if (p.v === 'ruecksub') {
      var c4 = [p.z1 * p.z2, 0, -(p.z1 + p.z2), 0, 1];
      var zH = GW.summe([[Q(1), '<i>z</i><sup>2</sup>'], [Q(-(p.z1 + p.z2)), '<i>z</i>'], [Q(p.z1 * p.z2), '']]);
      var r1 = Math.round(Math.sqrt(p.z1)), r2 = Math.round(Math.sqrt(p.z2));
      return { term: 'Lösen: ' + polyH(c4) + ' = 0', z: ['<i>z</i> = ' + X + '<sup>2</sup>: ' + zH + ' = 0', '<i>z</i> = ' + p.z1 + ' oder <i>z</i> = ' + p.z2, f ? mengeZ([p.z1, p.z2]) : mengeZ([-r1, r1, -r2, r2])] };
    }
    var a = p.p, b = p.q;   // (x − a)(x − b)² = 0
    return { term: 'Lösen: ' + linF(a) + linF(b) + '<sup>2</sup> = 0', z: [linF(a).replace(/^\(|\)$/g, '') + ' = 0 oder ' + linF(b).replace(/^\(|\)$/g, '') + ' = 0', f ? oder([-a, b]) : oder([a, b]), mengeZ(f ? [-a, b] : [a, b])] };
  }
  function iF(p) {
    var f = ifZ(p, p.v), richtig = ifZ(p, ''), k = { teilen: 1, minus: 2, ruecksub: 3, vorzeichen: 2 }[p.v];
    return GW.fehlerAufgabe({ term: f.term, schritte: f.z, k: k, art: p.v, arten: ARTEN_I, richtig: richtig.z, sig: 'if|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'if', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Durch x geteilt und Lösung 0 verloren', 'Bei x⁴ = 16 nur x = 2', 'z-Werte als Lösungen angegeben'],
    nr: 144, titel: 'Fehler finden: Nullstellen', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: iF,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['teilen', 'minus', 'ruecksub', 'vorzeichen']), p = { v: v };
        if (v === 'teilen') p.k = r.int(1, 5); else if (v === 'minus') p.k = r.int(1, 3);
        else if (v === 'ruecksub') { var zz = r.shuffle([1, 4, 9, 16]); p.z1 = Math.min(zz[0], zz[1]); p.z2 = Math.max(zz[0], zz[1]); }
        else { p.p = r.intNZ(-5, 5); p.q = r.int(-5, 5); if (p.q === p.p || p.q === -p.p) continue; }
        return iF(p);
      }
    } });

  /* ===== ie – Entscheiden und begründen: ganzrationale Funktionen (M10 LB 4) ===== */
  function ie(p) {
    var o = { sig: 'ie|' + JSON.stringify(p), daten: p };
    if (p.t === 'grad3') {
      o.aussage = 'Jede ganzrationale Funktion 3. Grades hat mindestens eine Nullstelle.'; o.wahr = true;
      o.R = 'Bei ungeradem Grad geht der Graph an einem Rand nach +∞, am anderen nach ' + M + '∞ – dazwischen muss er die <i>x</i>-Achse kreuzen.';
      o.G = X + '<sup>2</sup> + 1 hat keine Nullstelle, also gibt es auch Funktionen 3. Grades ohne Nullstelle.';
      o.S = FX + ' = ' + X + '<sup>3</sup> hat die Nullstelle 0.';
      o.warumS = 'Ein einzelnes Beispiel beweist keine Aussage über jede Funktion.';
    } else if (p.t === 'grad4') {
      o.aussage = 'Jede ganzrationale Funktion 4. Grades hat genau vier Nullstellen.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + FX + ' = ' + X + '<sup>4</sup> + ' + p.c + ' hat keine Nullstelle, weil ' + X + '<sup>4</sup> ≥ 0.';
      o.G = 'Eine Gleichung 4. Grades lässt sich in vier Linearfaktoren zerlegen.';
      o.S = FX + ' = (' + X + ' − 1)(' + X + ' − 2)(' + X + ' − 3)(' + X + ' − 4) hat vier Nullstellen.';
      o.warumS = 'Ein Beispiel, das passt, beweist die Aussage nicht für jede Funktion.';
    } else if (p.t === 'sym') {
      var c = p.c, art = symArt(c), ungerade = []; c.forEach(function (v, k) { if (v && k % 2) ungerade.push(k); });
      o.aussage = 'Der Graph von ' + FX + ' = ' + polyH(c) + ' ist achsensymmetrisch zur <i>y</i>-Achse.'; o.wahr = art === 'achse';
      o.R = o.wahr ? 'Alle Exponenten sind gerade (auch die Konstante, ' + X + '<sup>0</sup>), also <i>f</i>(' + M + X + ') = ' + FX + '.' : 'Der Summand mit ' + xp(ungerade[0]) + ' hat einen ungeraden Exponenten – damit ist <i>f</i>(' + M + X + ') ≠ ' + FX + '.';
      o.G = o.wahr ? 'Es kommt eine Konstante vor – sie zerstört die Symmetrie.' : 'Der Grad ' + grad(c) + ' ist ' + (grad(c) % 2 ? 'ungerade' : 'gerade') + ', ' + (grad(c) % 2 ? 'das reicht für Punktsymmetrie.' : 'das reicht für Achsensymmetrie.');
      o.S = o.wahr ? 'Der Graph geht durch den Punkt (0 | ' + z(c[0]) + ').' : 'Der Leitkoeffizient ist ' + z(c[grad(c)]) + '.';
      o.warumS = 'Das stimmt, entscheidet aber nichts über die Symmetrie.';
    } else if (p.t === 'rand') {
      var cc = p.c, n = grad(cc), a = cc[n], ziel = p.plus ? '+∞' : M + '∞', ist = (n % 2 === 0) === (a > 0) ? '+∞' : M + '∞';
      o.aussage = 'Für ' + FX + ' = ' + polyH(cc, p.ord) + ' gilt: ' + FX + ' → ' + ziel + ' für ' + X + ' → ' + M + '∞.'; o.wahr = ziel === ist;
      o.R = 'Es entscheidet ' + GW.summe([[Q(a), xp(n)]]) + ': Für ' + X + ' → ' + M + '∞ ist ' + xp(n) + (n % 2 ? ' negativ' : ' positiv') + ', mal ' + z(a) + ' ergibt ' + ist + '.';
      o.G = 'Es entscheidet der erste Summand ' + polyH(cc, p.ord).split(' ')[0].replace(/^−$/, M + '…') + '.';
      o.S = 'Der Grad ist ' + n + '.';
      o.warumS = 'Das allein reicht nicht – auch das Vorzeichen des Leitkoeffizienten zählt.';
    } else {
      o.aussage = 'Hat ' + FX + ' nur Summanden mit geraden Exponenten (Konstante eingeschlossen), dann ist der Graph achsensymmetrisch zur <i>y</i>-Achse.'; o.wahr = true;
      o.R = 'Für gerades <i>k</i> ist (' + M + X + ')<sup><i>k</i></sup> = ' + X + '<sup><i>k</i></sup>, also <i>f</i>(' + M + X + ') = ' + FX + ' für alle ' + X + '.';
      o.G = 'Bei geraden Exponenten ist <i>f</i>(' + M + X + ') = ' + M + FX + ' – das ist Punktsymmetrie.';
      o.S = FX + ' = ' + X + '<sup>2</sup> ist eine Parabel mit der <i>y</i>-Achse als Symmetrieachse.';
      o.warumS = 'Ein Beispiel beweist keine allgemeine Aussage.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ie', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Grad 4 hat angeblich immer vier Nullstellen', 'Konstante als Störung der Achsensymmetrie gedeutet', 'Verhalten am Rand am ersten statt am höchsten Summanden abgelesen'],
    nr: 145, titel: 'Entscheiden und begründen: ganzrationale Funktionen', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: ie,
    gen: function (r) {
      var t = r.pick(['grad3', 'grad4', 'sym', 'sym', 'rand', 'rand', 'gerade']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'grad4') p.c = r.int(1, 9);
      if (t === 'sym') { var g = r.pick([4, 4, 6]); p.c = []; for (var k = 0; k <= g; k++) p.c.push(k % 2 ? 0 : r.int(-6, 6)); p.c[g] = r.intNZ(-3, 3); if (r.chance(0.55)) p.c[r.pick([1, 3])] = r.intNZ(-5, 5); if (p.c.filter(function (v) { return v; }).length < 2) p.c[0] = 3; }
      if (t === 'rand') { var n = r.int(2, 5); p.c = []; for (k = 0; k <= n; k++) p.c.push(r.chance(0.6) ? r.int(-6, 6) : 0); p.c[n] = r.intNZ(-4, 4); if (!p.c[0]) p.c[0] = r.intNZ(-5, 5); var ks = []; for (k = n; k >= 0; k--) if (p.c[k]) ks.push(k); p.ord = ks.slice().reverse(); p.plus = r.chance(0.5); }
      return ie(p);
    } });

  /* ===== iu – Umkehraufgabe: ganzrationale Funktion mit vorgegebenen Eigenschaften (M10 LB 4) =====
     p = { v: 'doppel' | 'drei' | 'sym4' | 'rand', p, q, r, k } */
  function iu(p) {
    var frage, mu, st, tipp;
    function t(x) { return x === 0 ? 'x' : '(x' + (x > 0 ? '-' + x : '+' + (-x)) + ')'; }
    if (p.v === 'doppel') { frage = 'Eine ganzrationale Funktion <b>3. Grades</b> angeben, die bei ' + X + ' = ' + z(p.p) + ' eine <b>einfache</b> und bei ' + X + ' = ' + z(p.q) + ' eine <b>doppelte</b> Nullstelle hat.'; mu = t(p.p) + '*' + t(p.q) + '^2'; st = t(p.p) + '^2*' + t(p.q); tipp = 'Faktorisierte Form: Jede Nullstelle gibt einen Faktor, der Exponent ist ihre Vielfachheit.'; }
    else if (p.v === 'drei') { frage = 'Eine ganzrationale Funktion <b>3. Grades</b> angeben, die genau die Nullstellen ' + z(p.p) + ', ' + z(p.q) + ' und ' + z(p.r) + ' hat.'; mu = t(p.p) + '*' + t(p.q) + '*' + t(p.r); st = t(p.p) + '*' + t(p.q); tipp = 'Für jede Nullstelle <i>n</i> einen Faktor (' + X + ' − <i>n</i>) multiplizieren.'; }
    else if (p.v === 'sym4') { frage = 'Eine ganzrationale Funktion <b>4. Grades</b> angeben, deren Graph die <i>x</i>-Achse nur in den Punkten (' + M + p.k + ' | 0) und (' + p.k + ' | 0) <b>berührt</b>.'; mu = '(x^2-' + (p.k * p.k) + ')^2'; st = '(x^2-' + (p.k * p.k) + ')*(x^2+1)'; tipp = 'Berühren heißt doppelte Nullstelle: (' + X + ' + ' + p.k + ')<sup>2</sup>(' + X + ' − ' + p.k + ')<sup>2</sup>.'; }
    else { frage = 'Eine ganzrationale Funktion <b>3. Grades</b> mit den Nullstellen 0 und ' + z(p.p) + ' (und keinen weiteren) angeben, für die ' + FX + ' → ' + M + '∞ für ' + X + ' → +∞ gilt.'; mu = '-x^2*' + t(p.p); st = 'x^2*' + t(p.p); tipp = 'Eine der beiden Nullstellen muss doppelt sein (Grad 3). Für ' + FX + ' → ' + M + '∞ rechts braucht der Leitkoeffizient ein Minus.'; }
    function lies(s) {
      var r = GW.versuchParse(s, ['x']); if (r.fehler) return { fehler: r.fehler };
      var pl = GW.polyOder(r.ast); if (!pl || P.vars(pl).some(function (v) { return v !== 'x'; })) return { fehler: 'Nur einen Term mit x eingeben' };
      var n = Math.max(0, P.grad(pl, 'x')), c = []; for (var k = 0; k <= n; k++) c.push(P.koef(pl, k ? 'x' + k : ''));
      var wert = function (c2, x) { var v = Q(0), pp = Q(1); for (var k = 0; k < c2.length; k++) { v = v.add(c2[k].mul(pp)); pp = pp.mul(Q(x)); } return v; };
      var d = c.slice(1).map(function (q, k) { return q.mul(Q(k + 1)); });
      return { grad: P.istKonst(pl) && P.konstWert(pl).isZero() ? -1 : P.grad(pl, 'x'), c: c, f: function (x) { return wert(c, x); }, fs: function (x) { return wert(d, x); } };
    }
    function test(f) {
      if (p.v === 'doppel') return f.grad === 3 && f.f(p.p).isZero() && f.f(p.q).isZero() && f.fs(p.q).isZero();
      if (p.v === 'drei') return f.grad === 3 && f.f(p.p).isZero() && f.f(p.q).isZero() && f.f(p.r).isZero();
      if (p.v === 'sym4') return f.grad === 4 && [p.k, -p.k].every(function (x) { return f.f(x).isZero() && f.fs(x).isZero(); });
      return f.grad === 3 && f.f(0).isZero() && f.f(p.p).isZero() && f.c[3].n < 0;
    }
    return {
      frage: frage, term: '', felder: [{ id: 'a', art: 'term', vars: ['x'], vor: FX + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var s = GW.norm(w.a || '').replace(/^f\s*\(\s*x\s*\)\s*=/, '');
        if (!s.trim()) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        var f = lies(s); if (f.fehler) return { ungueltig: true, tipp: f.fehler + '.' };
        if (test(f)) return { ok: true };
        var soll = p.v === 'sym4' ? 4 : 3;
        if (f.grad !== soll) return { ok: false, tipp: 'Der Grad stimmt nicht: Ausmultipliziert muss die höchste Potenz ' + X + '<sup>' + soll + '</sup> sein (jetzt Grad ' + Math.max(f.grad, 0) + ').' };
        if (p.v === 'doppel' && f.f(p.p).isZero() && f.f(p.q).isZero()) return { ok: false, tipp: 'Die Nullstellen stimmen, aber ' + z(p.q) + ' muss die doppelte sein: Exponent 2 an ' + linF(p.q) + '.' };
        if (p.v === 'sym4' && f.f(p.k).isZero() && f.f(-p.k).isZero()) return { ok: false, tipp: 'Die Nullstellen stimmen, aber der Graph schneidet die x-Achse dort nur. ' + tipp };
        if (p.v === 'rand' && f.f(0).isZero() && f.f(p.p).isZero()) return { ok: false, tipp: 'Die Nullstellen stimmen, aber für ' + X + ' → +∞ geht der Graph noch nach +∞. ' + tipp };
        return { ok: false, tipp: 'Probe: Nicht jede verlangte Nullstelle ergibt 0. ' + tipp };
      },
      loesung: p.v === 'doppel' ? 'z. B. ' + FX + ' = ' + faktH(1, [[p.p, 1], [p.q, 2]]) : p.v === 'drei' ? 'z. B. ' + FX + ' = ' + faktH(1, [[p.p, 1], [p.q, 1], [p.r, 1]]) : p.v === 'sym4' ? 'z. B. ' + FX + ' = (' + X + '<sup>2</sup> − ' + (p.k * p.k) + ')<sup>2</sup>' : 'z. B. ' + FX + ' = ' + M + faktH(1, [[0, 2], [p.p, 1]]),
      weg: [tipp, '(Jeder Faktor <i>a</i> ≠ 0 davor ist auch richtig' + (p.v === 'rand' ? ', solange er negativ ist' : '') + '.)'], muster: { a: mu }, stoer: { a: st }, sig: 'iu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'iu', op: 'angeben', afb: 'III', k: ['K5', 'K1'], fehler: ['Vorzeichen in der Klammer: Nullstelle 2 → (x + 2)', 'Doppelte Nullstelle ohne Exponent 2', 'Grad nicht beachtet (zu viele Faktoren)'],
    nr: 146, titel: 'Umkehraufgabe: ganzrationale Funktion angeben', jg: 10, lb: '4', thema: 'Ganzrationale Funktionen', make: iu,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['doppel', 'doppel', 'drei', 'sym4', 'rand']), p = { v: v };
        p.p = r.int(-5, 5); p.q = r.int(-5, 5); p.r = r.int(-5, 5); p.k = r.int(1, 4);
        if (v === 'doppel' && p.p === p.q) continue;
        if (v === 'drei' && (p.p === p.q || p.q === p.r || p.p === p.r || p.p === -p.q)) continue;
        if (v === 'rand' && p.p === 0) continue;
        if (v !== 'drei') delete p.r; if (v !== 'sym4') delete p.k; if (v === 'sym4' || v === 'rand') delete p.q; if (v === 'sym4') delete p.p;
        return iu(p);
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
