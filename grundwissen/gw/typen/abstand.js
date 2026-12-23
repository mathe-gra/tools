/* Grundwissen-Trainer – Jgst. 13 LB 3 Geraden und Ebenen im Raum, Teil 2: Winkel, Abstand, Kugel (Paket 24, 12/2026)
   jp Schnittwinkel, jq Abstand Punkt/Ebene, jr Abstand Punkt/Gerade, js Abstand paralleler Geraden und Ebenen, jt windschiefe Geraden, ju Spiegeln an einer Ebene,
   jv Kugelgleichung, jw Lage von Kugel und Ebene/Gerade, jx Fehler finden, jy Entscheiden, jz Umkehraufgabe.
   Ganzzahlige oder einfache exakte Ergebnisse, ohne Taschenrechner. Anrede „Sie“. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', R = GW.R3, H = GW.G3;
  var mm = R.mm, zk = R.zk, zq = R.zq, add = R.add, sub = R.sub, mul = R.mul, dot = R.dot, kreuz = R.kreuz, q2 = R.q2, istNull = R.istNull, V = R.V, vn = R.vn, AB = R.AB, vek = R.vek, betrag = R.betrag, wq = R.wq;
  var nowr = H.nowr, pt = H.pt, xi = H.xi, ger = H.ger, ebe = H.ebe, einsetzen = H.einsetzen, plus = H.plus, skal = H.skal, kuerz = H.kuerz, par = H.par, VG = H.VG, mus = H.mus, lies = H.lies, gr = H.gr, idg = H.idg, qdot = H.qdot, qkreuz = H.qkreuz, qnull = H.qnull, klein = H.klein, senk = H.senk;
  var L = 'λ', MU = 'μ', BR = '<br class="gl"> ', TH = 'Geraden und Ebenen im Raum';
  function I(t) { return '<i>' + t + '</i>'; }
  function nE(n) { return vn('n') + '<sub>' + I(n) + '</sub>'; }
  function abst(a, b) { return I('d') + '(' + I(a) + '; ' + I(b) + ')'; }
  function wzl(n) { return GW.wurzel(String(n)); }
  function lbe(v) { return wzl(v.map(function (x) { return x < 0 ? '(' + mm(x) + ')²' : x + '²'; }).join(' + ')); }   // √(1² + (−2)² + 2²)
  function kug(Mp, r2) { return Mp.map(function (m, i) { return nowr((i ? '' : I('K') + ': ') + (m ? '(' + xi(i) + (m < 0 ? ' + ' : ' ' + M + ' ') + Math.abs(m) + ')²' : xi(i) + '²') + (i < 2 ? ' +' : ' = ' + r2)); }).join(' '); }
  var NORM = [[1, 2, 2], [1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [0, 3, 4], [0, 0, 1]];   // Länge 3, 7, 9, 9, 5, 1
  function nInt(r, ohneAchse) { var a = r.pick(ohneAchse ? NORM.slice(0, 6) : NORM); return kuerz(R.perm(r, R.vz(r, a))).map(function (x) { return x || 0; }); }   // Normalenvektor mit ganzzahliger Länge
  function neg(q) { return !q.isZero() && q.val() < 0; }
  function len(n) { return Math.round(Math.sqrt(q2(n))); }
  function klVek(v, m) { return Math.max.apply(null, v.map(Math.abs)) <= m; }
  GW.mehr = GW.mehr || {};
  function typ(o) { o.jg = 13; o.lb = '3'; o.thema = TH; GW.typ(o); GW.mehr[o.id] = R.GEO; }

  /* ===== jp – Schnittwinkel =====  p = { v: 'gg'|'ge'|'ee', S, a, b, d, e } (a, b: Richtungs- bzw. Normalenvektoren) */
  var COS = { 0: ['0', 90, 0], 1: ['1/2', 60, 30], 2: ['½ · ' + GW.wurzel('2'), 45, 45], 3: ['½ · ' + GW.wurzel('3'), 30, 60], 4: ['1', 0, 90] };   // 4cos² → [Wert, arccos, arcsin]
  COS[1][0] = zq(Q(1, 2));
  function wk(a, b) { return COS[4 * dot(a, b) * dot(a, b) / (q2(a) * q2(b))]; }
  function jp(p) {
    var ge = p.v === 'ge', c = wk(p.a, p.b), s = dot(p.a, p.b), phi = ge ? c[2] : c[1], na = p.v === 'gg' ? vn('u') : p.v === 'ge' ? vn('n') : nE('E'), nb = p.v === 'gg' ? vn('v') : p.v === 'ge' ? vn('u') : nE('F');
    var fkt = ge ? 'sin' : 'cos', tipp = ge ? 'Zwischen Gerade und Ebene: sin φ = ' + betrag(na + ' ∘ ' + nb) + ' : (' + betrag(na) + ' · ' + betrag(nb) + '). Der Normalenvektor steht senkrecht auf der Ebene, deshalb Sinus.' : 'cos φ = ' + betrag(na + ' ∘ ' + nb) + ' : (' + betrag(na) + ' · ' + betrag(nb) + ')' + (p.v === 'ee' ? ' mit den Normalenvektoren.' : ' mit den Richtungsvektoren.');
    var f = []; if (ge && phi !== 45) f.push({ q: Q(90 - phi), tipp: 'Das ist der Winkel zwischen ' + vn('n') + ' und ' + vn('u') + '. ' + tipp }); if (s < 0 && !ge && phi !== 90) f.push({ q: Q(180 - phi), tipp: 'Der Schnittwinkel ist höchstens 90° groß. Betrag des Skalarprodukts nehmen.' });
    var was = p.v === 'gg' ? 'der Geraden ' + I('g') + ' und ' + I('h') : p.v === 'ge' ? 'der Geraden ' + I('g') + ' mit der Ebene ' + I('E') : 'der Ebenen ' + I('E') + ' und ' + I('F');
    return R.zAufg({ frage: 'Bestimmen Sie die Größe des Schnittwinkels φ ' + was + '.', term: p.v === 'gg' ? ger('g', p.S, p.a, L) + BR + ger('h', p.S, p.b, MU) : p.v === 'ge' ? ger('g', p.S, p.b, L) + BR + ebe('E', p.a, p.d) : ebe('E', p.a, p.d) + BR + ebe('F', p.b, p.e),
      vor: 'φ =', nach: '°', soll: Q(phi), fallen: f, tipp: tipp, loesung: 'φ = ' + phi + '°',
      weg: [betrag(na + ' ∘ ' + nb) + ' = ' + betrag(skal(p.a, p.b)) + ' = ' + Math.abs(s), betrag(na) + ' = ' + wq(q2(p.a)) + ', ' + betrag(nb) + ' = ' + wq(q2(p.b)), fkt + ' φ = ' + Math.abs(s) + ' : (' + wq(q2(p.a)) + ' · ' + wq(q2(p.b)) + ') = ' + c[0] + ' ⇒ φ = ' + phi + '°'], sig: 'jp|' + JSON.stringify(p), daten: p });
  }
  function winkelPaar(r, k) { for (;;) { var a = klein(r, 3), b = klein(r, 3), s = dot(a, b); if (4 * s * s === k * q2(a) * q2(b) && (k === 4 || !par(a, b))) return [a, b]; } }
  typ({ id: 'jp', op: 'bestimmen', afb: 'II', k: ['K5'], fehler: ['Sinus und Kosinus verwechselt', 'Stumpfen Winkel angegeben'], nr: 301, titel: 'Schnittwinkel von Geraden und Ebenen', make: jp,
    gen: function (r) {
      var v = r.pick(['gg', 'ge', 'ge', 'ee']), k = v === 'ge' ? r.pick([1, 1, 2, 3, 3, 4]) : r.pick([0, 1, 1, 2, 2, 3, 3]), ab = winkelPaar(r, k), S = vek(r, -3, 4);
      return jp({ v: v, S: S, a: ab[0], b: ab[1], d: v === 'gg' ? 0 : dot(ab[0], S) + (v === 'ge' ? r.int(-4, 4) : 0), e: v === 'ee' ? dot(ab[1], S) : 0 });
    } });

  /* ===== jq – Abstand Punkt/Ebene =====  p = { P, n, d } */
  function jq(p) {
    var N = len(p.n), s = dot(p.n, p.P) - p.d, D = Math.abs(s) / N, tipp = 'Hesse’sche Normalform: Den Punkt in ' + nowr('(' + H.lin(p.n) + (p.d ? (p.d > 0 ? ' ' + M + ' ' : ' + ') + Math.abs(p.d) : '') + ')') + ' einsetzen, Betrag nehmen und durch ' + betrag(vn('n')) + ' teilen.', f = [];
    if (N > 1) f.push({ q: Q(Math.abs(s)), tipp: 'Es fehlt noch die Division durch ' + betrag(vn('n')) + ' = ' + N + '.' }); if (s < 0) f.push({ q: Q(-D), tipp: 'Ein Abstand ist nie negativ: Betrag nehmen.' });
    if (N > 1) f.push({ q: Q(Math.abs(s), N * N), tipp: 'Durch ' + betrag(vn('n')) + ' teilen, nicht durch ' + betrag(vn('n')) + '².' });
    return R.zAufg({ frage: 'Berechnen Sie den Abstand des Punktes ' + pt('P', p.P) + ' von der Ebene ' + I('E') + '.', term: ebe('E', p.n, p.d), vor: abst('P', 'E') + ' =', soll: Q(D), fallen: f, tipp: tipp, loesung: abst('P', 'E') + ' = ' + D,
      weg: [betrag(vn('n')) + ' = ' + lbe(p.n) + ' = ' + N, 'Einsetzen: ' + einsetzen(p.n, p.P) + (p.d ? (p.d > 0 ? ' ' + M + ' ' : ' + ') + Math.abs(p.d) : '') + ' = ' + mm(s), abst('P', 'E') + ' = ' + betrag(mm(s)) + ' : ' + N + ' = ' + D], sig: 'jq|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'jq', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Nicht durch |n| geteilt', 'Betrag vergessen'], nr: 302, titel: 'Abstand Punkt und Ebene', make: jq,
    gen: function (r) { for (;;) { var n = nInt(r), P0 = vek(r, -5, 6), d = dot(n, P0) - len(n) * r.intNZ(-8, 8); if (Math.abs(d) <= 40) return jq({ P: P0, n: n, d: d }); } } });

  /* ===== jr – Abstand Punkt/Gerade =====  p = { A, u, l, w } (Lotfußpunkt F = A + l·u, P = F + w, w ⊥ u) */
  function lotWeg(P0, A, u, l, w, n) {
    var F = add(A, mul(l, u)), c = sub(A, P0);
    return ['Lotfußpunkt ' + I('F') + ' auf ' + I('g') + ': ' + AB(n, 'F') + ' ∘ ' + vn('u') + ' = 0', '(' + V(c) + ' + ' + L + ' · ' + V(u) + ') ∘ ' + V(u) + ' = ' + plus(dot(c, u), q2(u), L) + ' = 0 ⇒ ' + L + ' = ' + mm(l), pt('F', F) + ', ' + betrag(AB(n, 'F')) + ' = ' + lbe(mul(-1, w)) + ' = ' + wq(q2(w))];
  }
  function jr(p) {
    var F = add(p.A, mul(p.l, p.u)), P0 = add(F, p.w), n = q2(p.w), ap = q2(sub(P0, p.A)), tipp = 'Lotfußpunkt ' + I('F') + ' auf ' + I('g') + ' bestimmen: ' + AB('P', 'F') + ' steht senkrecht auf ' + vn('u') + '. Der Abstand ist die Länge von ' + AB('P', 'F') + '.';
    return R.wAufg({ frage: 'Berechnen Sie den Abstand des Punktes ' + pt('P', P0) + ' von der Geraden ' + I('g') + ' (exakt).', term: ger('g', p.A, p.u), vor: abst('P', 'g') + ' =', soll: GW.Wsqrt(n),
      fallen: [{ w: GW.Wsqrt(ap), tipp: 'Das ist der Abstand zum Aufpunkt der Geraden, nicht der kürzeste. ' + tipp }, { w: GW.W(n), tipp: 'Die Wurzel fehlt noch.' }].filter(function (f) { return !f.w.eq(GW.Wsqrt(n)); }), tipp: tipp, loesung: abst('P', 'g') + ' = ' + wq(n), weg: lotWeg(P0, p.A, p.u, p.l, p.w, 'P'), sig: 'jr|' + JSON.stringify(p), daten: p });
  }
  function lot(r) { for (;;) { var u = klein(r, 2), w = mul(r.pick([1, 1, 2]), senk(r, u)), l = r.pick([-2, -1, 1, 2]), A = vek(r, -4, 5); if (klVek(w, 5) && q2(w) > 1 && klVek(add(add(A, mul(l, u)), w), 11)) return { A: A, u: u, l: l, w: w }; } }
  typ({ id: 'jr', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['Abstand zum Aufpunkt berechnet', 'Wurzel vergessen'], nr: 303, titel: 'Abstand Punkt und Gerade', make: jr, gen: function (r) { return jr(lot(r)); } });

  /* ===== js – Abstand paralleler Geraden/Ebenen =====  p = { v: 'gg', A, u, l, w, k } | { v: 'ee', n, d, k, e } */
  function js(p) {
    if (p.v === 'gg') {
      var B = add(add(p.A, mul(p.l, p.u)), p.w), n = q2(p.w), t1 = 'Einen Punkt von ' + I('h') + ' nehmen, zum Beispiel den Aufpunkt ' + I('B') + ', und seinen Abstand von ' + I('g') + ' bestimmen (Lotfußpunkt).';
      return R.wAufg({ frage: 'Die Geraden ' + I('g') + ' und ' + I('h') + ' sind parallel. Berechnen Sie ihren Abstand (exakt).', term: ger('g', p.A, p.u, L) + BR + ger('h', B, mul(p.k, p.u), MU), vor: abst('g', 'h') + ' =', soll: GW.Wsqrt(n),
        fallen: [{ w: GW.Wsqrt(q2(sub(B, p.A))), tipp: 'Das ist der Abstand der beiden Aufpunkte. ' + t1 }, { w: GW.W(n), tipp: 'Die Wurzel fehlt noch.' }], tipp: t1, loesung: abst('g', 'h') + ' = ' + wq(n), weg: ['Punkt von ' + I('h') + ': ' + pt('B', B)].concat(lotWeg(B, p.A, p.u, p.l, p.w, 'B')), sig: 'js|' + JSON.stringify(p), daten: p });
    }
    var N = len(p.n), e1 = p.e / p.k, D = Math.abs(e1 - p.d) / N, f = [], tipp = 'Beide Gleichungen auf denselben Normalenvektor bringen. Dann die rechten Seiten subtrahieren und durch ' + betrag(vn('n')) + ' teilen.';
    [[Math.abs(e1 - p.d), 1, 'Es fehlt noch die Division durch ' + betrag(vn('n')) + ' = ' + N + '.'], [Math.abs(p.e - p.d), N, 'Zuerst die Gleichung von ' + I('F') + ' durch ' + zk(p.k) + ' teilen, damit die Normalenvektoren gleich sind.']].forEach(function (x) { if (x[0] !== D * x[1]) f.push({ w: GW.W(Q(x[0], x[1])), tipp: x[2] }); });
    return R.wAufg({ frage: 'Die Ebenen ' + I('E') + ' und ' + I('F') + ' sind parallel. Berechnen Sie ihren Abstand.', term: ebe('E', p.n, p.d) + BR + ebe('F', mul(p.k, p.n).map(function (x) { return x || 0; }), p.e), vor: abst('E', 'F') + ' =', soll: GW.W(D), fallen: f, tipp: tipp, loesung: abst('E', 'F') + ' = ' + D,
      weg: (p.k === 1 ? [] : ['Gleichung von ' + I('F') + ' durch ' + zk(p.k) + ' teilen: ' + ebe('F', p.n, e1)]).concat([betrag(vn('n')) + ' = ' + lbe(p.n) + ' = ' + N, abst('E', 'F') + ' = ' + betrag(mm(e1) + ' ' + M + ' ' + zk(p.d)) + ' : ' + N + ' = ' + Math.abs(e1 - p.d) + ' : ' + N + ' = ' + D]), sig: 'js|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'js', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['Abstand der Aufpunkte berechnet', 'Verschiedene Normalenvektoren nicht angeglichen'], nr: 304, titel: 'Abstand paralleler Geraden und Ebenen', make: js,
    gen: function (r) {
      if (r.chance(0.5)) { var p = lot(r); p.v = 'gg'; p.k = r.pick([-2, -1, 2, 3]); return js(p); }
      for (;;) { var n = nInt(r, true), k = r.pick([1, -1, 2, 2, -2, 3]), d = r.int(-12, 12), e = k * (d + len(n) * r.intNZ(-5, 5)); if (Math.abs(e) <= 60 && e) return js({ v: 'ee', n: n, d: d, k: k, e: e }); }
    } });

  /* ===== jt – Abstand windschiefer Geraden =====  p = { A, u, B, w } */
  function jt(p) {
    var n0 = kreuz(p.u, p.w), n = kuerz(n0), N = len(n), c = sub(p.B, p.A), s = dot(n, c), D = Math.abs(s) / N, tipp = 'Vektor ' + vn('n') + ' = ' + vn('u') + ' × ' + vn('v') + ' senkrecht zu beiden Geraden bilden. Dann ' + abst('g', 'h') + ' = ' + betrag(AB('A', 'B') + ' ∘ ' + vn('n')) + ' : ' + betrag(vn('n')) + '.';
    var f = [{ q: Q(Math.abs(s)), tipp: 'Es fehlt noch die Division durch ' + betrag(vn('n')) + '.' }, { q: Q(Math.abs(dot(n0, c))), tipp: 'Es fehlt noch die Division durch ' + betrag(vn('n')) + '.' }]; if (s < 0) f.push({ q: Q(-D), tipp: 'Ein Abstand ist nie negativ: Betrag nehmen.' });
    return R.zAufg({ frage: 'Die Geraden ' + I('g') + ' und ' + I('h') + ' sind windschief. Berechnen Sie ihren Abstand.', term: ger('g', p.A, p.u, L) + BR + ger('h', p.B, p.w, MU), vor: abst('g', 'h') + ' =', soll: Q(D), fallen: f, tipp: tipp, loesung: abst('g', 'h') + ' = ' + D,
      weg: [vn('n') + ' = ' + V(p.u) + ' × ' + V(p.w) + ' = ' + V(n0) + (n0.join() === n.join() ? '' : ', gekürzt ' + V(n)), betrag(vn('n')) + ' = ' + lbe(n) + ' = ' + N, AB('A', 'B') + ' ∘ ' + vn('n') + ' = ' + V(c) + ' ∘ ' + V(n) + ' = ' + mm(s), abst('g', 'h') + ' = ' + betrag(mm(s)) + ' : ' + N + ' = ' + D], sig: 'jt|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'jt', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['Nicht durch |n| geteilt', 'Vektorprodukt falsch gebildet'], nr: 305, titel: 'Abstand windschiefer Geraden', make: jt,
    gen: function (r) { for (;;) { var n = nInt(r, true), u = senk(r, n), w = senk(r, n), A = vek(r, -4, 5), B = vek(r, -4, 5), s = dot(n, sub(B, A)); if (par(u, w) || !klVek(u, 4) || !klVek(w, 4) || !s || s % len(n)) continue; return jt({ A: A, u: u, B: B, w: w }); } } });

  /* ===== ju – Punkt an einer Ebene spiegeln =====  p = { F, n, t } (P = F + t·n) */
  function ju(p) {
    var P0 = add(p.F, mul(p.t, p.n)), S = add(p.F, mul(-p.t, p.n)), d = dot(p.n, p.F), tipp = 'Lotgerade durch ' + I('P') + ' mit Richtung ' + vn('n') + ' aufstellen und mit ' + I('E') + ' schneiden. Vom Lotfußpunkt ' + I('F') + ' aus noch einmal gleich weit gehen.';
    var ps = I('P') + '′', loes = pt('P', S).replace(/<\/i>/, '</i>′');
    return R.vAufg({ frage: 'Der Punkt ' + pt('P', P0) + ' wird an der Ebene ' + I('E') + ' gespiegelt. Bestimmen Sie den Bildpunkt ' + ps + '.', term: ebe('E', p.n, d), vor: ps, zeile: true, soll: S,
      fallen: [{ v: p.F, tipp: 'Das ist der Lotfußpunkt. Der Bildpunkt liegt doppelt so weit von ' + I('P') + ' entfernt.' }, { v: add(P0, mul(2 * p.t, p.n)), tipp: 'Falsche Seite: Vorzeichen von ' + L + ' prüfen.' }], tipp: tipp, loesung: loes,
      weg: ['Lotgerade: ' + ger('ℓ', P0, p.n), 'In ' + I('E') + ' einsetzen: ' + plus(dot(p.n, P0), q2(p.n), L) + ' = ' + mm(d) + ' ⇒ ' + L + ' = ' + mm(-p.t) + ', ' + pt('F', p.F), ps + ': doppelter Wert ' + L + ' = ' + mm(-2 * p.t) + ' ⇒ ' + loes], sig: 'ju|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'ju', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Beim Lotfußpunkt aufgehört', 'In die falsche Richtung gespiegelt'], nr: 306, titel: 'Punkt an einer Ebene spiegeln', make: ju,
    gen: function (r) { for (;;) { var n = kuerz(vek(r, -3, 3)), t = r.intNZ(-3, 3), F = vek(r, -4, 5); if (q2(n) === 1 && r.chance(0.7)) continue; if (klVek(add(F, mul(t, n)), 11) && klVek(sub(F, mul(t, n)), 11)) return ju({ F: F, n: n.map(function (x) { return x || 0; }), t: t }); } } });

  /* ===== jv – Kugelgleichung =====  p = { v: 'ab'|'auf', M, r | w } */
  function jv(p) {
    if (p.v === 'ab') {
      var t0 = 'Die Kugelgleichung lautet ' + nowr('(' + xi(0) + ' ' + M + ' ' + I('m') + '₁)² + (' + xi(1) + ' ' + M + ' ' + I('m') + '₂)² + (' + xi(2) + ' ' + M + ' ' + I('m') + '₃)²') + ' = ' + I('r') + '².';
      return { frage: 'Geben Sie den Mittelpunkt ' + I('M') + ' und den Radius ' + I('r') + ' der Kugel ' + I('K') + ' an.', term: kug(p.M, p.r * p.r), felder: VG('m', I('M'), true).concat([{ id: 'r', art: 'zahl', vor: I('r') + ' =' }]), tipp: t0,
        pruefe: function (w) {
          var x = lies(w, idg('m').concat(['r'])); if (!x.q) return x; var m = gr(x.q, 'm'), okm = m.every(function (c, i) { return c.eq(Q(p.M[i])); }), okr = x.q.r.eq(Q(p.r)); if (okm && okr) return { ok: true };
          var neg = m.every(function (c, i) { return c.eq(Q(-p.M[i])); });
          return { ok: false, falsch: (okm ? [] : idg('m')).concat(okr ? [] : ['r']), tipp: !okm ? (neg ? 'Vorzeichen des Mittelpunkts prüfen: In der Klammer steht ' + M + ' ' + I('m') + '. ' : '') + t0 : x.q.r.eq(Q(p.r * p.r)) ? 'Rechts steht ' + I('r') + '². Es fehlt noch die Wurzel.' : t0 };
        },
        loesung: pt('M', p.M) + ', ' + I('r') + ' = ' + p.r, weg: ['Vergleich mit ' + nowr('(' + xi(0) + ' ' + M + ' ' + I('m') + '₁)² + …') + ' = ' + I('r') + '²: ' + pt('M', p.M), I('r') + '² = ' + p.r * p.r + ' ⇒ ' + I('r') + ' = ' + p.r], muster: Object.assign(mus({ m: p.M }), { r: String(p.r) }), stoer: Object.assign(mus({ m: p.M }), { r: String(p.r * p.r) }), sig: 'jv|' + JSON.stringify(p), daten: p };
    }
    var A = add(p.M, p.w), n = q2(p.w), ids = ['a', 'b', 'c', 'R'], so = p.M.concat([n]), t1 = I('a') + ', ' + I('b') + ', ' + I('c') + ' sind die Koordinaten von ' + I('M') + '. ' + I('R') + ' ist das Quadrat des Radius: ' + I('R') + ' = ' + betrag(AB('M', 'A')) + '².';
    return { frage: 'Die Kugel ' + I('K') + ' hat den Mittelpunkt ' + pt('M', p.M) + ' und geht durch ' + pt('A', A) + '. Bestimmen Sie ' + I('a') + ', ' + I('b') + ', ' + I('c') + ' und ' + I('R') + '.', term: I('K') + ': ' + ['a', 'b', 'c'].map(function (x, i) { return nowr('(' + xi(i) + ' ' + M + ' ' + I(x) + ')²'); }).join(' + ') + ' = ' + I('R'),
      felder: ids.map(function (x) { return { id: x, art: 'zahl', vor: I(x) + ' =' }; }), tipp: t1,
      pruefe: function (w) {
        var x = lies(w, ids); if (!x.q) return x; var fa = ids.filter(function (id, i) { return !x.q[id].eq(Q(so[i])); }); if (!fa.length) return { ok: true };
        var wu = Math.round(Math.sqrt(n)); return { ok: false, falsch: fa, tipp: fa[0] === 'R' && wu * wu === n && x.q.R.eq(Q(wu)) ? 'Das ist der Radius. Rechts in der Gleichung steht das Quadrat des Radius.' : fa[0] !== 'R' && ['a', 'b', 'c'].every(function (id, i) { return x.q[id].eq(Q(-p.M[i])); }) ? 'Das Minus steht schon in der Klammer: ' + t1 : t1 };
      },
      loesung: kug(p.M, n), weg: [AB('M', 'A') + ' = ' + V(p.w), I('R') + ' = ' + p.w.map(function (x) { return x < 0 ? '(' + mm(x) + ')²' : x + '²'; }).join(' + ') + ' = ' + n, kug(p.M, n)], muster: { a: String(p.M[0]), b: String(p.M[1]), c: String(p.M[2]), R: String(n) }, sig: 'jv|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jv', op: 'angeben', afb: 'I', k: ['K4', 'K5'], fehler: ['Vorzeichen des Mittelpunkts', 'r² statt r'], nr: 307, titel: 'Kugelgleichung aufstellen und ablesen', make: jv,
    gen: function (r) { return r.chance(0.5) ? jv({ v: 'ab', M: vek(r, -6, 6), r: r.int(2, 12) }) : jv({ v: 'auf', M: vek(r, -5, 5), w: r.chance(0.4) ? nInt(r, true) : vek(r, -4, 4) }); } });

  /* ===== jw – Lage von Kugel und Ebene/Gerade, Schnittkreis =====  p = { v: 'e'|'g'|'k', M, r2, n, d | A, u, l, w } */
  function jw(p) {
    if (p.v === 'g') {
      var F = add(p.M, p.w), dd = q2(p.w), soll = dd < p.r2 ? 's' : dd === p.r2 ? 'b' : 'k', ff = [GW.wahl('a', I('g') + ' und ' + I('K') + ':', [{ w: 's', h: 'zwei gemeinsame Punkte' }, { w: 'b', h: 'genau ein gemeinsamer Punkt (Tangente)' }, { w: 'k', h: 'kein gemeinsamer Punkt' }])];
      var t1 = 'Den Abstand von ' + I('M') + ' zur Geraden (Lotfußpunkt) mit dem Radius vergleichen. Es genügt, die Quadrate zu vergleichen.', c = sub(p.A, p.M);
      return { frage: 'Untersuchen Sie die gegenseitige Lage der Geraden ' + I('g') + ' und der Kugel ' + I('K') + '.', term: ger('g', p.A, p.u) + BR + kug(p.M, p.r2), felder: ff, tipp: t1, pruefe: function (w) { return GW.pruefWahl(w, ff, { a: soll }, function () { return t1; }); },
        loesung: { s: 'zwei gemeinsame Punkte', b: 'genau ein gemeinsamer Punkt (Tangente)', k: 'kein gemeinsamer Punkt' }[soll],
        weg: ['Lotfußpunkt ' + I('F') + ': ' + AB('M', 'F') + ' ∘ ' + vn('u') + ' = ' + plus(dot(c, p.u), q2(p.u), L) + ' = 0 ⇒ ' + L + ' = ' + mm(-dot(c, p.u) / q2(p.u)) + ', ' + pt('F', F), betrag(AB('M', 'F')) + '² = ' + dd + (dd < p.r2 ? ' < ' : dd === p.r2 ? ' = ' : ' > ') + (dd === p.r2 ? I('r') + '²' : p.r2 + ' = ' + I('r') + '²')], muster: { a: soll }, sig: 'jw|' + JSON.stringify(p), daten: p };
    }
    var N = len(p.n), s = dot(p.n, p.M) - p.d, D = Math.abs(s) / N, r = Math.round(Math.sqrt(p.r2)), wD = abst('M', 'E') + ' = ' + betrag(einsetzen(p.n, p.M) + (p.d ? (p.d > 0 ? ' ' + M + ' ' : ' + ') + Math.abs(p.d) : '')) + ' : ' + N + ' = ' + D, tm = ebe('E', p.n, p.d) + BR + kug(p.M, p.r2);
    if (p.v === 'k') {
      var rs = Math.round(Math.sqrt(p.r2 - D * D)), t2 = 'Satz des Pythagoras: ' + I('r') + '² = ' + abst('M', 'E') + '² + ' + I('ρ') + '². Zuerst den Abstand von ' + I('M') + ' zur Ebene bestimmen.';
      return R.zAufg({ frage: 'Die Ebene ' + I('E') + ' schneidet die Kugel ' + I('K') + ' in einem Kreis. Bestimmen Sie den Radius ' + I('ρ') + ' dieses Schnittkreises.', term: tm, vor: I('ρ') + ' =', soll: Q(rs), fallen: [{ q: Q(r - D), tipp: 'Nicht subtrahieren: Radius, Abstand und Schnittkreisradius bilden ein rechtwinkliges Dreieck. ' + t2 }, { q: Q(rs * rs), tipp: 'Die Wurzel fehlt noch.' }, { q: Q(D), tipp: 'Das ist der Abstand von ' + I('M') + ' zur Ebene. ' + t2 }].filter(function (x) { return !x.q.eq(Q(rs)); }), tipp: t2, loesung: I('ρ') + ' = ' + rs,
        weg: [wD, I('ρ') + '² = ' + p.r2 + ' ' + M + ' ' + D * D + ' = ' + rs * rs + ' ⇒ ' + I('ρ') + ' = ' + rs], sig: 'jw|' + JSON.stringify(p), daten: p });
    }
    var so = D < r ? 's' : D === r ? 'b' : 'k', T = { s: 'Schnitt in einem Kreis', b: 'Berührung in einem Punkt', k: 'kein gemeinsamer Punkt' }, fe = [GW.wahl('a', I('E') + ' und ' + I('K') + ':', ['s', 'b', 'k'].map(function (k) { return { w: k, h: T[k] }; }))], t3 = 'Den Abstand von ' + I('M') + ' zur Ebene mit dem Radius ' + I('r') + ' vergleichen.';
    return { frage: 'Untersuchen Sie die gegenseitige Lage der Ebene ' + I('E') + ' und der Kugel ' + I('K') + '.', term: tm, felder: fe, tipp: t3, pruefe: function (w) { return GW.pruefWahl(w, fe, { a: so }, function () { return t3 + ' Rechts in der Kugelgleichung steht ' + I('r') + '².'; }); }, loesung: T[so],
      weg: [pt('M', p.M) + ', ' + I('r') + ' = ' + r, wD, D + (D < r ? ' < ' : D === r ? ' = ' : ' > ') + (D === r ? I('r') : r) + ' ⇒ ' + T[so]], muster: { a: so }, sig: 'jw|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jw', op: 'untersuchen', afb: 'II', k: ['K2', 'K5'], fehler: ['Abstand mit r² statt r verglichen', 'Pythagoras beim Schnittkreis vergessen'], nr: 308, titel: 'Kugel und Ebene, Kugel und Gerade', make: jw,
    gen: function (r) {
      var v = r.pick(['e', 'g', 'k']), Mp = vek(r, -4, 5);
      if (v === 'g') for (;;) { var o = lot(r), dd = q2(o.w), r2 = r.pick([dd, dd + r.int(1, 9), Math.max(1, dd - r.int(1, 9))]), A = sub(add(Mp, o.w), mul(o.l, o.u)); if (klVek(A, 11)) return jw({ v: v, M: Mp, r2: r2, A: A, u: o.u, w: o.w }); }
      for (;;) { var n = nInt(r), N = len(n), D, ra, t; if (v === 'k') { t = r.pick([[5, 3], [5, 4], [10, 6], [10, 8], [13, 12], [13, 5]]); ra = t[0]; D = t[1]; } else { ra = r.int(2, 7); D = r.pick([ra, Math.max(1, ra - r.int(1, 3)), ra + r.int(1, 3)]); } var d = dot(n, Mp) + (r.chance(0.5) ? 1 : -1) * N * D; if (Math.abs(d) <= 60) return jw({ v: v, M: Mp, r2: ra * ra, n: n, d: d }); }
    } });

  /* ===== jx – Fehler finden =====  p = { v: 'sincos'|'norm'|'mitte'|'r2', … } */
  var ARTEN = [{ w: 'sincos', h: 'Sinus und Kosinus verwechselt' }, { w: 'norm', h: 'Nicht durch ' + betrag(vn('n')) + ' geteilt' }, { w: 'mitte', h: 'Vorzeichen beim Mittelpunkt falsch' }, { w: 'r2', h: 'Radius: Wurzel vergessen' }];
  function jx(p) {
    var term, st, ri, k;
    if (p.v === 'sincos') {
      var c = wk(p.a, p.b), a = Math.abs(dot(p.a, p.b)), br = a + ' : (' + wq(q2(p.a)) + ' · ' + wq(q2(p.b)) + ') = ' + c[0]; k = 2; term = 'Gesucht: Schnittwinkel φ' + BR + ger('g', p.S, p.b) + BR + ebe('E', p.a, p.d);
      st = [betrag(vn('n') + ' ∘ ' + vn('u')) + ' = ' + a, 'cos φ = ' + br, 'φ = ' + c[1] + '°']; ri = [st[0], 'sin φ = ' + br, 'φ = ' + c[2] + '°'];
    } else if (p.v === 'norm') {
      var s = dot(p.n, p.P) - p.d, N = len(p.n); k = 2; term = 'Gesucht: Abstand ' + abst('P', 'E') + BR + nowr(pt('P', p.P)) + BR + ebe('E', p.n, p.d);
      st = ['Einsetzen: ' + einsetzen(p.n, p.P) + (p.d ? (p.d > 0 ? ' ' + M + ' ' : ' + ') + Math.abs(p.d) : '') + ' = ' + mm(s), abst('P', 'E') + ' = ' + betrag(mm(s)) + ' = ' + Math.abs(s)]; ri = [st[0], abst('P', 'E') + ' = ' + betrag(mm(s)) + ' : ' + N + ' = ' + Math.abs(s) / N];
    } else {
      term = 'Gesucht: Mittelpunkt und Radius' + BR + kug(p.M, p.r * p.r); ri = [pt('M', p.M), I('r') + ' = ' + wzl(p.r * p.r) + ' = ' + p.r];
      if (p.v === 'mitte') { k = 1; st = [pt('M', mul(-1, p.M).map(function (x) { return x || 0; })), ri[1]]; } else { k = 2; st = [ri[0], I('r') + ' = ' + p.r * p.r]; }
    }
    return GW.fehlerAufgabe({ term: term, schritte: st, k: k, art: p.v, arten: ARTEN, richtig: ri, sig: 'jx|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'jx', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Sinus und Kosinus verwechselt', 'Nicht durch |n| geteilt', 'Vorzeichen des Mittelpunkts', 'r² statt r'], nr: 309, titel: 'Fehler finden: Winkel, Abstand, Kugel', make: jx,
    gen: function (r) {
      var v = r.pick(['sincos', 'norm', 'mitte', 'r2']);
      if (v === 'sincos') { var ab = winkelPaar(r, r.pick([1, 3])), S = vek(r, -3, 4); return jx({ v: v, S: S, a: ab[0], b: ab[1], d: dot(ab[0], S) + r.int(-4, 4) }); }
      if (v === 'norm') for (;;) { var n = nInt(r, true), P0 = vek(r, -4, 5), d = dot(n, P0) - len(n) * r.intNZ(-6, 6); if (Math.abs(d) <= 40) return jx({ v: v, P: P0, n: n, d: d }); }
      return jx({ v: v, M: vek(r, -6, 6), r: r.int(2, 12) });
    } });

  /* ===== jy – Entscheiden und begründen =====  p = { t, k, mix } */
  function jy(p) {
    var g = I('g'), E = I('E'), K = I('K'), Mp = I('M'), o = {
      windschief: { aussage: 'Zwei Geraden im Raum, die keinen gemeinsamen Punkt haben, sind parallel.', wahr: false, R: 'Die Geraden können auch windschief sein, also ohne gemeinsamen Punkt und mit verschiedenen Richtungen.', G: 'Ohne gemeinsamen Punkt müssen die Richtungsvektoren Vielfache voneinander sein.', S: 'Zwei Geraden im Raum können sich auch schneiden.', warumS: 'Sich schneidende Geraden haben einen gemeinsamen Punkt, um sie geht es hier nicht.' },
      ebenen: { aussage: 'Zwei Ebenen, die keinen gemeinsamen Punkt haben, sind parallel.', wahr: true, R: 'Wären die Normalenvektoren nicht parallel, gäbe es eine Schnittgerade und damit gemeinsame Punkte.', G: 'Ebenen können wie Geraden windschief liegen.', S: 'Beide Ebenen sind unendlich groß.', warumS: 'Das gilt für alle Ebenen, auch für solche, die sich schneiden.' },
      drin: { aussage: 'Gilt für den Richtungsvektor ' + vn('u') + ' einer Geraden ' + g + ' und den Normalenvektor ' + vn('n') + ' einer Ebene ' + E + ' die Gleichung ' + vn('n') + ' ∘ ' + vn('u') + ' = 0, so haben ' + g + ' und ' + E + ' keinen gemeinsamen Punkt.', wahr: false, R: g + ' kann auch ganz in ' + E + ' liegen. Das entscheidet erst die Punktprobe mit dem Aufpunkt.', G: vn('n') + ' ∘ ' + vn('u') + ' = 0 heißt parallel, und parallele Objekte treffen sich nie.', S: vn('n') + ' steht senkrecht auf der Ebene ' + E + '.', warumS: 'Das gilt für jeden Normalenvektor und sagt nichts über die Gerade.' },
      kugel: { aussage: 'Hat der Mittelpunkt ' + Mp + ' einer Kugel mit Radius ' + p.k + ' von der Ebene ' + E + ' den Abstand ' + p.k + ', so gibt es genau einen gemeinsamen Punkt.', wahr: true, R: 'Der Lotfußpunkt hat von ' + Mp + ' den Abstand ' + p.k + ', alle anderen Punkte von ' + E + ' sind weiter entfernt.', G: 'Die Ebene schneidet aus der Kugel einen Kreis mit Radius ' + p.k + ' aus.', S: 'Alle Punkte der Kugeloberfläche haben von ' + Mp + ' denselben Abstand.', warumS: 'Das gilt für jede Kugel und sagt nichts über die Ebene.' },
      winkel: { aussage: 'Schließen der Richtungsvektor ' + vn('u') + ' einer Geraden ' + g + ' und der Normalenvektor ' + vn('n') + ' einer Ebene ' + E + ' einen Winkel von ' + 10 * p.k + '° ein, so beträgt auch der Schnittwinkel von ' + g + ' und ' + E + ' genau ' + 10 * p.k + '°.', wahr: false, R: vn('n') + ' steht senkrecht auf ' + E + '. Der Schnittwinkel ist 90° ' + M + ' ' + 10 * p.k + '° = ' + (90 - 10 * p.k) + '°.', G: vn('n') + ' gehört zur Ebene, also misst der Winkel mit ' + vn('n') + ' auch den Winkel mit ' + E + '.', S: 'Ein Schnittwinkel ist nie größer als 90°.', warumS: 'Das stimmt, aber auch ' + 10 * p.k + '° ist kleiner als 90°.' },
      punkte: { aussage: 'Durch drei verschiedene Punkte im Raum ist immer genau eine Ebene festgelegt.', wahr: false, R: 'Liegen die drei Punkte auf einer Geraden, enthalten unendlich viele Ebenen alle drei Punkte.', G: AB('A', 'B') + ' und ' + AB('A', 'C') + ' spannen immer eine Ebene auf.', S: 'Durch zwei verschiedene Punkte geht genau eine Gerade.', warumS: 'Das ist richtig, sagt aber nichts über drei Punkte.' }
    }[p.t];
    o.sie = true; o.tippWf = 'Die Entscheidung stimmt noch nicht. Eine Skizze oder zwei Stifte und ein Blatt Papier helfen bei der Vorstellung.'; o.sig = 'jy|' + p.t + (p.t === 'kugel' || p.t === 'winkel' ? p.k : ''); o.daten = p;
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  typ({ id: 'jy', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], fehler: ['Windschiefe Geraden vergessen', 'n ∘ u = 0 falsch gedeutet'], nr: 310, titel: 'Entscheiden und begründen: Lage im Raum', make: jy,
    gen: function (r) { return jy({ t: r.pick(['windschief', 'ebenen', 'drin', 'kugel', 'winkel', 'punkte']), k: r.pick([2, 3, 4, 5, 6, 7, 8].filter(function (x) { return x; })), mix: r.int(0, 1e9) }); } });

  /* ===== jz – Umkehraufgabe: Ebene mit gegebenem Abstand bzw. berührende Kugel =====  p = { v: 'e'|'k', n, d, D, M } */
  function jz(p) {
    var N = len(p.n), t0;
    if (p.v === 'e') {
      var d2 = p.d + p.D * N; t0 = 'Gleicher Normalenvektor, andere rechte Seite: Der Unterschied der rechten Seiten geteilt durch ' + betrag(vn('n')) + ' = ' + N + ' ist der Abstand.';
      return { frage: 'Geben Sie eine Ebene ' + I('F') + ' an, die parallel zu ' + I('E') + ' ist und von ' + I('E') + ' den Abstand ' + p.D + ' hat. Geben Sie dazu einen Normalenvektor ' + vn('n') + ' und die rechte Seite ' + I('d') + ' der Koordinatenform von ' + I('F') + ' an.', term: ebe('E', p.n, p.d), felder: VG('n', vn('n') + ' =').concat([{ id: 'd', art: 'zahl', vor: I('d') + ' =' }]), tipp: t0,
        pruefe: function (w) {
          var x = lies(w, idg('n').concat(['d'])); if (!x.q) return x; var m = gr(x.q, 'n'); if (qnull(m)) return { ok: false, falsch: idg('n'), tipp: 'Der Nullvektor ist kein Normalenvektor.' };
          if (!qnull(qkreuz(m, p.n))) return { ok: false, falsch: idg('n'), tipp: 'Diese Ebene ist nicht parallel zu ' + I('E') + ': Der Normalenvektor muss ein Vielfaches von ' + V(p.n) + ' sein.' };
          var f = qdot(m, p.n).div(Q(N * N)), diff = x.q.d.div(f).sub(Q(p.d)), ab = neg(diff) ? diff.neg() : diff; if (ab.eq(Q(p.D * N))) return { ok: true };
          return { ok: false, falsch: ['d'], tipp: ab.isZero() ? 'Das ist die Ebene ' + I('E') + ' selbst.' : ab.eq(Q(p.D)) ? 'Der Unterschied der rechten Seiten muss noch mit ' + betrag(vn('n')) + ' = ' + N + ' multipliziert werden.' : 'Diese Ebene hat von ' + I('E') + ' den Abstand ' + zq(ab.div(Q(N))) + '. ' + t0 };
        },
        loesung: 'zum Beispiel ' + ebe('F', p.n, d2) + ' (auch ' + ebe('F', p.n, p.d - p.D * N) + ' ist richtig)', weg: [betrag(vn('n')) + ' = ' + lbe(p.n) + ' = ' + N, 'Unterschied der rechten Seiten: ' + p.D + ' · ' + N + ' = ' + p.D * N, mm(p.d) + ' + ' + p.D * N + ' = ' + mm(d2) + ' oder ' + mm(p.d) + ' ' + M + ' ' + p.D * N + ' = ' + mm(p.d - p.D * N)], muster: Object.assign(mus({ n: p.n }), { d: String(d2) }), stoer: Object.assign(mus({ n: p.n }), { d: String(d2 + 1) }), sig: 'jz|' + JSON.stringify(p), daten: p };
    }
    var s = Math.abs(dot(p.n, p.M) - p.d), r = s / N; t0 = 'Einen Mittelpunkt ' + I('M') + ' außerhalb von ' + I('E') + ' wählen. Der Radius muss der Abstand von ' + I('M') + ' zu ' + I('E') + ' sein.';
    return { frage: 'Geben Sie den Mittelpunkt ' + I('M') + ' und den Radius ' + I('r') + ' einer Kugel an, die die Ebene ' + I('E') + ' berührt.', term: ebe('E', p.n, p.d), felder: VG('m', I('M'), true).concat([{ id: 'r', art: 'zahl', vor: I('r') + ' =' }]), tipp: t0,
      pruefe: function (w) {
        var x = lies(w, idg('m').concat(['r'])); if (!x.q) return x; var a = qdot(p.n, gr(x.q, 'm')).sub(Q(p.d)); if (neg(a)) a = a.neg();
        if (a.isZero()) return { ok: false, falsch: idg('m'), tipp: 'Dieser Mittelpunkt liegt in der Ebene ' + I('E') + '.' }; if (x.q.r.isZero() || neg(x.q.r)) return { ok: false, falsch: ['r'], tipp: 'Ein Radius ist positiv.' };
        if (a.eq(x.q.r.mul(Q(N)))) return { ok: true };
        return { ok: false, falsch: ['r'], tipp: a.eq(x.q.r) ? 'Es fehlt noch die Division durch ' + betrag(vn('n')) + ' = ' + N + '.' : 'Dieser Mittelpunkt hat von ' + I('E') + ' den Abstand ' + zq(a.div(Q(N))) + '. ' + t0 };
      },
      loesung: 'zum Beispiel ' + pt('M', p.M) + ', ' + I('r') + ' = ' + zq(Q(s, N)) + ' (viele Lösungen sind möglich)', weg: ['Zum Beispiel ' + pt('M', p.M) + ' wählen.', I('r') + ' = ' + abst('M', 'E') + ' = ' + betrag(mm(dot(p.n, p.M)) + ' ' + M + ' ' + zk(p.d)) + ' : ' + N + ' = ' + zq(Q(s, N))], muster: Object.assign(mus({ m: p.M }), { r: String(r) }), stoer: Object.assign(mus({ m: p.M }), { r: String(r + 1) }), sig: 'jz|' + p.v + p.n.join() + '|' + p.d, daten: p };
  }
  typ({ id: 'jz', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Länge des Normalenvektors vergessen', 'Mittelpunkt in der Ebene'], nr: 311, titel: 'Umkehraufgabe: Ebene oder Kugel mit Abstand', make: jz,
    gen: function (r) { var n = nInt(r, true), N = len(n); return r.chance(0.5) ? jz({ v: 'e', n: n, d: r.int(-9, 9), D: r.int(2, 5) }) : jz({ v: 'k', n: n, d: N * r.intNZ(-6, 6), M: [0, 0, 0] }); } });
})(typeof window !== 'undefined' ? window : globalThis);
