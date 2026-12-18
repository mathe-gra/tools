/* Grundwissen-Trainer – Satz des Pythagoras (Themen-Ausbau Paket 8, M9 LB 6).
   LehrplanPLUS 9 LB 6: Satz und Umkehrung unterscheiden, Berechnungen an rechtwinkligen Dreiecken, Anwendungen mit Skizzen.
   Typen nr 89–94: y1 fehlende Seite aus Skizze, y2 rechtwinklig? (Umkehrung), y3 Anwendungen, yf Fehler finden,
   ye Entscheiden, yu Umkehraufgabe. Ergebnisse exakt mit Wurzel (Feldart „wurzel“) oder richtig gerundet (mind. 2 Nachkommastellen, Luca 18.12.2026).
   Skizzen maßstäblich: rechter Winkel mit Viertelkreis-Markierung, Beschriftung als <text x y> (Prüfer liest zurück).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', W = GW.W, Ws = GW.Wsqrt, wH = GW.wH, rad = GW.wurzel, z = GW.zahl;
  function r1(x) { return Math.round(x * 10) / 10; }
  function sq(n) { return Math.round(Math.sqrt(n)) * Math.round(Math.sqrt(n)) === n; }
  function cm(x) { return z(x) + '\u00a0cm'; }
  var TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [9, 40, 41], [12, 35, 37]];

  /* ---------- Skizze: rechtwinkliges Dreieck, rechter Winkel bei C, Katheten a = BC, b = AC ----------
     lab = { a, b, c } Beschriftungen (Text oder ''), o = { rot: 0–3 (Vielfache von 90°), hyp: Hypotenuse unten, spieg } */
  function dreieck(a, b, lab, o) {
    var P;
    if (o.hyp) {   // Hypotenuse waagerecht unten, C oben
      var c = Math.sqrt(a * a + b * b), q = b * b / c, h = a * b / c;
      P = { A: [0, 0], B: [c, 0], C: [q, h] };
    } else P = { C: [0, 0], A: [b, 0], B: [0, a] };
    function rot(p) { var x = p[0], y = p[1]; for (var i = 0; i < (o.rot || 0); i++) { var t = x; x = -y; y = t; } return [o.spieg ? -x : x, y]; }
    if (!o.hyp) { P.A = rot(P.A); P.B = rot(P.B); P.C = rot(P.C); } else if (o.spieg) { P.A = [-P.A[0], 0]; P.B = [-P.B[0], 0]; P.C = [-P.C[0], P.C[1]]; }
    var xs = [P.A[0], P.B[0], P.C[0]], ys = [P.A[1], P.B[1], P.C[1]];
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var k = Math.min(240 / (maxx - minx || 1), 150 / (maxy - miny || 1)), bw = 390, bh = 222;   // feste Größe: Schrift überall gleich groß
    var ML = (bw - (maxx - minx) * k) / 2, MT = (bh - (maxy - miny) * k) / 2;
    function X(p) { return r1(ML + (p[0] - minx) * k); } function Y(p) { return r1(MT + (maxy - p[1]) * k); }
    var g = '';
    g += '<polygon class="fl" points="' + [P.A, P.B, P.C].map(function (p) { return X(p) + ',' + Y(p); }).join(' ') + '"/>';
    // rechter Winkel bei C: Viertelkreis mit Punkt
    var cx = X(P.C), cy = Y(P.C);
    function dir(p) { var dx = X(p) - cx, dy = Y(p) - cy, l = Math.sqrt(dx * dx + dy * dy); return [dx / l, dy / l]; }
    var u = dir(P.A), w = dir(P.B), R = 16;
    var swp = (u[0] * w[1] - u[1] * w[0]) > 0 ? 1 : 0;
    g += '<path class="ra" d="M' + r1(cx + u[0] * R) + ' ' + r1(cy + u[1] * R) + 'A' + R + ' ' + R + ' 0 0 ' + swp + ' ' + r1(cx + w[0] * R) + ' ' + r1(cy + w[1] * R) + '"/>';
    g += '<circle class="rp" cx="' + r1(cx + (u[0] + w[0]) * 6.5) + '" cy="' + r1(cy + (u[1] + w[1]) * 6.5) + '" r="2"/>';
    // Seitenbeschriftungen außen (weg vom gegenüberliegenden Punkt)
    function seite(p1, p2, gegen, t, cls) {
      if (!t) return '';
      var mx = (X(p1) + X(p2)) / 2, my = (Y(p1) + Y(p2)) / 2, dx = Y(p2) - Y(p1), dy = X(p1) - X(p2), l = Math.sqrt(dx * dx + dy * dy);
      dx /= l; dy /= l; if ((X(gegen) - mx) * dx + (Y(gegen) - my) * dy > 0) { dx = -dx; dy = -dy; }
      var schraeg = Math.abs(dx) > 0.2 && Math.abs(dy) > 0.2, ab = schraeg ? 12 : 10;
      var tx = mx + dx * ab, ty = my + dy * ab + 6 + (dy > 0.2 ? 8 : dy < -0.2 ? -2 : 0), an = dx > 0.2 ? '' : dx < -0.2 ? ' text-anchor="end"' : ' text-anchor="middle"';
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(tx) + '" y="' + r1(ty) + '"' + an + '>' + t + '</text>';
    }
    g += seite(P.B, P.C, P.A, lab.a, lab.a === 'x' ? 'lh' : '') + seite(P.A, P.C, P.B, lab.b, lab.b === 'x' ? 'lh' : '') + seite(P.A, P.B, P.C, lab.c, lab.c === 'x' ? 'lh' : '');
    var aria = 'Skizze eines rechtwinkligen Dreiecks: Katheten ' + (lab.a || 'ohne Angabe') + ' und ' + (lab.b || 'ohne Angabe') + ', Hypotenuse ' + (lab.c || 'ohne Angabe') + ' (gesuchte Seite heißt x)';
    return '<svg class="fg" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="' + aria + '">' + g + '</svg>';
  }
  GW.svgRechtwinklig = dreieck;
  function ergFeld(vor, nach) { return { id: 'a', art: 'wurzel', vor: vor || 'x =', nach: nach || 'cm' }; }
  function pruefL(w, soll, fallen, tipp) {
    var r = GW.pruefWurzel(w, soll, { dez: 2 });
    if (r.ungueltig || r.ok) return r;
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && r.w.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    if (r.dez === 0 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.5) return { ok: false, tipp: 'Fast – das Ergebnis ist keine ganze Zahl. Exakt mit Wurzel angeben (z. B. ' + rad('34') + ') oder auf zwei Nachkommastellen runden.' };
    if (r.dez === 1 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.1) return { ok: false, tipp: 'Fast – auf zwei Nachkommastellen runden (oder exakt mit Wurzel angeben).' };
    if (r.dez >= 2 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.02) return { ok: false, tipp: 'Fast – die letzte Stelle ist nicht richtig gerundet. Ab 5 wird aufgerundet, z. B. 5,8309… → 5,83.' };
    return { ok: false, tipp: tipp };
  }
  function koll(soll, fallen) { return fallen.some(function (f) { return f[0] && f[0].eq(soll); }); }

  /* ===== y1 – Fehlende Seite aus der Skizze (M9 LB 6) =====
     p = { a, b, c (gesuchte Seite: 0), ges: 'c'|'a'|'b', rot, hyp, spieg } – a, b Katheten, c Hypotenuse */
  function y1(p) {
    var soll, fallen, weg, gl, tipp;
    var lab = { a: p.ges === 'a' ? 'x' : cm(p.a), b: p.ges === 'b' ? 'x' : cm(p.b), c: p.ges === 'c' ? 'x' : cm(p.c) };
    if (p.ges === 'c') {
      var s = p.a * p.a + p.b * p.b; soll = Ws(s);
      fallen = [[W(p.a + p.b), 'Die Seiten nicht einfach addieren: Es gilt x² = ' + p.a + '² + ' + p.b + '² – die Quadrate addieren, dann die Wurzel ziehen.'], [W(s), 'Noch die Wurzel ziehen: x² = ' + s + ', also x = ' + rad(s) + '.']];
      gl = 'x² = ' + p.a + '² + ' + p.b + '² = ' + p.a * p.a + ' + ' + p.b * p.b + ' = ' + s;
      tipp = 'x liegt dem rechten Winkel gegenüber – das ist die Hypotenuse: x² = ' + p.a + '² + ' + p.b + '².';
      weg = [gl, 'x = ' + rad(s) + (wH(soll) !== rad(s) ? ' = ' + wH(soll) : '') + ' cm' + (soll.istQ() ? '' : ' ≈ ' + z(Math.round(soll.val() * 100) / 100) + ' cm')];
    } else {
      var k = p.ges === 'a' ? p.b : p.a, d = p.c * p.c - k * k; soll = Ws(d);
      fallen = [[Ws(p.c * p.c + k * k), 'x ist eine Kathete, nicht die Hypotenuse. Die Hypotenuse (' + cm(p.c) + ') liegt dem rechten Winkel gegenüber: x² = ' + p.c + '² ' + M + ' ' + k + '².'], [W(p.c - k), 'Die Seiten nicht einfach subtrahieren: x² = ' + p.c + '² ' + M + ' ' + k + '² – mit den Quadraten rechnen.'], [W(d), 'Noch die Wurzel ziehen: x² = ' + d + ', also x = ' + rad(d) + '.']];
      gl = 'x² + ' + k + '² = ' + p.c + '² ⇒ x² = ' + p.c + '² ' + M + ' ' + k + '² = ' + p.c * p.c + ' ' + M + ' ' + k * k + ' = ' + d;
      tipp = 'Erst die Hypotenuse suchen: Sie liegt dem rechten Winkel gegenüber. Dann x² = Hypotenuse² ' + M + ' andere Kathete².';
      weg = [gl, 'x = ' + rad(d) + (wH(soll) !== rad(d) ? ' = ' + wH(soll) : '') + ' cm' + (soll.istQ() ? '' : ' ≈ ' + z(Math.round(soll.val() * 100) / 100) + ' cm')];
    }
    return {
      frage: 'Die Länge x berechnen (exakt mit Wurzel oder auf mindestens zwei Nachkommastellen gerundet):', term: '', bild: dreieck(p.a, p.b, lab, p), felder: [ergFeld()], tipp: tipp,
      pruefe: function (w) { return pruefL(w.a, soll, fallen, tipp); },
      loesung: 'x = ' + wH(soll) + ' cm' + (soll.istQ() ? '' : ' ≈ ' + z(Math.round(soll.val() * 100) / 100) + ' cm'), weg: weg, muster: { a: GW.wText(soll) }, sig: 'y1|' + JSON.stringify(p), daten: p, fallenW: fallen
    };
  }
  function lage(r, p) { p.rot = r.int(0, 3); p.spieg = r.chance(0.5); p.hyp = r.chance(0.25); return p; }
  GW.typ({ id: 'y1', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['Seiten statt Quadrate addiert (x = a + b)', 'Kathete wie die Hypotenuse berechnet (Quadrate addiert statt subtrahiert)', 'Wurzel am Ende vergessen'],
    nr: 89, titel: 'Pythagoras: fehlende Seite', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: y1,
    gen: function (r) {
      for (;;) {
        var p = { ges: r.pick(['c', 'c', 'a', 'b']) };
        if (r.chance(0.45)) { var t = r.pick(TRIPEL.slice(0, 8)), sw = r.chance(0.5); p.a = sw ? t[1] : t[0]; p.b = sw ? t[0] : t[1]; p.c = t[2]; }
        else if (p.ges === 'c') { p.a = r.int(1, 12); p.b = r.int(1, 12); if (p.a * p.a + p.b * p.b > 250 || sq(p.a * p.a + p.b * p.b)) continue; p.c = Math.sqrt(p.a * p.a + p.b * p.b); }
        else { p.c = r.int(3, 15); var kk = r.int(1, p.c - 1), d = p.c * p.c - kk * kk; if (sq(d) || d > 250) continue; var ss = Math.sqrt(d); if (p.ges === 'a') { p.b = kk; p.a = ss; } else { p.a = kk; p.b = ss; } }
        if (Math.max(p.a, p.b) / Math.min(p.a, p.b) > 4) continue;
        lage(r, p);
        var a = y1(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== y2 – Rechtwinklig? Umkehrung des Satzes (M9 LB 6) =====
     p = { s: [Werte als Radikand², d. h. Quadrate der Seitenlängen], n: Reihenfolge der Namen, mix } */
  function seiteH(q2) { return sq(q2) ? cm(Math.sqrt(q2)) : rad(q2) + '\u00a0cm'; }
  function y2(p) {
    var nam = ['a', 'b', 'c'], Q2 = p.q, i = Q2.indexOf(Math.max.apply(null, Q2)), rest = Q2.filter(function (_, j) { return j !== i; });
    var recht = rest[0] + rest[1] === Q2[i], langN = nam[i];
    var term = 'Dreieck mit ' + nam.map(function (n, j) { return '<i>' + n + '</i> = ' + seiteH(Q2[j]); }).join(', ');
    var o = [{ w: 'a', h: 'rechtwinklig, rechter Winkel gegenüber <i>a</i>' }, { w: 'b', h: 'rechtwinklig, rechter Winkel gegenüber <i>b</i>' }, { w: 'c', h: 'rechtwinklig, rechter Winkel gegenüber <i>c</i>' }, { w: 'n', h: 'nicht rechtwinklig' }];
    var soll = recht ? langN : 'n', felder = [GW.wahl('a', 'Das Dreieck ist', o)];
    var nk = nam.filter(function (_, j) { return j !== i; });
    var probe = nk[0] + '² + ' + nk[1] + '² = ' + rest[0] + ' + ' + rest[1] + ' = ' + (rest[0] + rest[1]) + (recht ? ' = ' + langN + '²' : ' ≠ ' + Q2[i] + ' = ' + langN + '²');
    return {
      frage: 'Ist das Dreieck rechtwinklig? Wenn ja: Gegenüber welcher Seite liegt der rechte Winkel?', term: term, felder: felder, tipp: 'Die beiden kürzeren Seiten quadrieren, addieren und mit dem Quadrat der längsten Seite vergleichen.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: soll }, function (f, w) {
          if (!recht) return 'Probe: ' + probe + '. Dann ist das Dreieck nicht rechtwinklig.';
          if (w.a === 'n') return 'Probe: ' + probe + ' ✓ – nach der Umkehrung des Satzes des Pythagoras ist das Dreieck rechtwinklig.';
          return 'Der rechte Winkel liegt gegenüber der <b>längsten</b> Seite – das ist hier ' + langN + ', nicht unbedingt c.';
        });
      },
      loesung: recht ? 'rechtwinklig, rechter Winkel gegenüber ' + langN : 'nicht rechtwinklig', weg: ['Längste Seite: ' + langN, probe, recht ? 'Umkehrung des Satzes des Pythagoras: Der rechte Winkel liegt gegenüber ' + langN + '.' : 'Nicht rechtwinklig.'],
      muster: { a: soll }, sig: 'y2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'y2', op: 'entscheiden (Umkehrung)', afb: 'I', k: ['K1', 'K5'], fehler: ['Immer c für die Hypotenuse gehalten, auch wenn c nicht die längste Seite ist', 'Seitenlängen statt Quadrate verglichen', 'Knapp verfehlte Gleichheit übersehen (z. B. 6, 8, 11)'],
    nr: 90, titel: 'Rechtwinklig? (Umkehrung)', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: y2,
    gen: function (r) {
      for (;;) {
        var q, f = r.pick(['tr', 'tr', 'wz', 'nah', 'nah']);
        if (f === 'tr') { var t = r.pick(TRIPEL.slice(0, 8)); q = t.map(function (x) { return x * x; }); }
        else if (f === 'wz') { var a = r.int(1, 6), b = r.int(1, 6); q = [a * a, b * b, a * a + b * b]; if (sq(q[2]) || a === b && r.chance(0.5)) continue; if (r.chance(0.3)) q[2] += r.pick([-1, 1]); }
        else { var t2 = r.pick(TRIPEL.slice(0, 8)), j = r.int(0, 2), dd = r.pick([-1, 1]); q = t2.map(function (x, k) { return Math.pow(x + (k === j ? dd : 0), 2); }); }
        var mx = Math.max.apply(null, q), rs = q.slice().sort(function (x, y) { return x - y; });
        if (rs[0] + rs[1] <= Math.pow(Math.sqrt(rs[2]), 2) && Math.sqrt(rs[0]) + Math.sqrt(rs[1]) <= Math.sqrt(rs[2])) continue;   // Dreiecksungleichung
        if (q.filter(function (x) { return x === mx; }).length > 1) continue;
        var perm = r.shuffle([0, 1, 2]);
        return y2({ q: perm.map(function (k) { return q[k]; }) });
      }
    } });

  /* ===== y3 – Anwendungen (M9 LB 6) =====
     p = { k: 'rechteck'|'quadrat'|'gleichs'|'leiter'|'quader', … } */
  function y3(p) {
    var frage, soll, fallen, weg, tipp, vor = 'x =', nach = 'cm';
    if (p.k === 'rechteck') {
      frage = 'Ein Rechteck ist ' + cm(p.l) + ' lang und ' + cm(p.b) + ' breit. Wie lang ist eine Diagonale?'; vor = 'd ='; var s = p.l * p.l + p.b * p.b; soll = Ws(s);
      fallen = [[W(p.l + p.b), 'Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke: d² = ' + p.l + '² + ' + p.b + '² – die Quadrate addieren.'], [W(s), 'Noch die Wurzel ziehen.']];
      tipp = 'Die Diagonale ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Rechteckseiten als Katheten.';
      weg = ['d² = ' + p.l + '² + ' + p.b + '² = ' + s, 'd = ' + rad(s) + (wH(soll) !== rad(s) ? ' = ' + wH(soll) : '') + ' cm'];
    } else if (p.k === 'quadrat') {
      frage = 'Ein Quadrat hat die Seitenlänge ' + cm(p.a) + '. Wie lang ist eine Diagonale?'; vor = 'd ='; soll = Ws(2, p.a);
      fallen = [[W(2 * p.a), 'Die Diagonale ist nicht doppelt so lang wie die Seite: d² = ' + p.a + '² + ' + p.a + '².'], [W(2 * p.a * p.a), 'Noch die Wurzel ziehen.']];
      tipp = 'd² = a² + a² = 2a².';
      weg = ['d² = ' + p.a + '² + ' + p.a + '² = ' + 2 * p.a * p.a, 'd = ' + rad(2 * p.a * p.a) + ' = ' + wH(soll) + ' cm'];
    } else if (p.k === 'gleichs') {
      frage = 'Ein gleichseitiges Dreieck hat die Seitenlänge ' + cm(p.a) + '. Wie lang ist seine Höhe?'; vor = 'h ='; soll = Ws(3, Q(p.a, 2));
      fallen = [[Ws(3, p.a), 'Die Höhe halbiert die Grundseite: h² = ' + p.a + '² ' + M + ' (' + GW.q(Q(p.a, 2)) + ')².'], [Ws(5, Q(p.a, 2)), 'Die Seite ' + cm(p.a) + ' ist hier die Hypotenuse: h² = ' + p.a + '² ' + M + ' (' + GW.q(Q(p.a, 2)) + ')² – subtrahieren.'], [W(Q(3 * p.a * p.a, 4)), 'Noch die Wurzel ziehen.']];
      tipp = 'Die Höhe teilt das Dreieck in zwei rechtwinklige Dreiecke mit Hypotenuse ' + cm(p.a) + ' und Kathete ' + cm(Q(p.a, 2)) + '.';
      weg = ['h² = ' + p.a + '² ' + M + ' (' + GW.q(Q(p.a, 2)) + ')² = ' + GW.q(Q(3 * p.a * p.a, 4)), 'h = ' + rad(GW.q(Q(3 * p.a * p.a, 4))) + ' = ' + wH(soll) + ' cm'];
    } else if (p.k === 'leiter') {
      nach = 'm'; vor = 'h =';
      frage = 'Eine ' + z(p.L) + '\u00a0m lange Leiter lehnt an einer senkrechten Wand. Ihr Fuß steht ' + z(p.d) + '\u00a0m von der Wand entfernt. In welcher Höhe berührt sie die Wand?';
      var dd = p.L * p.L - p.d * p.d; soll = Ws(dd);
      fallen = [[Ws(p.L * p.L + p.d * p.d), 'Die Leiter ist die Hypotenuse (gegenüber dem rechten Winkel zwischen Wand und Boden): h² = ' + p.L + '² ' + M + ' ' + p.d + '².'], [W(p.L - p.d), 'Nicht einfach subtrahieren: h² = ' + p.L + '² ' + M + ' ' + p.d + '².'], [W(dd), 'Noch die Wurzel ziehen.']];
      tipp = 'Skizze: Wand und Boden bilden einen rechten Winkel, die Leiter ist die Hypotenuse.';
      weg = ['h² = ' + p.L + '² ' + M + ' ' + p.d + '² = ' + dd, 'h = ' + rad(dd) + (wH(soll) !== rad(dd) ? ' = ' + wH(soll) : '') + ' m'];
    } else {
      frage = 'Ein Quader ist ' + cm(p.l) + ' lang, ' + cm(p.b) + ' breit und ' + cm(p.h) + ' hoch. Wie lang ist seine Raumdiagonale?'; vor = 'd =';
      var g2 = p.l * p.l + p.b * p.b, d2 = g2 + p.h * p.h; soll = Ws(d2);
      fallen = [[Ws(g2), 'Das ist erst die Diagonale der Grundfläche. Mit ihr und der Höhe ein zweites Mal Pythagoras: d² = ' + g2 + ' + ' + p.h + '².'], [W(p.l + p.b + p.h), 'Nicht die Kanten addieren: d² = ' + p.l + '² + ' + p.b + '² + ' + p.h + '².'], [W(d2), 'Noch die Wurzel ziehen.']];
      tipp = 'Zweimal Pythagoras: erst die Diagonale der Grundfläche, dann mit der Höhe die Raumdiagonale.';
      weg = ['Grundfläche: e² = ' + p.l + '² + ' + p.b + '² = ' + g2, 'd² = e² + ' + p.h + '² = ' + g2 + ' + ' + p.h * p.h + ' = ' + d2, 'd = ' + rad(d2) + (wH(soll) !== rad(d2) ? ' = ' + wH(soll) : '') + ' cm'];
    }
    var e = nach === 'm' ? ' m' : ' cm';
    return {
      frage: frage + ' (exakt oder auf mindestens zwei Nachkommastellen gerundet)', term: '', satz: true, felder: [ergFeld(vor, nach)], tipp: tipp,
      pruefe: function (w) { return pruefL(w.a, soll, fallen, tipp); },
      loesung: vor + ' ' + wH(soll) + e + (soll.istQ() ? '' : ' ≈ ' + z(Math.round(soll.val() * 100) / 100) + e), weg: weg, muster: { a: GW.wText(soll) }, sig: 'y3|' + JSON.stringify(p), daten: p, fallenW: fallen
    };
  }
  GW.typ({ id: 'y3', op: 'berechnen (Anwendung)', afb: 'II', k: ['K3', 'K2', 'K4'], fehler: ['Rechtwinkliges Dreieck in der Figur nicht gefunden', 'Raumdiagonale: nur die Diagonale der Grundfläche berechnet', 'Gleichseitiges Dreieck: Grundseite nicht halbiert', 'Leiter als Kathete statt als Hypotenuse'],
    nr: 91, titel: 'Pythagoras in Anwendungen', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: y3,
    gen: function (r) {
      for (;;) {
        var k = r.pick(['rechteck', 'quadrat', 'gleichs', 'leiter', 'leiter', 'quader']), p = { k: k };
        if (k === 'rechteck') { p.l = r.int(3, 12); p.b = r.int(1, p.l - 1); }
        else if (k === 'quadrat') p.a = r.int(2, 12);
        else if (k === 'gleichs') p.a = 2 * r.int(1, 8);
        else if (k === 'leiter') { if (r.chance(0.5)) { var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); p.L = t[2]; p.d = t[0]; } else { p.L = r.int(3, 8); p.d = r.int(1, 2); } }
        else { var q = r.pick([[2, 3, 6], [1, 2, 2], [2, 4, 4], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 3, 4], [1, 2, 3], [3, 4, 5], [2, 2, 1]]); var pm = r.shuffle(q); p.l = pm[0]; p.b = pm[1]; p.h = pm[2]; }
        var a = y3(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== yf – Fehler finden: Pythagoras-Rechnung (M9 LB 6) =====
     p = { ges: 'c'|'a'|'b', a, b, c (bekannte Seiten), err: 'hyp'|'quadrat'|'rechnen'|'wurzel', d } */
  var ARTEN_Y = [{ w: 'hyp', h: 'Falsche Seite als Hypotenuse angesetzt (Plus und Minus vertauscht)' }, { w: 'quadrat', h: 'Quadrat falsch berechnet' },
    { w: 'rechnen', h: 'Rechenfehler beim Addieren bzw. Subtrahieren' }, { w: 'wurzel', h: 'Wurzel falsch gezogen bzw. vereinfacht' }];
  function yf(p) {
    var g = p.ges, H = g === 'c', k1 = H ? 'a' : (g === 'a' ? 'c' : 'c'), k2 = H ? 'b' : (g === 'a' ? 'b' : 'a');
    function zeilen(e) {
      var v1 = p[k1], v2 = p[k2], minus = !H, op;
      if (e === 'hyp') minus = !minus;
      op = minus ? ' ' + M + ' ' : ' + ';
      var q1 = e === 'quadrat' ? 2 * v1 : v1 * v1, q2 = v2 * v2;
      var sum = (minus ? q1 - q2 : q1 + q2) + (e === 'rechnen' ? p.d : 0);
      var L = [g + '² = ' + k1 + '²' + op + k2 + '²', g + '² = ' + v1 + '²' + op + v2 + '²', g + '² = ' + q1 + op + q2, g + '² = ' + sum];
      var wv = Ws(sum), wt = wH(wv);
      if (e === 'wurzel') { var ks = GW.sqf(sum); wt = ks[1] === 1 ? z(sum / 2) : ks[1] + rad(ks[0]); }   // √144 = 72 bzw. √45 = 5√3 (Faktoren vertauscht)
      L.push(g + ' = ' + rad(sum) + (wt !== rad(sum) ? ' = ' + wt : '') + ' cm');
      return L;
    }
    var k = p.err === 'hyp' ? 1 : p.err === 'quadrat' ? 3 : p.err === 'rechnen' ? 4 : 5;
    var term = 'Rechtwinkliges Dreieck ABC mit γ = 90°: ' + (H ? 'a = ' + cm(p.a) + ', b = ' + cm(p.b) : (g === 'a' ? 'b = ' + cm(p.b) + ', c = ' + cm(p.c) : 'a = ' + cm(p.a) + ', c = ' + cm(p.c))) + '. Gesucht: ' + g + '.';
    return GW.fehlerAufgabe({ term: term, schritte: zeilen(p.err), k: k, art: p.err, arten: ARTEN_Y, richtig: zeilen(''), sig: 'yf|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  GW.typ({ id: 'yf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Bei gesuchter Kathete die Quadrate addiert (falsche Hypotenuse)', 'Quadrat als Verdoppeln gerechnet (13² = 26)', 'Wurzel beim Vereinfachen falsch gezogen'],
    nr: 92, titel: 'Fehler finden: Pythagoras', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: yf,
    gen: function (r) {
      for (;;) {
        var p = { ges: r.pick(['c', 'a', 'b']), err: r.pick(['hyp', 'quadrat', 'rechnen', 'wurzel']) };
        if (p.ges === 'c' && p.err === 'hyp') continue;
        var t = r.pick(TRIPEL.slice(0, 8)), sw = r.chance(0.5);
        if (r.chance(0.5)) { p.a = sw ? t[1] : t[0]; p.b = sw ? t[0] : t[1]; p.c = t[2]; }
        else { p.a = r.int(2, 9); p.b = r.int(2, 9); var s = p.a * p.a + p.b * p.b; if (sq(s)) continue; p.c = null; if (p.ges !== 'c') { p.c = r.int(Math.max(p.a, p.b) + 1, 12); } }
        if (p.ges === 'a') { p.a = null; if (p.c * p.c - p.b * p.b <= 0) continue; }
        if (p.ges === 'b') { p.b = null; if (p.c * p.c - p.a * p.a <= 0) continue; }
        if (p.ges === 'c') p.c = null;
        p.d = r.pick([-10, -2, -1, 1, 2, 10]);
        var H = p.ges === 'c', v1 = H ? p.a : p.c, v2 = H ? p.b : (p.ges === 'a' ? p.b : p.a), s0 = H ? v1 * v1 + v2 * v2 : v1 * v1 - v2 * v2;
        if (p.err === 'quadrat' && (v1 === 2 || (H ? 2 * v1 + v2 * v2 : 2 * v1 - v2 * v2) <= 0)) continue;
        if (p.err === 'rechnen' && s0 + p.d <= 0) continue;
        if (p.err === 'wurzel') { var ks = GW.sqf(s0); if (ks[1] === 1 ? s0 / 2 === ks[0] : ks[0] === 1 || ks[0] === ks[1] || sq(ks[0])) continue; }
        return yf(p);
      }
    } });

  /* ===== ye – Entscheiden und begründen: Pythagoras (M9 LB 6) ===== */
  function ye(p) {
    var o = { sig: 'ye|' + JSON.stringify(p), daten: p };
    if (p.t === 'tripel') {
      var s = p.s, sum = s[0] * s[0] + s[1] * s[1];
      o.aussage = 'Ein Dreieck mit den Seitenlängen ' + s[0] + ' cm, ' + s[1] + ' cm und ' + s[2] + ' cm ist rechtwinklig.';
      o.wahr = sum === s[2] * s[2];
      o.R = s[0] + '² + ' + s[1] + '² = ' + sum + (o.wahr ? ' = ' : ' ≠ ') + s[2] * s[2] + ' = ' + s[2] + '²' + (o.wahr ? ' – nach der Umkehrung des Satzes des Pythagoras rechtwinklig.' : ' – also nicht rechtwinklig.');
      o.G = o.wahr ? 'Rechtwinklig sind nur Dreiecke mit den Seiten 3 cm, 4 cm und 5 cm.' : 'Die Seitenlängen sind ganze Zahlen und ' + s[2] + ' cm ist die längste Seite – also rechtwinklig.';
      o.S = s[2] + ' cm ist die längste Seite.';
      o.warumS = 'Das stimmt, entscheidet aber noch nichts: Erst die Quadrate vergleichen.';
    } else if (p.t === 'formel') {
      o.aussage = 'In jedem rechtwinkligen Dreieck ABC gilt a² + b² = c².';
      o.wahr = false;
      o.R = 'Das gilt nur, wenn der rechte Winkel bei C liegt (dann ist c die Hypotenuse). Liegt er z. B. bei A, gilt b² + c² = a².';
      o.G = 'Das ist genau der Satz des Pythagoras – er gilt in jedem rechtwinkligen Dreieck.';
      o.S = 'Es gibt rechtwinklige Dreiecke, in denen a² + b² = c² gilt.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass es in <b>jedem</b> rechtwinkligen Dreieck gilt. Entscheidend ist, wo der rechte Winkel liegt.';
    } else if (p.t === 'umk') {
      o.aussage = 'Gilt in einem Dreieck ABC a² + b² = c², dann hat es bei C einen rechten Winkel.';
      o.wahr = true;
      o.R = 'Das ist die Umkehrung des Satzes des Pythagoras – auch sie ist ein bewiesener Satz.';
      o.G = 'Aus einem Satz folgt nicht seine Umkehrung – also kann man das nicht schließen.';
      o.S = 'In einem rechtwinkligen Dreieck mit γ = 90° gilt a² + b² = c².';
      o.warumS = 'Das ist der Satz selbst, nicht seine Umkehrung: Er setzt den rechten Winkel schon voraus.';
    } else if (p.t === 'dopp') {
      var c2 = p.a * p.a + p.b * p.b;
      o.aussage = 'Verdoppelt man in einem rechtwinkligen Dreieck beide Katheten (' + p.a + ' cm und ' + p.b + ' cm), dann verdoppelt sich auch die Hypotenuse.';
      o.wahr = true;
      o.R = 'Vorher c = ' + rad(c2) + ', nachher ' + rad(4 * p.a * p.a + ' + ' + 4 * p.b * p.b) + ' = ' + rad('4 · ' + c2) + ' = 2' + rad(c2) + ' – doppelt so lang.';
      o.G = 'Die Quadrate werden viermal so groß, also wird auch die Hypotenuse viermal so lang.';
      o.S = 'Das neue Dreieck ist größer als das alte.';
      o.warumS = 'Größer stimmt, zeigt aber nicht, dass die Hypotenuse genau doppelt so lang wird.';
    } else {   // eins: Katheten k, k → Hypotenuse 2k?
      o.aussage = 'Ein rechtwinkliges Dreieck mit den Katheten ' + p.a + ' cm und ' + p.a + ' cm hat eine ' + 2 * p.a + ' cm lange Hypotenuse.';
      o.wahr = false;
      o.R = 'c = ' + rad(p.a + '² + ' + p.a + '²') + ' = ' + rad(2 * p.a * p.a) + ' = ' + p.a + rad(2) + ' ≈ ' + z(Math.round(p.a * Math.SQRT2 * 100) / 100) + ' cm – weniger als ' + 2 * p.a + ' cm.';
      o.G = 'Die Hypotenuse ist die Summe der beiden Katheten.';
      o.S = 'Die Hypotenuse ist die längste Seite.';
      o.warumS = 'Das stimmt, entscheidet aber nichts über ihre genaue Länge. Mit dem Satz des Pythagoras nachrechnen.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ye', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['a² + b² = c² unabhängig von der Lage des rechten Winkels angewendet', 'Satz und Umkehrung verwechselt', 'Hypotenuse als Summe der Katheten angenommen'],
    nr: 93, titel: 'Entscheiden und begründen: Pythagoras', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: ye,
    gen: function (r) {
      var t = r.pick(['tripel', 'tripel', 'formel', 'umk', 'dopp', 'eins']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'tripel') { var tr = r.pick(TRIPEL.slice(0, 8)).slice(); if (r.chance(0.5)) { var i = r.int(0, 1), d = r.pick([-1, 1]); tr[i] += d; if (tr[0] === tr[1] || tr[0] + tr[1] <= tr[2]) tr[i] -= 2 * d; } p.s = tr; }
      else if (t === 'dopp') { p.a = r.int(1, 6); p.b = r.int(1, 6); }
      else if (t === 'eins') p.a = r.int(1, 9);
      return ye(p);
    } });

  /* ===== yu – Umkehraufgabe: Pythagoras (M9 LB 6) =====
     p = { v: 'hyp' (Hypotenuse h, ganzzahlige Katheten) | 'wurz' (Hypotenuse √n) | 'kath' (Kathete k gegeben), h, n, k } */
  function yu(p) {
    var frage, felder, mu, stoer, test, weg, loes, tipp, ids;
    if (p.v === 'hyp' || p.v === 'wurz') {
      var h2 = p.v === 'hyp' ? p.h * p.h : p.n, hH = p.v === 'hyp' ? cm(p.h) : rad(p.n) + '\u00a0cm';
      frage = 'Ein rechtwinkliges Dreieck angeben, dessen Hypotenuse <b>' + hH + '</b> lang ist – beide Katheten sollen natürliche Zahlen (in cm) sein.';
      ids = ['a', 'b']; felder = [{ id: 'a', art: 'zahl', vor: 'a =', nach: 'cm' }, { id: 'b', art: 'zahl', vor: 'b =', nach: 'cm' }];
      var lsg = null; for (var x = 1; x * x < h2 && !lsg; x++) { var y2_ = h2 - x * x; if (sq(y2_)) lsg = [x, Math.sqrt(y2_)]; }
      mu = { a: String(lsg[0]), b: String(lsg[1]) }; stoer = { a: String(p.v === 'hyp' ? p.h - 1 : p.n), b: '1' };
      tipp = 'Gesucht sind zwei Quadratzahlen, die zusammen ' + h2 + ' ergeben: a² + b² = ' + h2 + '.';
      test = function (v) {
        var s = v.a.mul(v.a).add(v.b.mul(v.b));
        if (s.eq(Q(h2))) return '';
        if (v.a.add(v.b).eq(Q(p.v === 'hyp' ? p.h : -1))) return 'Nicht die Seiten, sondern ihre Quadrate müssen zusammenpassen: a² + b² = ' + h2 + '.';
        return 'Probe: ' + z(v.a) + '² + ' + z(v.b) + '² = ' + z(s) + ', nicht ' + h2 + '.';
      };
      weg = ['a² + b² = ' + (p.v === 'hyp' ? p.h + '² = ' : '') + h2, 'z. B. ' + lsg[0] + '² + ' + lsg[1] + '² = ' + lsg[0] * lsg[0] + ' + ' + lsg[1] * lsg[1] + ' = ' + h2 + ' ✓'];
      loes = 'z. B. a = ' + lsg[0] + ' cm, b = ' + lsg[1] + ' cm';
    } else {
      frage = 'Ein rechtwinkliges Dreieck mit einer Kathete von <b>' + cm(p.k) + '</b> angeben, bei dem alle Seiten natürliche Zahlen (in cm) sind: andere Kathete b und Hypotenuse c.';
      ids = ['b', 'c']; felder = [{ id: 'b', art: 'zahl', vor: 'b =', nach: 'cm' }, { id: 'c', art: 'zahl', vor: 'c =', nach: 'cm' }];
      var l2 = null; for (var b = 1; b < 200 && !l2; b++) { var c2 = p.k * p.k + b * b; if (sq(c2)) l2 = [b, Math.sqrt(c2)]; }
      mu = { b: String(l2[0]), c: String(l2[1]) }; stoer = { b: String(p.k), c: String(p.k) };
      tipp = 'c² ' + M + ' b² = ' + p.k * p.k + ': zwei Quadratzahlen suchen, deren Differenz ' + p.k * p.k + ' ist.';
      test = function (v) {
        if (v.c.cmp(v.b) <= 0 || v.c.cmp(Q(p.k)) <= 0) return 'Die Hypotenuse c ist die längste Seite.';
        var s = Q(p.k * p.k).add(v.b.mul(v.b));
        if (s.eq(v.c.mul(v.c))) return '';
        return 'Probe: ' + p.k + '² + ' + z(v.b) + '² = ' + z(s) + ', aber ' + z(v.c) + '² = ' + z(v.c.mul(v.c)) + '.';
      };
      weg = [p.k + '² + b² = c²', 'z. B. ' + p.k + '² + ' + l2[0] + '² = ' + (p.k * p.k + l2[0] * l2[0]) + ' = ' + l2[1] + '² ✓'];
      loes = 'z. B. b = ' + l2[0] + ' cm, c = ' + l2[1] + ' cm';
    }
    return {
      frage: frage, term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var e = {}, leer = 0, bad = null;
        ids.forEach(function (id) { var r = GW.pruefZahl(w[id], Q(0)); if (r.ungueltig) { if (r.leer) leer++; else bad = bad || r; } else e[id] = r.z.q; });
        if (bad) return bad;
        if (leer === ids.length) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (leer) return { ungueltig: true, tipp: 'Bitte beide Felder ausfüllen.' };
        for (var i = 0; i < ids.length; i++) if (!e[ids[i]].isInt() || e[ids[i]].n < 1) return { ok: false, tipp: 'Alle Seitenlängen sollen natürliche Zahlen sein.' };
        var t = test(e); return t ? { ok: false, tipp: t } : { ok: true };
      },
      loesung: loes, weg: weg, muster: mu, stoer: stoer, sig: 'yu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'yu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Seiten statt Quadrate addiert (a + b = c)', 'Hypotenuse kürzer als eine Kathete gewählt'],
    nr: 94, titel: 'Umkehraufgabe: Pythagoras', jg: 9, lb: '6', thema: 'Satz des Pythagoras', make: yu,
    gen: function (r) {
      var vv = r.pick(['hyp', 'wurz', 'kath']), p = { v: vv };
      if (vv === 'hyp') p.h = r.pick([5, 10, 13, 15, 17, 20, 25, 26]);
      else if (vv === 'wurz') p.n = r.pick([2, 5, 8, 10, 13, 17, 18, 20, 29, 34, 41, 45, 52, 53, 58, 61, 73, 74, 80, 85, 89, 97]);
      else p.k = r.pick([3, 4, 5, 6, 8, 9, 12, 15]);
      return yu(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
