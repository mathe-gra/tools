/* Grundwissen-Trainer – Jgst. 12 LB 5: Grundlagen der Koordinatengeometrie im Raum (Paket 20, 12/2026)
   va Punkte ablesen (Schrägbild), vb symmetrische Punkte, vc Vektoren rechnen, vd Länge und Abstand, vg Skalarprodukt/Orthogonalität,
   vh Winkel, vi Vektorprodukt, vj Flächeninhalt, vk Volumen, vl Fehler finden, vm Entscheiden, vn Umkehraufgabe (rechter Winkel bei C).
   Eingabe: drei Felder als Spaltenvektor oder als Punkt P( | | ) (Feld-Gruppe „vek“ in app.js). Exakte Ergebnisse, ohne Taschenrechner. Anrede „Sie“.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var IDX = ['₁', '₂', '₃'];

  /* ---------- Hilfen ---------- */
  function mm(n) { return String(n).replace(/^-/, M); }
  function zq(q) { return GW.q(GW.istQ(q) ? q : Q(q)); }
  function zk(n) { return n < 0 ? '(' + mm(n) + ')' : mm(n); }   // Faktor nach Rechenzeichen
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(k, a) { return [k * a[0], k * a[1], k * a[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function q2(a) { return dot(a, a); }
  function gleich(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
  function istNull(a) { return !a[0] && !a[1] && !a[2]; }
  /* Spaltenvektor im Text; die versteckten Zeichen „(1; 2; 3)“ halten den Klartext lesbar (Vorlesen, Kopieren, Prüfer) */
  function V(a) { return '<span class="vkt"><span class="vh">(</span>' + a.map(function (x, i) { return (i ? '<span class="vh">; </span>' : '') + '<span>' + (GW.istQ(x) ? zq(x) : typeof x === 'number' ? mm(x) : x) + '</span>'; }).join('') + '<span class="vh">)</span></span>'; }
  function P(n, a) { return '<span class="vkp">' + n + '(' + a.map(function (x) { return GW.istQ(x) ? zq(x) : mm(x); }).join(' | ') + ')</span>'; }   // Punkt nicht umbrechen
  function pf(t) { return '<span class="vp">' + t + '</span>'; }   // Vektorpfeil über AB oder a
  function vn(b) { return pf('<i>' + b + '</i>'); }
  function AB(a, b) { return pf(a + b); }
  function betrag(t) { return '|' + t + '|'; }
  function wq(n) { return GW.wH(GW.Wsqrt(n)); }
  /* Feld-Gruppe: drei Zahlfelder als Spaltenvektor (zeile: false) oder als Punkt P( | | ) */
  function VF(vor, zeile) { return [0, 1, 2].map(function (i) { return { id: 'k' + (i + 1), art: 'zahl', vek: 'v', vekVor: vor, zeile: !!zeile, vor: (zeile ? 'Koordinate x' : 'Komponente ') + IDX[i] }; }); }
  function txt(q) { return (GW.istQ(q) ? GW.qText(q) : String(q)).replace(M, '-'); }
  function musterV(a) { return { k1: txt(a[0]), k2: txt(a[1]), k3: txt(a[2]) }; }
  function qv(a) { return a.map(function (x) { return GW.istQ(x) ? x : Q(x); }); }
  function pruefV(w, soll, fallen, tipp) {
    soll = qv(soll); var rs = [1, 2, 3].map(function (i) { return GW.pruefZahl(w['k' + i], soll[i - 1]); });
    var leer = rs.filter(function (r) { return r.leer; }).length;
    if (leer === 3) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
    for (var i = 0; i < 3; i++) if (rs[i].ungueltig) return { ungueltig: true, tipp: rs[i].leer ? 'Bitte alle drei Felder ausfüllen.' : rs[i].tipp };
    if (rs.every(function (r) { return r.ok; })) return { ok: true };
    var ist = rs.map(function (r) { return r.z.q; });
    for (var j = 0; j < (fallen || []).length; j++) { var f = qv(fallen[j].v); if (ist.every(function (x, k) { return x.eq(f[k]); })) return { ok: false, falsch: ['k1', 'k2', 'k3'], tipp: fallen[j].tipp }; }
    return { ok: false, falsch: ['k1', 'k2', 'k3'].filter(function (_, k) { return !rs[k].ok; }), tipp: tipp };
  }
  function vAufg(o) {   // o = { frage, term, bild, vor, zeile, soll, fallen, tipp, weg, loesung, sig, daten }
    return { frage: o.frage, term: o.term || '', bild: o.bild, felder: VF(o.vor, o.zeile), tipp: o.tipp,
      pruefe: function (w) { return pruefV(w, o.soll, o.fallen, o.tipp); },
      loesung: o.loesung, weg: o.weg, muster: musterV(o.soll), sig: o.sig, daten: o.daten };
  }
  function wAufg(o) {   // Ergebnis mit Wurzel: o = { frage, term, vor, nach, soll (Wz), fallen [{ w: Wz, tipp }], tipp, weg, loesung, muster, sig, daten }
    var felder = [{ id: 'a', art: 'wurzel', vor: o.vor, nach: o.nach }];
    return { frage: o.frage, term: o.term || '', bild: o.bild, felder: felder, tipp: o.tipp,
      pruefe: function (w) {
        var r = GW.pruefWurzel(w.a, o.soll); if (r.ok || r.ungueltig) return r;
        for (var i = 0; i < (o.fallen || []).length; i++) if (r.w.eq(o.fallen[i].w)) return { ok: false, tipp: o.fallen[i].tipp };
        return { ok: false, tipp: o.tipp };
      }, loesung: o.loesung, weg: o.weg, muster: { a: GW.wText(o.soll) }, sig: o.sig, daten: o.daten };
  }
  function zAufg(o) {   // rationales Ergebnis: o = { frage, term, vor, nach, soll (Q), fallen [{ q, tipp }], tipp, weg, loesung, sig, daten }
    var felder = [{ id: 'a', art: 'zahl', vor: o.vor, nach: o.nach }];
    return { frage: o.frage, term: o.term || '', bild: o.bild, felder: felder, tipp: o.tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, o.soll); if (r.ok || r.ungueltig) return r;
        for (var i = 0; i < (o.fallen || []).length; i++) if (r.z.q.eq(o.fallen[i].q)) return { ok: false, tipp: o.fallen[i].tipp };
        return { ok: false, tipp: o.tipp };
      }, loesung: o.loesung, weg: o.weg, muster: { a: txt(o.soll) }, sig: o.sig, daten: o.daten };
  }
  function iv(r, a, b, nz) { var v; do { v = r.int(a, b); } while (nz && !v); return v; }
  function vek(r, a, b, ohneNull) { var v; do { v = [iv(r, a, b), iv(r, a, b), iv(r, a, b)]; } while (istNull(v) || (ohneNull && (!v[0] || !v[1] || !v[2]))); return v; }
  function perm(r, a) { var o = r.shuffle([0, 1, 2]); return [a[o[0]], a[o[1]], a[o[2]]]; }
  function vz(r, a) { return a.map(function (x) { return r.chance(0.5) ? -x : x; }); }
  var GEO = [['GeoGebra 3D-Rechner', 'https://www.geogebra.org/3d']];
  GW.mehr = GW.mehr || {};

  /* ---------- Schrägbild des Koordinatensystems: x₁ nach vorn links (45°, verkürzt um ½√2), x₂ nach rechts, x₃ nach oben ----------
     o = { p: [x1, x2, x3], name } – Punkt mit Hilfslinien O → (x1|0|0) → (x1|x2|0) → P. Ticks tragen data-a (Achse) und data-k (Wert). */
  function svg3d(o) {
    var u = 34, ox = 150, oy = 165, W = 330, H = 250;
    function X(p) { return Math.round((ox + u * (p[1] - 0.5 * p[0])) * 10) / 10; }
    function Y(p) { return Math.round((oy + u * (0.5 * p[0] - p[2])) * 10) / 10; }
    function S(p) { return X(p) + ',' + Y(p); }
    var g = '', ax = [[[0, 0, 0], [5.2, 0, 0], 'x', '₁'], [[0, -1, 0], [0, 4.6, 0], 'x', '₂'], [[0, 0, -0.8], [0, 0, 4.3], 'x', '₃']];
    ax.forEach(function (a, i) {
      var A = a[0], B = a[1], dx = X(B) - X(A), dy = Y(B) - Y(A), l = Math.hypot(dx, dy), ex = dx / l, ey = dy / l;
      g += '<line class="ax" x1="' + X(i === 0 ? [-0.6, 0, 0] : A) + '" y1="' + Y(i === 0 ? [-0.6, 0, 0] : A) + '" x2="' + X(B) + '" y2="' + Y(B) + '"/>';
      var hx = X(B), hy = Y(B);
      g += '<polygon class="vpk" points="' + hx + ',' + hy + ' ' + Math.round((hx - 10 * ex + 4.5 * ey) * 10) / 10 + ',' + Math.round((hy - 10 * ey - 4.5 * ex) * 10) / 10 + ' ' + Math.round((hx - 10 * ex - 4.5 * ey) * 10) / 10 + ',' + Math.round((hy - 10 * ey + 4.5 * ex) * 10) / 10 + '"/>';
      var lx = i === 0 ? hx - 4 : i === 1 ? hx - 6 : hx + 10, ly = i === 0 ? hy + 20 : i === 1 ? hy + 22 : hy + 6;
      g += '<text class="sl" x="' + lx + '" y="' + ly + '">' + a[2] + '<tspan font-size="13">' + a[3].replace('₁', '1').replace('₂', '2').replace('₃', '3') + '</tspan></text>';
      for (var k = 1; k <= (i === 0 ? 4 : i === 1 ? 4 : 3); k++) {
        var p = [0, 0, 0]; p[i] = k; var tx = X(p), ty = Y(p);
        var nx = i === 2 ? 5 : i === 1 ? 0 : 3.5, ny = i === 2 ? 0 : i === 1 ? 5 : 3.5;
        g += '<line class="vtk" data-a="' + (i + 1) + '" data-k="' + k + '" x1="' + Math.round((tx - nx) * 10) / 10 + '" y1="' + Math.round((ty - ny) * 10) / 10 + '" x2="' + Math.round((tx + nx) * 10) / 10 + '" y2="' + Math.round((ty + ny) * 10) / 10 + '"/>';
        g += '<text class="vtz" x="' + (i === 2 ? tx - 18 : i === 1 ? tx - 4 : tx - 20) + '" y="' + (i === 2 ? ty + 5 : i === 1 ? ty + 21 : ty + 4) + '">' + k + '</text>';
      }
    });
    g += '<line class="vtk" data-a="0" data-k="0" x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + oy + '"/>';
    var p = o.p, A1 = [p[0], 0, 0], A2 = [p[0], p[1], 0];
    g += '<polyline class="vhl" points="' + S([0, 0, 0]) + ' ' + S(A1) + ' ' + S(A2) + ' ' + S(p) + '"/>';
    g += '<circle class="pk" cx="' + X(p) + '" cy="' + Y(p) + '" r="5"/><text class="pn" x="' + (X(p) + 9) + '" y="' + (Y(p) - 8) + '">' + o.name + '</text>';
    return '<svg class="fg r3" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Schrägbild eines Koordinatensystems mit dem Punkt ' + o.name + '">' + g + '</svg>';
  }

  /* ===== va – Punkte ablesen =====  p = { p: [x1, x2, x3] } */
  function va(p) {
    var a = p.p, fallen = [];
    if (a[0] !== a[1]) fallen.push({ v: [a[1], a[0], a[2]], tipp: 'x₁ und x₂ vertauscht: Die x₁-Achse zeigt schräg nach vorn links, die x₂-Achse nach rechts.' });
    if (a[0]) fallen.push({ v: [a[0], a[1] - a[0] / 2, a[2] - a[0] / 2].map(function (x) { return Q(Math.round(x * 2), 2); }), tipp: 'Den Hilfslinien folgen: erst entlang der x₁-Achse, dann parallel zur x₂-Achse, dann senkrecht nach oben.' });
    return vAufg({ frage: 'Lesen Sie die Koordinaten des Punktes <i>P</i> ab. Die gestrichelten Hilfslinien verlaufen parallel zu den Achsen.', bild: svg3d({ p: a, name: 'P' }),
      vor: 'P', zeile: true, soll: a, fallen: fallen,
      tipp: 'Vom Ursprung aus den Hilfslinien folgen: so weit in x₁-Richtung (schräg), dann in x₂-Richtung, dann in x₃-Richtung (nach oben).',
      loesung: P('<i>P</i>', a), weg: ['Hilfslinien: ' + a[0] + (a[0] === 1 ? ' Einheit' : ' Einheiten') + ' in x₁-Richtung, ' + a[1] + ' in x₂-Richtung, ' + a[2] + ' nach oben.', P('<i>P</i>', a)],
      sig: 'va|' + a.join(','), daten: p });
  }
  GW.typ({ id: 'va', op: 'ablesen', afb: 'I', k: ['K4'], fehler: ['x₁ und x₂ vertauscht', 'Schräge x₁-Richtung nicht beachtet', 'Höhe falsch abgelesen'],
    nr: 251, titel: 'Punkte im Schrägbild ablesen', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: va,
    gen: function (r) { var a; do { a = [r.int(1, 4), r.int(1, 4), r.int(0, 3)]; } while (a[0] === a[1] && r.chance(0.7)); return va({ p: a }); } });
  GW.mehr.va = GEO;

  /* ===== vb – symmetrische Punkte =====  p = { a: [..], s: 'e12'|'e13'|'e23'|'a1'|'a2'|'a3'|'o' } */
  var SP = {
    e12: [[1, 1, -1], 'an der x₁x₂-Ebene'], e13: [[1, -1, 1], 'an der x₁x₃-Ebene'], e23: [[-1, 1, 1], 'an der x₂x₃-Ebene'],
    a1: [[1, -1, -1], 'an der x₁-Achse'], a2: [[-1, 1, -1], 'an der x₂-Achse'], a3: [[-1, -1, 1], 'an der x₃-Achse'], o: [[-1, -1, -1], 'am Ursprung']
  };
  var SP_GEG = { e12: 'a3', e13: 'a2', e23: 'a1', a1: 'e23', a2: 'e13', a3: 'e12' };
  function vb(p) {
    var s = SP[p.s], b = p.a.map(function (x, i) { return x * s[0][i]; }), fallen = [];
    if (SP_GEG[p.s]) { var g = SP[SP_GEG[p.s]][0]; fallen.push({ v: p.a.map(function (x, i) { return x * g[i]; }), tipp: p.s[0] === 'e' ? 'Bei der Spiegelung an einer Ebene ändert sich nur die Koordinate, die senkrecht zur Ebene steht.' : 'Bei der Spiegelung an einer Achse bleibt nur die Koordinate dieser Achse gleich; die beiden anderen ändern das Vorzeichen.' }); }
    var regel = p.s[0] === 'e' ? 'Spiegelung an einer Koordinatenebene: Nur die Koordinate, die in der Ebene fehlt, ändert ihr Vorzeichen.' : p.s[0] === 'a' ? 'Spiegelung an einer Achse: Die Koordinate dieser Achse bleibt, die beiden anderen ändern ihr Vorzeichen.' : 'Spiegelung am Ursprung: Alle drei Koordinaten ändern ihr Vorzeichen.';
    return vAufg({ frage: 'Der Punkt <i>P</i> wird ' + s[1] + ' gespiegelt. Geben Sie die Koordinaten des Bildpunkts <i>P</i>′ an.', term: P('<i>P</i>', p.a),
      vor: 'P′', zeile: true, soll: b, fallen: fallen, tipp: regel, loesung: P('<i>P</i>′', b), weg: [regel, P('<i>P</i>′', b)], sig: 'vb|' + p.a.join(',') + '|' + p.s, daten: p });
  }
  GW.typ({ id: 'vb', op: 'angeben', afb: 'I', k: ['K4', 'K5'], fehler: ['Ebene und Achse verwechselt', 'Falsche Koordinate gespiegelt', 'Vorzeichen bei negativer Koordinate'],
    nr: 252, titel: 'Symmetrische Punkte', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vb,
    gen: function (r) { return vb({ a: vek(r, -5, 5, true), s: r.pick(['e12', 'e13', 'e23', 'a1', 'a2', 'a3', 'o']) }); } });

  /* ===== vc – Vektoren rechnen =====  p = { v: 'ab'|'mitte'|'lin'|'para', A, B, C, k } */
  function vc(p) {
    var A = p.A, B = p.B;
    if (p.v === 'ab') {
      var d = sub(B, A);
      return vAufg({ frage: 'Bestimmen Sie den Vektor ' + AB('<i>A</i>', '<i>B</i>') + '.', term: P('<i>A</i>', A) + ', ' + P('<i>B</i>', B), vor: AB('A', 'B') + ' =', soll: d,
        fallen: [{ v: sub(A, B), tipp: 'Verbindungsvektor: „Spitze minus Fuß“, also ' + AB('<i>A</i>', '<i>B</i>') + ' = <i>B</i> ' + M + ' <i>A</i>.' }],
        tipp: AB('<i>A</i>', '<i>B</i>') + ' = <i>B</i> ' + M + ' <i>A</i> (Spitze minus Fuß), komponentenweise.', loesung: AB('<i>A</i>', '<i>B</i>') + ' = ' + V(d),
        weg: [AB('<i>A</i>', '<i>B</i>') + ' = ' + V(B.map(function (x, i) { return mm(x) + ' ' + M + ' ' + zk(A[i]); })) + ' = ' + V(d)], sig: 'vc|' + JSON.stringify(p), daten: p });
    }
    if (p.v === 'mitte') {
      var m = A.map(function (x, i) { return Q(x + B[i], 2); });
      return vAufg({ frage: 'Bestimmen Sie den Mittelpunkt <i>M</i> der Strecke [<i>AB</i>].', term: P('<i>A</i>', A) + ', ' + P('<i>B</i>', B), vor: 'M', zeile: true, soll: m,
        fallen: [{ v: A.map(function (x, i) { return Q(B[i] - x, 2); }), tipp: 'Mittelpunkt: Koordinaten addieren und halbieren, ' + GW.frac('<i>A</i> + <i>B</i>', 2) + ' – nicht subtrahieren.' }],
        tipp: 'Mittelpunkt: <i>M</i> = ' + GW.frac('<i>A</i> + <i>B</i>', 2) + ', also jede Koordinate addieren und halbieren.', loesung: P('<i>M</i>', m),
        weg: ['<i>M</i> = ' + GW.frac('<i>A</i> + <i>B</i>', 2) + ' = ' + P('', A.map(function (x, i) { return GW.frac(mm(x) + ' + ' + zk(B[i]), 2); })), P('<i>M</i>', m)], sig: 'vc|' + JSON.stringify(p), daten: p });
    }
    if (p.v === 'lin') {
      var e = add(A, mul(p.k, B));
      return vAufg({ frage: 'Berechnen Sie ' + vn('a') + ' ' + (p.k < 0 ? M : '+') + ' ' + (Math.abs(p.k) === 1 ? '' : Math.abs(p.k) + ' · ') + vn('b') + '.', term: vn('a') + ' = ' + V(A) + ', ' + vn('b') + ' = ' + V(B), vor: '', soll: e,
        fallen: [{ v: add(A, mul(p.k < 0 ? -1 : 1, B)), tipp: 'Erst ' + vn('b') + ' mit ' + Math.abs(p.k) + ' multiplizieren (jede Komponente), dann addieren bzw. subtrahieren.' }],
        tipp: 'Komponentenweise rechnen: zuerst den Vektor mit der Zahl multiplizieren, dann Komponente für Komponente addieren.', loesung: V(e),
        weg: [V(A) + ' ' + (p.k < 0 ? M : '+') + ' ' + V(mul(Math.abs(p.k), B)) + ' = ' + V(e)], sig: 'vc|' + JSON.stringify(p), daten: p });
    }
    var C = p.C, D = add(A, sub(C, B));
    return vAufg({ frage: 'Bestimmen Sie den Punkt <i>D</i> so, dass <i>ABCD</i> ein Parallelogramm ist.', term: P('<i>A</i>', A) + ', ' + P('<i>B</i>', B) + ', ' + P('<i>C</i>', C), vor: 'D', zeile: true, soll: D,
      fallen: [{ v: add(C, sub(B, A)), tipp: 'Im Parallelogramm <i>ABCD</i> gilt ' + AB('<i>A</i>', '<i>D</i>') + ' = ' + AB('<i>B</i>', '<i>C</i>') + ' (gegenüberliegende Seiten), also <i>D</i> = <i>A</i> + ' + AB('<i>B</i>', '<i>C</i>') + '.' }, { v: add(B, sub(C, A)), tipp: 'Reihenfolge der Ecken beachten: <i>D</i> liegt <i>B</i> gegenüber. ' + AB('<i>A</i>', '<i>D</i>') + ' = ' + AB('<i>B</i>', '<i>C</i>') + '.' }],
      tipp: 'Im Parallelogramm <i>ABCD</i> ist ' + AB('<i>A</i>', '<i>D</i>') + ' = ' + AB('<i>B</i>', '<i>C</i>') + ', also <i>D</i> = <i>A</i> + ' + AB('<i>B</i>', '<i>C</i>') + '.', loesung: P('<i>D</i>', D),
      weg: [AB('<i>B</i>', '<i>C</i>') + ' = ' + V(sub(C, B)), '<i>D</i> = <i>A</i> + ' + AB('<i>B</i>', '<i>C</i>') + ' = ' + P('', D)], sig: 'vc|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vc', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['AB→ = A − B', 'Mittelpunkt mit Differenz', 'Ecken des Parallelogramms vertauscht'],
    nr: 253, titel: 'Mit Vektoren rechnen', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vc,
    gen: function (r) {
      var v = r.pick(['ab', 'ab', 'mitte', 'lin', 'para']), A = vek(r, -4, 5), B, C;
      do { B = vek(r, -4, 5); } while (gleich(A, B));
      if (v === 'para') { do { C = vek(r, -4, 5); } while (istNull(kreuz(sub(B, A), sub(C, B)))); return vc({ v: v, A: A, B: B, C: C }); }
      return vc({ v: v, A: A, B: B, k: v === 'lin' ? r.pick([2, 3, -2, -1]) : 1 });
    } });

  /* ===== vd – Länge und Abstand =====  p = { v: 'len'|'abst'|'wurz', a, A } */
  var TRIPEL = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7], [2, 10, 11], [6, 6, 7], [3, 4, 12], [2, 5, 14], [4, 8, 8]];
  function vd(p) {
    var v = p.v === 'abst' ? p.a : p.a, n = q2(v), soll = GW.Wsqrt(n), A = p.A, B = p.A ? add(p.A, p.a) : null;
    var tt = p.v === 'abst' ? betrag(AB('<i>A</i>', '<i>B</i>')) : betrag(vn('a'));
    var fallen = [{ w: GW.W(n), tipp: 'Die Wurzel fehlt: Länge = √(Summe der Quadrate).' }, { w: GW.W(Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2])), tipp: 'Die Komponenten werden quadriert und addiert, dann wird die Wurzel gezogen.' }];
    var weg = (p.v === 'abst' ? [AB('<i>A</i>', '<i>B</i>') + ' = <i>B</i> ' + M + ' <i>A</i> = ' + V(v)] : []).concat([tt + ' = ' + GW.wurzel(v.map(function (x) { return x < 0 ? '(' + mm(x) + ')²' : x + '²'; }).join(' + ')) + ' = ' + wq(n) + (GW.wText(soll) !== '√' + n && n !== 1 ? '' : '')]);
    return wAufg({ frage: p.v === 'abst' ? 'Berechnen Sie den Abstand der Punkte <i>A</i> und <i>B</i> (exakt).' : 'Berechnen Sie die Länge des Vektors ' + vn('a') + ' (exakt).',
      term: p.v === 'abst' ? P('<i>A</i>', A) + ', ' + P('<i>B</i>', B) : vn('a') + ' = ' + V(v), vor: p.v === 'abst' ? 'd =' : tt + ' =', soll: soll, fallen: fallen,
      tipp: 'Länge eines Vektors: ' + betrag(vn('a')) + ' = ' + GW.wurzel('<i>a</i>₁² + <i>a</i>₂² + <i>a</i>₃²') + (p.v === 'abst' ? '; Abstand = Länge von ' + AB('<i>A</i>', '<i>B</i>') + '.' : '.'),
      loesung: (p.v === 'abst' ? '<i>d</i>' : tt) + ' = ' + GW.wH(soll), weg: weg, sig: 'vd|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vd', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Wurzel vergessen', 'Komponenten addiert statt quadriert', 'Vorzeichen beim Quadrieren'],
    nr: 254, titel: 'Länge und Abstand', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vd,
    gen: function (r) {
      var v = r.pick(['len', 'abst', 'abst', 'wurz']), a;
      if (v === 'wurz') { do { a = vek(r, -4, 4); } while (Math.sqrt(q2(a)) % 1 === 0); }
      else a = vz(r, perm(r, r.pick(TRIPEL)));
      return vd({ v: v, a: a, A: v === 'abst' ? vek(r, -3, 4) : null });
    } });

  /* ===== vg – Skalarprodukt und Orthogonalität =====  p = { v: 'skal'|'orth', a, b, i } */
  function vg(p) {
    var a = p.a, b = p.b;
    if (p.v === 'skal') {
      var s = dot(a, b);
      return zAufg({ frage: 'Berechnen Sie das Skalarprodukt ' + vn('a') + ' ∘ ' + vn('b') + '.', term: vn('a') + ' = ' + V(a) + ', ' + vn('b') + ' = ' + V(b), vor: vn('a') + ' ∘ ' + vn('b') + ' =', soll: Q(s),
        fallen: [{ q: Q(a[0] * b[0] - a[1] * b[1] + a[2] * b[2]), tipp: 'Alle drei Produkte werden addiert: <i>a</i>₁<i>b</i>₁ + <i>a</i>₂<i>b</i>₂ + <i>a</i>₃<i>b</i>₃.' }],
        tipp: vn('a') + ' ∘ ' + vn('b') + ' = <i>a</i>₁<i>b</i>₁ + <i>a</i>₂<i>b</i>₂ + <i>a</i>₃<i>b</i>₃ – das Ergebnis ist eine Zahl.', loesung: vn('a') + ' ∘ ' + vn('b') + ' = ' + mm(s),
        weg: [vn('a') + ' ∘ ' + vn('b') + ' = ' + a.map(function (x, i) { return zk(x) + ' · ' + zk(b[i]); }).join(' + ') + ' = ' + mm(s)], sig: 'vg|' + JSON.stringify(p), daten: p });
    }
    var i = p.i, rest = dot(a, b) - a[i] * b[i], t = -rest / a[i];
    var bt = b.map(function (x, k) { return k === i ? '<i>t</i>' : mm(x); });
    return zAufg({ frage: 'Bestimmen Sie <i>t</i> so, dass die Vektoren ' + vn('a') + ' und ' + vn('b') + ' zueinander senkrecht sind.', term: vn('a') + ' = ' + V(a) + ', ' + vn('b') + ' = ' + V(bt), vor: '<i>t</i> =', soll: Q(t),
      fallen: [{ q: Q(-t), tipp: 'Vorzeichen prüfen: ' + vn('a') + ' ∘ ' + vn('b') + ' = 0 nach <i>t</i> auflösen.' }],
      tipp: 'Senkrecht ⇔ Skalarprodukt 0: ' + vn('a') + ' ∘ ' + vn('b') + ' = 0 aufstellen und nach <i>t</i> auflösen.', loesung: '<i>t</i> = ' + mm(t),
      weg: [vn('a') + ' ∘ ' + vn('b') + ' = ' + a.map(function (x, k) { return zk(x) + ' · ' + (k === i ? '<i>t</i>' : zk(b[k])); }).join(' + ') + ' = 0', (a[i] === 1 ? '' : a[i] === -1 ? M : mm(a[i])) + '<i>t</i> ' + (rest < 0 ? M + ' ' + (-rest) : '+ ' + rest) + ' = 0 ⇔ <i>t</i> = ' + mm(t)], sig: 'vg|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vg', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Produkte nicht addiert', 'Senkrecht als Skalarprodukt 1 gedeutet', 'Vorzeichen beim Auflösen'],
    nr: 255, titel: 'Skalarprodukt und Orthogonalität', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vg,
    gen: function (r) {
      if (r.chance(0.5)) return vg({ v: 'skal', a: vek(r, -4, 5, true), b: vek(r, -4, 5, true) });
      for (;;) { var a = vek(r, -3, 4, true), b = vek(r, -4, 5, true), i = r.int(0, 2); if (Math.abs(a[i]) > 2) continue; var t = -(dot(a, b) - a[i] * b[i]) / a[i]; if (t % 1 === 0 && t !== 0 && Math.abs(t) <= 12) { b[i] = t; return vg({ v: 'orth', a: a, b: b, i: i }); } }
    } });

  /* ===== vh – Winkel zwischen Vektoren =====  p = { w, a, b } */
  var WI = { 90: [[1, 0, 0], [0, 1, 0]], 60: [[1, 1, 0], [0, 1, 1]], 45: [[1, 0, 0], [1, 1, 0]], 120: [[1, 1, 0], [0, -1, -1]], 135: [[1, 0, 0], [-1, 1, 0]], 30: null };
  function vh(p) {
    var a = p.a, b = p.b, s = dot(a, b), na = q2(a), nb = q2(b), cw = s === 0 ? '0' : null;
    var cosH = GW.frac(mm(s), betrag(vn('a')) + ' · ' + betrag(vn('b')));
    var wert = s === 0 ? '0' : GW.wH(GW.Wsqrt(Q(s * s, na * nb)).mul(GW.W(s < 0 ? -1 : 1)));
    return zAufg({ frage: 'Berechnen Sie den Winkel φ zwischen den Vektoren ' + vn('a') + ' und ' + vn('b') + '.', term: vn('a') + ' = ' + V(a) + ', ' + vn('b') + ' = ' + V(b), vor: 'φ =', nach: '°', soll: Q(p.w),
      fallen: p.w === 90 ? [] : [{ q: Q(180 - p.w), tipp: 'Vorzeichen des Skalarprodukts beachten: cos φ ' + (s < 0 ? '&lt; 0 bedeutet φ &gt; 90°.' : '&gt; 0 bedeutet φ &lt; 90°.') }],
      tipp: 'cos φ = ' + GW.frac(vn('a') + ' ∘ ' + vn('b'), betrag(vn('a')) + ' · ' + betrag(vn('b'))) + '; Werte wie ½, ½√2 oder 0 kennen Sie von 60°, 45° und 90°.',
      loesung: 'φ = ' + p.w + '°', weg: [vn('a') + ' ∘ ' + vn('b') + ' = ' + mm(s) + ', ' + betrag(vn('a')) + ' = ' + wq(na) + ', ' + betrag(vn('b')) + ' = ' + wq(nb), 'cos φ = ' + GW.frac(mm(s), wq(na) + ' · ' + wq(nb)) + ' = ' + wert + ' ⇒ φ = ' + p.w + '°'],
      sig: 'vh|' + JSON.stringify([a, b]), daten: p });
  }
  GW.typ({ id: 'vh', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Beträge nicht geteilt', 'Stumpfer statt spitzer Winkel', 'cos-Wert falsch zugeordnet'],
    nr: 256, titel: 'Winkel zwischen Vektoren', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vh,
    gen: function (r) {
      var w = r.pick([90, 90, 60, 45, 120, 135]), ab = WI[w], o = r.shuffle([0, 1, 2]), sg = [r.chance(0.5) ? -1 : 1, r.chance(0.5) ? -1 : 1, r.chance(0.5) ? -1 : 1];
      function tr(v, k) { return [0, 1, 2].map(function (i) { return k * sg[i] * v[o[i]]; }); }
      var a = tr(ab[0], r.pick([1, 2, 3])), b = tr(ab[1], r.pick([1, 2]));
      if (w === 90) { var c = r.int(1, 3); a = tr([c, 2, 0], 1); b = tr([2, -c, r.int(1, 3)], 1); }
      return vh({ w: w, a: a, b: b });
    } });

  /* ===== vi – Vektorprodukt =====  p = { a, b } */
  function vi(p) {
    var a = p.a, b = p.b, c = kreuz(a, b), ai = ['<i>a</i>₁', '<i>a</i>₂', '<i>a</i>₃'], bi = ['<i>b</i>₁', '<i>b</i>₂', '<i>b</i>₃'];
    return vAufg({ frage: 'Berechnen Sie das Vektorprodukt ' + vn('a') + ' × ' + vn('b') + '.', term: vn('a') + ' = ' + V(a) + ', ' + vn('b') + ' = ' + V(b), vor: vn('a') + ' × ' + vn('b') + ' =', soll: c,
      fallen: [{ v: [c[0], -c[1], c[2]], tipp: 'Mittlere Komponente: <i>a</i>₃<i>b</i>₁ ' + M + ' <i>a</i>₁<i>b</i>₃ (nicht umgekehrt).' }, { v: mul(-1, c), tipp: 'Das ist ' + vn('b') + ' × ' + vn('a') + ' = ' + M + '(' + vn('a') + ' × ' + vn('b') + '): Reihenfolge der Produkte beachten.' }],
      tipp: vn('a') + ' × ' + vn('b') + ' = ' + V([ai[1] + bi[2] + ' ' + M + ' ' + ai[2] + bi[1], ai[2] + bi[0] + ' ' + M + ' ' + ai[0] + bi[2], ai[0] + bi[1] + ' ' + M + ' ' + ai[1] + bi[0]]) + '.',
      loesung: vn('a') + ' × ' + vn('b') + ' = ' + V(c),
      weg: [vn('a') + ' × ' + vn('b') + ' = ' + V([zk(a[1]) + ' · ' + zk(b[2]) + ' ' + M + ' ' + zk(a[2]) + ' · ' + zk(b[1]), zk(a[2]) + ' · ' + zk(b[0]) + ' ' + M + ' ' + zk(a[0]) + ' · ' + zk(b[2]), zk(a[0]) + ' · ' + zk(b[1]) + ' ' + M + ' ' + zk(a[1]) + ' · ' + zk(b[0])]) + ' = ' + V(c)],
      sig: 'vi|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vi', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Vorzeichen der mittleren Komponente', 'b × a statt a × b', 'Komponenten falsch kombiniert'],
    nr: 257, titel: 'Vektorprodukt', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vi,
    gen: function (r) { for (;;) { var a = vek(r, -3, 4), b = vek(r, -3, 4), c = kreuz(a, b); if (!istNull(c) && c[1] !== 0) return vi({ a: a, b: b }); } } });

  /* ===== vj – Flächeninhalt von Dreieck und Parallelogramm =====  p = { v: 'drei'|'para', A, u, w } (B = A + u, C bzw. D = A + w) */
  function vj(p) {
    var A = p.A, B = add(A, p.u), C = add(A, p.w), c = kreuz(p.u, p.w), n = q2(c), fl = p.v === 'drei' ? GW.Wsqrt(n, Q(1, 2)) : GW.Wsqrt(n);
    var X2 = p.v === 'drei' ? 'C' : 'D', ab = AB('<i>A</i>', '<i>B</i>'), ax = AB('<i>A</i>', '<i>' + X2 + '</i>');
    return wAufg({ frage: p.v === 'drei' ? 'Berechnen Sie den Flächeninhalt des Dreiecks <i>ABC</i> (exakt).' : 'Berechnen Sie den Flächeninhalt des Parallelogramms <i>ABCD</i> mit den Seiten [<i>AB</i>] und [<i>AD</i>] (exakt).',
      term: P('<i>A</i>', A) + ', ' + P('<i>B</i>', B) + ', ' + P('<i>' + X2 + '</i>', C), vor: '<i>F</i> =', soll: fl,
      fallen: p.v === 'drei' ? [{ w: GW.Wsqrt(n), tipp: 'Beim Dreieck kommt der Faktor ½ dazu: Es ist das halbe Parallelogramm.' }, { w: GW.W(n).mul(GW.W(Q(1, 2))), tipp: 'Von ' + betrag(ab + ' × ' + ax) + ' fehlt die Wurzel.' }] : [{ w: GW.Wsqrt(n, Q(1, 2)), tipp: 'Das Parallelogramm ist doppelt so groß wie das Dreieck: kein Faktor ½.' }, { w: GW.W(n), tipp: 'Von ' + betrag(ab + ' × ' + ax) + ' fehlt die Wurzel.' }],
      tipp: (p.v === 'drei' ? '<i>F</i> = ½ · ' : '<i>F</i> = ') + betrag(ab + ' × ' + ax) + '.',
      loesung: '<i>F</i> = ' + GW.wH(fl), weg: [ab + ' = ' + V(p.u) + ', ' + ax + ' = ' + V(p.w), ab + ' × ' + ax + ' = ' + V(c), (p.v === 'drei' ? '<i>F</i> = ½ · ' : '<i>F</i> = ') + wq(n) + (p.v === 'drei' ? ' = ' + GW.wH(fl) : '')],
      sig: 'vj|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vj', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Faktor ½ beim Dreieck vergessen', 'Betrag des Vektorprodukts ohne Wurzel', 'Falsche Seitenvektoren'],
    nr: 258, titel: 'Flächeninhalt mit dem Vektorprodukt', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vj,
    gen: function (r) { for (;;) { var u = vek(r, -3, 3), w = vek(r, -3, 3), c = kreuz(u, w); if (!istNull(c) && q2(c) <= 300) return vj({ v: r.pick(['drei', 'drei', 'para']), A: vek(r, -2, 3), u: u, w: w }); } } });

  /* ===== vk – Volumen =====  p = { v: 'spat'|'pyr3'|'pyr4', A, u, w, h } */
  function vk(p) {
    var u = p.u, w = p.w, h = p.h, sp = Math.abs(dot(kreuz(u, w), h)), f = p.v === 'spat' ? Q(1) : p.v === 'pyr3' ? Q(1, 6) : Q(1, 3), vol = Q(sp).mul(f);
    var A = p.A, B = add(A, u), C = add(A, w), S = add(A, h);
    var term = p.v === 'spat' ? vn('a') + ' = ' + V(u) + ', ' + vn('b') + ' = ' + V(w) + ', ' + vn('c') + ' = ' + V(h)
      : P('<i>A</i>', A) + ', ' + P('<i>B</i>', B) + ', ' + P('<i>' + (p.v === 'pyr3' ? 'C' : 'D') + '</i>', C) + ', ' + P('<i>S</i>', S);
    var frage = p.v === 'spat' ? 'Berechnen Sie das Volumen des Spats, der von den Vektoren ' + vn('a') + ', ' + vn('b') + ' und ' + vn('c') + ' aufgespannt wird.'
      : p.v === 'pyr3' ? 'Berechnen Sie das Volumen der dreiseitigen Pyramide <i>ABCS</i>.' : 'Berechnen Sie das Volumen der Pyramide <i>ABCDS</i> mit dem Parallelogramm <i>ABCD</i> als Grundfläche.';
    var ff = p.v === 'spat' ? '' : p.v === 'pyr3' ? GW.frac(1, 6) + ' · ' : GW.frac(1, 3) + ' · ';
    var e = p.v === 'spat' ? [vn('a'), vn('b'), vn('c')] : [AB('<i>A</i>', '<i>B</i>'), AB('<i>A</i>', '<i>' + (p.v === 'pyr3' ? 'C' : 'D') + '</i>'), AB('<i>A</i>', '<i>S</i>')];
    var formel = ff + '|(' + e[0] + ' × ' + e[1] + ') ∘ ' + e[2] + '|';
    if (p.v === 'pyr4') term = P('<i>A</i>', A) + ', ' + P('<i>B</i>', B) + ', ' + P('<i>D</i>', C) + ', ' + P('<i>S</i>', S);
    return zAufg({ frage: frage, term: term, vor: '<i>V</i> =', soll: vol,
      fallen: p.v === 'spat' ? [] : [{ q: Q(sp), tipp: 'Das ist das Volumen des Spats. Die Pyramide hat davon nur ' + (p.v === 'pyr3' ? GW.frac(1, 6) : GW.frac(1, 3)) + '.' }, { q: Q(sp).mul(p.v === 'pyr3' ? Q(1, 3) : Q(1, 6)), tipp: p.v === 'pyr3' ? 'Dreiseitige Pyramide: ' + GW.frac(1, 3) + ' · Grundfläche · Höhe, und die Grundfläche ist ein halbes Parallelogramm – zusammen ' + GW.frac(1, 6) + '.' : 'Die Grundfläche ist ein ganzes Parallelogramm: Faktor ' + GW.frac(1, 3) + ', nicht ' + GW.frac(1, 6) + '.' }],
      tipp: '<i>V</i> = ' + formel + (p.v === 'spat' ? ' (Spatprodukt).' : '.'),
      loesung: '<i>V</i> = ' + zq(vol), weg: (p.v === 'spat' ? [] : [e[0] + ' = ' + V(u) + ', ' + e[1] + ' = ' + V(w) + ', ' + e[2] + ' = ' + V(h)]).concat([e[0] + ' × ' + e[1] + ' = ' + V(kreuz(u, w)), '(' + e[0] + ' × ' + e[1] + ') ∘ ' + e[2] + ' = ' + mm(dot(kreuz(u, w), h)), '<i>V</i> = ' + ff + sp + (p.v === 'spat' ? '' : ' = ' + zq(vol))]),
      sig: 'vk|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vk', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Faktor 1/6 bzw. 1/3 vergessen', 'Betrag nicht genommen', 'Falsche Kantenvektoren'],
    nr: 259, titel: 'Volumen von Spat und Pyramide', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vk,
    gen: function (r) { for (;;) { var u = vek(r, -3, 3), w = vek(r, -3, 3), h = vek(r, -3, 4), sp = Math.abs(dot(kreuz(u, w), h)); if (sp && sp <= 60) return vk({ v: r.pick(['spat', 'pyr3', 'pyr4']), A: vek(r, -2, 3), u: u, w: w, h: h }); } } });

  /* ===== vl – Fehler finden =====  p = { v: 'ab'|'wurzel'|'kreuz', A, B, C, a, b } */
  var ARTEN_V = [{ w: 'ab', h: 'Verbindungsvektor als <i>A</i> − <i>B</i> statt <i>B</i> − <i>A</i> gerechnet' }, { w: 'wurzel', h: 'Wurzel beim Betrag vergessen' }, { w: 'kreuz', h: 'Vorzeichen der mittleren Komponente beim Vektorprodukt' }, { w: 'skal', h: 'Skalarprodukt als Vektor gerechnet' }];
  function vlZ(p, err) {
    if (p.v === 'ab') {
      var d = err ? sub(p.A, p.B) : sub(p.B, p.A), D = sub(p.C, d);
      return [AB('<i>A</i>', '<i>B</i>') + ' = ' + V(d), '<i>D</i> = <i>C</i> ' + M + ' ' + AB('<i>A</i>', '<i>B</i>') + ' = ' + P('', D)];
    }
    if (p.v === 'wurzel') {
      var n = q2(p.a);
      return [betrag(vn('a')) + '² = ' + p.a.map(function (x) { return x < 0 ? '(' + mm(x) + ')²' : x + '²'; }).join(' + ') + ' = ' + n, betrag(vn('a')) + ' = ' + (err ? n : wq(n))];
    }
    var a = p.a, b = p.b, c = kreuz(a, b), y = err ? -c[1] : c[1];
    return ['1. Komponente: ' + zk(a[1]) + ' · ' + zk(b[2]) + ' ' + M + ' ' + zk(a[2]) + ' · ' + zk(b[1]) + ' = ' + mm(c[0]),
      '2. Komponente: ' + (err ? zk(a[0]) + ' · ' + zk(b[2]) + ' ' + M + ' ' + zk(a[2]) + ' · ' + zk(b[0]) : zk(a[2]) + ' · ' + zk(b[0]) + ' ' + M + ' ' + zk(a[0]) + ' · ' + zk(b[2])) + ' = ' + mm(y),
      '3. Komponente: ' + zk(a[0]) + ' · ' + zk(b[1]) + ' ' + M + ' ' + zk(a[1]) + ' · ' + zk(b[0]) + ' = ' + mm(c[2]), vn('a') + ' × ' + vn('b') + ' = ' + V([c[0], y, c[2]])];
  }
  function vl(p) {
    var term = p.v === 'ab' ? 'Parallelogramm <i>ABCD</i>: <i>D</i> bestimmen aus ' + P('<i>A</i>', p.A) + ', ' + P('<i>B</i>', p.B) + ', ' + P('<i>C</i>', p.C)
      : p.v === 'wurzel' ? 'Länge von ' + vn('a') + ' = ' + V(p.a) : 'Vektorprodukt von ' + vn('a') + ' = ' + V(p.a) + ' und ' + vn('b') + ' = ' + V(p.b);
    return GW.fehlerAufgabe({ term: term, schritte: vlZ(p, true), k: p.v === 'kreuz' ? 2 : p.v === 'ab' ? 1 : 2, art: p.v, arten: ARTEN_V, richtig: vlZ(p, false), sig: 'vl|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'vl', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['AB→ = A − B', 'Länge ohne Wurzel', 'Vorzeichen der mittleren Komponente bei a × b'],
    nr: 260, titel: 'Fehler finden: Vektoren', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vl,
    gen: function (r) {
      var v = r.pick(['ab', 'wurzel', 'kreuz']);
      if (v === 'ab') { for (;;) { var A = vek(r, -3, 4), B = vek(r, -3, 4), C = vek(r, -3, 5); if (!gleich(A, B) && !istNull(kreuz(sub(B, A), sub(C, B)))) return vl({ v: v, A: A, B: B, C: C }); } }
      if (v === 'wurzel') { var a; do { a = vek(r, -4, 4); } while (q2(a) < 3); return vl({ v: v, a: a }); }
      for (;;) { var x = vek(r, -3, 4), y = vek(r, -3, 4); if (kreuz(x, y)[1] !== 0) return vl({ v: v, a: x, b: y }); }
    } });

  /* ===== vm – Entscheiden und begründen ===== */
  function vm(p) {
    var o = { sig: 'vm|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'null') {
      o.aussage = 'Ist ' + vn('a') + ' ∘ ' + vn('b') + ' = 0, so ist ' + vn('a') + ' = ' + vn('o') + ' oder ' + vn('b') + ' = ' + vn('o') + '.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + V([1, 0, 0]) + ' ∘ ' + V([0, 1, 0]) + ' = 0, aber keiner der beiden Vektoren ist der Nullvektor – sie stehen senkrecht aufeinander.';
      o.G = 'Wie bei Zahlen gilt: Ein Produkt ist nur 0, wenn ein Faktor 0 ist.';
      o.S = 'Für ' + vn('a') + ' = ' + vn('o') + ' ist das Skalarprodukt immer 0.';
      o.warumS = 'Das stimmt, ist aber die Umkehrung und sagt nichts über die Aussage.';
    } else if (p.t === 'senk') {
      o.aussage = 'Der Vektor ' + vn('a') + ' × ' + vn('b') + ' steht senkrecht auf ' + vn('a') + ' und auf ' + vn('b') + '.'; o.wahr = true;
      o.R = 'Es gilt (' + vn('a') + ' × ' + vn('b') + ') ∘ ' + vn('a') + ' = 0 und (' + vn('a') + ' × ' + vn('b') + ') ∘ ' + vn('b') + ' = 0, z. B. ' + V([1, 0, 0]) + ' × ' + V([0, 1, 0]) + ' = ' + V([0, 0, 1]) + '.';
      o.G = 'Das Vektorprodukt liegt in der Ebene, die von ' + vn('a') + ' und ' + vn('b') + ' aufgespannt wird.';
      o.S = 'Die Länge von ' + vn('a') + ' × ' + vn('b') + ' ist der Flächeninhalt des Parallelogramms.';
      o.warumS = 'Das stimmt, sagt aber nichts über die Richtung.';
    } else if (p.t === 'dreieck') {
      o.aussage = 'Für alle Vektoren gilt ' + betrag(vn('a') + ' + ' + vn('b')) + ' = ' + betrag(vn('a')) + ' + ' + betrag(vn('b')) + '.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + vn('a') + ' = ' + V([p.k, 0, 0]) + ', ' + vn('b') + ' = ' + V([0, p.k, 0]) + ': ' + betrag(vn('a') + ' + ' + vn('b')) + ' = ' + GW.wH(GW.Wsqrt(2 * p.k * p.k)) + ', aber ' + betrag(vn('a')) + ' + ' + betrag(vn('b')) + ' = ' + 2 * p.k + '.';
      o.G = 'Beim Addieren der Vektoren addieren sich auch ihre Längen.';
      o.S = 'Für ' + vn('b') + ' = ' + vn('o') + ' gilt die Gleichung.';
      o.warumS = 'Das ist nur ein Sonderfall, für alle Vektoren folgt daraus nichts.';
    } else if (p.t === 'komm') {
      o.aussage = 'Für alle Vektoren gilt ' + vn('a') + ' × ' + vn('b') + ' = ' + vn('b') + ' × ' + vn('a') + '.'; o.wahr = false;
      o.R = vn('b') + ' × ' + vn('a') + ' = ' + M + '(' + vn('a') + ' × ' + vn('b') + '), z. B. ' + V([1, 0, 0]) + ' × ' + V([0, 1, 0]) + ' = ' + V([0, 0, 1]) + ', umgekehrt ' + V([0, 0, -1]) + '.';
      o.G = 'Beim Multiplizieren darf man die Faktoren vertauschen.';
      o.S = 'Beide Vektoren stehen senkrecht auf ' + vn('a') + ' und ' + vn('b') + '.';
      o.warumS = 'Das stimmt, sie können aber trotzdem entgegengesetzt sein.';
    } else {
      o.aussage = 'Ist ' + vn('a') + ' ∘ ' + vn('b') + ' &lt; 0, so ist der Winkel zwischen ' + vn('a') + ' und ' + vn('b') + ' größer als 90°.'; o.wahr = true;
      o.R = 'cos φ = ' + GW.frac(vn('a') + ' ∘ ' + vn('b'), betrag(vn('a')) + ' · ' + betrag(vn('b'))) + ' &lt; 0, weil der Nenner positiv ist – also 90° &lt; φ ≤ 180°.';
      o.G = 'Ein negatives Skalarprodukt bedeutet einen negativen Winkel.';
      o.S = 'Bei ' + vn('a') + ' ∘ ' + vn('b') + ' = 0 ist der Winkel 90°.';
      o.warumS = 'Das stimmt, betrifft aber nicht den Fall < 0.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'vm', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['a ∘ b = 0 nur für Nullvektoren', 'a × b = b × a', 'Längen addieren sich'],
    nr: 261, titel: 'Entscheiden und begründen: Vektoren', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vm,
    gen: function (r) { return vm({ t: r.pick(['null', 'senk', 'dreieck', 'komm', 'stumpf']), k: r.int(1, 4), mix: r.int(0, 1e9) }); } });

  /* ===== vn – Umkehraufgabe: Punkt C mit rechtem Winkel bei C =====  p = { A, u, w } (B = A + u + w, Muster C = A + u, u ⊥ w) */
  function vnA(p) {
    var A = p.A, B = add(add(A, p.u), p.w), C = add(A, p.u);
    var tipp = 'Rechter Winkel bei <i>C</i> ⇔ ' + AB('<i>C</i>', '<i>A</i>') + ' ∘ ' + AB('<i>C</i>', '<i>B</i>') + ' = 0. Tipp: Einen Punkt wählen, der von <i>A</i> aus in einer Achsenrichtung liegt, und das Skalarprodukt prüfen.';
    return { frage: 'Geben Sie einen Punkt <i>C</i> an, sodass das Dreieck <i>ABC</i> bei <i>C</i> einen rechten Winkel hat.', term: P('<i>A</i>', A) + ', ' + P('<i>B</i>', B), felder: VF('C', true), tipp: tipp,
      pruefe: function (w) {
        var rs = [1, 2, 3].map(function (i) { return GW.pruefZahl(w['k' + i], Q(0)); });
        if (rs.every(function (r) { return r.leer; })) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        for (var i = 0; i < 3; i++) if (rs[i].ungueltig) return { ungueltig: true, tipp: rs[i].leer ? 'Bitte alle drei Koordinaten angeben.' : rs[i].tipp };
        var c = rs.map(function (r) { return r.z.q; }), Aq = qv(A), Bq = qv(B);
        var ca = Aq.map(function (x, k) { return x.sub(c[k]); }), cb = Bq.map(function (x, k) { return x.sub(c[k]); });
        if (ca.every(function (x) { return x.isZero(); }) || cb.every(function (x) { return x.isZero(); })) return { ok: false, tipp: '<i>C</i> darf nicht mit <i>A</i> oder <i>B</i> zusammenfallen – sonst gibt es kein Dreieck.' };
        var s = ca[0].mul(cb[0]).add(ca[1].mul(cb[1])).add(ca[2].mul(cb[2]));
        return s.isZero() ? { ok: true } : { ok: false, tipp: AB('<i>C</i>', '<i>A</i>') + ' ∘ ' + AB('<i>C</i>', '<i>B</i>') + ' = ' + zq(s) + ' ≠ 0: Der Winkel bei <i>C</i> ist kein rechter. ' + tipp };
      },
      loesung: 'z. B. ' + P('<i>C</i>', C) + ' (jeder passende Punkt gilt)', weg: [P('<i>C</i>', C) + ': ' + AB('<i>C</i>', '<i>A</i>') + ' = ' + V(mul(-1, p.u)) + ', ' + AB('<i>C</i>', '<i>B</i>') + ' = ' + V(p.w), AB('<i>C</i>', '<i>A</i>') + ' ∘ ' + AB('<i>C</i>', '<i>B</i>') + ' = 0 ✓ (alle Punkte auf der Kugel mit Durchmesser [<i>AB</i>] außer <i>A</i>, <i>B</i> passen – Satz des Thales)'],
      muster: musterV(C), stoer: musterV(A), sig: 'vn|' + JSON.stringify(p), daten: p };
  }
  GW.typ({ id: 'vn', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['C auf der Strecke [AB] gewählt', 'C = A gewählt', 'Skalarprodukt mit AB statt CA, CB'],
    nr: 262, titel: 'Umkehraufgabe: rechter Winkel bei C', jg: 12, lb: '5', thema: 'Koordinatengeometrie im Raum', make: vnA,
    gen: function (r) {
      var achsen = r.shuffle([0, 1, 2]), u = [0, 0, 0], w = [0, 0, 0];
      u[achsen[0]] = r.intNZ(-4, 4); w[achsen[1]] = r.intNZ(-4, 4); if (r.chance(0.4)) w[achsen[2]] = r.intNZ(-3, 3);
      return vnA({ A: vek(r, -3, 4), u: u, w: w });
    } });
  GW.mehr.vn = GEO;
  /* Hilfen für die Jgst. 13 (geraden.js, abstand.js) */
  GW.R3 = { mm: mm, zq: zq, zk: zk, add: add, sub: sub, mul: mul, dot: dot, kreuz: kreuz, q2: q2, gleich: gleich, istNull: istNull, V: V, P: P, pf: pf, vn: vn, AB: AB, betrag: betrag, wq: wq, txt: txt, qv: qv, pruefV: pruefV, vAufg: vAufg, wAufg: wAufg, zAufg: zAufg, vek: vek, perm: perm, vz: vz, TRIPEL: TRIPEL, GEO: GEO };
})(typeof window !== 'undefined' ? window : globalThis);
