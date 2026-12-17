/* Grundwissen-Trainer – Jgst. 9 LB 4: Ähnlichkeit und Strahlensatz (Paket 10, 12/2026)
   h1 Strahlensatz: Strecke berechnen (V- und X-Figur, maßstäblich), h2 Ähnlich?, h3 Fläche und Volumen beim Strecken,
   hf Fehler finden, he Entscheiden und begründen.
   Skizze: Punkte als <circle data-p>, Streckenbeschriftung als <text data-s="P,Q"> (der Prüfer misst zurück).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl;
  function r1(x) { return Math.round(x * 10) / 10; }
  function cm(x) { return z(x) + '\u00a0cm'; }
  function halb(x) { return Math.abs(x * 2 - Math.round(x * 2)) < 1e-9; }   // ganzzahlig oder ,5
  var PR = '′';

  /* ---------- Skizze Strahlensatz ----------
     o = { typ: 'V'|'X', a = ZA, d = AA' (V) bzw. ZA' (X), b = ZB, c = AB, lab: { 'Z,A': Text, … }, rot (Grad), spieg } */
  function figur(o) {
    var cs = (o.a * o.a + o.b * o.b - o.c * o.c) / (2 * o.a * o.b), th = Math.acos(cs), k = o.d / o.a;
    var P = { Z: [0, 0], A: [o.a, 0], B: [o.b * Math.cos(th), o.b * Math.sin(th)] };
    if (o.typ === 'V') { P.As = [(o.a + o.d), 0]; P.Bs = [P.B[0] * (1 + k), P.B[1] * (1 + k)]; }
    else { P.As = [-o.d, 0]; P.Bs = [-P.B[0] * k, -P.B[1] * k]; }
    var rw = (o.rot || 0) * Math.PI / 180;
    function tr(p) { var x = p[0] * Math.cos(rw) - p[1] * Math.sin(rw), y = p[0] * Math.sin(rw) + p[1] * Math.cos(rw); return [o.spieg ? -x : x, y]; }
    var N = ['Z', 'A', 'As', 'B', 'Bs'], T = {};
    N.forEach(function (n) { T[n] = tr(P[n]); });
    // Strahlen bzw. Geraden etwas über die Punkte hinaus
    function ueber(p, q, f) { return [q[0] + (q[0] - p[0]) * f, q[1] + (q[1] - p[1]) * f]; }
    var L1 = o.typ === 'V' ? [T.Z, ueber(T.Z, T.As, 0.15)] : [ueber(T.A, T.As, 0.2), ueber(T.As, T.A, 0.2)];
    var L2 = o.typ === 'V' ? [T.Z, ueber(T.Z, T.Bs, 0.15)] : [ueber(T.B, T.Bs, 0.2), ueber(T.Bs, T.B, 0.2)];
    var alle = N.map(function (n) { return T[n]; }).concat(L1, L2);
    var xs = alle.map(function (p) { return p[0]; }), ys = alle.map(function (p) { return p[1]; });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var bw = 390, bh = 240, s = Math.min((bw - 90) / (maxx - minx), (bh - 70) / (maxy - miny));
    var ML = (bw - (maxx - minx) * s) / 2, MT = (bh - (maxy - miny) * s) / 2;
    function X(p) { return r1(ML + (p[0] - minx) * s); } function Y(p) { return r1(MT + (maxy - p[1]) * s); }
    function sc(p) { return [X(p), Y(p)]; }
    var S = {}; N.forEach(function (n) { S[n] = sc(T[n]); });
    var g = '';
    [L1, L2].forEach(function (L) { var a = sc(L[0]), b = sc(L[1]); g += '<line class="st" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; });
    [['A', 'B'], ['As', 'Bs']].forEach(function (q) { g += '<line class="pa" x1="' + S[q[0]][0] + '" y1="' + S[q[0]][1] + '" x2="' + S[q[1]][0] + '" y2="' + S[q[1]][1] + '"/>'; });
    var cx = N.reduce(function (t, n) { return t + S[n][0]; }, 0) / 5, cy = N.reduce(function (t, n) { return t + S[n][1]; }, 0) / 5;
    var NM = { Z: 'Z', A: 'A', As: 'A' + PR, B: 'B', Bs: 'B' + PR };
    N.forEach(function (n) {
      var p = S[n], dx = p[0] - cx, dy = p[1] - cy, l = Math.sqrt(dx * dx + dy * dy) || 1;
      if (n === 'Z' && o.typ === 'X') { var m = [(S.A[0] + S.B[0]) / 2 - p[0], (S.A[1] + S.B[1]) / 2 - p[1]], ml = Math.sqrt(m[0] * m[0] + m[1] * m[1]); dx = -m[0]; dy = -m[1]; l = ml; }
      if (n === 'Z' && o.typ === 'V') { var m2 = [(S.As[0] + S.Bs[0]) / 2 - p[0], (S.As[1] + S.Bs[1]) / 2 - p[1]], ml2 = Math.sqrt(m2[0] * m2[0] + m2[1] * m2[1]); dx = -m2[0]; dy = -m2[1]; l = ml2; }
      g += '<circle class="pk" data-p="' + n + '" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>';
      var tx = p[0] + dx / l * 16, ty = p[1] + dy / l * 16 + 6;
      if (n !== 'Z') {   // A, A' bzw. B, B': zum Partnerpunkt auf der anderen Geraden hin (die Streckenmaße stehen außen), etwas weiter vom Zentrum weg
        var q = S[(n[0] === 'A' ? 'B' : 'A') + n.slice(1)], tt = [p[0] - S.Z[0], p[1] - S.Z[1]], tl = Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1]);
        tt = [tt[0] / tl, tt[1] / tl]; var nn = [-tt[1], tt[0]];
        if ((q[0] - p[0]) * nn[0] + (q[1] - p[1]) * nn[1] < 0) nn = [-nn[0], -nn[1]];
        tx = p[0] + nn[0] * 15 + tt[0] * 13; ty = p[1] + nn[1] * 15 + tt[1] * 13 + 6;
      }
      g += '<text class="pn" x="' + r1(tx) + '" y="' + r1(ty) + '" text-anchor="middle">' + NM[n] + '</text>';
    });
    // Streckenbeschriftung: Seite weg von der „Partnerstrecke“ (Strahlen) bzw. Z (Parallelen)
    function lab(p, q, weg, t) {
      if (!t) return '';
      var P1 = S[p], P2 = S[q], mx = (P1[0] + P2[0]) / 2, my = (P1[1] + P2[1]) / 2, nx = P2[1] - P1[1], ny = P1[0] - P2[0], l = Math.sqrt(nx * nx + ny * ny);
      nx /= l; ny /= l; if ((weg[0] - mx) * nx + (weg[1] - my) * ny > 0) { nx = -nx; ny = -ny; }
      var ab = 14, tx = mx + nx * ab, ty = my + ny * ab + 6 + (ny > 0.3 ? 4 : 0), an = nx > 0.35 ? '' : nx < -0.35 ? ' text-anchor="end"' : ' text-anchor="middle"';
      return '<text' + (t === 'x' ? ' class="lh"' : '') + ' data-s="' + p + ',' + q + '" x="' + r1(tx) + '" y="' + r1(ty) + '"' + an + '>' + t + '</text>';
    }
    function mitte(p, q) { return [(S[p][0] + S[q][0]) / 2, (S[p][1] + S[q][1]) / 2]; }
    var Lb = o.lab;
    if (o.typ === 'V') {
      g += lab('Z', 'A', mitte('Z', 'B'), Lb['Z,A']) + lab('A', 'As', mitte('B', 'Bs'), Lb['A,As']) + lab('Z', 'B', mitte('Z', 'A'), Lb['Z,B']) + lab('B', 'Bs', mitte('A', 'As'), Lb['B,Bs']);
      g += lab('A', 'B', mitte('As', 'Bs'), Lb['A,B']) + lab('As', 'Bs', S.Z, Lb['As,Bs']);
    } else {
      g += lab('Z', 'A', mitte('Z', 'B'), Lb['Z,A']) + lab('Z', 'As', mitte('Z', 'Bs'), Lb['Z,As']) + lab('Z', 'B', mitte('Z', 'A'), Lb['Z,B']) + lab('Z', 'Bs', mitte('Z', 'As'), Lb['Z,Bs']);
      g += lab('A', 'B', S.Z, Lb['A,B']) + lab('As', 'Bs', S.Z, Lb['As,Bs']);
    }
    var aria = 'Strahlensatz-Figur (' + (o.typ === 'V' ? 'V-Figur' : 'X-Figur') + ') mit Zentrum Z, AB parallel zu A' + PR + 'B' + PR;
    return '<svg class="fg" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="' + aria + '">' + g + '</svg>';
  }
  GW.svgStrahlen = figur;

  /* ===== h1 – Strahlensatz: Strecke berechnen (M9 LB 4) =====
     V-Figur: a = ZA, d = AA', b = ZB, e = BB', c = AB, f = A'B'. X-Figur: d = ZA', e = ZB'.
     p = { typ, a, d, b, c, ges: 'e'|'b'|'f'|'c', rot, spieg } */
  function h1(p) {
    var V = p.typ === 'V', a = p.a, d = p.d, b = p.b, c = p.c, k = d / a, e = b * k, f = V ? c * (a + d) / a : c * k;
    var nA = 'A' + PR, nB = 'B' + PR, lab = {}, soll, weg, fallen, tipp;
    var sZA = 'ZA', sAA = V ? 'AA' + PR : 'ZA' + PR, sZB = 'ZB', sBB = V ? 'BB' + PR : 'ZB' + PR, kAA = V ? 'A,As' : 'Z,As', kBB = V ? 'B,Bs' : 'Z,Bs';
    lab['Z,A'] = cm(a); lab[kAA] = cm(d);
    if (p.ges === 'e') { lab['Z,B'] = cm(b); lab[kBB] = 'x'; soll = e;
      weg = [(V ? 'Abschnitte auf den Strahlen: ' : '') + 'x : ' + z(b) + ' = ' + z(d) + ' : ' + z(a), 'x = ' + z(b) + ' · ' + z(d) + ' : ' + z(a) + ' = ' + cm(e)];
      fallen = [[b * a / d, 'Verhältnis falsch herum: x gehört zu ' + sAA + ' (' + cm(d) + '), ' + sZB + ' zu ' + sZA + '.']].concat(V ? [[b * (a + d) / a, 'Gesucht ist nur der Abschnitt ' + sBB + ', nicht die ganze Strecke Z' + nB + '.']] : []);
      tipp = 'Strahlensatz: Die Abschnitte auf dem einen Strahl stehen im selben Verhältnis wie die auf dem anderen: x : ' + sZB + ' = ' + sAA + ' : ' + sZA + '.';
    } else if (p.ges === 'b') { lab['Z,B'] = 'x'; lab[kBB] = cm(e); soll = b;
      weg = ['x : ' + z(e) + ' = ' + z(a) + ' : ' + z(d), 'x = ' + z(e) + ' · ' + z(a) + ' : ' + z(d) + ' = ' + cm(b)];
      fallen = [[e * d / a, 'Verhältnis falsch herum: x gehört zu ' + sZA + ' (' + cm(a) + '), ' + sBB + ' zu ' + sAA + '.']];
      tipp = 'Strahlensatz: x : ' + sBB + ' = ' + sZA + ' : ' + sAA + '.';
    } else if (p.ges === 'f') { lab['A,B'] = cm(c); lab['As,Bs'] = 'x'; soll = f;
      weg = V ? ['Z' + nA + ' = ' + z(a) + ' + ' + z(d) + ' = ' + cm(a + d), 'x : ' + z(c) + ' = ' + z(a + d) + ' : ' + z(a), 'x = ' + z(c) + ' · ' + z(a + d) + ' : ' + z(a) + ' = ' + cm(f)]
        : ['x : ' + z(c) + ' = ' + z(d) + ' : ' + z(a), 'x = ' + z(c) + ' · ' + z(d) + ' : ' + z(a) + ' = ' + cm(f)];
      fallen = V ? [[c * d / a, 'Bei den Parallelen braucht man die <b>ganzen</b> Strecken ab Z: Z' + nA + ' = ' + z(a) + ' + ' + z(d) + ', nicht nur ' + sAA + '.'], [c * a / (a + d), 'Verhältnis falsch herum: Die längere Parallele gehört zur längeren Strecke Z' + nA + '.'], [c + d, 'Nicht addieren: Strecken stehen im gleichen <b>Verhältnis</b>.']]
        : [[c * a / d, 'Verhältnis falsch herum: x gehört zu Z' + nA + ' (' + cm(d) + '), AB zu ZA.']];
      tipp = V ? 'Bei den Parallelen gilt: ' + nA + nB + ' : AB = Z' + nA + ' : ZA – mit den ganzen Strecken ab Z.' : 'X-Figur: ' + nA + nB + ' : AB = Z' + nA + ' : ZA.';
    } else { lab['A,B'] = 'x'; lab['As,Bs'] = cm(f); soll = c;
      weg = V ? ['Z' + nA + ' = ' + z(a) + ' + ' + z(d) + ' = ' + cm(a + d), 'x : ' + z(f) + ' = ' + z(a) + ' : ' + z(a + d), 'x = ' + z(f) + ' · ' + z(a) + ' : ' + z(a + d) + ' = ' + cm(c)]
        : ['x : ' + z(f) + ' = ' + z(a) + ' : ' + z(d), 'x = ' + z(f) + ' · ' + z(a) + ' : ' + z(d) + ' = ' + cm(c)];
      fallen = V ? [[f * a / d, 'Bei den Parallelen braucht man die <b>ganzen</b> Strecken ab Z: Z' + nA + ' = ' + z(a) + ' + ' + z(d) + ', nicht nur ' + sAA + '.'], [f * (a + d) / a, 'Verhältnis falsch herum: AB ist die kürzere Parallele.']]
        : [[f * d / a, 'Verhältnis falsch herum: x gehört zu ZA (' + cm(a) + '), ' + nA + nB + ' zu Z' + nA + '.']];
      tipp = V ? 'Bei den Parallelen gilt: AB : ' + nA + nB + ' = ZA : Z' + nA + ' – mit den ganzen Strecken ab Z.' : 'X-Figur: AB : ' + nA + nB + ' = ZA : Z' + nA + '.';
    }
    var bild = figur({ typ: p.typ, a: a, d: d, b: b, c: c, lab: lab, rot: p.rot, spieg: p.spieg });
    return {
      frage: 'In der Figur ist AB ∥ ' + nA + nB + ' (Skizze maßstäblich). Die Länge x berechnen:', term: '', bild: bild,
      felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: 'cm' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(Math.round(soll * 2), 2)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val();
        for (var i = 0; i < fallen.length; i++) if (Math.abs(u - fallen[i][0]) < 0.01) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: 'x = ' + cm(soll), weg: weg, muster: { a: z(soll).replace(M, '-') }, sig: 'h1|' + JSON.stringify(p),
      daten: { typ: p.typ, a: a, d: d, b: b, c: c, e: e, f: f, ges: p.ges }, koll: fallen.some(function (x) { return Math.abs(x[0] - soll) < 0.01; })
    };
  }
  GW.typ({ id: 'h1', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['Bei den Parallelen nur den Abschnitt statt der ganzen Strecke ab Z verwendet', 'Verhältnis falsch herum angesetzt', 'Strecken addiert statt Verhältnisse gebildet'],
    nr: 115, titel: 'Strahlensatz: Strecke berechnen', jg: 9, lb: '4', thema: 'Ähnlichkeit und Strahlensatz', make: h1,
    gen: function (r) {
      for (;;) {
        var p = { typ: r.pick(['V', 'V', 'X']), a: r.int(3, 8), d: r.int(1, 8), b: r.int(3, 9), c: r.int(3, 9), ges: r.pick(['e', 'b', 'f', 'f', 'c']), rot: r.int(-25, 25), spieg: r.chance(0.5) };
        if (p.typ === 'V') p.rot = r.int(-15, 20);
        var k = p.d / p.a, e = p.b * k, f = p.typ === 'V' ? p.c * (p.a + p.d) / p.a : p.c * k;
        if (p.a === p.d || !halb(e) || !halb(f) || e < 1.5 || f > 20 || e > 15) continue;
        if (p.typ === 'X' && (p.d < 0.6 * p.a || p.d > 1.7 * p.a || p.c < 3)) continue;   // X-Figur: beide Hälften gut lesbar
        var cs = (p.a * p.a + p.b * p.b - p.c * p.c) / (2 * p.a * p.b);
        if (cs > Math.cos((p.typ === 'X' ? 35 : 25) * Math.PI / 180) || cs < Math.cos(70 * Math.PI / 180)) continue;   // Winkel bei Z zwischen 25° (X: 35°) und 70°
        var x = h1(p); if (!x.koll) return x;
      }
    } });

  /* ===== h2 – Sind die Dreiecke ähnlich? (M9 LB 4) =====
     p = { v: 'winkel', w1: [α, β], w2: [zwei Winkel], ae } | { v: 'seiten', s1: [3], s2: [3], ae } */
  function h2(p) {
    var opt, soll, frage, weg, tipps;
    if (p.v === 'winkel') {
      var g1 = 180 - p.w1[0] - p.w1[1], g2 = 180 - p.w2[0] - p.w2[1];
      frage = 'Im Dreieck ABC ist α = ' + p.w1[0] + '° und β = ' + p.w1[1] + '°. Im Dreieck DEF ist δ = ' + p.w2[0] + '° und ε = ' + p.w2[1] + '°. Sind die Dreiecke ähnlich?';
      opt = [{ w: 'ja', h: 'ähnlich – sie stimmen in allen Winkeln überein' }, { w: 'nein', h: 'nicht ähnlich – die Winkel stimmen nicht überein' }, { w: 'offen', h: 'ohne Seitenlängen nicht zu entscheiden' }];
      soll = p.ae ? 'ja' : 'nein';
      weg = ['ABC: γ = 180° ' + M + ' ' + p.w1[0] + '° ' + M + ' ' + p.w1[1] + '° = ' + g1 + '° → Winkel ' + [p.w1[0], p.w1[1], g1].join('°, ') + '°', 'DEF: φ = 180° ' + M + ' ' + p.w2[0] + '° ' + M + ' ' + p.w2[1] + '° = ' + g2 + '° → Winkel ' + [p.w2[0], p.w2[1], g2].join('°, ') + '°', p.ae ? 'Gleiche Winkel (in anderer Reihenfolge möglich) → ähnlich' : 'Die Winkel sind verschieden → nicht ähnlich'];
      tipps = { ja: 'Den dritten Winkel ausrechnen (Winkelsumme 180°) und die drei Winkel vergleichen – die Reihenfolge spielt keine Rolle.', nein: 'Den dritten Winkel ausrechnen (Winkelsumme 180°) und die drei Winkel vergleichen – die Reihenfolge spielt keine Rolle.', offen: 'Zwei Winkel genügen: Der dritte folgt aus der Winkelsumme. Dreiecke mit gleichen Winkeln sind ähnlich.' };
    } else {
      var s1 = p.s1, s2 = p.s2, a = s1.slice().sort(function (x, y) { return x - y; }), b = s2.slice().sort(function (x, y) { return x - y; });
      var kq = Q(Math.round(b[2] * 2), Math.round(a[2] * 2)), ki = Q(kq.d, kq.n);
      frage = 'Dreieck ABC hat die Seiten ' + s1.map(cm).join(', ') + '. Dreieck DEF hat die Seiten ' + s2.map(cm).join(', ') + '. Sind die Dreiecke ähnlich – und wenn ja, mit welchem Faktor k geht ABC in DEF über?';
      opt = [{ w: 'k', h: 'ähnlich mit k = ' + GW.q(kq) }, { w: 'ki', h: 'ähnlich mit k = ' + GW.q(ki) }, { w: 'nein', h: 'nicht ähnlich' }];
      soll = p.ae ? 'k' : 'nein';
      var vh = [0, 1, 2].map(function (i) { return GW.frac(z(b[i]), z(a[i])) + ' = ' + z(Math.round(b[i] / a[i] * 1000) / 1000); });
      weg = ['Seiten der Größe nach: ' + a.map(z).join(' | ') + ' und ' + b.map(z).join(' | '), 'Verhältnisse: ' + vh.join(', '), p.ae ? 'Alle gleich → ähnlich, k = ' + GW.q(kq) : 'Nicht alle gleich → nicht ähnlich'];
      tipps = { k: 'Die Seiten beider Dreiecke der Größe nach ordnen und <b>alle drei</b> Verhältnisse vergleichen.', ki: 'Faktor von ABC nach DEF: Seite in DEF : passende Seite in ABC.', nein: 'Die Seiten beider Dreiecke der Größe nach ordnen und alle drei Verhältnisse vergleichen.' };
    }
    var felder = [GW.wahl('a', 'Ergebnis', opt)];
    return {
      frage: frage, term: '', satz: true, felder: felder, tipp: p.v === 'winkel' ? tipps.ja : tipps.k,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function (f, w) { return tipps[w.a] || ''; }); },
      loesung: opt.filter(function (o) { return o.w === soll; })[0].h, weg: weg, muster: { a: soll }, sig: 'h2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'h2', op: 'überprüfen', afb: 'I', k: ['K1', 'K5'], fehler: ['Nur zwei Seitenverhältnisse verglichen', 'Seiten nicht der Größe nach zugeordnet', 'Faktor k falsch herum (DEF → ABC)'],
    nr: 116, titel: 'Ähnliche Dreiecke erkennen', jg: 9, lb: '4', thema: 'Ähnlichkeit und Strahlensatz', make: h2,
    gen: function (r) {
      for (;;) {
        var ae = r.chance(0.5);
        if (r.chance(0.5)) {
          var al = 5 * r.int(5, 16), be = 5 * r.int(5, 16), ga = 180 - al - be; if (ga < 20 || al === be || be === ga || al === ga) continue;
          var w = r.shuffle([al, be, ga]);
          if (!ae) { w[0] += r.pick([-10, -5, 5, 10]); if (w[0] + w[1] >= 170 || w[0] === w[1]) continue; if ([w[0], w[1], 180 - w[0] - w[1]].sort().join() === [al, be, ga].sort().join()) continue; }   // wirklich andere Winkel
          return h2({ v: 'winkel', w1: [al, be], w2: [w[0], w[1]], ae: ae });
        }
        var s = [r.int(3, 9), r.int(3, 9), r.int(3, 9)].sort(function (x, y) { return x - y; });
        if (s[0] + s[1] <= s[2] || s[0] === s[1] || s[1] === s[2]) continue;
        var kk = r.pick([2, 3, 1.5, 0.5, 2.5]), t = s.map(function (x) { return x * kk; });
        if (!t.every(halb)) continue;
        if (!ae) { var i = r.int(0, 1); t[i] += r.pick([-1, 1]); if (t[0] + t[1] <= t[2] || t[0] === t[1] || t[1] === t[2] || t[0] <= 0) continue; }
        return h2({ v: 'seiten', s1: r.shuffle(s), s2: r.shuffle(t), ae: ae });
      }
    } });

  /* ===== h3 – Fläche und Volumen beim maßstäblichen Vergrößern (M9 LB 4) =====
     p = { v: 'fl'|'vol'|'kA'|'kV', k: [Zähler, Nenner], w (Fläche/Volumen vorher), fig } */
  var FIG_A = ['ein Rechteck', 'ein Dreieck', 'ein Trapez', 'ein Parallelogramm'], FIG_V = ['ein Quader', 'ein Würfel', 'ein Prisma', 'eine Pyramide'];
  function h3(p) {
    var k = Q(p.k[0], p.k[1]), kT = GW.q(k), soll, frage, nach, vor, fallen, tipp, weg;
    var vergr = k.val() > 1 ? 'vergrößert' : 'verkleinert';
    if (p.v === 'fl' || p.v === 'vol') {
      var n = p.v === 'fl' ? 2 : 3, kn = Q(Math.pow(p.k[0], n), Math.pow(p.k[1], n)), ei = n === 2 ? 'cm²' : 'cm³';
      soll = kn.mul(Q(p.w));
      frage = (n === 2 ? FIG_A : FIG_V)[p.fig].replace(/^e/, 'E') + ' mit ' + (n === 2 ? 'dem Flächeninhalt ' : 'dem Volumen ') + p.w + ' ' + ei + ' wird maßstäblich mit dem Faktor k = ' + kT + ' ' + vergr + ' (alle Längen · ' + kT + '). ' + (n === 2 ? 'Flächeninhalt' : 'Volumen') + ' des Bildes?';
      vor = n === 2 ? 'A =' : 'V ='; nach = ei;
      fallen = [[k.mul(Q(p.w)), 'Nicht nur die Längen ändern sich: ' + (n === 2 ? 'Eine Fläche hat zwei' : 'Ein Volumen hat drei') + ' Längen-Richtungen, also Faktor k' + (n === 2 ? '²' : '³') + '.'],
        [Q(Math.pow(p.k[0], 5 - n), Math.pow(p.k[1], 5 - n)).mul(Q(p.w)), n === 2 ? 'k³ gilt für Volumen. Für Flächen: k².' : 'k² gilt für Flächen. Für Volumen: k³.']];
      tipp = 'Werden alle Längen mit k multipliziert, wird ' + (n === 2 ? 'der Flächeninhalt mit k²' : 'das Volumen mit k³') + ' multipliziert.';
      weg = ['k' + (n === 2 ? '²' : '³') + ' = (' + kT + ')' + (n === 2 ? '²' : '³') + ' = ' + GW.q(kn), (n === 2 ? 'A' : 'V') + ' = ' + GW.q(kn) + ' · ' + p.w + ' ' + ei + ' = ' + GW.q(soll) + ' ' + ei];
    } else {
      var m = p.v === 'kA' ? 2 : 3, fk = Q(Math.pow(p.k[0], m), Math.pow(p.k[1], m));
      soll = k;
      frage = 'Bei einer maßstäblichen Vergrößerung wird ' + (m === 2 ? 'der Flächeninhalt einer Figur ' : 'das Volumen eines Körpers ') + GW.q(fk) + '-mal so groß. Mit welchem Faktor k wurden die Längen gestreckt?';
      vor = 'k ='; nach = '';
      fallen = [[fk, 'Das ist der Faktor für ' + (m === 2 ? 'die Fläche (k²)' : 'das Volumen (k³)') + '. Die Längen ändern sich mit k.'], [fk.div(Q(m)), 'Nicht durch ' + m + ' teilen, sondern die ' + (m === 2 ? 'Quadratwurzel' : 'dritte Wurzel') + ' ziehen.']];
      tipp = (m === 2 ? 'Fläche · k², also k = √(Flächenfaktor).' : 'Volumen · k³, also k = ³√(Volumenfaktor).');
      weg = ['k' + (m === 2 ? '²' : '³') + ' = ' + GW.q(fk), 'k = ' + kT + ' (Probe: (' + kT + ')' + (m === 2 ? '²' : '³') + ' = ' + GW.q(fk) + ')'];
    }
    return {
      frage: frage, term: '', satz: true, felder: [{ id: 'a', art: 'zahl', vor: vor, nach: nach }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: vor.replace(' =', '') + ' = ' + GW.q(soll) + (nach ? ' ' + nach : ''), weg: weg, muster: { a: soll.d === 1 ? String(soll.n) : z(soll.val()) },
      sig: 'h3|' + JSON.stringify(p), daten: p, koll: fallen.some(function (f) { return f[0].eq(soll); })
    };
  }
  GW.typ({ id: 'h3', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['Fläche bzw. Volumen nur mit k statt mit k² bzw. k³ multipliziert', 'k² und k³ verwechselt', 'Aus dem Flächenfaktor durch Teilen statt Wurzelziehen auf k geschlossen'],
    nr: 117, titel: 'Fläche und Volumen beim Vergrößern', jg: 9, lb: '4', thema: 'Ähnlichkeit und Strahlensatz', make: h3,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['fl', 'fl', 'vol', 'vol', 'kA', 'kV']), p = { v: v, k: r.pick([[2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [5, 2], [1, 3]]), fig: r.int(0, 3) };
        if (v === 'kA' || v === 'kV') { if (p.k[1] !== 1) continue; }
        else { var n = v === 'fl' ? 2 : 3, D = Math.pow(p.k[1], n); p.w = D * r.int(1, v === 'fl' ? 12 : 6); if (p.k[1] === 1) p.w = r.int(2, v === 'fl' ? 30 : 12); }
        var x = h3(p); if (!x.koll && x.muster.a.length < 7) return x;
      }
    } });

  /* ===== hf – Fehler finden: Strahlensatz (M9 LB 4) =====
     p = { a = ZA, d = AA', c = AB, err: 'abschnitt'|'kehrwert'|'rechnen', rs (Rechenfehler in Schritt 2 oder 4) } – gesucht x = A'B' */
  var ARTEN_H = [{ w: 'abschnitt', h: 'Abschnitt AA' + PR + ' statt der ganzen Strecke Z' + 'A' + PR + ' verwendet' }, { w: 'kehrwert', h: 'Verhältnis falsch herum angesetzt' }, { w: 'rechnen', h: 'Rechenfehler' }, { w: 'parallel', h: 'Strahlensatz ohne parallele Geraden angewendet' }];
  function hfZ(p, err) {
    var nA = 'A' + PR, nB = 'B' + PR, s = p.a + p.d + (err === 'rechnen' && p.rs === 2 ? 1 : 0), x;
    if (err === 'abschnitt') return ['x : AB = A' + nA + ' : ZA', 'x : ' + z(p.c) + ' = ' + z(p.d) + ' : ' + z(p.a), 'x = ' + z(p.c) + ' · ' + z(p.d) + ' : ' + z(p.a), 'x = ' + cm(p.c * p.d / p.a)];
    if (err === 'kehrwert') { x = p.c * p.a / (p.a + p.d); return ['x : AB = ZA : Z' + nA, 'Z' + nA + ' = ' + z(p.a) + ' + ' + z(p.d) + ' = ' + cm(p.a + p.d), 'x = ' + z(p.c) + ' · ' + z(p.a) + ' : ' + z(p.a + p.d), 'x = ' + cm(x)]; }
    x = p.c * s / p.a; if (err === 'rechnen' && p.rs === 4) x += 1;
    return ['x : AB = Z' + nA + ' : ZA', 'Z' + nA + ' = ' + z(p.a) + ' + ' + z(p.d) + ' = ' + cm(s), 'x = ' + z(p.c) + ' · ' + z(s) + ' : ' + z(p.a), 'x = ' + cm(x)];
  }
  function hf(p) {
    var nA = 'A' + PR, nB = 'B' + PR;
    var term = 'V-Figur mit Zentrum Z und AB ∥ ' + nA + nB + ': ZA = ' + cm(p.a) + ', A' + nA + ' = ' + cm(p.d) + ', AB = ' + cm(p.c) + '. Gesucht: x = ' + nA + nB + '.';
    var k = p.err === 'rechnen' ? p.rs : 1;
    return GW.fehlerAufgabe({ term: term, schritte: hfZ(p, p.err), k: k, art: p.err, arten: ARTEN_H, richtig: hfZ(p, ''), sig: 'hf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'hf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Bei den Parallelen den Abschnitt statt der ganzen Strecke ab Z verwendet', 'Verhältnis falsch herum angesetzt', 'Rechenfehler beim Zusammensetzen der Strecke'],
    nr: 118, titel: 'Fehler finden: Strahlensatz', jg: 9, lb: '4', thema: 'Ähnlichkeit und Strahlensatz', make: hf,
    gen: function (r) {
      for (;;) {
        var p = { a: r.int(2, 8), d: r.int(1, 6), c: r.int(2, 9), err: r.pick(['abschnitt', 'kehrwert', 'rechnen']) };
        if (p.err === 'rechnen') p.rs = r.pick([2, 4]);
        if (p.a === p.d || !halb(p.c * (p.a + p.d) / p.a)) continue;
        if (p.err === 'abschnitt' && !halb(p.c * p.d / p.a)) continue;
        if (p.err === 'kehrwert' && !halb(p.c * p.a / (p.a + p.d))) continue;
        if (p.err === 'rechnen' && p.rs === 2 && !halb(p.c * (p.a + p.d + 1) / p.a)) continue;
        return hf(p);
      }
    } });

  /* ===== he – Entscheiden und begründen: Ähnlichkeit (M9 LB 4) ===== */
  function he(p) {
    var o = { sig: 'he|' + JSON.stringify(p), daten: p };
    if (p.t === 'flaeche') {
      o.aussage = 'Verdoppelt man alle Seitenlängen eines Rechtecks (' + p.a + ' cm × ' + p.b + ' cm), dann verdoppelt sich auch sein Flächeninhalt.'; o.wahr = false;
      o.R = 'Vorher ' + p.a * p.b + ' cm², nachher ' + 2 * p.a + ' cm · ' + 2 * p.b + ' cm = ' + 4 * p.a * p.b + ' cm² – viermal so groß (Faktor 2² = 4).';
      o.G = 'Werden alle Längen verdoppelt, wird alles an der Figur doppelt so groß.';
      o.S = 'Der Umfang des Rechtecks verdoppelt sich.';
      o.warumS = 'Das stimmt, sagt aber nichts über den Flächeninhalt.';
    } else if (p.t === 'kongr') {
      o.aussage = 'Kongruente Dreiecke sind auch zueinander ähnlich.'; o.wahr = true;
      o.R = 'Kongruente Dreiecke haben gleiche Winkel – sie gehen mit dem Faktor k = 1 auseinander hervor.';
      o.G = '„Ähnlich“ heißt verschieden groß, kongruente Dreiecke sind aber gleich groß.';
      o.S = 'Kongruente Dreiecke haben gleich lange Seiten.';
      o.warumS = 'Das stimmt, erklärt aber nicht, warum sie auch ähnlich sind.';
    } else if (p.t === 'rechteck') {
      o.aussage = 'Alle Rechtecke sind zueinander ähnlich.'; o.wahr = false;
      o.R = 'Ein Rechteck mit 1 cm × ' + p.a + ' cm und eines mit 1 cm × ' + p.b + ' cm haben verschiedene Seitenverhältnisse (' + p.a + ' : 1 und ' + p.b + ' : 1).';
      o.G = 'Alle Rechtecke haben vier rechte Winkel, also gleiche Winkel – das genügt.';
      o.S = 'Alle Quadrate sind zueinander ähnlich.';
      o.warumS = 'Das stimmt, aber Quadrate sind nur besondere Rechtecke.';
    } else if (p.t === 'gleichs') {
      o.aussage = 'Alle gleichseitigen Dreiecke sind zueinander ähnlich.'; o.wahr = true;
      o.R = 'In jedem gleichseitigen Dreieck sind alle Winkel 60° – gleiche Winkel bedeuten ähnliche Dreiecke.';
      o.G = 'Gleichseitige Dreiecke können verschieden lange Seiten haben.';
      o.S = 'Jedes gleichseitige Dreieck ist auch gleichschenklig.';
      o.warumS = 'Das stimmt, entscheidet aber nichts über die Ähnlichkeit.';
    } else if (p.t === 'wuerfel') {
      o.aussage = 'Ein Würfel mit ' + p.a + ' cm Kantenlänge hat ' + p.a * p.a * p.a + '-mal so viel Volumen wie ein Würfel mit 1 cm Kantenlänge.'; o.wahr = true;
      o.R = 'Alle Kanten werden mit ' + p.a + ' multipliziert, das Volumen also mit ' + p.a + '³ = ' + p.a * p.a * p.a + '.';
      o.G = 'Die Kanten sind ' + p.a + '-mal so lang, also ist auch das Volumen ' + p.a + '-mal so groß.';
      o.S = 'Der größere Würfel hat das größere Volumen.';
      o.warumS = 'Das stimmt, zeigt aber nicht, um welchen Faktor.';
    } else {   // parallel
      o.aussage = 'In einer V-Figur gilt der Strahlensatz auch dann, wenn die beiden Geraden AB und A' + PR + 'B' + PR + ' nicht parallel sind.'; o.wahr = false;
      o.R = 'Ohne Parallelen sind die Dreiecke ZAB und ZA' + PR + 'B' + PR + ' nicht ähnlich – die Strecken stehen dann nicht im gleichen Verhältnis.';
      o.G = 'Beide Geraden schneiden die Strahlen, also entstehen immer Abschnitte im gleichen Verhältnis.';
      o.S = 'Die Strahlen gehen beide von Z aus.';
      o.warumS = 'Das stimmt, reicht aber nicht: Entscheidend ist, ob die Geraden parallel sind.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'he', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Doppelte Seitenlänge, doppelte Fläche angenommen', 'Gleiche Winkel bei Vierecken für Ähnlichkeit gehalten', 'Strahlensatz ohne parallele Geraden angewendet'],
    nr: 119, titel: 'Entscheiden und begründen: Ähnlichkeit', jg: 9, lb: '4', thema: 'Ähnlichkeit und Strahlensatz', make: he,
    gen: function (r) {
      var t = r.pick(['flaeche', 'flaeche', 'kongr', 'rechteck', 'rechteck', 'gleichs', 'wuerfel', 'parallel']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'flaeche') { p.a = r.int(2, 9); p.b = r.int(2, 9); }
      if (t === 'rechteck') { p.a = r.int(2, 3); p.b = p.a + r.int(1, 3); }
      if (t === 'wuerfel') p.a = r.int(2, 5);
      return he(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
