/* Grundwissen-Trainer – Jgst. 7 LB 2: Symmetrie und Winkel (Paket 31, 12/2026)
   ya Symmetrien erkennen, yb/yc spiegeln, yd/yg Grundkonstruktionen, yh Vierecke, yi–yj Winkel an Geraden, yk/yl Winkelsummen,
   ym parallel?, yn Fehler finden, yo Entscheiden, yp Umkehraufgabe. Skizzen: GW.svgGeo (gw/geo.js). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', TH = 'Symmetrie und Winkel';
  function n(x) { return (x < 0 ? M : '') + Math.abs(x); }
  function pk(N, p) { return '<span class="nw">' + N + '(' + n(p[0]) + ' | ' + n(p[1]) + ')</span>'; }
  function typ(d) { d.jg = 7; d.lb = '2'; d.thema = TH; GW.typ(d); }
  function pickN(r, l, k) { return r.shuffle(l).slice(0, k); }
  /* Zahlfeld mit typischen Falschantworten: fall = [[Wert, Tipp], …] */
  function zahlF(soll, fall, tipp, id) {
    return function (w) {
      var r = GW.pruefZahl(w[id || 'a'], Q(soll)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val();
      for (var i = 0; i < fall.length; i++) if (fall[i][0] !== soll && u === fall[i][0]) return { ok: false, tipp: fall[i][1] };
      return { ok: false, tipp: tipp };
    };
  }
  /* zwei Koordinaten: Felder x, y; fall = [[x, y, Tipp], …] */
  var PF = function (N) { return ['x', 'y'].map(function (k) { return { id: k, art: 'zahl', vek: 'p', vekVor: N, zeile: true, vor: k + '-Koordinate' }; }); };
  function pruefP(soll, fall, tipp) {
    return function (w) {
      var a = GW.pruefZahl(w.x, Q(soll[0])), b = GW.pruefZahl(w.y, Q(soll[1])); if (a.ungueltig) return a; if (b.ungueltig) return b; if (a.ok && b.ok) return { ok: true };
      var u = a.z.q.val(), v = b.z.q.val();
      for (var i = 0; i < fall.length; i++) if (u === fall[i][0] && v === fall[i][1]) return { ok: false, tipp: fall[i][2] };
      if (u === soll[1] && v === soll[0]) return { ok: false, tipp: 'Die Koordinaten sind vertauscht: Zuerst kommt die x-Koordinate (nach rechts), dann die y-Koordinate (nach oben).' };
      return { ok: false, tipp: (a.ok ? 'Die x-Koordinate stimmt. ' : b.ok ? 'Die y-Koordinate stimmt. ' : '') + tipp };
    };
  }

  GW.punktF = PF; GW.pruefPunkt = pruefP; GW.ptxt = pk;   // auch für Jgst. 5 und 8 (figuren5.js, funktion8.js)

  /* ===== ya – Symmetrie erkennen: Figuren als Eckenlisten ===== */
  function reg(k, r2) { var l = []; for (var i = 0; i < (r2 ? 2 * k : k); i++) { var w = Math.PI / 2 + i * 2 * Math.PI / (r2 ? 2 * k : k), R = r2 && i % 2 ? r2 : 2; l.push([R * Math.cos(w), R * Math.sin(w)]); } return l; }
  var FIG = [   // [Ecken, Achsen, punktsymmetrisch, Grund]
    [[[0, 0], [5, 0], [5, 3], [0, 3]], 2, 1, 'Rechteck: zwei Achsen durch die Seitenmitten. Die Diagonalen sind keine Achsen.'],
    [[[0, 0], [3, 0], [3, 3], [0, 3]], 4, 1, 'Quadrat: zwei Achsen durch die Seitenmitten und die zwei Diagonalen.'],
    [[[0, 0], [2, 3.2], [4, 0], [2, -3.2]], 2, 1, 'Raute: Die zwei Diagonalen sind Achsen.'],
    [[[0, 0], [4.5, 0], [6, 2.5], [1.5, 2.5]], 0, 1, 'Parallelogramm: keine Achse, aber eine halbe Drehung um den Diagonalenschnittpunkt bringt es auf sich selbst.'],
    [reg(3), 3, 0, 'Gleichseitiges Dreieck: drei Achsen, je durch eine Ecke und die Mitte der Gegenseite.'],
    [[[0, 0], [3, 0], [1.5, 4]], 1, 0, 'Gleichschenkliges Dreieck: eine Achse durch die Spitze.'],
    [reg(5), 5, 0, 'Regelmäßiges Fünfeck: fünf Achsen, aber keine Punktsymmetrie (ungerade Eckenzahl).'],
    [reg(6), 6, 1, 'Regelmäßiges Sechseck: drei Achsen durch Ecken, drei durch Seitenmitten.'],
    [[[0, 0], [2, 1.6], [6, 0], [2, -1.6]], 1, 0, 'Drachenviereck: nur eine Diagonale ist Achse.'],
    [[[0, 0], [6, 0], [4.5, 2.6], [1.5, 2.6]], 1, 0, 'Gleichschenkliges Trapez: eine Achse durch die Mitten der parallelen Seiten.'],
    [[[0, 0], [5, 0], [0, 3]], 0, 0, 'Rechtwinkliges Dreieck mit drei verschieden langen Seiten: keine Symmetrie.'],
    [[[0, 1], [3, 1], [3, 0], [5, 2], [3, 4], [3, 3], [0, 3]], 1, 0, 'Pfeil: eine Achse in Pfeilrichtung.'],
    [[[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]], 4, 1, 'Kreuz mit gleich langen Armen: vier Achsen wie beim Quadrat.'],
    [[[2, 0], [3, 0], [3, 1], [5, 1], [5, 2], [3, 2], [3, 3], [2, 3], [2, 2], [0, 2], [0, 1], [2, 1]], 2, 1, 'Kreuz mit verschieden langen Armen: zwei Achsen längs der Arme.'],
    [[[0, 0], [3, 0], [3, 2], [5, 2], [5, 3], [2, 3], [2, 1], [0, 1]], 0, 1, 'Z-Form: keine Achse, aber punktsymmetrisch.'],
    [[[0, 0], [4, 0], [4, 1], [1, 1], [1, 3], [0, 3]], 0, 0, 'L-Form mit verschieden langen Schenkeln: keine Symmetrie.'],
    [reg(5, 0.9), 5, 0, 'Stern mit fünf Zacken: fünf Achsen, keine Punktsymmetrie.'],
    [reg(4, 0.8), 4, 1, 'Stern mit vier Zacken: vier Achsen und punktsymmetrisch.']
  ];
  function ya(p) {
    var f = FIG[p.i], P = {}, nm = {}, ec = f[0].map(function (q, j) { P['E' + j] = q; nm['E' + j] = false; return 'E' + j; });
    var felder = [{ id: 'a', art: 'zahl', vor: 'Anzahl der Symmetrieachsen:', nach: '' }, GW.wahl('p', 'Punktsymmetrisch?', [{ w: 'ja', h: 'ja' }, { w: 'nein', h: 'nein' }], { klein: true, beamer: false })];
    return {
      frage: 'Wie viele Symmetrieachsen hat die Figur, und ist sie punktsymmetrisch?', term: '', satz: true, felder: felder, tipp: 'Achse: falten. Punktsymmetrie: um 180° drehen. Passt die Figur dann auf sich selbst?',
      bild: GW.svgGeo({ p: P, el: [['v', ec, 'fl']], n: nm, rot: p.rot, w: 330, h: 190, rand: 14, label: 'Figur mit ' + ec.length + ' Ecken' }),
      pruefe: function (w) {
        var a = GW.pruefZahl(w.a, Q(f[1])); if (a.ungueltig) return a; if (!w.p) return { ungueltig: true, tipp: 'Auch bei „Punktsymmetrisch?“ etwas auswählen.' };
        var ps = (w.p === 'ja') === !!f[2]; if (a.ok && ps) return { ok: true };
        if (!a.ok) return { ok: false, tipp: a.z.q.val() > f[1] ? 'So viele Achsen sind es nicht. Entlang jeder Achse gefaltet müssen beide Hälften genau aufeinanderliegen.' : 'Es gibt noch mehr Achsen. Auch durch Ecken und durch Seitenmitten suchen.' };
        return { ok: false, tipp: 'Die Zahl der Achsen stimmt. Punktsymmetrie heißt: Nach einer halben Drehung (180°) sieht die Figur genauso aus.' };
      },
      loesung: f[1] + (f[1] === 1 ? ' Symmetrieachse, ' : ' Symmetrieachsen, ') + (f[2] ? 'punktsymmetrisch' : 'nicht punktsymmetrisch'), weg: [f[3]], muster: { a: String(f[1]), p: f[2] ? 'ja' : 'nein' }, sig: 'ya|' + p.i + '|' + p.rot, daten: p
    };
  }
  typ({ id: 'ya', nr: 395, titel: 'Achsen- und Punktsymmetrie erkennen', op: 'angeben', afb: 'I', k: ['K4', 'K5'], make: ya,
    fehler: ['Diagonalen im Rechteck für Achsen gehalten', 'Punktsymmetrie mit Achsensymmetrie verwechselt', 'Achsen durch Seitenmitten übersehen'],
    gen: function (r) { return ya({ i: r.int(0, FIG.length - 1), rot: 15 * r.int(0, 23) }); } });

  /* ===== yb – Achsenspiegelung: p = { P, a: 'x' | 'y' | 'v' (x = c) | 'h' (y = c), c } ===== */
  function ks(o) { o.rechts = true; o.x0 = -7; o.x1 = 7; o.y0 = -6; o.y1 = 6; o.S = 20; return GW.svgKS(o); }
  function yb(p) {
    var x = p.P[0], y = p.P[1], v = p.a === 'y' || p.a === 'v', c = p.a === 'v' || p.a === 'h' ? p.c : 0, s = v ? [2 * c - x, y] : [x, 2 * c - y];
    var name = p.a === 'x' ? 'der x-Achse' : p.a === 'y' ? 'der y-Achse' : 'der Geraden <i>g</i>', ab = Math.abs(v ? x - c : y - c);
    var tipp = 'Der Bildpunkt liegt auf der anderen Seite der Achse, genauso weit entfernt (' + ab + (ab === 1 ? ' Kästchen).' : ' Kästchen).');
    var fall = [v ? [x, 2 * c - y, 'Hier wurde an der falschen Richtung gespiegelt. Die Achse verläuft senkrecht, also ändert sich nur die x-Koordinate.'] : [2 * c - x, y, 'Hier wurde an der falschen Richtung gespiegelt. Die Achse verläuft waagrecht, also ändert sich nur die y-Koordinate.'],
      [-x, -y, 'Das ist die Spiegelung am Ursprung. Bei der Achsenspiegelung ändert sich hier nur eine Koordinate.']];
    if (c) fall.push(v ? [-x, y, 'Das ist die Spiegelung an der y-Achse. Die Achse <i>g</i> liegt woanders.'] : [x, -y, 'Das ist die Spiegelung an der x-Achse. Die Achse <i>g</i> liegt woanders.']);
    return {
      frage: 'Den Punkt ' + pk('P', p.P) + ' an ' + name + ' spiegeln. Welche Koordinaten hat der Bildpunkt P′?', term: '', satz: true, felder: PF('P′'), tipp: tipp,
      bild: ks({ pkt: [p.P], txt: [[x, y, 'P', x < 0 ? -12 : 12, y === -1 ? 20 : -8]].concat(c ? [v ? [c, 5, 'g', c < 0 ? -12 : 12, 0] : [6, c, 'g', 0, c < 0 ? 18 : -8]] : []), ger: c ? [v ? [c, -6, c, 6] : [-7, c, 7, c]] : [], label: 'Koordinatensystem mit Punkt P' + (c ? ' und Gerade g' : '') }),
      pruefe: pruefP(s, fall, tipp), loesung: pk('P′', s), weg: [v ? 'Senkrechte Achse: Die y-Koordinate bleibt ' + n(y) + '.' : 'Waagrechte Achse: Die x-Koordinate bleibt ' + n(x) + '.', 'Abstand zur Achse: ' + ab + ', auf der anderen Seite gleich weit'],
      muster: { x: String(s[0]), y: String(s[1]) }, sig: 'yb|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'yb', nr: 396, titel: 'Punkt an einer Achse spiegeln', op: 'bestimmen', afb: 'I', k: ['K4', 'K5'], make: yb,
    fehler: ['Falsche Koordinate geändert', 'An der y-Achse statt an der gegebenen Geraden gespiegelt', 'x- und y-Koordinate vertauscht'],
    gen: function (r) {
      for (;;) {
        var p = { P: [r.int(-6, 6), r.int(-5, 5)], a: r.pick(['x', 'y', 'v', 'h']), c: 0 }; if (p.a === 'v' || p.a === 'h') p.c = r.pick([-2, -1, 1, 2]);
        var v = p.a === 'y' || p.a === 'v', d = v ? p.P[0] - p.c : p.P[1] - p.c, z = 2 * p.c - (v ? p.P[0] : p.P[1]);
        if (!d || Math.abs(z) > (v ? 6 : 5) || !p.P[0] || !p.P[1]) continue; return yb(p);
      }
    } });

  /* ===== yc – Punktspiegelung: p = { v: 'bild' | 'zentrum', P, Z } ===== */
  function yc(p) {
    var P = p.P, Z = p.Z, s = [2 * Z[0] - P[0], 2 * Z[1] - P[1]], dx = Z[0] - P[0], dy = Z[1] - P[1], bild = p.v === 'bild', soll = bild ? s : Z;
    var rt = function (d, a, b) { return d ? Math.abs(d) + ' nach ' + (d > 0 ? a : b) : ''; }, w1 = [rt(dx, 'rechts', 'links'), rt(dy, 'oben', 'unten')].filter(Boolean).join(' und ');
    var tipp = bild ? 'Von P zu Z geht es ' + w1 + '. Von Z aus denselben Weg noch einmal gehen.' : 'Z ist der Mittelpunkt der Strecke [PP′]: für jede Koordinate die Mitte nehmen.';
    return {
      frage: bild ? 'Den Punkt ' + pk('P', P) + ' am Zentrum ' + pk('Z', Z) + ' spiegeln. Welche Koordinaten hat der Bildpunkt P′?' : 'Der Punkt ' + pk('P', P) + ' wird durch eine Punktspiegelung auf ' + pk('P′', s) + ' abgebildet. Wo liegt das Zentrum Z?', term: '', satz: true, felder: PF(bild ? 'P′' : 'Z'), tipp: tipp,
      bild: ks({ pkt: [P, bild ? Z : s], txt: [[P[0], P[1], 'P', P[0] < 0 ? -12 : 12, -8], bild ? [Z[0], Z[1], 'Z', Z[0] < 0 ? -12 : 12, -8] : [s[0], s[1], 'P′', s[0] < 0 ? -14 : 14, -8]], label: 'Koordinatensystem mit zwei Punkten' }),
      pruefe: pruefP(soll, bild ? [[-P[0], -P[1], 'Das ist die Spiegelung am Ursprung (0 | 0). Das Zentrum ist aber Z.'], [2 * P[0] - Z[0], 2 * P[1] - Z[1], 'Hier wurde Z an P gespiegelt. Gesucht ist das Bild von P.']] : [[s[0] - P[0], s[1] - P[1], 'Das ist der Weg von P nach P′. Gesucht ist der Punkt genau in der Mitte.']], tipp),
      loesung: pk(bild ? 'P′' : 'Z', soll), weg: bild ? ['Von P zu Z: ' + w1, 'Von Z aus noch einmal: ' + pk('P′', s)] : ['x-Koordinate: Mitte von ' + n(P[0]) + ' und ' + n(s[0]) + ' ist ' + n(Z[0]), 'y-Koordinate: Mitte von ' + n(P[1]) + ' und ' + n(s[1]) + ' ist ' + n(Z[1]), pk('Z', Z)],
      muster: { x: String(soll[0]), y: String(soll[1]) }, sig: 'yc|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'yc', nr: 397, titel: 'Punkt an einem Zentrum spiegeln', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], make: yc,
    fehler: ['Am Ursprung statt am Zentrum gespiegelt', 'Nur eine Koordinate geändert', 'Zentrum nicht als Mittelpunkt von [PP′] erkannt'],
    gen: function (r) { for (;;) { var P = [r.int(-6, 6), r.int(-5, 5)], Z = [r.int(-3, 3), r.int(-3, 3)], s = [2 * Z[0] - P[0], 2 * Z[1] - P[1]]; if ((!Z[0] && !Z[1]) || Math.abs(s[0]) > 6 || Math.abs(s[1]) > 5 || Math.abs(Z[0] - P[0]) + Math.abs(Z[1] - P[1]) < 2) continue; return yc({ v: r.pick(['bild', 'bild', 'zentrum']), P: P, Z: Z }); } } });

  /* ===== yd – Grundkonstruktion am Zirkelbild: p = { v, a, rot } ===== */
  var GK = { ms: 'Mittelsenkrechte einer Strecke', wh: 'Winkelhalbierende', lf: 'Lot von einem Punkt auf eine Gerade fällen', le: 'Lot in einem Punkt der Geraden errichten' };
  function bogen(M, P, r, zu, d) { var w = Math.atan2(zu[1] - P[M][1], zu[0] - P[M][0]) * 180 / Math.PI; return ['k', M, r, 'zb', w - d, w + d]; }
  function gkBild(p) {
    var P, el, nm = {}, r, h, dir = {}, sw = p.rot * Math.PI / 180;
    if (p.v === 'ms') { r = 1.3 + p.a / 10; h = Math.sqrt(r * r - 1); P = { A: [-1, 0], B: [1, 0], S: [0, h], T: [0, -h] }; el = [['s', 'A', 'B', 'st'], ['g', 'T', 'S', 'pa', 0.25]]; [['A', 'S'], ['A', 'T'], ['B', 'S'], ['B', 'T']].forEach(function (q) { el.push(bogen(q[0], P, r, P[q[1]], 16)); }); dir = { A: [-1, -0.2], B: [1, -0.2] }; nm = { S: false, T: false }; }
    else if (p.v === 'wh') { var w = (40 + 4 * p.a) * Math.PI / 180, e = [Math.cos(w), Math.sin(w)]; P = { S: [0, 0], X: [2.6, 0], Y: [2.6 * e[0], 2.6 * e[1]], P: [1.4, 0], Q: [1.4 * e[0], 1.4 * e[1]] }; var m = [Math.cos(w / 2), Math.sin(w / 2)], b = 1.4 * Math.sin(w / 2), a = 1.4 * Math.cos(w / 2), t = 1.25; P.T = [m[0] * (a + Math.sqrt(t * t - b * b)), m[1] * (a + Math.sqrt(t * t - b * b))];
      el = [['s', 'S', 'X', 'st'], ['s', 'S', 'Y', 'st'], ['g', 'S', 'T', 'pa', 0.001], ['k', 'S', 1.4, 'zb', p.rot ? 0 : 0, w * 180 / Math.PI], bogen('P', P, t, P.T, 16), bogen('Q', P, t, P.T, 16)]; dir = { S: [-1, -0.4], P: [0.2, -1], Q: [-1, 0.3] }; nm = { X: false, Y: false, T: false }; }
    else {
      var hoch = p.v === 'lf' ? 1.2 + p.a / 12 : 0; P = { P: [0, hoch], A: [-1, 0], B: [1, 0], X: [-1.9, 0], Y: [1.9, 0] }; r = 1.5; h = Math.sqrt(r * r - 1); P.S = p.v === 'lf' ? [0, -h] : [0, h];
      el = [['s', 'X', 'Y', 'st'], ['g', p.v === 'lf' ? 'P' : 'P', 'S', 'pa', 0.12]]; var R = Math.sqrt(1 + hoch * hoch); el.push(bogen('P', P, R, P.A, 14), bogen('P', P, R, P.B, 14), bogen('A', P, r, P.S, 16), bogen('B', P, r, P.S, 16));
      nm = { X: false, Y: false, S: false }; dir = { P: p.v === 'lf' ? [1, 0.6] : [0.8, -1], A: [-0.7, -1], B: [0.7, -1] };
    }
    if (p.rot) el.forEach(function (e) { if (e[0] === 'k') { e[4] += p.rot; e[5] += p.rot; } });
    return GW.svgGeo({ p: P, el: el, n: nm, dir: dir, rot: p.rot, w: 360, h: 250, rand: 26, label: 'Konstruktion mit Zirkelbögen und einer Geraden' });
  }
  function yd(p) {
    var ord = GW.rng(p.m).shuffle(['ms', 'wh', 'lf', 'le']), felder = [GW.wahl('a', 'Grundkonstruktion', ord.map(function (k) { return { w: k, h: GK[k] }; }))];
    var WA = { ms: 'Die Bögen um A und B haben denselben Radius. Ihre Schnittpunkte sind von A und B gleich weit entfernt.', wh: 'Der erste Bogen um S trifft beide Schenkel. Die Bögen um P und Q schneiden sich auf der Winkelhalbierenden.', lf: 'P liegt nicht auf der Geraden. Der Bogen um P schneidet sie in A und B, die Bögen um A und B treffen sich auf dem Lot.', le: 'P liegt auf der Geraden. A und B sind von P gleich weit entfernt, die Bögen um A und B treffen sich auf dem Lot.' };
    return {
      frage: 'Welche Grundkonstruktion mit Zirkel und Lineal ist hier zu sehen?', term: '', satz: true, bild: gkBild(p), felder: felder, tipp: 'Was war gegeben: eine Strecke, ein Winkel oder eine Gerade mit einem Punkt?',
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: p.v }, function (f, w) { return (p.v === 'lf' && w.a === 'le') || (p.v === 'le' && w.a === 'lf') ? 'Lot stimmt. Liegt P auf der Geraden (errichten) oder daneben (fällen)?' : 'Was war gegeben: eine Strecke [AB], ein Winkel mit Scheitel S oder eine Gerade mit einem Punkt P?'; }); },
      loesung: GK[p.v], weg: [WA[p.v]], muster: { a: p.v }, sig: 'yd|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'yd', nr: 398, titel: 'Grundkonstruktion am Zirkelbild erkennen', op: 'erkennen', afb: 'I', k: ['K4', 'K6'], make: yd,
    fehler: ['Lot fällen und Lot errichten verwechselt', 'Mittelsenkrechte und Winkelhalbierende verwechselt', 'Nicht darauf geachtet, was gegeben war'],
    gen: function (r) { for (;;) { var x = yd({ v: r.pick(['ms', 'wh', 'lf', 'le']), a: r.int(0, 8), rot: 10 * r.int(0, 35), m: r.int(1, 99) }); if (!GW.geoKoll) return x; } } });

  /* ===== yg – Grundkonstruktion: Schritte ordnen: p = { v, n: [Namen], m } ===== */
  function ygK(p) {
    var a = p.n[0], b = p.n[1], c = p.n[2], d = p.n[3];
    var gr = ' zeichnen. Der Radius ist größer als die Hälfte von [', S = function (x, y) { return [x, y].sort().join(''); };
    if (p.v === 'ms') return ['Kreis um ' + a + gr + S(a, b) + '].', 'Kreis um ' + b + ' mit demselben Radius zeichnen.', 'Die Schnittpunkte ' + c + ' und ' + d + ' der beiden Kreise markieren.', 'Die Gerade durch ' + c + ' und ' + d + ' zeichnen.'];
    if (p.v === 'wh') return ['Kreis um ' + a + ' zeichnen. Er schneidet die Schenkel in ' + b + ' und ' + c + '.', 'Kreis um ' + b + gr + S(b, c) + '].', 'Kreis um ' + c + ' mit demselben Radius zeichnen. Er schneidet den Kreis um ' + b + ' in ' + d + '.', 'Die Halbgerade von ' + a + ' durch ' + d + ' zeichnen.'];
    if (p.v === 'sp') return ['Kreis um ' + a + ' zeichnen. Er schneidet die Achse in ' + b + ' und ' + c + '.', 'Kreis um ' + b + ' durch ' + a + ' zeichnen.', 'Kreis um ' + c + ' durch ' + a + ' zeichnen. Er schneidet den Kreis um ' + b + ' außer in ' + a + ' auch in ' + d + '.', d + ' als Bildpunkt von ' + a + ' beschriften.'];
    return ['Kreis um ' + a + ' zeichnen. Er schneidet die Gerade <i>g</i> in ' + b + ' und ' + c + '.', 'Kreis um ' + b + gr + S(b, c) + '].', 'Kreis um ' + c + ' mit demselben Radius zeichnen. Er schneidet den Kreis um ' + b + ' in ' + d + '.', 'Die Gerade durch ' + a + ' und ' + d + ' zeichnen.'];
  }
  function yg(p) {
    var a = p.n[0], T = { ms: ['Die Mittelsenkrechte der Strecke [' + [a, p.n[1]].sort().join('') + '] konstruieren.', 'Alle Punkte der Mittelsenkrechten sind von beiden Endpunkten gleich weit entfernt.'], wh: ['Die Halbierende des Winkels mit dem Scheitel ' + a + ' konstruieren.', 'Erst gleich lange Stücke auf den Schenkeln, dann ein Punkt, der von beiden gleich weit entfernt ist.'], lf: ['Von ' + a + ' aus das Lot auf die Gerade <i>g</i> fällen (' + a + ' liegt nicht auf <i>g</i>).', 'Erst zwei Punkte auf <i>g</i>, die von ' + a + ' gleich weit entfernt sind.'], le: ['Im Punkt ' + a + ' der Geraden <i>g</i> das Lot errichten.', 'Erst zwei Punkte auf <i>g</i>, die von ' + a + ' gleich weit entfernt sind.'], sp: ['Den Punkt ' + a + ' mit dem Zirkel an einer Achse spiegeln.', 'Jeder Achsenpunkt ist von Punkt und Bildpunkt gleich weit entfernt.'] }[p.v];
    return GW.ordnenAufgabe(GW.rng(p.m), { frage: T[0] + ' Die Schritte in die richtige Reihenfolge bringen:', karten: ygK(p), tipp: 'Welche Punkte müssen schon da sein, damit der Schritt möglich ist? „Derselbe Radius“ geht erst nach einem ersten Kreis.', weg: [T[1]], sig: 'yg|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'yg', nr: 399, titel: 'Grundkonstruktion: Schritte ordnen', op: 'ordnen', afb: 'II', k: ['K2', 'K6'], make: yg,
    fehler: ['Verbunden, bevor die Schnittpunkte da sind', 'Kreis um einen Punkt gezeichnet, den es noch nicht gibt', 'Verschiedene Radien verwendet'],
    gen: function (r) { var v = r.pick(['ms', 'wh', 'lf', 'le', 'sp']), N = { ms: [['A', 'B', 'S', 'T'], ['P', 'Q', 'C', 'D'], ['C', 'D', 'E', 'F']], wh: [['S', 'P', 'Q', 'T'], ['A', 'B', 'C', 'D'], ['B', 'P', 'Q', 'E']], sp: [['P', 'A', 'B', 'P′'], ['Q', 'C', 'D', 'Q′'], ['A', 'S', 'T', 'A′']] }[v] || [['P', 'A', 'B', 'S'], ['Q', 'C', 'D', 'T'], ['A', 'B', 'C', 'D']]; return yg({ v: v, n: r.pick(N), m: r.int(1, 999) }); } });

  /* ===== yh – Vierecke und Symmetrie-Eigenschaften ===== */
  var VE = { qu: ['Quadrat', 'genau vier Symmetrieachsen'], re: ['Rechteck', 'genau zwei Symmetrieachsen, beide durch Seitenmitten'], ra: ['Raute', 'genau zwei Symmetrieachsen, beide sind Diagonalen'], pa: ['Parallelogramm', 'punktsymmetrisch, aber keine Symmetrieachse'], tr: ['gleichschenkliges Trapez', 'genau eine Symmetrieachse, sie geht durch zwei Seitenmitten'], dr: ['Drachenviereck', 'genau eine Symmetrieachse, sie ist eine Diagonale'] };
  var VG = { qu: ['Quadrat', 'vier gleich lange Seiten und vier rechte Winkel'], re: ['Rechteck', 'vier rechte Winkel, aber verschieden lange Nachbarseiten'], ra: ['Raute', 'vier gleich lange Seiten, aber keine rechten Winkel'], pa: ['Parallelogramm', 'gegenüberliegende Seiten parallel, keine rechten Winkel, Nachbarseiten verschieden lang'], tr: ['gleichschenkliges Trapez', 'genau zwei parallele Seiten, die anderen beiden sind gleich lang'], dr: ['Drachenviereck', 'zwei Paare gleich langer Nachbarseiten, keine parallelen Seiten'] };
  function yh(p) {
    var T = p.t ? VG : VE, l = p.s.slice(0, 3);
    return GW.zuordAufgabe(GW.rng(p.m), { frage: 'Welche ' + (p.t ? 'Eigenschaft' : 'Symmetrie') + ' passt? (Kein Sonderfall, eine Karte zu viel)', links: l.map(function (k) { return T[k][0]; }), rechts: p.s.map(function (k, j) { return { h: T[k][1], zu: j < 3 ? j : -1 }; }), lang: true, tipp: 'Skizze zeichnen und in Gedanken falten bzw. drehen.', weg: p.t ? ['Seiten vergleichen: gleich lang, parallel?', 'Winkel vergleichen: rechte Winkel?'] : ['Achsen: durch Seitenmitten oder Diagonalen', 'Punktsymmetrie: halbe Drehung'], sig: 'yh|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'yh', nr: 400, titel: 'Vierecke und Symmetrie zuordnen', op: 'zuordnen', afb: 'I', k: ['K4', 'K6'], make: yh,
    fehler: ['Achsen von Rechteck und Raute verwechselt', 'Parallelogramm für achsensymmetrisch gehalten', 'Drachenviereck und Raute verwechselt'],
    gen: function (r) { return yh({ t: r.pick([0, 0, 1]), s: pickN(r, Object.keys(VE), 4), m: r.int(1, 9999) }); } });

  /* ---------- Doppelkreuzung: Winkel i (0–3) bei A (auf g) und B (auf h); kip = Neigung von h gegen g in Grad ----------
     Strahlen gegen den Uhrzeigersinn: 0 rechts, 1 oben (k), 2 links, 3 unten (k); Winkel i liegt zwischen Strahl i und i + 1 */
  function kreuz(w, kip, marken, rot, ohneP) {
    var t = w * Math.PI / 180, q = kip * Math.PI / 180, e = [Math.cos(t), Math.sin(t)], P = { A: [e[0] * 1.25, e[1] * 1.25], B: [0, 0] };
    function setz(N, d, f) { ['0', '1', '2', '3'].forEach(function (i) { var v = [d, e, [-d[0], -d[1]], [-e[0], -e[1]]][+i]; P[N + i] = [P[N][0] + v[0] * f, P[N][1] + v[1] * f]; }); }
    setz('A', [1, 0], 1.6); setz('B', [Math.cos(q), Math.sin(q)], 1.6);
    var nm = {}; Object.keys(P).forEach(function (k) { nm[k] = false; }); ['A3', 'B1'].forEach(function (k) { delete P[k]; delete nm[k]; });
    P.A3 = P.B; P.B1 = P.A; nm.A3 = null; nm.B1 = null; P.A1 = [P.A[0] + e[0] * 0.95, P.A[1] + e[1] * 0.95]; P.B3 = [-e[0] * 0.95, -e[1] * 0.95];
    var el = [['s', 'A2', 'A0', 'st'], ['s', 'B2', 'B0', 'st'], ['s', 'B3', 'A1', 'st']];
    marken.forEach(function (m) { el.push(['w', m[0], m[0] + m[1], m[0] + (m[1] + 1) % 4, m[2]]); });
    nm.A2 = '~g'; nm.B2 = '~h'; nm.A1 = '~k'; var dir = { A2: [-1, 0.1], B2: [-1, 0.1], A1: e };
    if (ohneP) nm.A1 = false;
    return GW.svgGeo({ p: P, el: el, n: nm, dir: dir, rot: rot || 0, w: 380, h: 270, rand: 28, label: 'Zwei Geraden g und h werden von der Geraden k geschnitten' });
  }
  var PAAR = { sch: 'Scheitelwinkel', neb: 'Nebenwinkel', stu: 'Stufenwinkel', wec: 'Wechselwinkel', kei: 'keines davon' };
  function paar(a, b) { var d = (a[1] - b[1] + 4) % 4; return a[0] === b[0] ? (d === 2 ? 'sch' : 'neb') : d === 0 ? 'stu' : d === 2 ? 'wec' : 'kei'; }
  function innen(i) { return i; }

  /* ===== yi – Winkelpaare benennen ===== */
  function yi(p) {
    var soll = paar(p.a, p.b), felder = [GW.wahl('a', 'α und β sind', ['sch', 'neb', 'stu', 'wec', 'kei'].map(function (k) { return { w: k, h: PAAR[k] }; }), { klein: true })];
    var WA = { sch: 'Beide liegen am selben Schnittpunkt einander gegenüber.', neb: 'Beide liegen am selben Schnittpunkt nebeneinander und ergeben zusammen 180°.', stu: 'An zwei Schnittpunkten in derselben Lage (wie zwei Stufen einer Treppe).', wec: 'An zwei Schnittpunkten auf verschiedenen Seiten von <i>k</i> und verschiedenen Seiten von <i>g</i> bzw. <i>h</i>.', kei: 'Sie liegen an verschiedenen Schnittpunkten, aber weder in gleicher noch in genau entgegengesetzter Lage.' };
    return {
      frage: 'Wie heißt das Winkelpaar α und β?', term: '', satz: true, bild: kreuz(p.w, p.kip, [p.a.concat('α'), p.b.concat('β')], p.rot), felder: felder, tipp: 'Zuerst: Liegen die Winkel am selben Schnittpunkt oder an zwei verschiedenen?',
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function (f, w) { var ein = { sch: 1, neb: 1 }, x = ein[soll], y = ein[w.a]; return x && y ? 'Gleicher Schnittpunkt stimmt. Liegen die Winkel nebeneinander oder einander gegenüber?' : x ? 'Beide Winkel liegen am selben Schnittpunkt.' : y ? 'Die Winkel liegen an zwei verschiedenen Schnittpunkten.' : 'Den einen Winkel in Gedanken entlang von <i>k</i> verschieben. Deckt er dann den anderen, liegt er ihm gegenüber oder daneben?'; }); },
      loesung: PAAR[soll], weg: [WA[soll]], muster: { a: soll }, sig: 'yi|' + JSON.stringify(p), daten: p
    };
  }
  function lage(r) { var a = ['A', r.int(0, 3)], b = [r.pick(['A', 'B', 'B']), r.int(0, 3)]; return r.chance(0.5) ? [a, b] : [[b[0] === 'A' ? 'B' : 'A', a[1]], ['B', b[1]]]; }
  var ROT = [0, 0, 10, -10, 20, 90, 100, 180, 170, 270];
  typ({ id: 'yi', nr: 401, titel: 'Winkelpaare benennen', op: 'benennen', afb: 'I', k: ['K4', 'K6'], make: yi,
    fehler: ['Scheitelwinkel und Nebenwinkel verwechselt', 'Stufenwinkel und Wechselwinkel verwechselt', 'Winkel an zwei Schnittpunkten für Nebenwinkel gehalten'],
    gen: function (r) { for (;;) { var l = lage(r), p = { a: l[0], b: l[1], w: r.pick([50, 55, 60, 65, 70, 110, 115, 120, 125, 130]), kip: r.pick([0, 0, 0, 8, -8]), rot: r.pick(ROT) }; if (p.a[0] === p.b[0] && p.a[1] === p.b[1]) continue; if (paar(p.a, p.b) === 'kei' && r.chance(0.6)) continue; var x = yi(p); if (!GW.geoKoll) return x; } } });

  /* ===== yj – Winkel an parallelen Geraden: p = { v: 'doppel', w, a, b, rot } | { v: 'drei', al, be, f, rot } ===== */
  function gr(w, i) { return i % 2 ? 180 - w : w; }
  function yj(p) {
    var soll, bild, weg, tipp, fall, frage;
    if (p.v === 'doppel') {
      var g = gr(p.w, p.a[1]), art = paar(p.a, p.b); soll = gr(p.w, p.b[1]);
      bild = kreuz(p.w, 0, [p.a.concat(g + '°'), p.b.concat('x')], p.rot); frage = '<i>g</i> und <i>h</i> sind parallel. Den Winkel x berechnen (Skizze maßstäblich):';
      weg = art === 'kei' ? ['Stufenwinkel zu ' + g + '° am anderen Schnittpunkt: auch ' + g + '°', 'x ist dessen Nebenwinkel: 180° ' + M + ' ' + g + '° = ' + soll + '°'] : art === 'neb' ? ['Nebenwinkel: x = 180° ' + M + ' ' + g + '° = ' + soll + '°'] : [PAAR[art] + (art === 'sch' ? ' sind' : ' an parallelen Geraden sind') + ' gleich groß: x = ' + soll + '°'];
      tipp = art === 'kei' || art === 'neb' ? 'Nebenwinkel ergeben zusammen 180°.' + (art === 'kei' ? ' Zuerst den Stufenwinkel am anderen Schnittpunkt suchen.' : '') : 'Scheitel-, Stufen- und Wechselwinkel (an parallelen Geraden) sind gleich groß.';
      fall = [[180 - soll, soll === g ? 'Die beiden Winkel sind gleich groß, sie ergänzen sich nicht zu 180°.' : 'Die beiden Winkel sind nicht gleich groß: Einer ist spitz, der andere stumpf. Zusammen ergeben sie 180°.']];
    } else {   // Dreieck zwischen den Parallelen: C auf g, A und B auf h; p.f: 'ga' (γ aus den Winkeln an g), 'be' (β aus γ und dem linken Winkel an g)
      var ga = 180 - p.al - p.be, a = 1 / Math.tan(p.al * Math.PI / 180), b = 1 / Math.tan(p.be * Math.PI / 180), P = { A: [-a, 0], B: [b, 0], C: [0, 1], L: [-a - 0.7, 1], R: [b + 0.7, 1], U: [-a - 0.7, 0], V: [b + 0.7, 0] };
      var el = [['s', 'L', 'R', 'st'], ['s', 'U', 'V', 'st'], ['s', 'A', 'C', 'st'], ['s', 'B', 'C', 'st']]; frage = '<i>g</i> und <i>h</i> sind parallel. Den Winkel x berechnen (Skizze maßstäblich):';
      if (p.f === 'ga') { soll = ga; el.push(['w', 'A', 'B', 'C', p.al + '°'], ['w', 'C', 'R', 'B', p.be + '°'], ['w', 'C', 'A', 'B', 'x']); weg = ['Wechselwinkel zu ' + p.al + '° bei C (links): auch ' + p.al + '°', 'Bei C liegen drei Winkel auf einer Geraden: ' + p.al + '° + x + ' + p.be + '° = 180°', 'x = ' + ga + '°']; fall = [[p.al + p.be, 'Das ist die Summe der beiden anderen Winkel. Bis 180° fehlt noch x.'], [180 - p.al, 'Auch der Winkel ' + p.be + '° gehört zum gestreckten Winkel bei C.'], [180 - p.be, 'Auch der Wechselwinkel zu ' + p.al + '° gehört zum gestreckten Winkel bei C.']]; }
      else { soll = p.be; el.push(['w', 'C', 'L', 'A', p.al + '°'], ['w', 'C', 'A', 'B', ga + '°'], ['w', 'B', 'A', 'C', 'x']); weg = ['Bei C bis zum gestreckten Winkel: 180° ' + M + ' ' + p.al + '° ' + M + ' ' + ga + '° = ' + p.be + '°', 'x ist dazu Wechselwinkel, also x = ' + p.be + '°']; fall = [[p.al, 'Der Wechselwinkel zu ' + p.al + '° liegt bei A, nicht bei B.'], [180 - ga, 'Auch der Winkel ' + p.al + '° muss noch abgezogen werden.'], [p.al + ga, 'Das ist die Summe. Bis 180° fehlt noch x.']]; }
      tipp = 'Wechselwinkel an parallelen Geraden sind gleich groß. Bei C ergeben alle drei Winkel zusammen 180°.';
      bild = GW.svgGeo({ p: P, el: el, n: { L: '~g', U: '~h', R: false, V: false }, dir: { L: [-1, 0], U: [-1, 0], C: [0, 1], A: [-0.3, -1], B: [0.3, -1] }, rot: p.rot, w: 420, h: 240, rand: 30, label: 'Dreieck ABC zwischen zwei parallelen Geraden g und h' });
    }
    return { frage: frage, term: '', satz: true, bild: bild, felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: '°' }], tipp: tipp, pruefe: zahlF(soll, fall, tipp), loesung: 'x = ' + soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'yj|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'yj', nr: 402, titel: 'Winkel an parallelen Geraden berechnen', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], make: yj,
    fehler: ['Winkel gleichgesetzt, die sich zu 180° ergänzen', 'Nebenwinkel nicht erkannt', 'Wechselwinkel an der falschen Ecke gesucht'],
    gen: function (r) {
      for (;;) {
        var p;
        if (r.chance(0.65)) { var l = lage(r); p = { v: 'doppel', w: r.pick([1, -1]) * r.int(18, 42) + 90, a: l[0], b: l[1], rot: r.pick(ROT) }; if (p.a[0] === p.b[0]) continue; }
        else { p = { v: 'drei', al: r.int(40, 75), be: r.int(40, 75), f: r.pick(['ga', 'be']), rot: r.pick([0, 0, 180, 10, -10]) }; if (p.al === p.be || p.al + p.be > 140) continue; }
        var x = yj(p); if (!GW.geoKoll) return x;
      }
    } });

  /* ===== yk – Winkelsumme im Dreieck: p = { v: 'innen' | 'aussen' | 'teil', al, be, rot } ===== */
  function yk(p) {
    var a = p.al, b = p.be, c = 180 - a - b, ta = Math.tan(a * Math.PI / 180), P = { A: [0, 0], B: [4, 0] }, k = 4 * Math.sin(b * Math.PI / 180) / Math.sin(c * Math.PI / 180); P.C = [k * Math.cos(a * Math.PI / 180), k * Math.sin(a * Math.PI / 180)];
    var el = [['s', 'A', 'B', 'st'], ['s', 'A', 'C', 'st'], ['s', 'B', 'C', 'st']], soll, weg, fall, tipp, nm = {}, dir = {};
    if (p.v === 'innen') { soll = c; el.push(['w', 'A', 'B', 'C', a + '°'], ['w', 'B', 'A', 'C', b + '°'], ['w', 'C', 'A', 'B', 'x']); weg = ['x = 180° ' + M + ' ' + a + '° ' + M + ' ' + b + '° = ' + c + '°']; tipp = 'Alle drei Winkel im Dreieck ergeben zusammen 180°.'; fall = [[a + b, 'Das ist die Summe der beiden gegebenen Winkel. Bis 180° fehlt noch x.'], [360 - a - b, 'Die Winkelsumme im Dreieck ist 180°, nicht 360°.'], [90 - a, 'Ein rechter Winkel ist nicht gegeben.'], [180 - a, 'Auch den zweiten Winkel abziehen.']]; }
    else {   // Außenwinkel bei B gegeben, Winkel bei A gegeben oder gesucht
      P.D = [5.5, 0]; nm.D = false; dir.B = [0.05, -1]; el.push(['s', 'B', 'D', 'st'], ['w', 'B', 'D', 'C', (180 - b) + '°']); var ga = p.v === 'aussen'; soll = ga ? c : a; el.push(['w', 'A', 'B', 'C', ga ? a + '°' : 'x'], ['w', 'C', 'A', 'B', ga ? 'x' : c + '°']);
      var ge = ga ? a : c; tipp = 'Zuerst den Nebenwinkel im Dreieck bei B berechnen.'; weg = ['Winkel im Dreieck bei B: 180° ' + M + ' ' + (180 - b) + '° = ' + b + '°', 'x = 180° ' + M + ' ' + b + '° ' + M + ' ' + ge + '° = ' + soll + '°'];
      fall = [[b, 'Das ist der Winkel im Dreieck bei B. Jetzt noch die Winkelsumme nutzen.'], [180 - (180 - b) - ge, 'Der Winkel ' + (180 - b) + '° liegt außerhalb des Dreiecks. Zuerst den Nebenwinkel berechnen.'], [180 - ge, 'Auch den Winkel im Dreieck bei B abziehen.']];
    }
    return { frage: 'Den Winkel x berechnen (Skizze maßstäblich):', term: '', satz: true, bild: GW.svgGeo({ p: P, el: el, n: nm, dir: dir, rot: p.rot, gruppe: [['A', 'B', 'C']], w: 390, h: 250, label: 'Dreieck ABC' + (p.v === 'innen' ? '' : ' mit Außenwinkel bei B') }), felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: '°' }], tipp: tipp, pruefe: zahlF(soll, fall, tipp), loesung: 'x = ' + soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'yk|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'yk', nr: 403, titel: 'Winkelsumme im Dreieck', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], make: yk,
    fehler: ['Summe der gegebenen Winkel als Ergebnis genommen', 'Außenwinkel wie einen Innenwinkel behandelt', 'Mit 360° gerechnet'],
    gen: function (r) { for (;;) { var p = { v: r.pick(['innen', 'innen', 'aussen', 'teil']), al: r.int(28, 105), be: r.int(28, 105), rot: r.pick([0, 0, 180, 30, 90, 150, 240, 300]) }, c = 180 - p.al - p.be; if (c < 28 || c > 110) continue; var x = yk(p); if (!GW.geoKoll) return x; } } });

  /* ===== yl – Winkelsumme im Vieleck: p = { v: 'summe' | 'fehlt' | 'reg', n, w? } ===== */
  var ECKN = { 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck', 7: 'Siebeneck', 8: 'Achteck', 9: 'Neuneck', 10: 'Zehneck', 12: 'Zwölfeck' };
  function yl(p) {
    var S = (p.n - 2) * 180, E = ECKN[p.n], frage, soll, weg = ['Ein ' + E + ' lässt sich von einer Ecke aus in ' + (p.n - 2) + ' Dreiecke zerlegen.', 'Winkelsumme: ' + (p.n - 2) + ' · 180° = ' + S + '°'], tipp = 'Das Vieleck von einer Ecke aus in Dreiecke zerlegen und zählen.', fall = [[p.n * 180, 'Es entstehen nicht ' + p.n + ', sondern nur ' + (p.n - 2) + ' Dreiecke.'], [360, '360° gilt nur für Vierecke.']];
    if (p.v === 'summe') { frage = 'Wie groß ist die Summe aller Innenwinkel in einem ' + E + '?'; soll = S; }
    else if (p.v === 'reg') { frage = 'Wie groß ist jeder Innenwinkel in einem regelmäßigen ' + E + '?'; soll = S / p.n; weg.push('ein Winkel: ' + S + '° : ' + p.n + ' = ' + soll + '°'); fall.unshift([S, 'Das ist die Summe aller Winkel. Im regelmäßigen ' + E + ' sind alle ' + p.n + ' Winkel gleich groß.'], [360 / p.n, 'Das ist der Winkel am Mittelpunkt, nicht der Innenwinkel an der Ecke.']); }
    else { var su = p.w.reduce(function (a, b) { return a + b; }, 0); soll = S - su; frage = 'In einem ' + E + ' sind ' + p.w.length + ' Winkel bekannt: ' + p.w.map(function (x) { return x + '°'; }).join(', ') + '. Wie groß ist der letzte Winkel?'; weg.push('letzter Winkel: ' + S + '° ' + M + ' ' + su + '° = ' + soll + '°'); fall.unshift([su, 'Das ist die Summe der bekannten Winkel. Bis zur Winkelsumme fehlt noch der letzte.'], [S, 'Das ist die Winkelsumme. Jetzt noch die bekannten Winkel abziehen.']); }
    return { frage: frage, term: '', satz: true, felder: [{ id: 'a', art: 'zahl', vor: '', nach: '°' }], tipp: tipp, pruefe: zahlF(soll, fall, tipp), loesung: soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'yl|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'yl', nr: 404, titel: 'Winkelsumme im Vieleck', op: 'berechnen', afb: 'II', k: ['K1', 'K5'], make: yl,
    fehler: ['Eckenzahl mal 180° gerechnet', 'Immer 360° genommen', 'Bei regelmäßigen Vielecken nicht durch die Eckenzahl geteilt'],
    gen: function (r) {
      for (;;) {
        var v = r.pick(['summe', 'fehlt', 'fehlt', 'reg']); if (v === 'reg') return yl({ v: v, n: r.pick([5, 6, 8, 9, 10, 12]) }); if (v === 'summe') return yl({ v: v, n: r.pick([5, 6, 7, 8, 9, 10, 12]) });
        var m = r.pick([4, 4, 5, 5, 6]), w = []; for (var i = 0; i < m - 1; i++) w.push(5 * r.int(10, 30)); var x = (m - 2) * 180 - w.reduce(function (a, b) { return a + b; }, 0); if (x < 40 || x > 160) continue; return yl({ v: v, n: m, w: w });
      }
    } });

  /* ===== ym – parallel? p = { w, kip, a, b, rot } ===== */
  function ym(p) {
    var art = paar(p.a, p.b), g1 = gr(p.w, p.a[1]), wb = p.w - p.kip, g2 = gr(wb, p.b[1]), par = p.kip === 0;
    var felder = [GW.wahl('p', '<i>g</i> und <i>h</i> sind', [{ w: 'ja', h: 'parallel' }, { w: 'nein', h: 'nicht parallel' }], { klein: true, beamer: false }), GW.wahl('a', 'Die markierten Winkel sind', [{ w: 'stu', h: PAAR.stu }, { w: 'wec', h: PAAR.wec }, { w: 'sch', h: PAAR.sch }, { w: 'neb', h: PAAR.neb }], { klein: true, beamer: false })], soll = { p: par ? 'ja' : 'nein', a: art };
    return {
      frage: 'Sind die Geraden <i>g</i> und <i>h</i> parallel? Mit den markierten Winkeln entscheiden:', term: '', satz: true, bild: kreuz(p.w, p.kip, [p.a.concat(g1 + '°'), p.b.concat(g2 + '°')], p.rot), felder: felder, tipp: 'Bei parallelen Geraden sind Stufenwinkel gleich groß und Wechselwinkel gleich groß. Umgekehrt genauso.',
      pruefe: function (w) { return GW.pruefWahl(w, felder, soll, function (f) { return f[0] === 'p' ? 'Dem Augenmaß nicht trauen, die Gradzahlen vergleichen: ' + g1 + '° und ' + g2 + '°.' : 'Die Entscheidung stimmt. Stufenwinkel liegen in derselben Lage, Wechselwinkel in genau entgegengesetzter Lage.'; }); },
      loesung: (par ? 'parallel' : 'nicht parallel') + ' (' + PAAR[art] + ')', weg: [PAAR[art] + ': ' + g1 + '° und ' + g2 + '°, also ' + (par ? 'gleich groß. Deshalb sind <i>g</i> und <i>h</i> parallel.' : 'verschieden groß. Deshalb sind <i>g</i> und <i>h</i> nicht parallel.')], muster: soll, sig: 'ym|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'ym', nr: 405, titel: 'Parallelität mit Winkeln prüfen', op: 'begründen', afb: 'II', k: ['K1', 'K4'], make: ym,
    fehler: ['Nach Augenmaß entschieden', 'Stufen- und Wechselwinkel verwechselt', 'Winkel nicht verglichen, sondern addiert'],
    gen: function (r) { for (;;) { var i = r.int(0, 3), t = r.chance(0.5), o = r.chance(0.5), p = { w: 90 + r.pick([1, -1]) * r.int(20, 40), kip: r.pick([0, 0, 0, 2, 3, 4, -2, -3, -4]), a: [o ? 'A' : 'B', i], b: [o ? 'B' : 'A', t ? i : (i + 2) % 4], rot: r.pick(ROT) }; if (!o) { /* a liegt auf h: Winkelgrößen tauschen */ p.a = ['A', p.a[1]]; p.b = ['B', p.b[1]]; } var x = ym(p); if (!GW.geoKoll) return x; } } });

  /* ===== yn – Fehler finden ===== */
  var FA = [{ w: 'neben', h: 'Nebenwinkel gleichgesetzt statt auf 180° ergänzt' }, { w: 'stufen', h: 'Stufenwinkel ohne parallele Geraden gleichgesetzt' }, { w: 'summe', h: 'falsche Winkelsumme verwendet' }, { w: 'rechen', h: 'Rechenfehler' }];
  function yn(p) {
    var a = p.a, k, st, ri, term, d = p.d;
    if (p.t === 'kreuz') {
      var par = p.err !== 'stufen'; term = '<i>g</i> und <i>h</i> sind ' + (par ? '' : '<b>nicht</b> ') + 'parallel. α und β sind Stufenwinkel, γ ist Nebenwinkel von β. Gesucht: γ';
      ri = ['α = ' + a + '° (gegeben)', 'β = α = ' + a + '° (Stufenwinkel)', 'γ = 180° ' + M + ' β', 'γ = ' + (180 - a) + '°']; st = ri.slice();
      if (p.err === 'stufen') { k = 2; ri = [].concat(['β lässt sich nicht berechnen: <i>g</i> und <i>h</i> sind nicht parallel.']); }
      if (p.err === 'neben') { k = 3; st[2] = 'γ = β (Nebenwinkel)'; st[3] = 'γ = ' + a + '°'; }
      if (p.err === 'rechen') { k = 4; st[3] = 'γ = ' + (180 - a + d) + '°'; }
    } else {
      var c = p.c, b = 180 - a - c; term = 'Dreieck ABC mit α = ' + a + '° und γ = ' + c + '°. Gesucht: Außenwinkel β′ bei B';
      ri = ['α + γ = ' + a + '° + ' + c + '° = ' + (a + c) + '°', 'β = 180° ' + M + ' ' + (a + c) + '°', 'β = ' + b + '°', 'β′ = 180° ' + M + ' ' + b + '° = ' + (180 - b) + '°']; st = ri.slice();
      if (p.err === 'summe') { k = 2; st[1] = 'β = 360° ' + M + ' ' + (a + c) + '°'; st[2] = 'β = ' + (360 - a - c) + '°'; st[3] = 'β′ = 360° ' + M + ' ' + (360 - a - c) + '° = ' + (a + c) + '°'; }
      if (p.err === 'neben') { k = 4; st[3] = 'β′ = β = ' + b + '° (Nebenwinkel)'; }
      if (p.err === 'rechen') { k = 3; st[2] = 'β = ' + (b + d) + '°'; st[3] = 'β′ = 180° ' + M + ' ' + (b + d) + '° = ' + (180 - b - d) + '°'; }
    }
    var x = GW.fehlerAufgabe({ term: term, schritte: st, k: k, art: p.err, arten: FA, richtig: ri, sig: 'yn|' + JSON.stringify(p), daten: p }); x.satz = true; return x;
  }
  typ({ id: 'yn', nr: 406, titel: 'Fehler finden: Winkel berechnen', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: yn,
    fehler: ['Stufenwinkel ohne parallele Geraden gleichgesetzt', 'Nebenwinkel gleichgesetzt', 'Winkelsumme im Dreieck mit 360° gerechnet'],
    gen: function (r) { for (;;) { var t = r.pick(['kreuz', 'dreieck']), p = { t: t, err: r.pick(t === 'kreuz' ? ['stufen', 'stufen', 'neben', 'rechen'] : ['summe', 'neben', 'rechen']), d: r.pick([10, -10]), a: r.int(35, 80) }; if (t === 'dreieck') { p.c = r.int(35, 80); var b = 180 - p.a - p.c; if (Math.abs(b - 90) < 12 || b < 30) continue; } if (p.a === 90) continue; return yn(p); } } });

  /* ===== yo – Entscheiden ===== */
  var AUS = [
    ['Jede Raute ist ein Quadrat.', 0, 'Eine Raute kann auch Winkel von 60° und 120° haben. Dann ist sie kein Quadrat.', 'Rauten und Quadrate haben beide vier gleich lange Seiten.', 'Eine Raute hat vier verschieden lange Seiten.', 'Falsch: Alle vier Seiten einer Raute sind gleich lang.'],
    ['Jedes Quadrat ist eine Raute.', 1, 'Eine Raute ist ein Viereck mit vier gleich langen Seiten. Das trifft auf jedes Quadrat zu.', 'Eine Raute darf keine rechten Winkel haben.', 'Quadrat und Rechteck haben beide vier rechte Winkel.', 'Das stimmt, sagt aber nichts über Rauten.'],
    ['Die Diagonalen eines Rechtecks sind immer Symmetrieachsen.', 0, 'Faltet man ein Blatt Papier an der Diagonale, liegen die Ecken nicht aufeinander.', 'Jede Diagonale teilt das Rechteck in zwei gleich große Dreiecke.', 'Ein Rechteck hat überhaupt keine Symmetrieachse.', 'Falsch: Es hat zwei Achsen, durch die Seitenmitten.'],
    ['Jedes Parallelogramm ist punktsymmetrisch.', 1, 'Dreht man es um 180° um den Schnittpunkt der Diagonalen, liegt es wieder genau auf sich selbst.', 'Ein Parallelogramm hat im Allgemeinen keine Symmetrieachse, also auch kein Symmetriezentrum.', 'Gegenüberliegende Winkel sind gleich groß.', 'Das stimmt, reicht als Begründung aber nicht: Es fehlt das Symmetriezentrum.'],
    ['Sind zwei Stufenwinkel verschieden groß, dann sind die Geraden nicht parallel.', 1, 'Wären die Geraden parallel, müssten Stufenwinkel gleich groß sein.', 'Stufenwinkel haben mit Parallelität nichts zu tun.', 'Nebenwinkel ergeben zusammen immer 180°.', 'Das stimmt, hilft hier aber nicht weiter.'],
    ['Scheitelwinkel sind nur bei parallelen Geraden gleich groß.', 0, 'Scheitelwinkel haben denselben Nebenwinkel. Beide ergänzen ihn zu 180°, auch ohne Parallelen.', 'Gleich große Winkel gibt es nur an parallelen Geraden.', 'Scheitelwinkel sind immer 90° groß.', 'Falsch: Das gilt nur, wenn sich die Geraden senkrecht schneiden.'],
    ['In einem Dreieck kann ein Außenwinkel spitz sein.', 1, 'Ist der Innenwinkel stumpf, zum Beispiel 110°, dann ist der Außenwinkel nur 70° groß.', 'Außenwinkel sind immer größer als 90°, weil sie außen liegen.', 'Alle Innenwinkel eines Dreiecks sind spitz.', 'Falsch: Es gibt auch stumpfwinklige Dreiecke.'],
    ['Verdoppelt man die Seiten eines Vierecks, verdoppelt sich auch die Winkelsumme.', 0, 'Jedes Viereck lässt sich in zwei Dreiecke zerlegen. Die Winkelsumme ist deshalb immer 360°.', 'Größere Figuren haben größere Winkel.', 'Die Winkelsumme halbiert sich dabei.', 'Falsch: Sie bleibt gleich.'],
    ['Alle Punkte, die von A und B gleich weit entfernt sind, liegen auf einer Geraden.', 1, 'Diese Gerade ist die Mittelsenkrechte von [AB]: Durch Falten an ihr kommt A auf B.', 'Solche Punkte liegen auf einem Kreis um A.', 'Es gibt nur einen solchen Punkt, die Mitte von [AB].', 'Falsch: Auch oberhalb und unterhalb der Mitte gibt es solche Punkte.'],
    ['Eine Figur mit genau einer Symmetrieachse kann auch punktsymmetrisch sein.', 0, 'Bei Punktsymmetrie ergibt die um 180° gedrehte Achse wieder eine Achse. Zusammen mit der ersten entsteht eine zweite, dazu senkrechte.', 'Achsensymmetrische Figuren sind immer auch punktsymmetrisch.', 'Punktsymmetrische Figuren haben nie eine Symmetrieachse.', 'Falsch: Das Rechteck hat zwei Achsen und ist punktsymmetrisch.']
  ];
  function yo(p) {
    var s = AUS[p.i], x = GW.entscheidAufgabe(GW.rng(p.m), { aussage: s[0], wahr: !!s[1], R: s[2], G: s[3], S: s[4], warumS: s[5], sig: 'yo|' + JSON.stringify(p), daten: p, tippWf: 'Die Entscheidung stimmt noch nicht. Eine Skizze zeichnen und ein Gegenbeispiel suchen.' });
    x.tipp = 'Eine Skizze zeichnen. Eine einzige Ausnahme genügt, um „immer“ zu widerlegen.'; return x;
  }
  AUS[9][2] = 'Bei Punktsymmetrie gehört zu jeder Achse noch eine zweite, die auf ihr senkrecht steht. Beispiel: Rechteck und Raute.';
  typ({ id: 'yo', nr: 407, titel: 'Entscheiden: Symmetrie und Winkel', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], make: yo,
    fehler: ['Spezialfall und allgemeinen Fall verwechselt', 'Kein Gegenbeispiel gesucht', 'Begründung passt nicht zur Aussage'],
    gen: function (r) { return yo({ i: r.int(0, AUS.length - 1), m: r.int(1, 9999) }); } });

  /* ===== yp – Umkehraufgabe: 'gleich' (Punkt gleich weit von A und B), 'stumpf' (Winkel frei), 'eck' (n aus Winkelsumme), 'innen' (n aus Innenwinkel) ===== */
  function yp(p) {
    var o = { term: '', satz: true, sig: 'yp|' + JSON.stringify(p), daten: p };
    if (p.v === 'gleich') {
      var w = p.A[1] === p.B[1], m = (p.A[0] + p.B[0]) / 2, my = (p.A[1] + p.B[1]) / 2, mu = w ? [m, my + 2] : [m + 2, my];
      o.frage = 'Einen Punkt Q angeben, der von ' + pk('A', p.A) + ' und ' + pk('B', p.B) + ' gleich weit entfernt ist, aber nicht auf der Strecke [AB] liegt.'; o.felder = PF('Q'); o.tipp = 'Alle Punkte, die von A und B gleich weit entfernt sind, liegen auf der Mittelsenkrechten von [AB].';
      o.pruefe = function (e) {
        var a = GW.leseZahl(e.x), b = GW.leseZahl(e.y), ra = GW.pruefZahl(e.x, Q(mu[0])), rb = GW.pruefZahl(e.y, Q(mu[1])); if (ra.ungueltig) return ra; if (rb.ungueltig) return rb;
        var x = a.q.val(), y = b.q.val(); if ((w ? x : y) !== (w ? m : my)) return { ok: false, tipp: 'Dieser Punkt ist von A und B verschieden weit entfernt. Zuerst die Mitte von [AB] bestimmen.' };
        return (w ? y : x) === (w ? my : m) ? { ok: false, tipp: 'Das ist die Mitte von [AB]. Sie liegt auf der Strecke, gesucht ist ein anderer Punkt.' } : { ok: true };
      };
      o.muster = { x: String(mu[0]), y: String(mu[1]) }; o.stoer = { x: String(p.A[0]), y: String(p.A[1]) }; o.loesung = 'zum Beispiel ' + pk('Q', mu); o.weg = ['Mitte von [AB]: ' + pk('M', [m, my]), 'Die Mittelsenkrechte verläuft ' + (w ? 'senkrecht' : 'waagrecht') + ': alle Punkte mit ' + (w ? 'x = ' + n(m) : 'y = ' + n(my)), 'Jeder davon außer M ist richtig.'];
    } else if (p.v === 'stumpf') {
      o.frage = 'In einem Dreieck ist α = ' + p.a + '°. Eine Größe für β angeben, sodass das Dreieck einen stumpfen Winkel hat.'; o.felder = [{ id: 'a', art: 'zahl', vor: 'β =', nach: '°' }]; o.tipp = 'Stumpf heißt größer als 90°. Der stumpfe Winkel darf β oder γ sein.';
      o.pruefe = function (e) { var r = GW.pruefZahl(e.a, Q(100)); if (r.ungueltig) return r; var u = r.z.q.val(); if (u <= 0) return { ok: false, tipp: 'Ein Winkel im Dreieck ist größer als 0°.' }; if (u + p.a >= 180) return { ok: false, tipp: 'α und β sind dann zusammen mindestens 180°. Für γ bleibt nichts übrig.' }; if (u > 90 || u + p.a < 90) return { ok: true }; return { ok: false, tipp: 'Dann ist γ = 180° ' + M + ' ' + p.a + '° ' + M + ' β. Weder β noch γ ist hier größer als 90°.' }; };
      o.muster = { a: '100' }; o.stoer = { a: String(90 - p.a + 5) }; o.loesung = 'zum Beispiel β = 100°'; o.weg = ['β stumpf: größer als 90° und kleiner als ' + (180 - p.a) + '°', 'γ stumpf: α + β kleiner als 90°, also β kleiner als ' + (90 - p.a) + '°'];
    } else {
      var S = p.v === 'eck' ? (p.n - 2) * 180 : 180 - 360 / p.n; o.frage = p.v === 'eck' ? 'Die Innenwinkel eines Vielecks ergeben zusammen ' + S + '°. Wie viele Ecken hat es?' : 'In einem regelmäßigen Vieleck ist jeder Innenwinkel ' + S + '° groß. Wie viele Ecken hat es?'; o.felder = [{ id: 'a', art: 'zahl', vor: '', nach: 'Ecken' }];
      o.tipp = p.v === 'eck' ? 'Wie viele Dreiecke zu 180° stecken darin?' : 'Der Außenwinkel an jeder Ecke ist 180° ' + M + ' ' + S + '°. Alle Außenwinkel zusammen ergeben 360°.'; o.pruefe = zahlF(p.n, [[p.n - 2, 'Das ist die Zahl der Dreiecke. Ein Vieleck hat zwei Ecken mehr.']], o.tipp);
      o.muster = { a: String(p.n) }; o.stoer = { a: String(p.n - 2) }; o.loesung = p.n + ' Ecken'; o.weg = p.v === 'eck' ? [S + '° : 180° = ' + (p.n - 2) + ' Dreiecke', (p.n - 2) + ' + 2 = ' + p.n + ' Ecken'] : ['Außenwinkel: 180° ' + M + ' ' + S + '° = ' + (180 - S) + '°', '360° : ' + (180 - S) + '° = ' + p.n + ' Ecken'];
    }
    return o;
  }
  typ({ id: 'yp', nr: 408, titel: 'Umkehraufgabe: Symmetrie und Winkel', op: 'angeben', afb: 'III', k: ['K1', 'K2'], make: yp,
    fehler: ['Nur die Mitte der Strecke gefunden', 'Winkelsumme beim eigenen Beispiel nicht beachtet', 'Zahl der Dreiecke mit der Eckenzahl verwechselt'],
    gen: function (r) {
      var v = r.pick(['gleich', 'gleich', 'stumpf', 'eck', 'innen']); if (v === 'eck') return yp({ v: v, n: r.int(5, 14) }); if (v === 'innen') return yp({ v: v, n: r.pick([5, 6, 8, 9, 10, 12, 18, 20]) }); if (v === 'stumpf') return yp({ v: v, a: r.int(20, 70) });
      var x = r.int(-5, 3), y = r.int(-5, 5), d = 2 * r.int(1, 3); return yp(r.chance(0.5) ? { v: v, A: [x, y], B: [x + d, y] } : { v: v, A: [y, x], B: [y, x + d] });
    } });
})(typeof window !== 'undefined' ? window : globalThis);
