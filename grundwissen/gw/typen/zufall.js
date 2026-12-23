/* Grundwissen-Trainer – Jgst. 10 LB 2: Zusammengesetzte Zufallsexperimente (Paket 13, 12/2026)
   z1 Pfadregeln am Baum, z2 Baum ergänzen, z3 Ziehen ohne Zurücklegen, z4 „mindestens einmal“, z5 Simulation auswerten,
   zz Zuordnen Ereignis ↔ Rechnung, zf Fehler finden, ze Entscheiden + Begründen, zu Umkehraufgabe (Urne angeben).
   Baumdiagramme zweistufig mit je zwei Ästen (GW.svgBaum). Ohne Taschenrechner: Brüche bzw. Dezimalzahlen exakt.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';

  function z(q) { return GW.q(GW.istQ(q) ? q : Q(q)); }
  function dez(q) { return GW.zahl(GW.istQ(q) ? q : Q(q)); }
  function endlich(q) { var d = q.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; }
  /* Musterlösung als Text: Dezimalzahl in Dezimal-Aufgaben, sonst gekürzter Bruch */
  function txt(q, alsDez) { return alsDez && endlich(q) ? GW.zahl(q).replace(M, '-').replace(/\s/g, '') : GW.qText(q).replace(M, '-'); }
  function wert(q, alsDez) { return alsDez && endlich(q) ? dez(q) : z(q); }
  /* Wahrscheinlichkeit am Ast: { q: Q, h: [Zähler, Nenner] (ungekürzt, wie aus der Urne) oder dez } */
  function ast(n, d) { return { q: Q(n, d), h: [n, d] }; }
  function astD(q) { return { q: q, dez: true }; }
  function astH(a) { return a.dez ? dez(a.q) : GW.frac(a.h[0], a.h[1]); }
  function astT(a) { return a.dez ? dez(a.q) : a.h[0] + '/' + a.h[1]; }                     // für Rechenwege im Fließtext

  /* ---------- Baumdiagramm (zweistufig, je zwei Äste) ----------
     o = { l: ['R', 'B'] (Knoten-Beschriftung), p: [a1, a2] (1. Stufe), q: [[b11, b12], [b21, b22]] (2. Stufe nach 1. bzw. 2. Ast),
           l2: andere Beschriftung der 2. Stufe (Jgst. 11: erst A/Ā, dann B/B̄; dann ohne Pfad-Kürzel rechts),
           luecke: { '0': 1, '1.0': 2 } (Ast → Nummer der Lücke) }
     Äste: <g class="ast" data-ast="0|1|0.0|…">, darin die Beschriftung (Bruch: class="pz"/"pn", Dezimalzahl: class="pd", Lücke: class="lk").
     Der Prüfer liest den Baum aus diesen Texten zurück. */
  GW.svgBaum = function (o) {
    var W = o.l2 ? 360 : 420, H = 290, x0 = 14, x1 = 176, x2 = 338, g = '';
    var y1 = [H * 0.27, H * 0.73], y2 = [H * 0.08, H * 0.38, H * 0.62, H * 0.92];
    function f1(v) { return v.toFixed(1); }
    function beschr(a, key, xa, ya, xb, yb, oben) {
      // Beschriftung ganz ober- bzw. unterhalb des Astes: Abstand zur Linie an der breitesten Stelle der Beschriftung (± 12 px)
      var mx = (xa + xb) / 2, m = (yb - ya) / (xb - xa), yl = (ya + yb) / 2, rand = Math.abs(m) * 12, t = '', nr = (o.luecke || {})[key];
      var oben0 = yl - rand - 7, unten0 = yl + rand + 7;
      if (nr || a.dez) {
        var yt = oben ? oben0 - 3 : unten0 + 14;
        t = nr ? '<text class="lk" x="' + f1(mx) + '" y="' + f1(yt) + '" text-anchor="middle">(' + nr + ')</text>'
          : '<text class="pd" x="' + f1(mx) + '" y="' + f1(yt) + '" text-anchor="middle">' + dez(a.q) + '</text>';
      } else {
        var top = oben ? oben0 - 36 : unten0;   // Bruch 36 px hoch: Zähler, Strich, Nenner
        t = '<text class="pz" x="' + f1(mx) + '" y="' + f1(top + 13) + '" text-anchor="middle">' + a.h[0] + '</text>' +
          '<line class="pb" x1="' + f1(mx - 10) + '" y1="' + f1(top + 18) + '" x2="' + f1(mx + 10) + '" y2="' + f1(top + 18) + '"/>' +
          '<text class="pn" x="' + f1(mx) + '" y="' + f1(top + 34) + '" text-anchor="middle">' + a.h[1] + '</text>';
      }
      return '<g class="ast" data-ast="' + key + '"><line class="al" x1="' + f1(xa) + '" y1="' + f1(ya) + '" x2="' + f1(xb) + '" y2="' + f1(yb) + '"/>' + t + '</g>';
    }
    function knoten(x, y, t, k) {
      if (o.l2) return '<circle class="kk" cx="' + f1(x) + '" cy="' + f1(y) + '" r="15"/><text class="kn" style="font-size:16px" data-k="' + k + '" x="' + f1(x) + '" y="' + f1(y + 7.5) + '" text-anchor="middle">' + t + '</text>' + (/ovl/.test(t) ? '<rect class="kn" x="' + f1(x - 5.5) + '" y="' + f1(y - 8.5) + '" width="11" height="1.8"/>' : '');   // Überstrich als eigene Linie (sonst klebt er am Kreis)
      return '<circle class="kk" cx="' + f1(x) + '" cy="' + f1(y) + '" r="13"/><text class="kn" data-k="' + k + '" x="' + f1(x) + '" y="' + f1(y + 6) + '" text-anchor="middle">' + t + '</text>';
    }
    for (var i = 0; i < 2; i++) {
      g += beschr(o.p[i], String(i), x0 + 4, H / 2, x1 - 14, y1[i], i === 0);
      for (var j = 0; j < 2; j++) g += beschr(o.q[i][j], i + '.' + j, x1 + 14, y1[i], x2 - 14, y2[2 * i + j], j === 0);
    }
    g += '<circle class="kw" cx="' + x0 + '" cy="' + H / 2 + '" r="5"/>';
    for (i = 0; i < 2; i++) {
      g += knoten(x1, y1[i], o.l[i], String(i));
      for (j = 0; j < 2; j++) g += knoten(x2, y2[2 * i + j], (o.l2 || o.l)[j], i + '.' + j) + (o.l2 ? '' : '<text class="pf" x="' + (x2 + 22) + '" y="' + f1(y2[2 * i + j] + 6) + '">' + o.l[i] + o.l[j] + '</text>');
    }
    return '<svg class="fg baum" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Baumdiagramm mit zwei Stufen') + '">' + g + '</svg>';
  };

  /* ---------- Zufallsexperimente (zweistufig, Ergebnisse A/B je Stufe) ----------
     k: 'mit' (Urne mit Zurücklegen), 'ohne' (ohne Zurücklegen), 'rad' (Glücksrad), 'wurf' (Treffer mit Dezimal-Wahrscheinlichkeit) */
  var KT = {
    mit: { l: ['R', 'B'], w: ['rot', 'blau'], satz: function (p) { return 'In einer Urne liegen ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Es wird zweimal <b>mit Zurücklegen</b> gezogen.'; } },
    ohne: { l: ['R', 'B'], w: ['rot', 'blau'], satz: function (p) { return 'In einer Urne liegen ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Es werden nacheinander zwei Kugeln <b>ohne Zurücklegen</b> gezogen.'; } },
    rad: { l: ['G', 'W'], w: ['gelb', 'weiß'], satz: function (p) { return 'Ein Glücksrad hat ' + (p.r + p.b) + ' gleich große Felder, davon sind ' + p.r + ' gelb und ' + p.b + ' weiß. Es wird zweimal gedreht.'; } },
    wurf: { l: ['T', 'V'], w: ['Treffer', 'vorbei'], satz: function (p) { return 'Eine Spielerin wirft zweimal auf einen Korb. Sie trifft jedes Mal mit der Wahrscheinlichkeit ' + dez(Q(p.t, 10)) + '.'; } }
  };
  function legende(k) { return KT[k].l[0] + ' = ' + KT[k].w[0] + ', ' + KT[k].l[1] + ' = ' + KT[k].w[1]; }
  /* Äste aus den Daten: p = { k, r, b } bzw. { k: 'wurf', t (Zehntel) } */
  function aeste(p) {
    if (p.k === 'wurf') { var t = astD(Q(p.t, 10)), v = astD(Q(10 - p.t, 10)); return { p: [t, v], q: [[t, v], [t, v]] }; }
    var n = p.r + p.b;
    if (p.k === 'ohne') return { p: [ast(p.r, n), ast(p.b, n)], q: [[ast(p.r - 1, n - 1), ast(p.b, n - 1)], [ast(p.r, n - 1), ast(p.b - 1, n - 1)]] };
    return { p: [ast(p.r, n), ast(p.b, n)], q: [[ast(p.r, n), ast(p.b, n)], [ast(p.r, n), ast(p.b, n)]] };
  }
  /* Ereignisse als Pfadmengen (Pfad ij: erst i, dann j; 0 = erstes Ergebnis) */
  var EREIG = {
    AA: { pf: ['00'], t: function (w) { return 'beide Male ' + w[0]; } },
    BB: { pf: ['11'], t: function (w) { return 'beide Male ' + w[1]; } },
    AB: { pf: ['01'], t: function (w) { return 'zuerst ' + w[0] + ', dann ' + w[1]; } },
    gleich: { pf: ['00', '11'], t: function () { return 'beide Male dasselbe'; } },
    genau1: { pf: ['01', '10'], t: function (w) { return 'genau einmal ' + w[0]; } },
    mind1: { pf: ['00', '01', '10'], t: function (w) { return 'mindestens einmal ' + w[0]; } }
  };
  function pfadP(A, pf) { var i = +pf[0], j = +pf[1]; return A.p[i].q.mul(A.q[i][j].q); }
  function pfadT(A, pf) { var i = +pf[0], j = +pf[1]; return astT(A.p[i]) + ' · ' + astT(A.q[i][j]); }
  function ereigP(A, e) { return EREIG[e].pf.reduce(function (s, pf) { return s.add(pfadP(A, pf)); }, Q(0)); }
  function pfadName(k, pf) { return KT[k].l[+pf[0]] + KT[k].l[+pf[1]]; }
  /* Standard-Tipps für Wahrscheinlichkeiten */
  function wktTipps(u, soll, A, e, dz) {
    if (u.eq(soll.mul(Q(100)))) return 'Das ist der Wert in Prozent. Als Bruch oder Dezimalzahl angeben (' + wert(soll, dz) + ').';
    if (u.cmp(Q(1)) > 0) return 'Eine Wahrscheinlichkeit ist nie größer als 1. Entlang eines Pfades wird multipliziert, nicht addiert.';
    var pf = EREIG[e].pf;
    if (pf.length === 1) { var i = +pf[0][0], j = +pf[0][1]; if (u.eq(A.p[i].q.add(A.q[i][j].q))) return 'Entlang eines Pfades wird multipliziert (1. Pfadregel), nicht addiert.'; }
    if (pf.length > 1 && pf.some(function (x) { return u.eq(pfadP(A, x)); })) return 'Zum Ereignis gehören ' + pf.length + ' Pfade: ' + pf.map(function (x) { return pfadName(A.k, x); }).join(', ') + '. Ihre Wahrscheinlichkeiten addieren (2. Pfadregel).';
    return null;
  }

  /* ===== z1 – Pfadregeln am Baum (M10 LB 2) =====
     p = { k, r, b | t, e (Ereignis) } */
  function z1(p) {
    var A = aeste(p), dz = p.k === 'wurf', soll = ereigP(A, p.e), w = KT[p.k].w; A.k = p.k;
    var bild = GW.svgBaum({ l: KT[p.k].l, p: A.p, q: A.q });
    var name = EREIG[p.e].t(w), pf = EREIG[p.e].pf;
    var tipp = 'Pfade zum Ereignis suchen: ' + pf.map(function (x) { return pfadName(p.k, x); }).join(', ') + '. Entlang eines Pfades multiplizieren, die Pfade addieren.';
    return {
      frage: KT[p.k].satz(p) + ' (' + legende(p.k) + '.) Mit dem Baumdiagramm die Wahrscheinlichkeit für „' + name + '“ berechnen:', term: '', bild: bild,
      felder: [{ id: 'a', art: 'zahl', vor: 'P = ' }], tipp: tipp,
      pruefe: function (wi) {
        var r = GW.pruefZahl(wi.a, soll); if (r.ok || r.ungueltig) return r;
        return { ok: false, tipp: wktTipps(r.z.q, soll, A, p.e, dz) || tipp };
      },
      loesung: 'P = ' + wert(soll, dz),
      weg: pf.map(function (x) { return 'P(' + pfadName(p.k, x) + ') = ' + pfadT(A, x) + ' = ' + wert(pfadP(A, x), dz); })
        .concat(pf.length > 1 ? ['P = ' + pf.map(function (x) { return wert(pfadP(A, x), dz); }).join(' + ') + ' = ' + wert(soll, dz)] : []),
      muster: { a: txt(soll, dz) }, sig: 'z1|' + JSON.stringify(p), daten: p
    };
  }
  function genExp(r, ks) {
    var k = r.pick(ks);
    if (k === 'wurf') return { k: k, t: r.pick([2, 3, 4, 6, 7, 8, 9]) };
    for (;;) { var rr = r.int(2, 7), bb = r.int(2, 7); if (rr + bb <= 10 && rr !== bb) return { k: k, r: rr, b: bb }; }
  }
  GW.typ({ id: 'z1', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['Entlang des Pfades addiert statt multipliziert', 'Nur einen von mehreren Pfaden berücksichtigt', 'Pfadwahrscheinlichkeiten multipliziert statt addiert'],
    nr: 147, titel: 'Pfadregeln am Baumdiagramm', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: z1,
    gen: function (r) { var p = genExp(r, ['mit', 'ohne', 'rad', 'wurf']); p.e = r.pick(['AA', 'BB', 'AB', 'gleich', 'genau1', 'mind1']); return z1(p); } });

  /* ===== z2 – Baum ergänzen (M10 LB 2) =====
     p = { k, r, b | t, l1: Ast der 1. Stufe mit Lücke (0|1), l2: [i, j] Lücke auf der 2. Stufe, e: Pfad für (3) } */
  function z2(p) {
    var A = aeste(p), dz = p.k === 'wurf', L = KT[p.k].l, luecke = {};
    luecke[String(p.l1)] = 1; luecke[p.l2[0] + '.' + p.l2[1]] = 2;
    var bild = GW.svgBaum({ l: L, p: A.p, q: A.q, luecke: luecke, label: 'Baumdiagramm mit zwei Lücken' });
    var s1 = A.p[p.l1].q, s2 = A.q[p.l2[0]][p.l2[1]].q, s3 = pfadP(A, p.e), pn = pfadName(p.k, p.e);
    var sp = [{ id: 'a', soll: s1, nb: A.p[1 - p.l1] }, { id: 'b', soll: s2, nb: A.q[p.l2[0]][1 - p.l2[1]] }];
    var felder = [{ id: 'a', art: 'zahl', vor: '(1) =' }, { id: 'b', art: 'zahl', vor: '(2) =' }, { id: 'c', art: 'zahl', vor: 'P(' + pn + ') =' }];
    var tipp = 'An jeder Verzweigung ergeben die Wahrscheinlichkeiten zusammen 1. Dann entlang des Pfades ' + pn + ' multiplizieren.';
    return {
      frage: KT[p.k].satz(p) + ' (' + legende(p.k) + '.) Die Lücken (1) und (2) im Baumdiagramm füllen und die Wahrscheinlichkeit des Pfades ' + pn + ' berechnen:', term: '', bild: bild, felder: felder, tipp: tipp,
      pruefe: function (w) {
        var falsch = [], tp = '';
        for (var i = 0; i < 2; i++) {
          var r = GW.pruefZahl(w[sp[i].id], sp[i].soll);
          if (r.ungueltig) return r;
          if (!r.ok) { falsch.push(sp[i].id); if (!tp) tp = r.z.q.eq(sp[i].nb.q) ? 'Lücke (' + (i + 1) + '): Das ist der andere Ast. Gesucht ist, was zu 1 fehlt.' : 'Lücke (' + (i + 1) + '): An der Verzweigung ergänzen sich die beiden Äste zu 1.'; }
        }
        var r3 = GW.pruefZahl(w.c, s3);
        if (r3.ungueltig) return r3;
        if (!r3.ok) { falsch.push('c'); if (!tp) tp = r3.z.q.eq(A.p[+p.e[0]].q.add(A.q[+p.e[0]][+p.e[1]].q)) ? 'Entlang des Pfades ' + pn + ' multiplizieren, nicht addieren.' : 'Pfad ' + pn + ': die Wahrscheinlichkeiten an seinen beiden Ästen multiplizieren.'; }
        return falsch.length ? { ok: false, falsch: falsch, tipp: tp } : { ok: true };
      },
      loesung: '(1) = ' + wert(s1, dz) + ', (2) = ' + wert(s2, dz) + ', P(' + pn + ') = ' + wert(s3, dz),
      weg: ['(1) = 1 ' + M + ' ' + astT(A.p[1 - p.l1]) + ' = ' + wert(s1, dz), '(2) = 1 ' + M + ' ' + astT(A.q[p.l2[0]][1 - p.l2[1]]) + ' = ' + wert(s2, dz), 'P(' + pn + ') = ' + pfadT(A, p.e) + ' = ' + wert(s3, dz)],
      muster: { a: txt(s1, dz), b: txt(s2, dz), c: txt(s3, dz) }, sig: 'z2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'z2', op: 'ergänzen', afb: 'I', k: ['K4', 'K5'], fehler: ['Lücke mit dem Wert des anderen Astes gefüllt', 'Summe an einer Verzweigung nicht 1', 'Pfadwahrscheinlichkeit addiert statt multipliziert'],
    nr: 148, titel: 'Baumdiagramm ergänzen', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: z2,
    gen: function (r) { var p = genExp(r, ['mit', 'ohne', 'rad', 'wurf']); p.l1 = r.int(0, 1); p.l2 = [r.int(0, 1), r.int(0, 1)]; p.e = r.pick(['00', '01', '10', '11']); return z2(p); } });

  /* ===== z3 – Ziehen ohne Zurücklegen (M10 LB 2) =====
     p = { r, b, e } – ohne Baum, Baum im Lösungsweg */
  function z3(p) {
    var q = Object.assign({ k: 'ohne' }, p), A = aeste(q), Am = aeste({ k: 'mit', r: p.r, b: p.b }), soll = ereigP(A, p.e), mit = ereigP(Am, p.e);
    A.k = 'ohne';
    var name = { AA: 'beide Kugeln rot sind', BB: 'beide Kugeln blau sind', gleich: 'beide Kugeln dieselbe Farbe haben', genau1: 'genau eine der beiden Kugeln rot ist', mind1: 'mindestens eine der beiden Kugeln rot ist' }[p.e];
    var tipp = 'Beim zweiten Zug liegt eine Kugel weniger in der Urne: Nenner ' + (p.r + p.b - 1) + '. Für die Farbe, die schon gezogen wurde, ist auch eine Kugel weniger da.';
    return {
      frage: KT.ohne.satz(p) + ' Die Wahrscheinlichkeit berechnen, dass ' + name + ':', term: '', felder: [{ id: 'a', art: 'zahl', vor: 'P = ' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        if (u.eq(mit) && !mit.eq(soll)) return { ok: false, tipp: 'So wäre es mit Zurücklegen. ' + tipp };
        return { ok: false, tipp: wktTipps(u, soll, A, p.e, false) || tipp };
      },
      loesung: 'P = ' + z(soll),
      weg: ['Baum: 1. Zug rot ' + astT(A.p[0]) + ', blau ' + astT(A.p[1]) + '; 2. Zug nach rot: rot ' + astT(A.q[0][0]) + ', blau ' + astT(A.q[0][1]) + '; nach blau: rot ' + astT(A.q[1][0]) + ', blau ' + astT(A.q[1][1])]
        .concat(EREIG[p.e].pf.map(function (x) { return 'P(' + pfadName('ohne', x) + ') = ' + pfadT(A, x) + ' = ' + z(pfadP(A, x)); }))
        .concat(EREIG[p.e].pf.length > 1 ? ['P = ' + z(soll)] : []),
      muster: { a: txt(soll, false) }, sig: 'z3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'z3', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Wie mit Zurücklegen gerechnet (Nenner nicht verkleinert)', 'Anzahl der gezogenen Farbe im 2. Zug nicht verringert', 'Einen Pfad vergessen'],
    nr: 149, titel: 'Ziehen ohne Zurücklegen', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: z3,
    gen: function (r) { var p = genExp(r, ['ohne']); return z3({ r: p.r, b: p.b, e: r.pick(['AA', 'BB', 'gleich', 'genau1', 'mind1']) }); } });

  /* ===== z4 – „mindestens einmal“ über das Gegenereignis (M10 LB 2) =====
     p = { k: 'wuerfel' | 'muenze' | 'rad' | 'treffer', n, t (Treffer: Zehntel) } */
  var MIND = {
    wuerfel: { p: Q(1, 6), satz: function (n) { return 'Ein Würfel wird ' + n + '-mal geworfen.'; }, e: 'mindestens eine Sechs', g: 'keine Sechs' },
    muenze: { p: Q(1, 2), satz: function (n) { return 'Eine Münze wird ' + n + '-mal geworfen.'; }, e: 'mindestens einmal Kopf', g: 'keinmal Kopf' },
    rad: { p: Q(1, 4), satz: function (n) { return 'Ein Glücksrad mit vier gleich großen Feldern (eines davon rot) wird ' + n + '-mal gedreht.'; }, e: 'mindestens einmal Rot', g: 'keinmal Rot' },
    treffer: { satz: function (n, p) { return 'Ein Spieler schießt ' + n + '-mal auf eine Torwand und trifft jedes Mal mit der Wahrscheinlichkeit ' + dez(p) + '.'; }, e: 'mindestens ein Treffer', g: 'kein Treffer' }
  };
  function z4(p) {
    var K = MIND[p.k], pr = p.k === 'treffer' ? Q(p.t, 10) : K.p, dz = p.k === 'treffer', ge = Q(1).sub(pr).pow(p.n), soll = Q(1).sub(ge);
    var tipp = 'Gegenereignis „' + K.g + '“: P = (' + wert(Q(1).sub(pr), dz) + ')^' + p.n + '. Dann 1 minus dieses Ergebnis.';
    return {
      frage: K.satz(p.n, pr) + ' Die Wahrscheinlichkeit für „' + K.e + '“ berechnen:', term: '', felder: [{ id: 'a', art: 'zahl', vor: 'P = ' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        if (u.eq(pr.mul(Q(p.n)))) return { ok: false, tipp: 'Nicht ' + p.n + ' · ' + wert(pr, dz) + ': Dabei werden Fälle mit mehreren Treffern mehrfach gezählt. ' + tipp };
        if (u.eq(ge)) return { ok: false, tipp: 'Das ist die Wahrscheinlichkeit für „' + K.g + '“. Noch von 1 abziehen.' };
        if (u.eq(pr.pow(p.n))) return { ok: false, tipp: 'Das ist die Wahrscheinlichkeit, dass es jedes Mal klappt. ' + tipp };
        if (u.eq(Q(1).sub(pr.pow(p.n)))) return { ok: false, tipp: 'Das Gegenereignis von „' + K.e + '“ ist „' + K.g + '“, nicht „nicht jedes Mal“. ' + tipp };
        if (u.eq(soll.mul(Q(100)))) return { ok: false, tipp: 'Das ist der Wert in Prozent. Als Bruch oder Dezimalzahl angeben.' };
        return { ok: false, tipp: tipp };
      },
      loesung: 'P = ' + wert(soll, dz),
      weg: ['Gegenereignis: „' + K.g + '“', 'P(' + K.g + ') = (' + wert(Q(1).sub(pr), dz) + ')<sup>' + p.n + '</sup> = ' + wert(ge, dz), 'P(' + K.e + ') = 1 ' + M + ' ' + wert(ge, dz) + ' = ' + wert(soll, dz)],
      muster: { a: txt(soll, dz) }, sig: 'z4|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'z4', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['„mindestens einmal“ als n · p gerechnet', 'Gegenwahrscheinlichkeit nicht von 1 abgezogen', 'Gegenereignis falsch gebildet („nicht jedes Mal“)'],
    nr: 150, titel: 'Mindestens einmal: über das Gegenereignis', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: z4,
    gen: function (r) {
      var k = r.pick(['wuerfel', 'muenze', 'rad', 'treffer', 'treffer']);
      if (k === 'wuerfel') return z4({ k: k, n: r.int(2, 3) });
      if (k === 'muenze') return z4({ k: k, n: r.int(2, 4) });
      if (k === 'rad') return z4({ k: k, n: r.int(2, 3) });
      return z4({ k: k, n: r.int(2, 3), t: r.pick([1, 2, 3, 4, 5]) });
    } });

  /* ===== z5 – Simulation auswerten (M10 LB 2) =====
     p = { s (Situation), N, H, passt } – Gesetz der großen Zahlen: passt, wenn die Abweichung höchstens 2 Standardabweichungen beträgt */
  var SIT = [
    { t: 'zwei Würfel werfen, Ereignis „Augensumme 7“', p: Q(1, 6) },
    { t: 'zwei Würfel werfen, Ereignis „Pasch“ (gleiche Augenzahl)', p: Q(1, 6) },
    { t: 'zwei Münzen werfen, Ereignis „zweimal Kopf“', p: Q(1, 4) },
    { t: 'zwei Münzen werfen, Ereignis „mindestens einmal Kopf“', p: Q(3, 4) },
    { t: 'Ziegenproblem, Strategie „Tür wechseln“, Ereignis „Auto gewonnen“', p: Q(2, 3) },
    { t: 'drei Münzen werfen, Ereignis „dreimal dasselbe“', p: Q(1, 4) }
  ];
  function z5(p) {
    var S = SIT[p.s], rel = Q(p.H, p.N), soll = { b: p.passt ? 'ja' : 'nein' };
    var fb = GW.wahl('b', 'Passt das zur berechneten Wahrscheinlichkeit?', [{ w: 'ja', h: 'ja – die Abweichung ist bei ' + GW.zahl(p.N) + ' Durchläufen klein genug' }, { w: 'nein', h: 'nein – bei ' + GW.zahl(p.N) + ' Durchläufen ist die Abweichung zu groß' }]);
    var felder = [{ id: 'a', art: 'zahl', vor: 'relative Häufigkeit h =' }, fb];
    var tipp = 'Relative Häufigkeit = Anzahl der Treffer : Anzahl der Durchläufe. Bei vielen Durchläufen liegt sie meist nahe an der Wahrscheinlichkeit (Gesetz der großen Zahlen).';
    return {
      frage: 'Mit einem Zufalls-Simulator wurde ' + GW.zahl(p.N) + '-mal simuliert: ' + S.t + '. Das Ereignis trat ' + GW.zahl(p.H) + '-mal ein. Berechnet ist P = ' + z(S.p) + ' ≈ ' + GW.zahl(Math.round(S.p.val() * 1000) / 1000) + '.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, rel);
        if (r.ungueltig) return r;
        if (!w.b) return { ungueltig: true, tipp: 'Noch nicht alles ausgewählt: Passt das zur berechneten Wahrscheinlichkeit?' };
        var falsch = [], tp = '';
        if (!r.ok) { falsch.push('a'); var u = r.z.q; tp = u.eq(Q(p.H)) ? 'Die Anzahl ist die absolute Häufigkeit. Noch durch ' + GW.zahl(p.N) + ' teilen.' : u.eq(rel.mul(Q(100))) ? 'Das ist der Wert in Prozent. Als Dezimalzahl angeben.' : tipp; }
        if (w.b !== soll.b) { falsch.push('b'); if (!tp) tp = 'h mit P ≈ ' + GW.zahl(Math.round(S.p.val() * 1000) / 1000) + ' vergleichen: Bei ' + GW.zahl(p.N) + ' Durchläufen weicht h meist nur um etwa ' + GW.zahl(Math.round(100 / Math.sqrt(p.N) * 10) / 10) + ' Prozentpunkte oder weniger ab.'; }
        return falsch.length ? { ok: false, falsch: falsch, tipp: tp } : { ok: true };
      },
      loesung: 'h = ' + dez(rel) + '; ' + (p.passt ? 'passt' : 'passt nicht'),
      weg: ['h = ' + GW.zahl(p.H) + ' : ' + GW.zahl(p.N) + ' = ' + dez(rel), 'P ≈ ' + GW.zahl(Math.round(S.p.val() * 1000) / 1000) + ', Abweichung ' + GW.zahl(Math.round(Math.abs(rel.val() - S.p.val()) * 1000) / 1000) + (p.passt ? ' – klein, das passt.' : ' – zu groß für so viele Durchläufe: Die Simulation ist vermutlich falsch eingestellt.')],
      muster: { a: txt(rel, true), b: soll.b }, sig: 'z5|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'z5', op: 'auswerten', afb: 'I', k: ['K3', 'K5'], fehler: ['Absolute statt relative Häufigkeit', 'Jede kleine Abweichung als Widerspruch gedeutet', 'Große Abweichung bei vielen Durchläufen hingenommen'],
    nr: 151, titel: 'Simulation auswerten', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: z5,
    gen: function (r) {
      var s = r.int(0, SIT.length - 1), N = r.pick([1000, 2000, 5000, 10000]), P = SIT[s].p.val(), sd = Math.sqrt(P * (1 - P) / N), passt = r.chance(0.6), H;
      for (;;) {
        var d = passt ? r.int(-15, 15) / 10 * sd : (r.chance(0.5) ? 1 : -1) * (r.int(60, 110) / 10 * sd);
        H = Math.round((P + d) * N);
        var dev = Math.abs(H / N - P) / sd;
        if (passt ? dev <= 1.6 : dev >= 5.5) break;
      }
      return z5({ s: s, N: N, H: H, passt: passt });
    } });
  GW.mehr = GW.mehr || {};
  GW.mehr.z5 = [['Zufalls-Simulator', '../m10/m10.2.4_Zufalls-Simulator.html', 'Mathe 10'], ['Ziegenproblem', '../m10/m10.2.4_Ziegenproblem.html', 'Mathe 10']];
  GW.mehr.z1 = [['Würfelduell', '../m10/m10.2.2_Wuerfelduell.html', 'Mathe 10']];

  /* ===== zz – Zuordnen: Ereignis ↔ Rechnung (M10 LB 2) =====
     p = { t (Zehntel), e: [4 Ereignisse; das letzte bleibt übrig], mix } */
  var ZZ = {
    zwei: { t: 'zwei Treffer', f: function (a, b) { return a + ' · ' + a; }, v: function (p) { return p.mul(p); } },
    kein: { t: 'kein Treffer', f: function (a, b) { return b + ' · ' + b; }, v: function (p) { return Q(1).sub(p).pow(2); } },
    genau: { t: 'genau ein Treffer', f: function (a, b) { return '2 · ' + a + ' · ' + b; }, v: function (p) { return Q(2).mul(p).mul(Q(1).sub(p)); } },
    erst: { t: 'erst ein Treffer, dann keiner', f: function (a, b) { return a + ' · ' + b; }, v: function (p) { return p.mul(Q(1).sub(p)); } },
    mind: { t: 'mindestens ein Treffer', f: function (a, b) { return '1 ' + M + ' ' + b + ' · ' + b; }, v: function (p) { return Q(1).sub(Q(1).sub(p).pow(2)); } },
    hoechst: { t: 'höchstens ein Treffer', f: function (a, b) { return '1 ' + M + ' ' + a + ' · ' + a; }, v: function (p) { return Q(1).sub(p.mul(p)); } }
  };
  function zz(p) {
    var pr = Q(p.t, 10), a = dez(pr), b = dez(Q(1).sub(pr));
    return GW.zuordAufgabe(GW.rng(p.mix), {
      frage: 'Ein Spieler schießt zweimal auf eine Torwand und trifft jedes Mal mit der Wahrscheinlichkeit ' + a + '. Jedem Ereignis die passende Rechnung zuordnen (eine bleibt übrig):',
      links: p.e.slice(0, 3).map(function (k) { return ZZ[k].t; }),
      rechts: p.e.map(function (k, i) { return { h: ZZ[k].f(a, b), zu: i < 3 ? i : -1 }; }),
      tipp: 'Baum mit T (Treffer, ' + a + ') und V (vorbei, ' + b + ') skizzieren. „Genau ein Treffer“ hat zwei Pfade, „mindestens“ und „höchstens“ gehen am schnellsten über das Gegenereignis.',
      weg: p.e.slice(0, 3).map(function (k, i) { return '(' + (i + 1) + ') ' + ZZ[k].f(a, b) + ' = ' + dez(ZZ[k].v(pr)); }).concat([ZZ[p.e[3]].f(a, b) + ' gehört zu „' + ZZ[p.e[3]].t + '“.']),
      sig: 'zz|' + JSON.stringify([p.t, p.e]), daten: p });
  }
  GW.typ({ id: 'zz', op: 'zuordnen', afb: 'II', k: ['K4', 'K6'], fehler: ['„genau ein Treffer“ nur mit einem Pfad', '„mindestens“ und „höchstens“ verwechselt', 'Gegenereignis falsch gebildet'],
    nr: 152, titel: 'Zuordnen: Ereignis und Rechnung', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: zz,
    gen: function (r) {
      for (;;) {
        var t = r.pick([2, 3, 4, 6, 7, 8]), e = r.shuffle(Object.keys(ZZ)).slice(0, 4), pr = Q(t, 10);
        var vs = e.map(function (k) { return ZZ[k].v(pr); });
        if (vs.some(function (v, i) { return vs.some(function (u, j) { return j < i && u.eq(v); }); })) continue;
        return zz({ t: t, e: e, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== zf – Fehler finden: Pfadregeln (M10 LB 2) =====
     p = { v: 'addiert' | 'nenner' | 'pfad' | 'gegen', r, b, n } */
  var ARTEN_Z = [{ w: 'addiert', h: 'Entlang des Pfades addiert statt multipliziert' }, { w: 'nenner', h: 'Ohne Zurücklegen: Anzahl im 2. Zug nicht verringert' },
    { w: 'pfad', h: 'Einen Pfad vergessen' }, { w: 'gegen', h: 'Gegenwahrscheinlichkeit nicht von 1 abgezogen' }];
  function f(n, d) { return GW.frac(n, d); }
  function zfZ(p, err) {
    var n = p.r + p.b;
    if (p.v === 'addiert') {
      return ['P(rot) = ' + f(p.r, n), err ? 'P(beide rot) = ' + f(p.r, n) + ' + ' + f(p.r, n) : 'P(beide rot) = ' + f(p.r, n) + ' · ' + f(p.r, n),
        'P(beide rot) = ' + z(err ? Q(2 * p.r, n) : Q(p.r * p.r, n * n))];
    }
    if (p.v === 'nenner') {
      var d2 = err ? n : n - 1;
      return ['1. Zug: P(rot) = ' + f(p.r, n), '2. Zug: P(rot) = ' + f(p.r - 1, d2), 'P(beide rot) = ' + f(p.r, n) + ' · ' + f(p.r - 1, d2) + ' = ' + z(Q(p.r * (p.r - 1), n * d2))];
    }
    if (p.v === 'pfad') {
      var rb = Q(p.r * p.b, n * (n - 1));
      return ['P(rot, dann blau) = ' + f(p.r, n) + ' · ' + f(p.b, n - 1) + ' = ' + z(rb), 'P(blau, dann rot) = ' + f(p.b, n) + ' · ' + f(p.r, n - 1) + ' = ' + z(rb),
        err ? 'P(genau eine rot) = ' + z(rb) : 'P(genau eine rot) = ' + z(rb) + ' + ' + z(rb) + ' = ' + z(rb.mul(Q(2)))];
    }
    var ge = Q(5, 6).pow(p.n);
    return ['Gegenereignis: keine Sechs', 'P(keine Sechs) = ' + '(' + f(5, 6) + ')<sup>' + p.n + '</sup> = ' + z(ge), err ? 'P(mindestens eine Sechs) = ' + z(ge) : 'P(mindestens eine Sechs) = 1 ' + M + ' ' + z(ge) + ' = ' + z(Q(1).sub(ge))];
  }
  function zf(p) {
    var term = p.v === 'gegen' ? 'Ein Würfel wird ' + p.n + '-mal geworfen. Gesucht: P(mindestens eine Sechs).'
      : 'In einer Urne liegen ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Es werden zwei Kugeln ' + (p.v === 'addiert' ? 'mit' : 'ohne') + ' Zurücklegen gezogen. Gesucht: ' + (p.v === 'pfad' ? 'P(genau eine rot).' : 'P(beide rot).');
    var k = { addiert: 2, nenner: 2, pfad: 3, gegen: 3 }[p.v];
    return GW.fehlerAufgabe({ term: term, schritte: zfZ(p, true), k: k, art: p.v, arten: ARTEN_Z, richtig: zfZ(p, false), sig: 'zf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'zf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Pfadwahrscheinlichkeiten addiert', 'Ohne Zurücklegen den Nenner nicht verkleinert', 'Einen Pfad vergessen', 'Gegenwahrscheinlichkeit nicht von 1 abgezogen'],
    nr: 153, titel: 'Fehler finden: Pfadregeln', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: zf,
    gen: function (r) {
      var v = r.pick(['addiert', 'nenner', 'pfad', 'gegen']);
      if (v === 'gegen') return zf({ v: v, n: r.int(2, 3) });
      for (;;) { var rr = r.int(2, 6), bb = r.int(2, 6); if (rr + bb <= 10 && rr !== bb && (v !== 'addiert' || 2 * rr < rr + bb)) return zf({ v: v, r: rr, b: bb }); }
    } });

  /* ===== ze – Entscheiden und begründen: zusammengesetzte Zufallsexperimente (M10 LB 2) ===== */
  function ze(p) {
    var o = { sig: 'ze|' + JSON.stringify(p), daten: p };
    if (p.t === 'laplace') {
      o.aussage = 'Bei zwei Münzwürfen kann man 0-, 1- oder 2-mal Kopf werfen. Also ist P(genau einmal Kopf) = ' + GW.frac(1, 3) + '.'; o.wahr = false;
      o.R = 'Die drei Möglichkeiten sind nicht gleich wahrscheinlich. Im Baum gibt es vier gleich wahrscheinliche Pfade KK, KZ, ZK, ZZ; zwei davon haben genau einmal Kopf: P = ' + GW.frac(1, 2) + '.';
      o.G = 'Es gibt drei mögliche Anzahlen, und eine davon ist gefragt – also ' + GW.frac(1, 3) + '.';
      o.S = 'Kopf und Zahl sind bei einer Münze gleich wahrscheinlich.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass die Anzahlen 0, 1, 2 gleich wahrscheinlich sind.';
    } else if (p.t === 'serie') {
      o.aussage = 'Nach ' + p.n + '-mal Zahl hintereinander ist beim nächsten Münzwurf Kopf wahrscheinlicher als Zahl.'; o.wahr = false;
      o.R = 'Die Münze hat kein Gedächtnis: Jeder Wurf ist unabhängig von den vorigen, P(Kopf) bleibt ' + GW.frac(1, 2) + '.';
      o.G = 'Auf Dauer kommt Kopf etwa gleich oft wie Zahl, also muss Kopf jetzt aufholen.';
      o.S = 'Die Wahrscheinlichkeit für ' + p.n + '-mal Zahl hintereinander ist (' + GW.frac(1, 2) + ')<sup>' + p.n + '</sup> und damit klein.';
      o.warumS = 'Das stimmt, betrifft aber die ganze Serie – nicht den nächsten einzelnen Wurf.';
    } else if (p.t === 'mal') {
      o.aussage = 'Wirft man einen Würfel ' + p.n + '-mal, so ist P(mindestens eine Sechs) = ' + p.n + ' · ' + GW.frac(1, 6) + ' = ' + z(Q(p.n, 6)) + '.'; o.wahr = false;
      o.R = 'Mehrere Sechsen würden so mehrfach gezählt. Richtig: 1 ' + M + ' (' + GW.frac(5, 6) + ')<sup>' + p.n + '</sup> = ' + z(Q(1).sub(Q(5, 6).pow(p.n))) + '.';
      o.G = 'Bei jedem Wurf ist die Wahrscheinlichkeit ' + GW.frac(1, 6) + ', bei ' + p.n + ' Würfen also ' + p.n + '-mal so groß.';
      o.S = 'Mit mehr Würfen wird „mindestens eine Sechs“ wahrscheinlicher.';
      o.warumS = 'Das stimmt, sagt aber nichts darüber, ob die Rechnung ' + p.n + ' · ' + GW.frac(1, 6) + ' richtig ist.';
    } else if (p.t === 'ohne') {
      var n = p.r + p.b;
      o.aussage = 'Eine Urne enthält ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Beim Ziehen ohne Zurücklegen ist die zweite Kugel genauso wahrscheinlich rot wie die erste.'; o.wahr = true;
      o.R = 'P(2. Kugel rot) = ' + f(p.r, n) + ' · ' + f(p.r - 1, n - 1) + ' + ' + f(p.b, n) + ' · ' + f(p.r, n - 1) + ' = ' + z(Q(p.r, n)) + ' – genauso viel wie P(1. Kugel rot).';
      o.G = 'Nach dem ersten Zug fehlt eine Kugel, deshalb ändert sich die Wahrscheinlichkeit für rot immer.';
      o.S = 'Ohne Zurücklegen ändert sich der Nenner im zweiten Zug.';
      o.warumS = 'Das stimmt, zeigt aber nicht, wie groß P(2. Kugel rot) insgesamt ist – dazu beide Pfade addieren.';
    } else {   // summe
      o.aussage = 'In jedem Baumdiagramm ergeben alle Pfadwahrscheinlichkeiten zusammen 1.'; o.wahr = true;
      o.R = 'Die Pfade stehen für alle möglichen Ergebnisse, und genau eines davon tritt ein: Die Summe ist P(sicheres Ereignis) = 1.';
      o.G = 'Pfadwahrscheinlichkeiten werden multipliziert, das Ergebnis ist also kleiner als 1.';
      o.S = 'An jeder Verzweigung ergeben die Äste zusammen 1.';
      o.warumS = 'Das stimmt, betrifft aber die Äste an einer Verzweigung, nicht die Summe der Pfade.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ze', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Nicht gleich wahrscheinliche Ergebnisse als Laplace-Experiment behandelt', 'Spielerfehlschluss („Kopf ist jetzt fällig“)', '„mindestens einmal“ als n · p gerechnet'],
    nr: 154, titel: 'Entscheiden und begründen: Zufallsexperimente', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: ze,
    gen: function (r) {
      var t = r.pick(['laplace', 'laplace', 'serie', 'mal', 'mal', 'ohne', 'summe']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'serie') p.n = r.int(3, 6);
      if (t === 'mal') p.n = r.int(2, 4);
      if (t === 'ohne') { do { p.r = r.int(2, 6); p.b = r.int(2, 6); } while (p.r === p.b || p.r + p.b > 10); }
      return ze(p);
    } });

  /* ===== zu – Umkehraufgabe: Urne angeben (M10 LB 2) =====
     p = { v: 'mit' | 'ohne', z, n (Zielwahrscheinlichkeit z/n) } – jede passende Urne mit höchstens 20 Kugeln gilt */
  function zuP(v, r, b) { var n = r + b; return v === 'mit' ? Q(r * r, n * n) : Q(r * (r - 1), n * (n - 1)); }
  function zuLoes(v, ziel) { for (var n = 2; n <= 20; n++) for (var r = 1; r < n; r++) if (zuP(v, r, n - r).eq(ziel)) return [r, n - r]; return null; }
  function zu(p) {
    var ziel = Q(p.z, p.n), mu = zuLoes(p.v, ziel);
    var tipp = p.v === 'mit' ? 'Mit Zurücklegen gilt P(beide rot) = (Anteil rot)². Welcher Anteil ergibt quadriert ' + z(ziel) + '?' : 'Ohne Zurücklegen: P(beide rot) = r/n · (r − 1)/(n − 1). Kleine Urnen ausprobieren, z. B. n = ' + (mu[0] + mu[1]) + '.';
    return {
      frage: 'Eine Urne mit roten und blauen Kugeln angeben (zusammen höchstens 20), sodass beim zweimaligen Ziehen <b>' + (p.v === 'mit' ? 'mit' : 'ohne') + ' Zurücklegen</b> gilt: P(beide rot) = ' + z(ziel) + '.', term: '',
      felder: [{ id: 'r', art: 'zahl', vor: 'rote Kugeln:' }, { id: 'b', art: 'zahl', vor: 'blaue Kugeln:' }], tipp: tipp,
      pruefe: function (w) {
        var rr = GW.pruefZahl(w.r, Q(0)), rb = GW.pruefZahl(w.b, Q(0));
        if (rr.ungueltig) return rr; if (rb.ungueltig) return rb;
        var r = rr.z.q, b = rb.z.q;
        if (!r.isInt() || !b.isInt() || r.n < 0 || b.n < 0) return { ok: false, tipp: 'Anzahlen von Kugeln sind natürliche Zahlen.' };
        if (r.n + b.n > 20) return { ok: false, tipp: 'Zusammen höchstens 20 Kugeln.' };
        if (r.n + b.n < 2 || (p.v === 'ohne' && r.n + b.n < 2)) return { ok: false, tipp: 'Für zwei Züge braucht die Urne mindestens 2 Kugeln.' };
        var P = zuP(p.v, r.n, b.n);
        if (P.eq(ziel)) return { ok: true };
        if (Q(r.n, r.n + b.n).eq(ziel)) return { ok: false, tipp: 'So ist die Wahrscheinlichkeit für <b>eine</b> rote Kugel ' + z(ziel) + '. Für zweimal rot wird multipliziert. ' + tipp };
        if (p.v === 'ohne' && zuP('mit', r.n, b.n).eq(ziel)) return { ok: false, tipp: 'Das passt mit Zurücklegen. Ohne Zurücklegen ist im 2. Zug eine rote Kugel weniger da.' };
        return { ok: false, tipp: 'Probe: Mit ' + r.n + ' roten und ' + b.n + ' blauen Kugeln ist P(beide rot) = ' + z(P) + '. ' + tipp };
      },
      loesung: 'z. B. ' + mu[0] + ' rote und ' + mu[1] + ' blaue Kugeln (jede passende Urne gilt)',
      weg: [p.v === 'mit' ? 'P(rot) = ' + f(mu[0], mu[0] + mu[1]) + ', P(beide rot) = ' + f(mu[0], mu[0] + mu[1]) + ' · ' + f(mu[0], mu[0] + mu[1]) + ' = ' + z(ziel)
        : 'P(beide rot) = ' + f(mu[0], mu[0] + mu[1]) + ' · ' + f(mu[0] - 1, mu[0] + mu[1] - 1) + ' = ' + z(ziel), 'Auch jede andere Urne mit demselben Ergebnis ist richtig.'],
      muster: { r: String(mu[0]), b: String(mu[1]) }, stoer: { r: String(p.z), b: String(p.n - p.z) }, sig: 'zu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'zu', op: 'angeben', afb: 'III', k: ['K2', 'K3'], fehler: ['Anteil für eine Kugel statt für zwei angegeben', 'Mit und ohne Zurücklegen verwechselt', 'Wahrscheinlichkeit größer als 1 bzw. mehr Kugeln als erlaubt'],
    nr: 155, titel: 'Umkehraufgabe: Urne angeben', jg: 10, lb: '2', thema: 'Zusammengesetzte Zufallsexperimente', make: zu,
    gen: function (r) {
      if (r.chance(0.5)) { var c = r.pick([[1, 4], [1, 9], [4, 9], [1, 16], [9, 16], [4, 25], [9, 25], [16, 25], [1, 25]]); return zu({ v: 'mit', z: c[0], n: c[1] }); }
      var d = r.pick([[1, 2], [1, 3], [1, 6], [1, 10], [2, 5], [3, 10], [1, 15], [2, 7], [1, 5]]); return zu({ v: 'ohne', z: d[0], n: d[1] });
    } });
})(typeof window !== 'undefined' ? window : globalThis);
