/* Grundwissen-Trainer – Jgst. 12 LB 2 Zufallsgrößen und Binomialverteilung, LB 3 Einseitiger Signifikanztest (Paket 18, 12/2026)
   ba Erwartungswert, bb Varianz/σ, bc Anzahlen, bg Ziehen ohne Zurücklegen, bh Bernoulli-Formel, bi mindestens/höchstens (Tabelle),
   bj μ und σ, bl Histogramm zuordnen, bm Fehler finden, bn Entscheiden, bo Umkehraufgabe (n, p aus μ und σ²);
   sa Hypothesen, sb Ablehnungsbereich, sc Fehler 1. Art, sd Fehler 2. Art, sg Entscheidung, sh Fehler finden, si Entscheiden, sj Umkehraufgabe.
   Ohne Taschenrechner: exakte Brüche oder Werte aus einem Tabellenauszug in der Aufgabe (selbst berechnet, 4 Nachkommastellen, kein Tafelwerk).
   Anrede „Sie“ (Jgst. 12, Wunsch Luca 20.12.2026).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';

  /* ---------- Hilfen ---------- */
  function z(q) { return GW.q(GW.istQ(q) ? q : Q(q)); }
  function txt(q) { return GW.qText(q).replace(M, '-'); }
  function C(n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function fak(n) { return n <= 1 ? 1 : n * fak(n - 1); }
  function I(t) { return '<i>' + t + '</i>'; }
  var X = I('X'), P = I('P'), N_ = I('n'), K_ = I('k'), p_ = I('p');
  function PX(op, k) { return P + '(' + X + ' ' + op + ' ' + k + ')'; }
  function PZ(a, b) { return P + '(' + a + ' ≤ ' + X + ' ≤ ' + b + ')'; }
  function bk(n, k) { return '<span class="bko"><span class="bkp">(</span><span class="bkz"><span>' + n + '</span><span>' + k + '</span></span><span class="bkp">)</span></span>'; }   // Binomialkoeffizient
  function hoch(b, e) { return e === 1 ? b : b + '<sup>' + e + '</sup>'; }
  function pk(q) { return q.isInt() ? z(q) : '(' + z(q) + ')'; }   // Bruch als Basis einer Potenz
  function pH(ph) { return GW.zahl(Q(ph, 100)); }               // p in Hundertsteln → „0,25“
  function pr(ph) { return ph + ' %'; }
  /* Binomialverteilung als Gleitkomma (n ≤ 100), kumuliert auf 4 Stellen gerundet (ganzzahlig in Zehntausendsteln) */
  function pmf(n, p, k) { if (k < 0 || k > n) return 0; var l = Math.log(C(n, k)) + k * Math.log(p) + (n - k) * Math.log(1 - p); return Math.exp(l); }
  function cdf(n, p, k) { var s = 0; for (var i = 0; i <= Math.min(k, n); i++) s += pmf(n, p, i); return Math.min(1, s); }
  function F4(n, ph, k) { return Math.round(cdf(n, ph / 100, k) * 10000); }
  function d4(i) { var s = String(Math.abs(i)); while (s.length < 5) s = '0' + s; return (i < 0 ? M : '') + s.slice(0, -4) + ',' + s.slice(-4); }
  function q4(i) { return Q(i, 10000); }
  function t4(i) { return d4(i).replace(M, '-'); }
  /* Tabellenauszug P(X ≤ k) */
  function tabelle(n, ph, ks) {
    return '<div class="wtw vfw"><table class="wt bt"><caption>' + N_ + ' = ' + n + ', ' + p_ + ' = ' + pH(ph) + '</caption><tr><th>' + K_ + '</th><th>' + PX('≤', K_) + '</th></tr>' +
      ks.map(function (k) { return '<tr><td>' + k + '</td><td>' + d4(F4(n, ph, k)) + '</td></tr>'; }).join('') + '</table></div>';
  }
  function bereich(a, b) { var o = []; for (var k = Math.max(0, a); k <= b; k++) o.push(k); return o; }
  function nah(x, y) { return Math.abs(x - y) < 0.0004; }   // Rundung könnte kippen → solche Fälle meiden
  /* Verteilung als Tabelle (Werte x, Wahrscheinlichkeiten z/d; luecke = Index mit „?“) */
  function vtab(xs, zs, d, luecke) {
    return '<div class="wtw vfw"><table class="wt"><tr><th>' + I('x') + '</th>' + xs.map(function (x) { return '<td>' + GW.zahl(Q(x)) + '</td>'; }).join('') + '</tr><tr><th>' + PX('=', I('x')) + '</th>' +
      zs.map(function (zz, i) { return i === luecke ? '<td class="lk">?</td>' : '<td>' + z(Q(zz, d)) + '</td>'; }).join('') + '</tr></table></div>';
  }
  function genVert(r, m, ds) {
    for (;;) {
      var d = r.pick(ds), zs = [], rest = d;
      for (var i = 0; i < m - 1; i++) { var hi = rest - (m - 1 - i); if (hi < 1) break; var v = r.int(1, Math.max(1, Math.min(hi, Math.ceil(d / 2)))); zs.push(v); rest -= v; }
      if (zs.length !== m - 1 || rest < 1) continue;
      zs.push(rest); zs = r.shuffle(zs);
      var xs = [], pool = r.shuffle(bereich(-4, 10));
      for (var j = 0; j < m; j++) xs.push(pool[j]);
      xs.sort(function (a, b) { return a - b; });
      return { xs: xs, zs: zs, d: d };
    }
  }
  function erw(v) { return v.xs.reduce(function (s, x, i) { return s.add(Q(x * v.zs[i], v.d)); }, Q(0)); }
  function vari(v) { var mu = erw(v); return v.xs.reduce(function (s, x, i) { var a = Q(x).sub(mu); return s.add(a.mul(a).mul(Q(v.zs[i], v.d))); }, Q(0)); }
  GW.mehr = GW.mehr || {};
  var VAR = ['Erwartungswert und Varianz üben', '../m12/m12.3.2_Varianz-ueben.html', 'Mathe 12'], ROU = ['Roulette', '../m12/m12.3.1_Roulette.html', 'Mathe 12'], CAL = ['Chuck-a-Luck', '../m12/m12.3.1_Chuck-a-Luck.html', 'Mathe 12'];

  /* ===== ba – Erwartungswert (LB 2) =====  p = { xs, zs, d, l (Lücke) } */
  function ba(p) {
    var v = { xs: p.xs, zs: p.zs, d: p.d }, fehlt = Q(p.zs[p.l], p.d), E = erw(v);
    var ohne = p.xs.reduce(function (s, x, i) { return i === p.l ? s : s.add(Q(x * p.zs[i], p.d)); }, Q(0));
    var mittel = Q(p.xs.reduce(function (s, x) { return s + x; }, 0), p.xs.length);
    var felder = [{ id: 'a', art: 'zahl', vor: P + '(' + X + ' = ' + GW.zahl(Q(p.xs[p.l])) + ') =' }, { id: 'b', art: 'zahl', vor: 'E(' + X + ') =' }];
    var tipp = 'Alle Wahrscheinlichkeiten zusammen ergeben 1. Dann E(' + X + ') = Summe aller ' + I('x') + ' · ' + PX('=', I('x')) + '.';
    return {
      frage: 'Die Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsgröße ' + X + '. Ergänzen Sie die fehlende Wahrscheinlichkeit und berechnen Sie den Erwartungswert.', term: '',
      bild: vtab(p.xs, p.zs, p.d, p.l), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var ra = GW.pruefZahl(w.a, fehlt), rb = GW.pruefZahl(w.b, E);
        if (ra.ungueltig) return ra; if (rb.ungueltig) return rb;
        if (!ra.ok) return { ok: false, falsch: ['a'], tipp: 'Die fehlende Wahrscheinlichkeit stimmt nicht: Alle Wahrscheinlichkeiten zusammen müssen 1 ergeben.' };
        if (rb.ok) return { ok: true };
        if (rb.z.q.eq(ohne)) return { ok: false, falsch: ['b'], tipp: 'Beim Erwartungswert fehlt der Summand mit der ergänzten Wahrscheinlichkeit.' };
        if (rb.z.q.eq(mittel)) return { ok: false, falsch: ['b'], tipp: 'Das ist der Mittelwert der Werte. Die Werte sind nicht gleich wahrscheinlich: jeden Wert mit seiner Wahrscheinlichkeit multiplizieren.' };
        return { ok: false, falsch: ['b'], tipp: tipp };
      },
      loesung: P + '(' + X + ' = ' + GW.zahl(Q(p.xs[p.l])) + ') = ' + z(fehlt) + ', E(' + X + ') = ' + z(E),
      weg: [P + '(' + X + ' = ' + GW.zahl(Q(p.xs[p.l])) + ') = 1 ' + M + ' ' + p.zs.filter(function (_, i) { return i !== p.l; }).map(function (zz) { return z(Q(zz, p.d)); }).join(' ' + M + ' ') + ' = ' + z(fehlt),
        'E(' + X + ') = ' + p.xs.map(function (x, i) { return (x < 0 ? '(' + GW.zahl(Q(x)) + ')' : x) + ' · ' + z(Q(p.zs[i], p.d)); }).join(' + ') + ' = ' + z(E)],
      muster: { a: txt(fehlt), b: txt(E) }, sig: 'ba|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ba', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Fehlende Wahrscheinlichkeit nicht über die Summe 1 bestimmt', 'Mittelwert der Werte statt Erwartungswert', 'Einen Summanden vergessen'],
    nr: 213, titel: 'Erwartungswert einer Zufallsgröße', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: ba,
    gen: function (r) { var v = genVert(r, r.pick([3, 4]), [4, 5, 6, 8, 10, 12]); v.l = r.int(0, v.xs.length - 1); return ba(v); } });
  GW.mehr.ba = [VAR, ROU, CAL];

  /* ===== bb – Varianz und Standardabweichung (LB 2) =====  p = { xs, zs, d } */
  function bb(p) {
    var v = { xs: p.xs, zs: p.zs, d: p.d }, E = erw(v), V = vari(v), sig = GW.Wsqrt(V);
    var ex2 = p.xs.reduce(function (s, x, i) { return s.add(Q(x * x * p.zs[i], p.d)); }, Q(0));
    var felder = [{ id: 'a', art: 'zahl', vor: 'Var(' + X + ') =' }, { id: 'b', art: 'wurzel', vor: 'σ =' }];
    var tipp = 'Erst μ = E(' + X + ') bestimmen. Var(' + X + ') = Summe aller (' + I('x') + ' ' + M + ' μ)² · ' + PX('=', I('x')) + ', dann σ = √Var(' + X + ').';
    return {
      frage: 'Berechnen Sie Varianz und Standardabweichung der Zufallsgröße ' + X + ' (exakt, Wurzeln stehen lassen).', term: '',
      bild: vtab(p.xs, p.zs, p.d, -1), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var ra = GW.pruefZahl(w.a, V); if (ra.ungueltig) return ra;
        var rb = GW.pruefWurzel(w.b, sig); if (rb.ungueltig) return rb;
        if (!ra.ok) {
          if (ra.z.q.eq(ex2)) return { ok: false, falsch: ['a'], tipp: 'Das ist E(' + X + '²). Für die Varianz noch μ² abziehen – oder mit (' + I('x') + ' ' + M + ' μ)² rechnen.' };
          return { ok: false, falsch: ['a'], tipp: tipp };
        }
        if (rb.ok) return { ok: true };
        if (rb.w.eq(GW.W(V))) return { ok: false, falsch: ['b'], tipp: 'Das ist die Varianz. Die Standardabweichung ist ihre Wurzel.' };
        return { ok: false, falsch: ['b'], tipp: 'σ = √Var(' + X + ') – Wurzel exakt angeben und vereinfachen.' };
      },
      loesung: 'Var(' + X + ') = ' + z(V) + ', σ = ' + GW.wH(sig),
      weg: ['μ = E(' + X + ') = ' + z(E),
        'Var(' + X + ') = ' + p.xs.map(function (x, i) { var a = Q(x).sub(E); return '(' + GW.zahl(Q(x)) + ' ' + M + ' ' + (E.cmp(Q(0)) < 0 ? '(' + z(E) + ')' : z(E)) + ')² · ' + z(Q(p.zs[i], p.d)); }).join(' + ') + ' = ' + z(V),
        'σ = ' + GW.wurzel(z(V)) + ' = ' + GW.wH(sig)],
      muster: { a: txt(V), b: GW.wText(sig) }, stoer: { a: txt(V), b: txt(V.add(Q(1))) }, sig: 'bb|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bb', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['E(X²) statt Varianz', 'Varianz als Standardabweichung angegeben', 'Abweichungen nicht quadriert'],
    nr: 214, titel: 'Varianz und Standardabweichung', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bb,
    gen: function (r) { for (;;) { var v = genVert(r, r.pick([2, 3, 3]), [2, 4, 5, 10]); var V = vari(v); if (V.d <= 25 && V.n <= 150 && !V.isZero() && v.xs[v.xs.length - 1] - v.xs[0] <= 8) return bb(v); } } });
  GW.mehr.bb = [VAR];

  /* ===== bc – Anzahlen und Binomialkoeffizient (LB 2) =====  p = { v: 'ausw'|'reihe'|'pin'|'podest', n, k } */
  function bcSoll(p) { return p.v === 'ausw' ? C(p.n, p.k) : p.v === 'reihe' ? fak(p.n) : p.v === 'pin' ? Math.pow(p.n, p.k) : p.n * (p.n - 1) * (p.n - 2); }
  function bc(p) {
    var soll = bcSoll(p), frage, weg, fallen = [];
    if (p.v === 'ausw') {
      frage = 'Aus ' + p.n + ' Schülerinnen und Schülern sollen ' + p.k + ' für ein Team ausgewählt werden. Die Reihenfolge spielt keine Rolle. Wie viele Möglichkeiten gibt es?';
      weg = ['Ziehen ohne Zurücklegen, ohne Reihenfolge: ' + bk(p.n, p.k), bk(p.n, p.k) + ' = ' + GW.frac(bereich(p.n - p.k + 1, p.n).reverse().join(' · '), bereich(1, p.k).reverse().join(' · ')) + ' = ' + soll];
      fallen.push([soll * fak(p.k), 'So zählen Sie jede Auswahl in jeder Reihenfolge. Die Reihenfolge spielt keine Rolle: noch durch ' + p.k + '! = ' + fak(p.k) + ' teilen – kurz ' + bk(p.n, p.k) + '.']);
    } else if (p.v === 'reihe') {
      frage = p.n + ' Personen stellen sich für ein Foto in einer Reihe auf. Wie viele verschiedene Reihenfolgen gibt es?';
      weg = ['Für den ersten Platz ' + p.n + ' Möglichkeiten, für den zweiten ' + (p.n - 1) + ', …', p.n + '! = ' + bereich(1, p.n).reverse().join(' · ') + ' = ' + soll];
      fallen.push([p.n * p.n, 'Jede Person steht nur einmal in der Reihe: Für den zweiten Platz bleiben nur noch ' + (p.n - 1) + ' Personen.']);
    } else if (p.v === 'pin') {
      frage = 'Ein Zahlenschloss hat ' + p.k + ' Rädchen mit je den Ziffern 0 bis ' + (p.n - 1) + '. Wie viele verschiedene Zahlencodes gibt es?';
      weg = ['Jedes Rädchen hat ' + p.n + ' Möglichkeiten, Ziffern dürfen sich wiederholen (Ziehen mit Zurücklegen).', hoch(p.n, p.k) + ' = ' + soll];
      fallen.push([Math.pow(p.k, p.n), 'Basis und Hochzahl vertauscht: ' + p.k + ' Rädchen mit je ' + p.n + ' Möglichkeiten ergeben ' + hoch(p.n, p.k) + '.']);
      fallen.push([p.n * p.k, 'Die Möglichkeiten der Rädchen werden multipliziert, nicht addiert oder mit der Anzahl malgenommen.']);
    } else {
      frage = 'Bei einem Lauf mit ' + p.n + ' Teilnehmenden werden Gold, Silber und Bronze vergeben. Wie viele Möglichkeiten gibt es für die Siegerehrung?';
      weg = ['Ziehen ohne Zurücklegen mit Reihenfolge: ' + p.n + ' · ' + (p.n - 1) + ' · ' + (p.n - 2), '= ' + soll];
      fallen.push([C(p.n, 3), 'Hier zählt die Reihenfolge (Gold ist nicht Bronze): nicht durch 3! teilen.']);
      fallen.push([p.n * p.n * p.n, 'Wer Gold hat, kann nicht auch Silber bekommen: ohne Zurücklegen.']);
    }
    var tipp = 'Urnenmodell klären: mit oder ohne Zurücklegen? Spielt die Reihenfolge eine Rolle?';
    return {
      frage: frage, term: '', felder: [{ id: 'a', art: 'zahl', vor: 'Anzahl:' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(soll)); if (r.ok || r.ungueltig) return r;
        var f = fallen.filter(function (x) { return r.z.q.eq(Q(x[0])); })[0];
        return { ok: false, tipp: f ? f[1] : tipp };
      },
      loesung: String(soll), weg: weg, muster: { a: String(soll) }, sig: 'bc|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bc', op: 'berechnen', afb: 'I', k: ['K3', 'K5'], fehler: ['Reihenfolge beachtet, obwohl sie keine Rolle spielt', 'Mit statt ohne Zurücklegen gezählt', 'Basis und Hochzahl vertauscht'],
    nr: 215, titel: 'Anzahlen und Binomialkoeffizient', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bc,
    gen: function (r) {
      var v = r.pick(['ausw', 'ausw', 'reihe', 'pin', 'podest']);
      if (v === 'ausw') { for (;;) { var n = r.int(5, 12), k = r.int(2, 4); if (C(n, k) <= 500 && k < n - 1) return bc({ v: v, n: n, k: k }); } }
      if (v === 'reihe') return bc({ v: v, n: r.int(3, 6) });
      if (v === 'pin') return bc({ v: v, n: r.pick([4, 5, 6, 10]), k: r.pick([3, 4]) });
      return bc({ v: v, n: r.int(5, 10) });
    } });

  /* ===== bg – Ziehen ohne Zurücklegen (LB 2) =====  p = { r, b, m, j } */
  function bg(p) {
    var n = p.r + p.b, soll = Q(C(p.r, p.j) * C(p.b, p.m - p.j), C(n, p.m));
    var mit = Q(C(p.m, p.j)).mul(Q(p.r, n).pow(p.j)).mul(Q(p.b, n).pow(p.m - p.j));
    var tipp = 'Laplace: günstige durch mögliche Auswahlen. Möglich: ' + bk(n, p.m) + '. Günstig: ' + p.j + ' von ' + p.r + ' roten und ' + (p.m - p.j) + ' von ' + p.b + ' blauen.';
    var ein = p.j === 1 ? 'genau eine rote Kugel' : 'genau ' + p.j + ' rote Kugeln';
    return {
      frage: 'In einer Urne liegen ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Es werden ' + p.m + ' Kugeln auf einmal (ohne Zurücklegen) gezogen. Berechnen Sie die Wahrscheinlichkeit, dass ' + ein + ' dabei ' + (p.j === 1 ? 'ist' : 'sind') + '.', term: '',
      felder: [{ id: 'a', art: 'zahl', vor: 'P =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        if (r.z.q.eq(mit)) return { ok: false, tipp: 'So wäre es <b>mit</b> Zurücklegen (Binomialverteilung). Hier fehlen gezogene Kugeln danach in der Urne. ' + tipp };
        if (r.z.q.eq(Q(C(p.r, p.j), C(n, p.m))) || r.z.q.eq(Q(C(p.b, p.m - p.j), C(n, p.m)))) return { ok: false, tipp: 'Im Zähler fehlt ein Faktor: Auswahl der roten <b>und</b> der blauen Kugeln multiplizieren.' };
        return { ok: false, tipp: tipp };
      },
      loesung: 'P = ' + z(soll),
      weg: ['P = ' + GW.frac(bk(p.r, p.j) + ' · ' + bk(p.b, p.m - p.j), bk(n, p.m)), '= ' + GW.frac(C(p.r, p.j) + ' · ' + C(p.b, p.m - p.j), C(n, p.m)) + ' = ' + z(soll)],
      muster: { a: txt(soll) }, sig: 'bg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bg', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Wie mit Zurücklegen (binomial) gerechnet', 'Nur die roten Kugeln ausgewählt', 'Nenner ohne Binomialkoeffizient'],
    nr: 216, titel: 'Ziehen ohne Zurücklegen', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bg,
    gen: function (r) { for (;;) { var p = { r: r.int(3, 6), b: r.int(3, 7), m: r.pick([2, 3, 3]) }; p.j = r.int(1, p.m - (p.m === 3 ? 1 : 0)); if (p.j <= p.r && p.m - p.j <= p.b) return bg(p); } } });

  /* ===== bh – Bernoulli-Formel (LB 2) =====  p = { n, z, d (p = z/d), k } */
  function bh(p) {
    var q = Q(p.z, p.d), qq = Q(1).sub(q), soll = Q(C(p.n, p.k)).mul(q.pow(p.k)).mul(qq.pow(p.n - p.k));
    var ohne = q.pow(p.k).mul(qq.pow(p.n - p.k)), tausch = Q(C(p.n, p.k)).mul(qq.pow(p.k)).mul(q.pow(p.n - p.k));
    var tipp = 'Bernoulli-Formel: ' + PX('=', K_) + ' = ' + bk(N_, K_) + ' · ' + hoch(p_, K_) + ' · ' + hoch('(1 ' + M + ' ' + p_ + ')', N_ + ' ' + M + ' ' + K_) + '.';
    return {
      frage: 'Die Zufallsgröße ' + X + ' ist binomialverteilt mit ' + N_ + ' = ' + p.n + ' und ' + p_ + ' = ' + z(q) + '. Berechnen Sie ' + PX('=', p.k) + ' exakt.', term: '',
      felder: [{ id: 'a', art: 'zahl', vor: PX('=', p.k) + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        if (r.z.q.eq(ohne)) return { ok: false, tipp: 'Das ist die Wahrscheinlichkeit für <b>einen</b> Pfad. Es gibt ' + bk(p.n, p.k) + ' = ' + C(p.n, p.k) + ' solche Pfade.' };
        if (!soll.eq(tausch) && r.z.q.eq(tausch)) return { ok: false, tipp: p_ + ' gehört zu den ' + p.k + ' Treffern, 1 ' + M + ' ' + p_ + ' zu den ' + (p.n - p.k) + ' Nieten.' };
        return { ok: false, tipp: tipp };
      },
      loesung: PX('=', p.k) + ' = ' + z(soll),
      weg: [PX('=', p.k) + ' = ' + bk(p.n, p.k) + ' · ' + hoch(pk(q), p.k) + ' · ' + hoch(pk(qq), p.n - p.k), '= ' + C(p.n, p.k) + ' · ' + z(q.pow(p.k)) + ' · ' + z(qq.pow(p.n - p.k)) + ' = ' + z(soll)],
      muster: { a: txt(soll) }, sig: 'bh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bh', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Binomialkoeffizient vergessen', 'p und 1 − p vertauscht', 'Hochzahlen vertauscht'],
    nr: 217, titel: 'Bernoulli-Formel', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bh,
    gen: function (r) {
      var pp = r.pick([[1, 2, 6], [1, 3, 5], [2, 3, 5], [1, 4, 4], [3, 4, 4], [1, 5, 4], [1, 6, 3], [2, 5, 3], [3, 10, 3]]);
      var n = r.int(3, pp[2]); return bh({ n: n, z: pp[0], d: pp[1], k: r.int(1, n - 1) });
    } });

  /* ===== bi – mindestens, höchstens, zwischen mit Tabellenauszug (LB 2) =====  p = { n, ph, v: 'ge'|'gt'|'lt'|'zw', a, b } */
  var BI_N = [20, 25, 30, 40, 50, 100], BI_P = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80];
  function biSoll(p) {
    var f = function (k) { return F4(p.n, p.ph, k); };
    return p.v === 'ge' ? 10000 - f(p.a - 1) : p.v === 'gt' ? 10000 - f(p.a) : p.v === 'lt' ? f(p.a - 1) : f(p.b) - f(p.a - 1);
  }
  function bi(p) {
    var f = function (k) { return F4(p.n, p.ph, k); }, soll = biSoll(p), ks = bereich(p.k0, p.k0 + 7), gefragt, weg, fallen;
    if (p.v === 'ge') { gefragt = PX('≥', p.a); weg = [gefragt + ' = 1 ' + M + ' ' + PX('≤', p.a - 1), '= 1 ' + M + ' ' + d4(f(p.a - 1)) + ' = ' + d4(soll)]; fallen = [[10000 - f(p.a), 'Das Gegenereignis von ' + I('X') + ' ≥ ' + p.a + ' ist ' + I('X') + ' ≤ ' + (p.a - 1) + ' (nicht ≤ ' + p.a + ').'], [f(p.a - 1), 'Das ist die Gegenwahrscheinlichkeit. Noch von 1 abziehen.']]; }
    else if (p.v === 'gt') { gefragt = PX('>', p.a); weg = [gefragt + ' = 1 ' + M + ' ' + PX('≤', p.a), '= 1 ' + M + ' ' + d4(f(p.a)) + ' = ' + d4(soll)]; fallen = [[10000 - f(p.a - 1), I('X') + ' &gt; ' + p.a + ' heißt ' + I('X') + ' ≥ ' + (p.a + 1) + '. Gegenereignis: ' + I('X') + ' ≤ ' + p.a + '.'], [f(p.a), 'Das ist die Gegenwahrscheinlichkeit. Noch von 1 abziehen.']]; }
    else if (p.v === 'lt') { gefragt = PX('<', p.a); weg = [gefragt + ' = ' + PX('≤', p.a - 1) + ' = ' + d4(soll)]; fallen = [[f(p.a), I('X') + ' &lt; ' + p.a + ' heißt ' + I('X') + ' ≤ ' + (p.a - 1) + '.']]; }
    else { gefragt = PZ(p.a, p.b); weg = [gefragt + ' = ' + PX('≤', p.b) + ' ' + M + ' ' + PX('≤', p.a - 1), '= ' + d4(f(p.b)) + ' ' + M + ' ' + d4(f(p.a - 1)) + ' = ' + d4(soll)]; fallen = [[f(p.b) - f(p.a), 'So fehlt ' + PX('=', p.a) + '. Abziehen: ' + PX('≤', p.a - 1) + '.'], [f(p.b - 1) - f(p.a - 1), 'So fehlt ' + PX('=', p.b) + '. Oben ' + PX('≤', p.b) + ' nehmen.']]; }
    var tipp = 'Nur ' + PX('≤', K_) + ' steht in der Tabelle: „mindestens“ über das Gegenereignis, „zwischen“ als Differenz zweier Tabellenwerte.';
    return {
      frage: 'Die Zufallsgröße ' + X + ' ist binomialverteilt mit ' + N_ + ' = ' + p.n + ' und ' + p_ + ' = ' + pH(p.ph) + '. Bestimmen Sie ' + gefragt + ' mit dem Tabellenauszug.', term: '',
      bild: tabelle(p.n, p.ph, ks), felder: [{ id: 'a', art: 'zahl', vor: gefragt + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, q4(soll)); if (r.ok || r.ungueltig) return r;
        var fz = fallen.filter(function (x) { return x[0] !== soll && r.z.q.eq(q4(x[0])); })[0];
        return { ok: false, tipp: fz ? fz[1] : tipp };
      },
      loesung: gefragt + ' = ' + d4(soll), weg: weg, muster: { a: t4(soll) }, sig: 'bi|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bi', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], fehler: ['Gegenereignis von „mindestens k“ als „höchstens k“ gebildet', '„weniger als k“ als „höchstens k“ gelesen', 'Bei „zwischen“ die untere Grenze falsch abgezogen'],
    nr: 218, titel: 'Mindestens, höchstens, zwischen', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bi,
    gen: function (r) {
      for (;;) {
        var n = r.pick(BI_N), ph = r.pick(BI_P), mu = Math.round(n * ph / 100), k0 = Math.max(0, mu - 4);
        if (k0 + 7 > n) continue;
        var v = r.pick(['ge', 'ge', 'gt', 'lt', 'zw', 'zw']), p = { n: n, ph: ph, v: v, k0: k0 };
        if (v === 'zw') { p.a = r.int(k0 + 1, k0 + 4); p.b = r.int(p.a + 1, k0 + 7); }
        else if (v === 'gt') p.a = r.int(k0 + 1, k0 + 6);
        else p.a = r.int(k0 + 1, k0 + 7);
        var s = biSoll(p); if (s <= 0 || s >= 10000) continue;
        if (F4(n, ph, k0) < 3 || F4(n, ph, k0 + 7) > 9997) continue;   // Tabelle nicht nur 0,0000 bzw. 1,0000
        return bi(p);
      }
    } });

  /* ===== bj – μ und σ der Binomialverteilung (LB 2) =====  p = { n, z, d } */
  function bj(p) {
    var q = Q(p.z, p.d), mu = Q(p.n).mul(q), V = mu.mul(Q(1).sub(q)), sig = GW.Wsqrt(V);
    var felder = [{ id: 'a', art: 'zahl', vor: 'μ =' }, { id: 'b', art: 'wurzel', vor: 'σ =' }];
    var tipp = 'μ = ' + N_ + ' · ' + p_ + ' und σ = √(' + N_ + ' · ' + p_ + ' · (1 ' + M + ' ' + p_ + ')).';
    return {
      frage: 'Die Zufallsgröße ' + X + ' ist binomialverteilt mit ' + N_ + ' = ' + p.n + ' und ' + p_ + ' = ' + z(q) + '. Berechnen Sie Erwartungswert und Standardabweichung (exakt).', term: '',
      felder: felder, tipp: tipp,
      pruefe: function (w) {
        var ra = GW.pruefZahl(w.a, mu); if (ra.ungueltig) return ra;
        var rb = GW.pruefWurzel(w.b, sig); if (rb.ungueltig) return rb;
        if (!ra.ok) return { ok: false, falsch: ['a'], tipp: 'μ = ' + N_ + ' · ' + p_ + ' = ' + p.n + ' · ' + z(q) + '.' };
        if (rb.ok) return { ok: true };
        if (rb.w.eq(GW.W(V))) return { ok: false, falsch: ['b'], tipp: 'Das ist die Varianz ' + N_ + p_ + '(1 ' + M + ' ' + p_ + '). σ ist ihre Wurzel.' };
        if (rb.w.eq(GW.Wsqrt(mu))) return { ok: false, falsch: ['b'], tipp: 'Unter der Wurzel fehlt der Faktor (1 ' + M + ' ' + p_ + ').' };
        return { ok: false, falsch: ['b'], tipp: tipp };
      },
      loesung: 'μ = ' + z(mu) + ', σ = ' + GW.wH(sig),
      weg: ['μ = ' + p.n + ' · ' + z(q) + ' = ' + z(mu), 'σ = √(' + p.n + ' · ' + z(q) + ' · ' + z(Q(1).sub(q)) + ') = ' + GW.wurzel(z(V)) + ' = ' + GW.wH(sig)],
      muster: { a: txt(mu), b: GW.wText(sig) }, stoer: { a: txt(mu), b: txt(V) + (V.eq(Q(1)) ? '+1' : '') }, sig: 'bj|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bj', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Varianz statt Standardabweichung', 'Faktor (1 − p) vergessen', 'μ = n + p'],
    nr: 219, titel: 'Erwartungswert und Standardabweichung der Binomialverteilung', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bj,
    gen: function (r) {
      if (r.chance(0.6)) { var c = r.pick([[48, 1, 4], [192, 1, 4], [16, 1, 2], [36, 1, 2], [100, 1, 2], [64, 1, 2], [25, 1, 5], [100, 1, 5], [18, 1, 3], [72, 1, 3], [100, 1, 10], [50, 1, 2], [75, 1, 5]]); return bj({ n: c[0], z: c[1], d: c[2] }); }
      var d = r.pick([2, 3, 4, 5, 10]), zz = r.int(1, d - 1); if (GW.ggt(zz, d) !== 1) zz = 1;
      return bj({ n: d * r.int(2, 12), z: zz, d: d });
    } });

  /* ===== bl – Histogramm zuordnen (LB 2) =====  p = { n, ph, ks: [[n, ph] × 4] (0 = richtig), mix } */
  function svgHist(n, ph, ymax, label) {
    var W = 230, H = 150, L = 26, R = 8, T = 10, B = 24, kmax = 20, bw = (W - L - R) / (kmax + 1), g = '';
    function yp(v) { return T + (H - T - B) * (1 - v / ymax); }
    for (var y = 0.1; y < ymax + 1e-9; y += 0.1) g += '<line class="gl" x1="' + L + '" y1="' + yp(y).toFixed(1) + '" x2="' + (W - R) + '" y2="' + yp(y).toFixed(1) + '"/><text class="ht" x="' + (L - 3) + '" y="' + (yp(y) + 4).toFixed(1) + '" text-anchor="end">' + GW.zahl(Q(Math.round(y * 10), 10)) + '</text>';
    for (var k = 0; k <= n; k++) {
      var v = pmf(n, ph / 100, k); if (v < 0.0005) continue;
      g += '<rect class="hs" data-k="' + k + '" data-p="' + v.toFixed(5) + '" x="' + (L + k * bw + 0.5).toFixed(1) + '" y="' + yp(v).toFixed(1) + '" width="' + (bw - 1).toFixed(1) + '" height="' + (yp(0) - yp(v)).toFixed(1) + '"/>';
    }
    g += '<line class="ax" x1="' + L + '" y1="' + yp(0) + '" x2="' + (W - R) + '" y2="' + yp(0) + '"/>';
    for (k = 0; k <= kmax; k += 5) g += '<text class="ht" x="' + (L + (k + 0.5) * bw).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + k + '</text>';
    return '<svg class="fg hist" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '">' + g + '</svg>';
  }
  function blMerk(n, ph) { var p = ph / 100; return { mu: n * p, s: Math.sqrt(n * p * (1 - p)) }; }
  function blVersch(a, b) { var A = blMerk(a[0], a[1]), B = blMerk(b[0], b[1]); return Math.abs(A.mu - B.mu) >= 1.5 || Math.max(A.s, B.s) / Math.min(A.s, B.s) >= 1.4; }
  function bl(p) {
    var r = GW.rng(p.mix), ord = r.shuffle([0, 1, 2, 3]), ymax = 0;
    p.ks.forEach(function (c) { for (var k = 0; k <= c[0]; k++) ymax = Math.max(ymax, pmf(c[0], c[1] / 100, k)); });
    ymax = Math.ceil(ymax * 10 + 0.2) / 10;
    var karten = ord.map(function (j, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + svgHist(p.ks[j][0], p.ks[j][1], ymax, 'Histogramm ' + GW.buchst(i)) + '</div>'; }).join('');
    var richtig = GW.buchst(ord.indexOf(0)), m = blMerk(p.n, p.ph);
    var felder = [GW.wahl('a', 'Passendes Histogramm:', ord.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), { klein: true, beamer: false })];
    var tipp = 'Die höchsten Säulen liegen beim Erwartungswert μ = ' + N_ + ' · ' + p_ + '. Je größer σ, desto breiter und flacher das Histogramm.';
    return {
      frage: 'Welches Histogramm gehört zur Binomialverteilung mit ' + N_ + ' = ' + p.n + ' und ' + p_ + ' = ' + pH(p.ph) + '? Wählen Sie aus.', term: '',
      bild: '<div class="zuord"><div class="zr bk">' + karten + '</div></div>', felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function () { return tipp; }); },
      loesung: 'Histogramm ' + richtig,
      weg: ['μ = ' + p.n + ' · ' + pH(p.ph) + ' = ' + GW.zahl(Q(p.n * p.ph, 100)) + ': dort liegen die höchsten Säulen.', 'σ = √(' + p.n + ' · ' + pH(p.ph) + ' · ' + pH(100 - p.ph) + ') ≈ ' + GW.zahl(Q(Math.round(m.s * 10), 10)) + ': die Breite passt nur bei Histogramm ' + richtig + '.'],
      muster: { a: richtig }, sig: 'bl|' + JSON.stringify(p.ks), daten: p
    };
  }
  GW.typ({ id: 'bl', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['p und 1 − p verwechselt (gespiegeltes Histogramm)', 'Nur auf die Lage, nicht auf die Breite geachtet', 'Größeres n mit schmalerem Histogramm verwechselt'],
    nr: 220, titel: 'Histogramm zuordnen', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bl,
    gen: function (r) {
      for (;;) {
        var n = r.pick([8, 10, 12, 15, 16, 20]), ph = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), haupt = [n, ph], ks = [haupt];
        var kand = r.shuffle([[n, 100 - ph], [n, Math.min(90, ph + 20)], [n, Math.max(10, ph - 20)], [Math.min(20, 2 * n), ph], [Math.max(5, Math.round(n / 2)), ph], [20 - (n === 20 ? 10 : 0), 50]]);
        kand.forEach(function (c) { if (ks.length < 4 && ks.every(function (x) { return blVersch(x, c); })) ks.push(c); });
        if (ks.length === 4) return bl({ n: n, ph: ph, ks: ks, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== bm – Fehler finden: Binomialverteilung (LB 2) =====  p = { v: 'koeff'|'gegen'|'sigma', … } */
  var ARTEN_B = [{ w: 'koeff', h: 'Binomialkoeffizient vergessen' }, { w: 'gegen', h: 'Gegenereignis falsch gebildet' }, { w: 'sigma', h: 'Wurzel bei der Standardabweichung vergessen' }, { w: 'mu', h: 'Erwartungswert falsch berechnet' }];
  function bmZ(p, err) {
    if (p.v === 'koeff') {
      var q = Q(p.z, p.d), qq = Q(1).sub(q), pf = q.pow(p.k).mul(qq.pow(p.n - p.k));
      return [X + ' ist binomialverteilt mit ' + N_ + ' = ' + p.n + ', ' + p_ + ' = ' + z(q),
        err ? PX('=', p.k) + ' = ' + hoch(pk(q), p.k) + ' · ' + hoch(pk(qq), p.n - p.k) : PX('=', p.k) + ' = ' + bk(p.n, p.k) + ' · ' + hoch(pk(q), p.k) + ' · ' + hoch(pk(qq), p.n - p.k),
        PX('=', p.k) + ' = ' + z(err ? pf : pf.mul(Q(C(p.n, p.k))))];
    }
    if (p.v === 'gegen') {
      var f1 = F4(p.n, p.ph, p.a - 1), f2 = F4(p.n, p.ph, p.a), g = err ? f2 : f1;
      return [PX('≥', p.a) + ' = 1 ' + M + ' ' + PX('≤', err ? p.a : p.a - 1), '= 1 ' + M + ' ' + d4(g), '= ' + d4(10000 - g)];
    }
    var mu = Q(p.n).mul(Q(p.z, p.d)), V = mu.mul(Q(1).sub(Q(p.z, p.d))), s = GW.Wsqrt(V);
    return ['μ = ' + p.n + ' · ' + z(Q(p.z, p.d)) + ' = ' + z(mu), 'Var(' + X + ') = ' + p.n + ' · ' + z(Q(p.z, p.d)) + ' · ' + z(Q(1).sub(Q(p.z, p.d))) + ' = ' + z(V), err ? 'σ = ' + z(V) : 'σ = ' + GW.wurzel(z(V)) + ' = ' + GW.wH(s)];
  }
  function bm(p) {
    var term = p.v === 'koeff' ? 'Gesucht: ' + PX('=', p.k) + ' für ' + N_ + ' = ' + p.n + ', ' + p_ + ' = ' + z(Q(p.z, p.d)) + '.'
      : p.v === 'gegen' ? X + ' ist binomialverteilt mit ' + N_ + ' = ' + p.n + ', ' + p_ + ' = ' + pH(p.ph) + '. Tabelle: ' + PX('≤', p.a - 1) + ' = ' + d4(F4(p.n, p.ph, p.a - 1)) + ', ' + PX('≤', p.a) + ' = ' + d4(F4(p.n, p.ph, p.a)) + '. Gesucht: ' + PX('≥', p.a) + '.'
      : 'Gesucht: Standardabweichung einer binomialverteilten Zufallsgröße mit ' + N_ + ' = ' + p.n + ', ' + p_ + ' = ' + z(Q(p.z, p.d)) + '.';
    var k = { koeff: 2, gegen: 1, sigma: 3 }[p.v];
    return GW.fehlerAufgabe({ term: term, schritte: bmZ(p, true), k: k, art: p.v, arten: ARTEN_B, richtig: bmZ(p, false), sig: 'bm|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'bm', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Binomialkoeffizient vergessen', 'P(X ≥ k) = 1 − P(X ≤ k)', 'σ = Varianz'],
    nr: 221, titel: 'Fehler finden: Binomialverteilung', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bm,
    gen: function (r) {
      var v = r.pick(['koeff', 'gegen', 'sigma']);
      if (v === 'koeff') { var pp = r.pick([[1, 2, 5], [1, 3, 4], [1, 4, 4], [2, 3, 4], [1, 5, 3]]), n = r.int(3, pp[2]); return bm({ v: v, n: n, z: pp[0], d: pp[1], k: r.int(1, n - 1) }); }
      if (v === 'gegen') { for (;;) { var nn = r.pick(BI_N), ph = r.pick(BI_P), a = Math.round(nn * ph / 100) + r.int(-2, 3); if (a >= 1 && a <= nn) { var f1 = F4(nn, ph, a - 1), f2 = F4(nn, ph, a); if (f1 > 20 && f2 < 9980 && f1 !== f2) return bm({ v: v, n: nn, ph: ph, a: a }); } } }
      var c = r.pick([[48, 1, 4], [16, 1, 2], [36, 1, 2], [100, 1, 2], [25, 1, 5], [18, 1, 3], [72, 1, 3], [100, 1, 10], [12, 1, 4], [40, 1, 5]]);
      return bm({ v: v, n: c[0], z: c[1], d: c[2] });
    } });

  /* ===== bn – Entscheiden und begründen: Binomialverteilung (LB 2) ===== */
  function bn(p) {
    var o = { sig: 'bn|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'ohne') {
      o.aussage = 'Zieht man aus einer Urne mit ' + p.r + ' roten und ' + p.b + ' blauen Kugeln dreimal <b>ohne</b> Zurücklegen, so ist die Anzahl der roten Kugeln binomialverteilt.'; o.wahr = false;
      o.R = 'Ohne Zurücklegen ändert sich die Wahrscheinlichkeit für rot von Zug zu Zug. Bei einer Bernoulli-Kette muss sie bei jedem Zug gleich bleiben.';
      o.G = 'Bei jedem Zug gibt es nur zwei Ergebnisse, rot oder blau – also ist es eine Bernoulli-Kette.';
      o.S = 'Man zieht nur dreimal, das ist zu wenig für eine Binomialverteilung.';
      o.warumS = 'Auf die Anzahl der Züge kommt es nicht an, sondern darauf, ob die Trefferwahrscheinlichkeit gleich bleibt.';
    } else if (p.t === 'symm') {
      o.aussage = 'Für ' + p_ + ' = 0,5 ist das Histogramm einer Binomialverteilung symmetrisch zu ' + I('k') + ' = ' + GW.frac(N_, 2) + '.'; o.wahr = true;
      o.R = 'Für ' + p_ + ' = 0,5 ist ' + PX('=', K_) + ' = ' + bk(N_, K_) + ' · 0,5<sup>' + N_ + '</sup> und ' + bk(N_, K_) + ' = ' + bk(N_, N_ + ' ' + M + ' ' + K_) + ': ' + K_ + ' und ' + N_ + ' ' + M + ' ' + K_ + ' sind gleich wahrscheinlich.';
      o.G = 'Die Binomialverteilung ist nie symmetrisch, weil ' + X + ' nicht negativ werden kann.';
      o.S = 'Der Erwartungswert ist ' + N_ + ' · 0,5 = ' + GW.frac(N_, 2) + '.';
      o.warumS = 'Das stimmt, aber ein Erwartungswert in der Mitte zeigt noch keine Symmetrie.';
    } else if (p.t === 'mu') {
      o.aussage = 'Ist ' + X + ' binomialverteilt mit ' + N_ + ' = ' + p.n + ' und ' + p_ + ' = ' + pH(p.ph) + ', so ist der Erwartungswert ein möglicher Wert von ' + X + '.'; o.wahr = false;
      o.R = 'μ = ' + p.n + ' · ' + pH(p.ph) + ' = ' + GW.zahl(Q(p.n * p.ph, 100)) + ' ist keine ganze Zahl, ' + X + ' kann aber nur 0, 1, …, ' + p.n + ' sein.';
      o.G = 'Der Erwartungswert ist der Wert, der am häufigsten vorkommt.';
      o.S = 'Der Erwartungswert ist ein Mittelwert auf lange Sicht.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass μ hier gar nicht als Wert vorkommen kann.';
    } else {
      o.aussage = 'Bei festem ' + p_ + ' wird das Histogramm einer Binomialverteilung mit größerem ' + N_ + ' breiter.'; o.wahr = true;
      o.R = 'σ = √(' + N_ + ' · ' + p_ + ' · (1 ' + M + ' ' + p_ + ')) wächst mit ' + N_ + ': Die Werte streuen stärker um μ.';
      o.G = 'Mit größerem ' + N_ + ' rücken die Säulen enger um den Erwartungswert, das Histogramm wird schmaler.';
      o.S = 'Der Erwartungswert μ = ' + N_ + ' · ' + p_ + ' wird mit größerem ' + N_ + ' größer.';
      o.warumS = 'Das stimmt, betrifft aber die Lage des Histogramms, nicht seine Breite.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'bn', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Ziehen ohne Zurücklegen als Bernoulli-Kette', 'Erwartungswert als häufigster oder möglicher Wert', 'Einfluss von n auf die Breite verwechselt'],
    nr: 222, titel: 'Entscheiden und begründen: Binomialverteilung', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bn,
    gen: function (r) {
      var t = r.pick(['ohne', 'ohne', 'symm', 'mu', 'mu', 'breit']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'ohne') { p.r = r.int(2, 6); p.b = r.int(2, 6); }
      if (t === 'mu') { for (;;) { p.n = r.pick([10, 12, 15, 20, 25, 30]); p.ph = r.pick([10, 15, 25, 30, 35, 45]); if ((p.n * p.ph) % 100 !== 0) break; } }
      return bn(p);
    } });

  /* ===== bo – Umkehraufgabe: n und p aus μ und σ² (LB 2) =====  p = { n, ph } */
  function bo(p) {
    var q = Q(p.ph, 100), mu = Q(p.n).mul(q), V = mu.mul(Q(1).sub(q)), qq = V.div(mu);
    var felder = [{ id: 'n', art: 'zahl', vor: N_ + ' =' }, { id: 'p', art: 'zahl', vor: p_ + ' =' }];
    var tipp = 'σ² = μ · (1 ' + M + ' ' + p_ + '): daraus 1 ' + M + ' ' + p_ + ', dann ' + N_ + ' = μ : ' + p_ + '.';
    return {
      frage: 'Eine binomialverteilte Zufallsgröße hat den Erwartungswert μ = ' + GW.zahl(mu) + ' und die Varianz σ² = ' + GW.zahl(V) + '. Bestimmen Sie ' + N_ + ' und ' + p_ + '.', term: '',
      felder: felder, tipp: tipp,
      pruefe: function (w) {
        var rn = GW.pruefZahl(w.n, Q(p.n)), rp = GW.pruefZahl(w.p, q);
        if (rn.ungueltig) return rn; if (rp.ungueltig) return rp;
        if (rn.ok && rp.ok) return { ok: true };
        if (rp.z.q.eq(qq) && !qq.eq(q)) return { ok: false, falsch: ['p'], tipp: 'σ² : μ = ' + GW.zahl(qq) + ' ist 1 ' + M + ' ' + p_ + ', nicht ' + p_ + '.' };
        if (rp.ok) return { ok: false, falsch: ['n'], tipp: N_ + ' = μ : ' + p_ + ' = ' + GW.zahl(mu) + ' : ' + GW.zahl(q) + '.' };
        return { ok: false, falsch: rn.ok ? ['p'] : ['n', 'p'], tipp: tipp };
      },
      loesung: N_ + ' = ' + p.n + ', ' + p_ + ' = ' + GW.zahl(q),
      weg: ['σ² = ' + N_ + p_ + '(1 ' + M + ' ' + p_ + ') = μ · (1 ' + M + ' ' + p_ + ') ⇒ 1 ' + M + ' ' + p_ + ' = ' + GW.zahl(V) + ' : ' + GW.zahl(mu) + ' = ' + GW.zahl(qq), p_ + ' = ' + GW.zahl(q) + ', ' + N_ + ' = μ : ' + p_ + ' = ' + GW.zahl(mu) + ' : ' + GW.zahl(q) + ' = ' + p.n],
      muster: { n: String(p.n), p: GW.zahl(q) }, sig: 'bo|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bo', op: 'bestimmen', afb: 'III', k: ['K2', 'K5'], fehler: ['1 − p mit p verwechselt', 'σ statt σ² eingesetzt', 'n = μ · p'],
    nr: 223, titel: 'Umkehraufgabe: n und p bestimmen', jg: 12, lb: '2', thema: 'Zufallsgrößen und Binomialverteilung', make: bo,
    gen: function (r) { for (;;) { var ph = r.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), n = r.pick([10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 80, 100]); var mu = Q(n * ph, 100), V = mu.mul(Q(100 - ph, 100)); if (mu.d <= 10 && (V.d === 1 || V.d === 2 || V.d === 4 || V.d === 5 || V.d === 10 || V.d === 20 || V.d === 25 || V.d === 50 || V.d === 100)) return bo({ n: n, ph: ph }); } } });

  /* ========== LB 3: Einseitiger Signifikanztest ========== */
  var SA = [
    { t: 'Ein Hersteller gibt an, dass höchstens 5 % seiner Akkus defekt sind. Ein Verbraucherverband vermutet, dass es mehr sind, und möchte das mit einer Stichprobe nachweisen.', ph: 5, s: 'r', w: 'der Anteil defekter Akkus' },
    { t: 'Eine Partei kam bisher auf 30 % der Stimmen. Sie möchte mit einer Umfrage zeigen, dass ihr Anteil gestiegen ist.', ph: 30, s: 'r', w: 'der Stimmenanteil der Partei' },
    { t: 'Ein Medikament heilt bisher 60 % der Erkrankten. Ein Hersteller möchte zeigen, dass sein neues Medikament häufiger heilt.', ph: 60, s: 'r', w: 'die Heilungsrate des neuen Medikaments' },
    { t: 'Eine Firma behauptet, mindestens 90 % ihrer Kundschaft seien zufrieden. Ein Konkurrent möchte zeigen, dass es weniger sind.', ph: 90, s: 'l', w: 'der Anteil zufriedener Kundinnen und Kunden' },
    { t: 'Eine Maschine produzierte bisher 20 % Ausschuss. Nach einer Reparatur möchte der Betrieb nachweisen, dass der Ausschuss gesunken ist.', ph: 20, s: 'l', w: 'der Ausschussanteil' },
    { t: 'Eine Spielerin vermutet, dass bei einem Würfel die Sechs seltener fällt als bei einem fairen Würfel, und möchte das nachweisen.', ph: 0, s: 'l', w: 'die Wahrscheinlichkeit für eine Sechs', q: [1, 6] },
    { t: 'Ein Spieler vermutet, dass eine Münze häufiger Kopf zeigt als Zahl, und möchte das nachweisen.', ph: 50, s: 'r', w: 'die Wahrscheinlichkeit für Kopf' },
    { t: 'Bisher meldeten sich 40 % der Schülerinnen und Schüler für das Sportfest an. Die SMV möchte zeigen, dass die neue Werbung die Anmeldungen erhöht hat.', ph: 40, s: 'r', w: 'der Anteil der Anmeldungen' }
  ];
  function saP0(c) { return c.q ? GW.frac(c.q[0], c.q[1]) : pH(c.ph); }
  function sa(p) {
    var c = SA[p.i], p0 = saP0(c), le = I('p') + ' ≤ ' + p0, ge = I('p') + ' ≥ ' + p0;
    var felder = [GW.wahl('h', 'Nullhypothese H<sub>0</sub>:', [{ w: 'le', h: le }, { w: 'ge', h: ge }], { klein: true }), GW.wahl('s', 'Art des Tests:', [{ w: 'r', h: 'rechtsseitig' }, { w: 'l', h: 'linksseitig' }], { klein: true })];
    var soll = { h: c.s === 'r' ? 'le' : 'ge', s: c.s };
    var tipp = 'Was man nachweisen will, kommt in die Gegenhypothese H<sub>1</sub>. Die Nullhypothese ist das Gegenteil (mit Gleichheitszeichen). Der Ablehnungsbereich liegt auf der Seite von H<sub>1</sub>.';
    return {
      frage: c.t + ' Es sei ' + I('p') + ' ' + c.w + '. Wählen Sie die Nullhypothese und die Art des Tests.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f) {
          if (f.indexOf('h') >= 0) return 'Das, was nachgewiesen werden soll, gehört in H<sub>1</sub>, nicht in H<sub>0</sub>: Ein Test kann nur H<sub>0</sub> ablehnen.';
          return 'Bei H<sub>0</sub>: ' + (soll.h === 'le' ? le : ge) + ' sprechen <b>' + (c.s === 'r' ? 'große' : 'kleine') + '</b> Trefferzahlen gegen H<sub>0</sub>: Der Ablehnungsbereich liegt ' + (c.s === 'r' ? 'rechts' : 'links') + '.';
        });
      },
      loesung: 'H<sub>0</sub>: ' + (soll.h === 'le' ? le : ge) + ', ' + (c.s === 'r' ? 'rechtsseitiger' : 'linksseitiger') + ' Test',
      weg: ['Nachweisen will man ' + I('p') + ' ' + (c.s === 'r' ? '&gt;' : '&lt;') + ' ' + p0 + ': das ist H<sub>1</sub>.', 'Also H<sub>0</sub>: ' + (soll.h === 'le' ? le : ge) + '. ' + (c.s === 'r' ? 'Große' : 'Kleine') + ' Trefferzahlen sprechen gegen H<sub>0</sub>: ' + (c.s === 'r' ? 'rechtsseitiger' : 'linksseitiger') + ' Test.'],
      muster: soll, sig: 'sa|' + p.i, daten: p
    };
  }
  GW.typ({ id: 'sa', op: 'aufstellen', afb: 'I', k: ['K3'], fehler: ['Die zu zeigende Vermutung als Nullhypothese gewählt', 'Rechts- und linksseitig verwechselt', 'Nullhypothese ohne Gleichheitszeichen'],
    nr: 224, titel: 'Hypothesen aufstellen', jg: 12, lb: '3', thema: 'Signifikanztest', make: sa,
    gen: function (r) { return sa({ i: r.int(0, SA.length - 1) }); } });

  /* Testsituation: n, ph (p₀ in %), s ('r' rechtsseitig, H₀: p ≤ p₀ | 'l' linksseitig, H₀: p ≥ p₀), al (α in %) */
  var ST_N = [20, 25, 30, 40, 50, 100], ST_P = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80];
  function grenze(n, ph, s, al) {   // k des Ablehnungsbereichs nach den gerundeten Tabellenwerten: rechts {k; …; n}, links {0; …; k}
    var a = al * 100, k;
    if (s === 'r') { for (k = 0; k <= n; k++) if (10000 - F4(n, ph, k - 1) <= a) return k; return null; }
    for (k = n; k >= 0; k--) if (F4(n, ph, k) <= a) return k; return null;
  }
  function stabil(n, ph, s, al, k) {   // exakte Werte nicht zu nah an α (Rundung auf 4 Stellen soll nichts kippen)
    var a = al / 100, p = ph / 100;
    if (s === 'r') return !nah(1 - cdf(n, p, k - 1), a) && !nah(1 - cdf(n, p, k - 2), a);
    return !nah(cdf(n, p, k), a) && !nah(cdf(n, p, k + 1), a);
  }
  function H0(s, ph) { return 'H<sub>0</sub>: ' + I('p') + ' ' + (s === 'r' ? '≤' : '≥') + ' ' + pH(ph); }
  function AB(s, k, n) { return s === 'r' ? '{' + k + '; …; ' + n + '}' : '{0; …; ' + k + '}'; }
  function genTest(r, als) {
    for (;;) {
      var n = r.pick(ST_N), ph = r.pick(ST_P), s = r.pick(['r', 'l']), al = r.pick(als || [5, 10]), k = grenze(n, ph, s, al);
      if (k === null || k < 2 || k > n - 2 || !stabil(n, ph, s, al, k)) continue;
      return { n: n, ph: ph, s: s, al: al, k: k };
    }
  }
  function satzTest(p) { return 'Bei einem ' + (p.s === 'r' ? 'rechtsseitigen' : 'linksseitigen') + ' Test mit ' + H0(p.s, p.ph) + ' wird eine Stichprobe vom Umfang ' + N_ + ' = ' + p.n + ' untersucht.'; }

  /* ===== sb – Ablehnungsbereich bestimmen (LB 3) ===== */
  function sb(p) {
    var k = p.k, ks = p.s === 'r' ? bereich(k - 4, k + 1) : bereich(k - 2, k + 3), f = function (i) { return F4(p.n, p.ph, i); };
    var vor = K_ + ' =';
    var tipp = p.s === 'r' ? 'Kleinstes ' + K_ + ' mit ' + PX('≥', K_) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + ', also 1 ' + M + ' ' + PX('≤', K_ + ' ' + M + ' 1') + ' ≤ ' + GW.zahl(Q(p.al, 100)) + '.'
      : 'Größtes ' + K_ + ' mit ' + PX('≤', K_) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + ' – direkt aus der Tabelle.';
    var weg = p.s === 'r'
      ? ['Gesucht: kleinstes ' + K_ + ' mit ' + PX('≥', K_) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + ', d. h. ' + PX('≤', K_ + ' ' + M + ' 1') + ' ≥ ' + GW.zahl(Q(100 - p.al, 100)) + '.',
        'Tabelle: ' + PX('≤', k - 2) + ' = ' + d4(f(k - 2)) + ' &lt; ' + GW.zahl(Q(100 - p.al, 100)) + ', ' + PX('≤', k - 1) + ' = ' + d4(f(k - 1)) + ' ≥ ' + GW.zahl(Q(100 - p.al, 100)) + '.',
        K_ + ' ' + M + ' 1 = ' + (k - 1) + ', also Ablehnungsbereich ' + AB('r', k, p.n) + '.']
      : ['Gesucht: größtes ' + K_ + ' mit ' + PX('≤', K_) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + '.',
        'Tabelle: ' + PX('≤', k) + ' = ' + d4(f(k)) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + ', ' + PX('≤', k + 1) + ' = ' + d4(f(k + 1)) + ' &gt; ' + GW.zahl(Q(p.al, 100)) + '.',
        'Ablehnungsbereich ' + AB('l', k, p.n) + '.'];
    return {
      frage: satzTest(p) + ' Bestimmen Sie den Ablehnungsbereich ' + AB(p.s, K_, p.n) + ' auf dem Signifikanzniveau ' + pr(p.al) + ': Geben Sie ' + K_ + ' an.', term: '',
      bild: tabelle(p.n, p.ph, ks), felder: [{ id: 'a', art: 'zahl', vor: vor }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(k)); if (r.ok || r.ungueltig) return r;
        var u = r.z.q;
        if (p.s === 'r' && u.eq(Q(k - 1))) return { ok: false, tipp: 'Dann wäre ' + PX('≥', k - 1) + ' = 1 ' + M + ' ' + d4(f(k - 2)) + ' = ' + d4(10000 - f(k - 2)) + ' &gt; ' + GW.zahl(Q(p.al, 100)) + '. Der Ablehnungsbereich beginnt eine Zahl später.' };
        if (p.s === 'r' && u.eq(Q(k + 1))) return { ok: false, tipp: 'Das geht auch, ist aber nicht der größtmögliche Ablehnungsbereich: Schon ab ' + k + ' ist ' + PX('≥', K_) + ' ≤ ' + GW.zahl(Q(p.al, 100)) + '.' };
        if (p.s === 'l' && u.eq(Q(k + 1))) return { ok: false, tipp: PX('≤', k + 1) + ' = ' + d4(f(k + 1)) + ' ist größer als ' + GW.zahl(Q(p.al, 100)) + '.' };
        if (p.s === 'l' && u.eq(Q(k - 1))) return { ok: false, tipp: 'Das geht auch, ist aber nicht der größtmögliche Ablehnungsbereich: Auch ' + PX('≤', k) + ' ist noch ≤ ' + GW.zahl(Q(p.al, 100)) + '.' };
        return { ok: false, tipp: tipp };
      },
      loesung: 'Ablehnungsbereich ' + AB(p.s, k, p.n), weg: weg, muster: { a: String(k) }, sig: 'sb|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'sb', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], fehler: ['Grenze um eins verschoben (Wahrscheinlichkeit über α)', 'P(X ≥ k) mit P(X ≤ k) verwechselt', 'Ablehnungsbereich auf der falschen Seite'],
    nr: 225, titel: 'Ablehnungsbereich bestimmen', jg: 12, lb: '3', thema: 'Signifikanztest', make: sb,
    gen: function (r) { return sb(genTest(r)); } });

  /* ===== sc – Fehler 1. Art (LB 3) =====  p = { n, ph, s, k } (Entscheidungsregel gegeben, k beliebig in der Nähe der Grenze) */
  function scSoll(p) { return p.s === 'r' ? 10000 - F4(p.n, p.ph, p.k - 1) : F4(p.n, p.ph, p.k); }
  function sc(p) {
    var soll = scSoll(p), f = function (i) { return F4(p.n, p.ph, i); }, ks = bereich(p.k - 3, p.k + 2);
    var regel = 'H<sub>0</sub> wird abgelehnt, wenn ' + (p.s === 'r' ? 'mindestens ' + p.k : 'höchstens ' + p.k) + ' Treffer auftreten.';
    var tipp = 'Fehler 1. Art: H<sub>0</sub> wird abgelehnt, obwohl ' + I('p') + ' = ' + pH(p.ph) + ' gilt. Also die Wahrscheinlichkeit des Ablehnungsbereichs ' + AB(p.s, p.k, p.n) + ' mit ' + I('p') + ' = ' + pH(p.ph) + '.';
    var fallen = p.s === 'r' ? [[10000 - f(p.k), 'Für ' + PX('≥', p.k) + ' ist das Gegenereignis ' + I('X') + ' ≤ ' + (p.k - 1) + '.'], [f(p.k - 1), 'Das ist die Wahrscheinlichkeit, H<sub>0</sub> <b>nicht</b> abzulehnen. Noch von 1 abziehen.']]
      : [[f(p.k - 1), 'Der Ablehnungsbereich enthält auch ' + p.k + ': ' + PX('≤', p.k) + ' nehmen.'], [10000 - f(p.k), 'Das ist die Wahrscheinlichkeit, H<sub>0</sub> <b>nicht</b> abzulehnen.']];
    return {
      frage: satzTest(p) + ' ' + regel + ' Berechnen Sie die Wahrscheinlichkeit für den Fehler 1. Art.', term: '',
      bild: tabelle(p.n, p.ph, ks), felder: [{ id: 'a', art: 'zahl', vor: 'α′ =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, q4(soll)); if (r.ok || r.ungueltig) return r;
        var fz = fallen.filter(function (x) { return x[0] !== soll && r.z.q.eq(q4(x[0])); })[0];
        return { ok: false, tipp: fz ? fz[1] : tipp };
      },
      loesung: 'α′ = ' + d4(soll),
      weg: p.s === 'r' ? ['α′ = ' + P + '<sub>' + pH(p.ph) + '</sub>(' + X + ' ≥ ' + p.k + ') = 1 ' + M + ' ' + PX('≤', p.k - 1), '= 1 ' + M + ' ' + d4(f(p.k - 1)) + ' = ' + d4(soll)]
        : ['α′ = ' + P + '<sub>' + pH(p.ph) + '</sub>(' + X + ' ≤ ' + p.k + ') = ' + d4(soll)],
      muster: { a: t4(soll) }, sig: 'sc|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'sc', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Wahrscheinlichkeit für die Annahme statt für die Ablehnung', 'Gegenereignis um eins verschoben', 'Mit der falschen Wahrscheinlichkeit gerechnet'],
    nr: 226, titel: 'Fehler 1. Art berechnen', jg: 12, lb: '3', thema: 'Signifikanztest', make: sc,
    gen: function (r) { for (;;) { var t = genTest(r), p = { n: t.n, ph: t.ph, s: t.s, k: t.k + r.int(-1, 1) }, s = scSoll(p); if (p.k >= 3 && p.k <= p.n - 3 && s > 0 && s < 5000) return sc(p); } } });

  /* ===== sd – Fehler 2. Art (LB 3) =====  p = { n, ph (p₀), p1 (in %), s, k } */
  function sdSoll(p) { return p.s === 'r' ? F4(p.n, p.p1, p.k - 1) : 10000 - F4(p.n, p.p1, p.k); }
  function sd(p) {
    var soll = sdSoll(p), f = function (i) { return F4(p.n, p.p1, i); }, ks = bereich(p.k - 3, p.k + 2);
    var regel = 'Die Nullhypothese wird abgelehnt, wenn ' + (p.s === 'r' ? 'mindestens ' + p.k : 'höchstens ' + p.k) + ' Treffer auftreten. In Wirklichkeit ist aber ' + I('p') + ' = ' + pH(p.p1) + '.';
    var tipp = 'Fehler 2. Art: H<sub>0</sub> wird <b>nicht</b> abgelehnt, obwohl ' + I('p') + ' = ' + pH(p.p1) + ' gilt. Also die Wahrscheinlichkeit des Annahmebereichs mit ' + I('p') + ' = ' + pH(p.p1) + ' (Tabelle zu ' + pH(p.p1) + ').';
    var fallen = p.s === 'r' ? [[f(p.k), 'Der Annahmebereich endet bei ' + (p.k - 1) + ': ' + PX('≤', p.k - 1) + ' nehmen.'], [10000 - f(p.k - 1), 'Das ist die Wahrscheinlichkeit, H<sub>0</sub> abzulehnen – gesucht ist die Annahme.']]
      : [[10000 - f(p.k - 1), 'Der Annahmebereich beginnt bei ' + (p.k + 1) + ': 1 ' + M + ' ' + PX('≤', p.k) + '.'], [f(p.k), 'Das ist die Wahrscheinlichkeit, H<sub>0</sub> abzulehnen – gesucht ist die Annahme.']];
    return {
      frage: satzTest(p) + ' ' + regel + ' Berechnen Sie die Wahrscheinlichkeit für den Fehler 2. Art.', term: '',
      bild: tabelle(p.n, p.p1, ks), felder: [{ id: 'a', art: 'zahl', vor: 'β =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, q4(soll)); if (r.ok || r.ungueltig) return r;
        var fz = fallen.filter(function (x) { return x[0] !== soll && r.z.q.eq(q4(x[0])); })[0];
        return { ok: false, tipp: fz ? fz[1] : tipp };
      },
      loesung: 'β = ' + d4(soll),
      weg: p.s === 'r' ? ['Annahmebereich {0; …; ' + (p.k - 1) + '}', 'β = ' + P + '<sub>' + pH(p.p1) + '</sub>(' + X + ' ≤ ' + (p.k - 1) + ') = ' + d4(soll)]
        : ['Annahmebereich {' + (p.k + 1) + '; …; ' + p.n + '}', 'β = ' + P + '<sub>' + pH(p.p1) + '</sub>(' + X + ' ≥ ' + (p.k + 1) + ') = 1 ' + M + ' ' + d4(f(p.k)) + ' = ' + d4(soll)],
      muster: { a: t4(soll) }, sig: 'sd|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'sd', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Fehler 1. und 2. Art verwechselt', 'Mit p₀ statt mit p₁ gerechnet', 'Grenze des Annahmebereichs um eins verschoben'],
    nr: 227, titel: 'Fehler 2. Art berechnen', jg: 12, lb: '3', thema: 'Signifikanztest', make: sd,
    gen: function (r) {
      for (;;) {
        var t = genTest(r), d = r.pick([10, 15, 20]), p1 = t.s === 'r' ? t.ph + d : t.ph - d;
        if (p1 < 5 || p1 > 95) continue;
        var p = { n: t.n, ph: t.ph, p1: p1, s: t.s, k: t.k }, s = sdSoll(p);
        if (s > 50 && s < 9950 && F4(p.n, p1, p.k - 3) > 0 && F4(p.n, p1, p.k + 2) < 10000) return sd(p);
      }
    } });

  /* ===== sg – Entscheidung treffen (LB 3) =====  p = { n, ph, s, k, x } */
  function sg(p) {
    var ab = p.s === 'r' ? p.x >= p.k : p.x <= p.k;
    var felder = [GW.wahl('e', 'Entscheidung:', [{ w: 'ab', h: 'H<sub>0</sub> ablehnen' }, { w: 'nab', h: 'H<sub>0</sub> nicht ablehnen' }], { klein: true }),
      GW.wahl('f', 'Welcher Fehler kann dabei passiert sein?', [{ w: '1', h: 'Fehler 1. Art' }, { w: '2', h: 'Fehler 2. Art' }], { klein: true })];
    var soll = { e: ab ? 'ab' : 'nab', f: ab ? '1' : '2' };
    var tipp = 'Liegt ' + p.x + ' im Ablehnungsbereich ' + AB(p.s, p.k, p.n) + '? Fehler 1. Art: H<sub>0</sub> zu Unrecht abgelehnt. Fehler 2. Art: H<sub>0</sub> zu Unrecht beibehalten.';
    return {
      frage: satzTest(p) + ' Der Ablehnungsbereich ist ' + AB(p.s, p.k, p.n) + '. In der Stichprobe gibt es ' + p.x + ' Treffer. Entscheiden Sie.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f) {
          if (f.indexOf('e') >= 0) return p.x + (ab ? ' liegt im Ablehnungsbereich ' : ' liegt nicht im Ablehnungsbereich ') + AB(p.s, p.k, p.n) + '.';
          return ab ? 'H<sub>0</sub> wurde abgelehnt – falsch wäre das nur, wenn H<sub>0</sub> doch stimmt: Fehler 1. Art.' : 'H<sub>0</sub> wurde beibehalten – falsch wäre das nur, wenn H<sub>0</sub> doch nicht stimmt: Fehler 2. Art.';
        });
      },
      loesung: (ab ? 'H<sub>0</sub> ablehnen; möglich ist ein Fehler 1. Art' : 'H<sub>0</sub> nicht ablehnen; möglich ist ein Fehler 2. Art'),
      weg: [p.x + (ab ? ' ∈ ' : ' ∉ ') + AB(p.s, p.k, p.n) + ' ⇒ H<sub>0</sub> ' + (ab ? 'wird abgelehnt.' : 'wird nicht abgelehnt.'), ab ? 'Falls H<sub>0</sub> doch stimmt, ist das ein Fehler 1. Art.' : 'Falls H<sub>0</sub> doch falsch ist, ist das ein Fehler 2. Art.'],
      muster: soll, sig: 'sg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'sg', op: 'entscheiden', afb: 'I', k: ['K3'], fehler: ['Ablehnungsbereich falsch gelesen (Grenze)', 'Fehler 1. und 2. Art verwechselt', 'Bei Nicht-Ablehnung H₀ als bewiesen angesehen'],
    nr: 228, titel: 'Testentscheidung treffen', jg: 12, lb: '3', thema: 'Signifikanztest', make: sg,
    gen: function (r) { var t = genTest(r), x = t.k + r.pick([-2, -1, 0, 0, 1, 2]); if (t.s === 'l') x = t.k + r.pick([-2, -1, 0, 0, 1, 2]); return sg({ n: t.n, ph: t.ph, s: t.s, k: t.k, x: Math.max(0, Math.min(t.n, x)) }); } });

  /* ===== sh – Fehler finden: Ablehnungsbereich (LB 3, rechtsseitig) =====  p = { n, ph, al, k, v: 'gegen'|'grenze'|'ende' } */
  var ARTEN_S = [{ w: 'gegen', h: 'Gegenereignis falsch gebildet: ' + PX('≥', K_) + ' = 1 ' + M + ' ' + PX('≤', K_) }, { w: 'grenze', h: 'Tabellenwert gewählt, der die Bedingung nicht erfüllt' },
    { w: 'ende', h: K_ + ' ' + M + ' 1 und ' + K_ + ' verwechselt' }, { w: 'seite', h: 'Ablehnungsbereich auf der falschen Seite' }];
  function shZ(p, err) {
    var k = p.k, a = k - 1, f = function (i) { return F4(p.n, p.ph, i); }, g = GW.zahl(Q(100 - p.al, 100)), al = GW.zahl(Q(p.al, 100)), A_ = I('A');
    var s1 = H0('r', p.ph) + ', ' + A_ + ' = {' + K_ + '; …; ' + p.n + '}';
    if (err === 'gegen') return [s1, PX('≥', K_) + ' ≤ ' + al + ' ⇔ ' + PX('≤', K_) + ' ≥ ' + g, PX('≤', a) + ' = ' + d4(f(a)) + ' ≥ ' + g + ' (erster solcher Wert)', K_ + ' = ' + a + ' ⇒ ' + A_ + ' = {' + a + '; …; ' + p.n + '}'];
    var s2 = PX('≥', K_) + ' ≤ ' + al + ' ⇔ ' + PX('≤', K_ + ' ' + M + ' 1') + ' ≥ ' + g;
    if (err === 'grenze') return [s1, s2, PX('≤', a - 1) + ' = ' + d4(f(a - 1)) + ' ≥ ' + g + ' (erster solcher Wert)', K_ + ' ' + M + ' 1 = ' + (a - 1) + ' ⇒ ' + A_ + ' = {' + a + '; …; ' + p.n + '}'];
    var s3 = PX('≤', a) + ' = ' + d4(f(a)) + ' ≥ ' + g + ' (erster solcher Wert)';
    if (err === 'ende') return [s1, s2, s3, K_ + ' = ' + a + ' ⇒ ' + A_ + ' = {' + a + '; …; ' + p.n + '}'];
    return [s1, s2, s3, K_ + ' ' + M + ' 1 = ' + a + ' ⇒ ' + A_ + ' = {' + k + '; …; ' + p.n + '}'];
  }
  function sh(p) {
    var f = function (i) { return F4(p.n, p.ph, i); };
    var term = 'Rechtsseitiger Test (Ablehnungsbereich ' + I('A') + '), ' + N_ + ' = ' + p.n + ', ' + I('p') + '<sub>0</sub> = ' + pH(p.ph) + ', Signifikanzniveau ' + pr(p.al) + '. Tabelle: ' + [p.k - 3, p.k - 2, p.k - 1].map(function (i) { return PX('≤', i) + ' = ' + d4(f(i)); }).join('; ') + '.';
    var k = { gegen: 2, grenze: 3, ende: 4 }[p.v];
    return GW.fehlerAufgabe({ term: term, schritte: shZ(p, p.v), k: k, art: p.v, arten: ARTEN_S, richtig: shZ(p, ''), sig: 'sh|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'sh', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['P(X ≥ k) mit 1 − P(X ≤ k) gleichgesetzt', 'Grenzwert mit Wahrscheinlichkeit über α gewählt', 'k − 1 und k verwechselt'],
    nr: 229, titel: 'Fehler finden: Ablehnungsbereich', jg: 12, lb: '3', thema: 'Signifikanztest', make: sh,
    gen: function (r) { for (;;) { var t = genTest(r); if (t.s !== 'r' || t.k < 4) continue; return sh({ n: t.n, ph: t.ph, al: t.al, k: t.k, v: r.pick(['gegen', 'grenze', 'ende']) }); } } });

  /* ===== si – Entscheiden und begründen: Signifikanztest (LB 3) ===== */
  function si(p) {
    var o = { sig: 'si|' + JSON.stringify(p), daten: p, sie: true }, a = pr(p.al);
    if (p.t === 'fehl') {
      o.aussage = 'Ein Test auf dem Signifikanzniveau ' + a + ' lehnt H<sub>0</sub> ab. Also ist H<sub>0</sub> höchstens mit ' + a + ' Wahrscheinlichkeit wahr.'; o.wahr = false;
      o.R = 'Das Signifikanzniveau begrenzt nur die Wahrscheinlichkeit, H<sub>0</sub> abzulehnen, <b>falls</b> H<sub>0</sub> stimmt. Über die Wahrscheinlichkeit, dass H<sub>0</sub> stimmt, sagt der Test nichts.';
      o.G = 'Das Ergebnis liegt im Ablehnungsbereich, und der hat unter H<sub>0</sub> höchstens ' + a + ' Wahrscheinlichkeit – also ist H<sub>0</sub> höchstens zu ' + a + ' wahr.';
      o.S = 'Man kann H<sub>0</sub> auch zu Unrecht ablehnen.';
      o.warumS = 'Das stimmt (Fehler 1. Art), erklärt aber nicht, warum die Folgerung über die Wahrscheinlichkeit von H<sub>0</sub> falsch ist.';
    } else if (p.t === 'alpha') {
      o.aussage = 'Wählt man bei gleichem Stichprobenumfang ein kleineres Signifikanzniveau, so wird die Wahrscheinlichkeit für den Fehler 2. Art größer (oder bleibt gleich).'; o.wahr = true;
      o.R = 'Ein kleineres Signifikanzniveau verkleinert den Ablehnungsbereich. Damit wird der Annahmebereich größer – und mit ihm die Wahrscheinlichkeit, H<sub>0</sub> zu Unrecht beizubehalten.';
      o.G = 'Ein kleineres Signifikanzniveau macht den Test sicherer, also werden beide Fehler seltener.';
      o.S = 'Die Wahrscheinlichkeit für den Fehler 1. Art wird kleiner.';
      o.warumS = 'Das stimmt, sagt aber nichts über den Fehler 2. Art.';
    } else if (p.t === 'beweis') {
      o.aussage = 'Ein Test auf dem Signifikanzniveau ' + a + ' lehnt H<sub>0</sub> nicht ab. Damit ist H<sub>0</sub> bewiesen.'; o.wahr = false;
      o.R = 'Das Ergebnis spricht nur nicht deutlich genug gegen H<sub>0</sub>. H<sub>0</sub> kann trotzdem falsch sein (Fehler 2. Art).';
      o.G = 'Der Ablehnungsbereich ist so gewählt, dass H<sub>0</sub> sicher erkannt wird. Liegt das Ergebnis nicht darin, stimmt H<sub>0</sub>.';
      o.S = 'Das Ergebnis liegt im Annahmebereich.';
      o.warumS = 'Das stimmt, aber der Annahmebereich ist kein Beweis für H<sub>0</sub>.';
    } else {
      o.aussage = 'Bei einem Test auf dem Signifikanzniveau ' + a + ' ist die Wahrscheinlichkeit für den Fehler 1. Art höchstens ' + a + '.'; o.wahr = true;
      o.R = 'Der Ablehnungsbereich wird gerade so bestimmt, dass er unter H<sub>0</sub> (mit ' + I('p') + ' = ' + I('p') + '<sub>0</sub>) höchstens ' + a + ' Wahrscheinlichkeit hat – genau das ist die Wahrscheinlichkeit für den Fehler 1. Art.';
      o.G = 'Die Wahrscheinlichkeit für den Fehler 1. Art ist immer genau ' + a + '.';
      o.S = 'Ein kleineres Signifikanzniveau macht den Test strenger.';
      o.warumS = 'Das stimmt, erklärt aber nicht, warum der Fehler 1. Art durch das Niveau begrenzt ist.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'si', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Signifikanzniveau als Wahrscheinlichkeit für H₀ gedeutet', 'Nicht-Ablehnung als Beweis für H₀', 'Zusammenhang von α und Fehler 2. Art verkannt'],
    nr: 230, titel: 'Entscheiden und begründen: Signifikanztest', jg: 12, lb: '3', thema: 'Signifikanztest', make: si,
    gen: function (r) { return si({ t: r.pick(['fehl', 'fehl', 'alpha', 'beweis', 'erster']), al: r.pick([1, 5, 10]), mix: r.int(0, 1e9) }); } });

  /* ===== sj – Umkehraufgabe: Entscheidungsregel mit Fehler 1. Art höchstens α (LB 3) =====  p = { n, ph, s, al, k } – jede gültige Regel gilt */
  function sj(p) {
    var f = function (i) { return F4(p.n, p.ph, i); }, ks = p.s === 'r' ? bereich(p.k - 4, p.k + 1) : bereich(p.k - 2, p.k + 3);
    var a = GW.zahl(Q(p.al, 100));
    function fehler1(k) { return p.s === 'r' ? 10000 - F4(p.n, p.ph, k - 1) : F4(p.n, p.ph, k); }
    var vor = p.s === 'r' ? 'H<sub>0</sub> ablehnen bei mindestens' : 'H<sub>0</sub> ablehnen bei höchstens';
    var tipp = 'Die Wahrscheinlichkeit des Ablehnungsbereichs unter ' + I('p') + ' = ' + pH(p.ph) + ' darf höchstens ' + a + ' sein. ' + (p.s === 'r' ? 'Je größer die Grenze, desto kleiner ' + PX('≥', K_) + '.' : 'Je kleiner die Grenze, desto kleiner ' + PX('≤', K_) + '.');
    return {
      frage: satzTest(p) + ' Geben Sie eine Entscheidungsregel an, bei der die Wahrscheinlichkeit für den Fehler 1. Art höchstens ' + pr(p.al) + ' ist.', term: '',
      bild: tabelle(p.n, p.ph, ks), felder: [{ id: 'a', art: 'zahl', vor: vor, nach: ' Treffern' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(p.k)); if (r.ungueltig) return r;
        var u = r.z.q; if (!u.isInt() || u.n < 0 || u.n > p.n) return { ok: false, tipp: 'Die Grenze ist eine ganze Zahl von 0 bis ' + p.n + '.' };
        var e = fehler1(u.n);
        if (e <= p.al * 100) return { ok: true };
        return { ok: false, tipp: 'Bei dieser Regel ist die Wahrscheinlichkeit für den Fehler 1. Art ' + d4(e) + ' &gt; ' + a + '. ' + tipp };
      },
      loesung: 'z. B. ablehnen bei ' + (p.s === 'r' ? 'mindestens ' : 'höchstens ') + p.k + ' Treffern',
      weg: [p.s === 'r' ? PX('≥', p.k) + ' = 1 ' + M + ' ' + d4(f(p.k - 1)) + ' = ' + d4(fehler1(p.k)) + ' ≤ ' + a : PX('≤', p.k) + ' = ' + d4(f(p.k)) + ' ≤ ' + a,
        (p.s === 'r' ? 'Mit Grenze ' + (p.k - 1) + ' wäre es ' + d4(fehler1(p.k - 1)) : 'Mit Grenze ' + (p.k + 1) + ' wäre es ' + d4(fehler1(p.k + 1))) + ' &gt; ' + a + '. ' + (p.s === 'r' ? 'Größere' : 'Kleinere') + ' Grenzen gehen auch, machen aber den Fehler 2. Art größer.'],
      muster: { a: String(p.k) }, stoer: { a: String(p.s === 'r' ? p.k - 1 : p.k + 1) }, sig: 'sj|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'sj', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Grenze mit Fehler 1. Art über α', 'Ablehnungsbereich auf der falschen Seite', 'Wahrscheinlichkeit des Annahmebereichs statt des Ablehnungsbereichs'],
    nr: 231, titel: 'Umkehraufgabe: Entscheidungsregel angeben', jg: 12, lb: '3', thema: 'Signifikanztest', make: sj,
    gen: function (r) { return sj(genTest(r)); } });
})(typeof window !== 'undefined' ? window : globalThis);
