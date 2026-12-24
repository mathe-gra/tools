/* Grundwissen-Trainer – Jgst. 8 LB 4 Bruchterme und Bruchgleichungen (Paket 35, 12/2026)
   oa Definitionsmenge, ob kürzen, oc addieren und subtrahieren, od multiplizieren und dividieren,
   og Bruchgleichungen, oh Formeln umstellen, oi Fehler finden. Ohne Taschenrechner.
   Polynome intern als [a, b, c] für a + bx + cx² (ganze Zahlen), Bruchterme als [Zähler, Nenner].
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', X = '<i>x</i>', z = GW.q;
  function sig(id, p) { return id + '|' + JSON.stringify(p); }
  function typ(o) { o.jg = 8; o.lb = '4'; o.thema = 'Bruchterme'; GW.typ(o); }

  /* ---------- Polynome ---------- */
  function putz(p) { p = p.map(function (c) { return Math.abs(c) < 1e-9 ? 0 : c; }); while (p.length > 1 && !p[p.length - 1]) p.pop(); return p; }
  function grad(p) { return p.length - 1; }
  function mal(a, b) { var r = [], i, j; for (i = 0; i < a.length + b.length - 1; i++) r.push(0); for (i = 0; i < a.length; i++) for (j = 0; j < b.length; j++) r[i + j] += a[i] * b[j]; return putz(r); }
  function plus(a, b, s) { var r = [], i; for (i = 0; i < Math.max(a.length, b.length); i++) r.push((a[i] || 0) + (s || 1) * (b[i] || 0)); return putz(r); }
  function wert(p, x) { return p.reduceRight(function (s, c) { return s * x + c; }, 0); }
  function teilen(a, b) { a = a.slice(); var q = [], d = grad(b); for (var k = a.length - 1 - d; k >= 0; k--) { var f = a[k + d] / b[d]; q[k] = f; for (var j = 0; j <= d; j++) a[k + j] -= f * b[j]; } return { q: putz(q.length ? q : [0]), r: putz(a) }; }
  function ggT(a, b) { while (b.length > 1 || b[0]) { var r = teilen(a, b).r; a = b; b = r; } return a.map(function (c) { return c / a[a.length - 1]; }); }
  function inhalt(p) { return p.reduce(function (g, c) { return GW.ggt(g, Math.abs(c)); }, 0); }
  function kuerz(Z, N) {   // vollständig gekürzt, ganze Zahlen, Nenner mit positivem höchsten Koeffizienten
    var g = ggT(Z, N), a = teilen(Z, g).q, b = teilen(N, g).q, k = 1;
    while (k < 500 && a.concat(b).some(function (c) { return Math.abs(c * k - Math.round(c * k)) > 1e-6; })) k++;
    a = a.map(function (c) { return Math.round(c * k); }); b = b.map(function (c) { return Math.round(c * k); });
    var t = GW.ggt(inhalt(a), inhalt(b)) * (b[b.length - 1] < 0 ? -1 : 1);
    return [a.map(function (c) { return c / t; }), b.map(function (c) { return c / t; })];
  }

  /* ---------- Darstellung ---------- */
  function text(p, v) {   // Eingabetext: höchste Potenz zuerst
    var s = ''; v = v || 'x';
    for (var i = p.length - 1; i >= 0; i--) { var c = p[i], a = Math.abs(c), k = i > 1 ? v + '^' + i : i ? v : ''; if (c) s += (c < 0 ? '-' : s ? '+' : '') + (a === 1 && k ? '' : a) + k; }
    return s || '0';
  }
  function H(t) { return t.replace(/\^(\d)/g, '<sup>$1</sup>').replace(/x/g, X).replace(/([^(])([+-])/g, function (_, a, b) { return a + ' ' + (b === '-' ? M : b) + ' '; }).replace(/-/g, M).replace(/\*/g, ' · '); }
  function PH(p) { return H(text(p)); }
  function glieder(p) { return p.filter(function (c) { return c; }).length; }
  function fak(p) {   // Produktform als Text: 2x(x+3)
    var k = inhalt(p) * (p[p.length - 1] < 0 ? -1 : 1), e = 0, r = p.map(function (c) { return c / k; }); while (!r[0] && r.length > 1) { r.shift(); e++; }
    if (r.length === 1) return text(p); var rest = null;
    if (r.length === 3) { var w = Math.sqrt(r[1] * r[1] - 4 * r[2] * r[0]), u = (-r[1] + w) / (2 * r[2]), t = (-r[1] - w) / (2 * r[2]); if (u % 1 === 0 && t % 1 === 0) rest = '(' + text([-u, 1]) + ')(' + text([-t, 1]) + ')'; }
    var vor = (k === 1 ? '' : k === -1 ? '-' : k) + (e ? 'x' + (e > 1 ? '^' + e : '') : ''); return vor + (rest || (vor ? '(' + text(r) + ')' : text(r)));
  }
  function bruch(Z, N) { return grad(N) || N[0] !== 1 ? GW.frac(PH(Z), PH(N)) : PH(Z); }
  function bruchF(Z, N) { return GW.frac(H(fak(Z)), H(fak(N))); }
  function txt(R) { var n = text(R[1]), a = text(R[0]); return n === '1' ? a : (glieder(R[0]) > 1 ? '(' + a + ')' : a) + '/' + (/^\d$|^x$/.test(n) ? n : '(' + n + ')'); }

  /* ---------- Eingabe prüfen: Wert und Form ---------- */
  function alsBruch(e) {   // Eingabe ohne Kürzen als ein Bruch: { z, n, s: enthält Summe von Brüchen }
    var r, i, u;
    if (e.k === 'n') return { z: [e.q.val()], n: [1] };
    if (e.k === 'v') return { z: [0, 1], n: [1] };
    if (e.k === 'par') return alsBruch(e.e);
    if (e.k === 'pow') { u = alsBruch(e.b); r = { z: [1], n: [1], s: u.s }; for (i = 0; i < Math.abs(e.p); i++) r = { z: mal(r.z, u.z), n: mal(r.n, u.n), s: u.s }; return e.p < 0 ? { z: r.n, n: r.z, s: r.s } : r; }
    if (e.k === 'mul') { r = { z: [1], n: [1] }; e.it.forEach(function (t) { u = alsBruch(t.e); r = { z: mal(r.z, t.div ? u.n : u.z), n: mal(r.n, t.div ? u.z : u.n), s: r.s || u.s }; }); return r; }
    r = { z: [0], n: [1] };
    e.it.forEach(function (t) { u = alsBruch(t.e); r = { z: plus(mal(r.z, u.n), mal(u.z, r.n), t.neg ? -1 : 1), n: mal(r.n, u.n), s: r.s || u.s || (e.it.length > 1 && (grad(u.n) > 0 || u.n[0] !== 1)) }; }); return r;
  }
  function gleich(a, b) { var l = mal(a[0], b[1]), r = mal(b[0], a[1]), d = plus(l, r, -1), m = Math.max.apply(null, l.concat(r).map(Math.abs)); return d.every(function (c) { return Math.abs(c) < 1e-7 * Math.max(1, m); }); }
  function pruefB(eing, soll, fallen, tipp) {
    if (!GW.norm(eing)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
    var r = GW.versuchParse(eing, ['x']); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' };
    var b = alsBruch(r.ast); if (b.n.length === 1 && !b.n[0]) return { ungueltig: true, tipp: 'Der Nenner darf nicht 0 sein.' };
    if (gleich([b.z, b.n], soll)) {
      if (b.s) return { ok: false, form: true, tipp: 'Der Wert stimmt. Das Ergebnis noch als einen einzigen Bruch schreiben.' };
      if (grad(b.z) > grad(soll[0]) || grad(b.n) > grad(soll[1])) return { ok: false, form: true, tipp: 'Der Wert stimmt, der Bruch lässt sich aber noch weiter kürzen: Zähler und Nenner als Produkte schreiben.' };
      if (!grad(b.n) && b.n[0] === 1) return { ok: true };
      var k = b.n[grad(b.n)] / soll[1][grad(soll[1])];
      if (Math.abs(Math.abs(k) - 1) < 1e-9) return { ok: true };
      return { ok: false, form: true, tipp: Math.abs(k - Math.round(k)) < 1e-9 ? 'Der Wert stimmt, der Bruch lässt sich aber noch mit ' + Math.abs(Math.round(k)) + ' kürzen.' : 'Der Wert stimmt. In Zähler und Nenner nur ganze Zahlen verwenden.' };
    }
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && !gleich(fallen[i][0], soll) && gleich([b.z, b.n], fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    var o = alsOhneKlammer(r.ast, soll); if (o) return { ok: false, tipp: 'Klammern fehlen: Alles, was im Nenner steht, in eine Klammer setzen, z. B. 5/(3x).' };
    return { ok: false, tipp: tipp };
  }
  function alsOhneKlammer(e, soll) {   // „5/3x“ gemeint als 5/(3x)
    if (e.k !== 'mul') return false; var n = false, r = { z: [1], n: [1] }, da = false;
    e.it.forEach(function (t) { if (t.div) n = true; else if (n && t.impl) da = true; var u = alsBruch(t.e); r = n ? { z: mal(r.z, u.n), n: mal(r.n, u.z) } : { z: mal(r.z, u.z), n: mal(r.n, u.n) }; });
    return da && gleich([r.z, r.n], soll);
  }
  var FE = [{ id: 'a', art: 'term', vor: '=', vars: ['x'] }], HIN = 'Vollständig gekürzt angeben, Brüche mit / eingeben und Zähler oder Nenner bei Bedarf einklammern.';

  /* ===== oa – Definitionsmenge: p = { v: 'l' (ein Linearterm) | 'p' (x·(x − b)) | 'q' ((x − a)(x − b)) | 's' (zwei Brüche), a: [Zähler], n: [[c0, c1], …] } ===== */
  function oa(p) {
    var N = []; p.n.forEach(function (l) { var q = Q(-l[0], l[1]); if (!N.some(function (u) { return u.eq(q); })) N.push(q); });
    var nt = p.v === 'l' ? PH(p.n[0]) : p.n.map(function (l) { return glieder(l) > 1 ? '(' + PH(l) + ')' : PH(l); }).join(''), T = p.v === 's' ? GW.frac(PH(p.a), PH(p.n[0])) + ' + ' + GW.frac('1', PH(p.n[1])) : GW.frac(PH(p.a), nt), zn = p.a[1] ? Q(-p.a[0], p.a[1]) : null;
    return { frage: 'Welche Zahlen darf man für ' + X + ' nicht einsetzen?', term: T, felder: [{ id: 'a', art: 'menge', vor: 'Nicht erlaubt:', mehr: true, liste: '4; −1' }], tipp: 'Der Nenner darf nicht 0 werden. Jeden Faktor im Nenner einzeln gleich 0 setzen.',
      pruefe: function (w) {
        if (!String(w.a || '').trim()) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        var m = GW.leseMenge(w.a); if (m.fehler || !m.werte) return { ungueltig: true, tipp: 'Nur Zahlen eintragen, mehrere mit ; getrennt.' };
        var S = N.map(function (q) { return q.val(); }), u = m.werte.map(function (x) { return x.val(); }), drin = function (a, l) { return l.some(function (b) { return Math.abs(a - b) < 1e-9; }); }, f = u.filter(function (a) { return !drin(a, S); }), fehlt = S.filter(function (a) { return !drin(a, u); });
        if (!f.length && !fehlt.length) return { ok: true };
        if (f.length) return { ok: false, tipp: zn && Math.abs(f[0] - zn.val()) < 1e-9 ? 'Diese Zahl macht den Zähler 0, das ist erlaubt. Verboten ist nur 0 im Nenner.' : drin(-f[0], S) ? 'Das Vorzeichen prüfen: Zur Probe in den Nenner einsetzen, es muss 0 herauskommen.' : !f[0] ? 'Mit ' + X + ' = 0 wird der Nenner nicht 0. Einsetzen und nachrechnen.' : 'Eine dieser Zahlen macht den Nenner nicht 0: Zur Probe einsetzen.' };
        return { ok: false, tipp: 'Es fehlt noch eine Zahl: ' + (p.v === 's' ? 'Beide Nenner' : 'Jeden Faktor im Nenner') + ' untersuchen.' };
      },
      loesung: 'nicht erlaubt: ' + N.map(z).join(' und '), weg: p.n.map(function (l, i) { return PH(l) + ' = 0 für ' + X + ' = ' + z(Q(-l[0], l[1])); }), muster: { a: N.map(function (q) { return q.toString(); }).join('; ') }, sig: sig('oa', p), daten: p };
  }
  typ({ id: 'oa', nr: 467, titel: 'Definitionsmenge eines Bruchterms', op: 'angeben', afb: 'I', k: ['K5'], make: oa,
    fehler: ['Vorzeichen der verbotenen Zahl falsch', 'Nullstelle des Zählers ausgeschlossen', 'Zweiten Faktor im Nenner vergessen'],
    gen: function (r) { for (;;) { var v = r.pick(['l', 'l', 'p', 'q', 's']), k = r.pick([1, 1, 2, 3]), b = r.intNZ(-9, 9), c = r.intNZ(-9, 9), a = r.chance(0.5) ? [r.int(1, 9)] : [r.intNZ(-9, 9), 1], n = v === 'l' ? [[k * b, k]] : v === 'p' ? [[0, r.pick([1, 1, 2, 3])], [b, 1]] : v === 'q' ? [[b, 1], [c, 1]] : [[0, r.pick([1, 2, 3])], [b, 1]]; if (v === 'l' && r.chance(0.25)) n = [[r.pick([-3, -1, 1, 3, 5]), 2]]; if (b === c || n.some(function (l) { return a[1] && -l[0] / l[1] === -a[0]; }) || (v === 's' && a[1])) continue; return oa({ v: v, a: a, n: n }); } } });

  /* ===== ob – kürzen: p = { g, a, b } (Term = g·a / (g·b)) ===== */
  function ob(p) {
    var Z = mal(p.g, p.a), N = mal(p.g, p.b), S = kuerz(Z, N), mono = glieder(Z) === 1 && glieder(N) === 1, fallen = [];
    if (!mono) { if (Z.length > 1 && N.length > 1 && glieder(Z) > 1) fallen.push([[Z.slice(0, 1).concat([]), N.slice(0, 1)], 'Aus Summen darf man nicht kürzen. Erst Zähler und Nenner als Produkte schreiben.'], [[[Z[Z.length - 1]], [N[N.length - 1]]], 'Aus Summen darf man nicht kürzen. Erst Zähler und Nenner als Produkte schreiben.']); }
    fallen = fallen.filter(function (f) { return f[0][1][0] && f[0][0][0]; }); fallen.push([[S[1], S[0]], 'Zähler und Nenner sind vertauscht.']);
    var g = mono ? ['mit ' + PH(p.g) + ' kürzen'] : ['Ausklammern: ' + bruchF(Z, N), 'mit ' + (glieder(p.g) > 1 ? '(' + H(fak(p.g)) + ')' : PH(p.g)) + ' kürzen'];
    return { frage: 'So weit wie möglich kürzen:', term: bruch(Z, N), felder: FE, tipp: mono ? 'Zahlen und Potenzen von ' + X + ' getrennt kürzen.' : 'Zuerst Zähler und Nenner als Produkte schreiben (ausklammern oder binomische Formel). Nur gemeinsame Faktoren kürzen.',
      pruefe: function (w) { return pruefB(w.a, S, fallen, mono ? 'Zahlen und Potenzen von ' + X + ' getrennt kürzen, dann mit ' + X + ' = 1 die Probe machen.' : 'Zuerst als Produkte schreiben: ' + bruchF(Z, N) + '. Dann gemeinsame Faktoren kürzen.'); },
      loesung: '= ' + bruch(S[0], S[1]), weg: g, muster: { a: txt(S) }, sig: sig('ob', p), daten: p };
  }
  typ({ id: 'ob', nr: 468, titel: 'Bruchterme kürzen', op: 'vereinfachen', afb: 'I', k: ['K5'], make: ob,
    fehler: ['Aus Summen gekürzt', 'Nicht vollständig gekürzt', 'Beim Ausklammern einen Faktor verloren'],
    gen: function (r) { for (;;) { var c = r.intNZ(-7, 7), d = r.intNZ(-7, 7), k = r.int(2, 6), l = r.int(2, 6), p = r.pick([
      function () { return { g: [0, r.int(2, 5)], a: r.chance(0.5) ? [0, k] : [k], b: r.chance(0.5) ? [l] : [0, l] }; },   // 12x²/(8x)
      function () { return { g: [c, 1], a: [k], b: r.chance(0.5) ? [1] : [l] }; },                                        // (2x + 6)/(x + 3)
      function () { return { g: [0, 1], a: [c, 1], b: [k] }; },                                                            // (x² + 3x)/(2x)
      function () { return { g: [c, 1], a: [k], b: [0, 1] }; },                                                            // (3x + 6)/(x² + 2x)
      function () { return { g: [c, 1], a: [0, 1], b: [k] }; },                                                            // (x² + 3x)/(2x + 6)
      function () { return { g: [c, 1], a: [-c, 1], b: r.chance(0.5) ? [1] : [k] }; },                                     // (x² − 9)/(x + 3)
      function () { return { g: [k], a: [c, 1], b: [d, 1] }; }                                                             // (2x + 6)/(2x − 4)
    ])(); if (GW.ggt(inhalt(p.a), inhalt(p.b)) > 1 || (p.a.length === 2 && p.b.length === 2 && p.a[0] * p.b[1] === p.a[1] * p.b[0])) continue; return ob(p); } } });

  /* ===== oc – addieren und subtrahieren: p = { a: [Z, N], b: [Z, N], m (−1 oder 1), h (Hauptnenner) } ===== */
  function oc(p) {
    var A = p.a, B = p.b, h = p.h, e1 = teilen(h, A[1]).q, e2 = teilen(h, B[1]).q, z1 = mal(A[0], e1), z2 = mal(B[0], e2), zs = plus(z1, z2, p.m), S = kuerz(zs, h), v = p.m < 0 ? ' ' + M + ' ' : ' + ';
    var gl = text(A[1]) === text(B[1]), zk = glieder(z2) > 1 && p.m < 0 ? '(' + PH(z2) + ')' : PH(z2), hn = H(fak(h));
    var T1 = 'Nenner werden nicht ' + (p.m < 0 ? 'subtrahiert' : 'addiert') + '. Zuerst auf den Hauptnenner bringen, dann nur die Zähler verrechnen.', T2 = 'Beim Erweitern auch den Zähler multiplizieren.', nz = plus(A[1], B[1], p.m), fa = [[nz.length === 1 && !nz[0] ? null : [plus(A[0], B[0], p.m), nz], T1], [gl ? null : [plus(A[0], B[0], p.m), h], T2]];
    if (p.m < 0 && glieder(z2) > 1) { var zf = z2.map(function (c, i) { return i === z2.length - 1 ? -c : c; }); fa.push([[plus(z1, zf), h], 'Minus vor dem Bruch: Der ganze zweite Zähler wird subtrahiert, also Klammern setzen.']); }
    if (gl) fa.push([[zs, mal(h, [2])], T1]);
    var weg = ['Hauptnenner: ' + hn]; if (!gl) weg.push(GW.frac(PH(z1), hn) + v + GW.frac(PH(z2), hn)); weg.push('Zähler: ' + PH(z1) + v + zk + ' = ' + PH(zs)); if (text(S[1]) !== text(h)) weg.push('kürzen: ' + bruch(S[0], S[1]));
    return { frage: 'Zu einem Bruch zusammenfassen und kürzen:', term: bruch(A[0], A[1]) + v + bruch(B[0], B[1]), felder: FE, tipp: 'Auf den Hauptnenner erweitern, dann die Zähler verrechnen. Der Nenner bleibt.',
      pruefe: function (w) { return pruefB(w.a, S, fa, 'Hauptnenner ist ' + hn + '. Beide Brüche darauf erweitern, dann die Zähler verrechnen.'); }, loesung: '= ' + bruch(S[0], S[1]), weg: weg, muster: { a: txt(S) }, sig: sig('oc', p), daten: p };
  }
  typ({ id: 'oc', nr: 469, titel: 'Bruchterme addieren und subtrahieren', op: 'berechnen', afb: 'II', k: ['K5'], make: oc,
    fehler: ['Zähler und Nenner einzeln addiert', 'Beim Erweitern den Zähler vergessen', 'Minus vor dem Bruch nur auf das erste Glied bezogen'],
    gen: function (r) { for (;;) { var a = r.int(1, 7), b = r.int(1, 7), k = r.int(2, 5), l = r.int(2, 5), c = r.intNZ(-6, 6), m = r.pick([1, 1, -1]), t = r.int(1, 5), p = { a: [[a], [0, 1]], m: m };
      if (t === 1) { p.b = [[b], [0, k]]; p.h = [0, k]; }                                           // 1/x + 2/(3x)
      if (t === 2) { if (k === l) continue; p.a = [[a], [0, k]]; p.b = [[b], [0, l]]; p.h = [0, k * l / GW.ggt(k, l)]; }   // 1/(2x) + 1/(3x)
      if (t === 3) { p.a = [[r.int(1, 9), 1], [0, 1]]; p.b = [[c, r.pick([1, 1, 2])], [0, k]]; p.h = [0, k]; }              // (x + 1)/x − (x + 3)/(2x)
      if (t === 4) { p.b = [[b], [c, 1]]; p.h = [0, c, 1]; }                                       // 3/x + 2/(x + 1)
      if (t === 5) { p.a = [[a, k], [c, 1]]; p.b = [[b, r.int(1, k - 1)], [c, 1]]; p.h = [c, 1]; }   // (3x + 1)/(x + 2) − (x − 1)/(x + 2)
      if (GW.ggt(inhalt(p.a[0]), inhalt(p.a[1])) > 1 || GW.ggt(inhalt(p.b[0]), inhalt(p.b[1])) > 1) continue; var zs = plus(mal(p.a[0], teilen(p.h, p.a[1]).q), mal(p.b[0], teilen(p.h, p.b[1]).q), m); if (zs.length === 1 && !zs[0]) continue; if (Math.max.apply(null, zs.map(Math.abs)) > 45) continue; return oc(p); } } });

  /* ===== od – multiplizieren und dividieren: p = { a: [Z, N], b: [Z, N], d (true: Division) } ===== */
  function od(p) {
    var B = p.d ? [p.b[1], p.b[0]] : p.b, Z = mal(p.a[0], B[0]), N = mal(p.a[1], B[1]), S = kuerz(Z, N), op = p.d ? ' : ' : ' · ';
    function f(q) { var t = fak(q); return glieder(q) > 1 && !/^\(|\d\(|x\(/.test(t) ? '(' + H(t) + ')' : H(t); }
    var fa = p.d ? [[[mal(p.a[0], p.b[0]), mal(p.a[1], p.b[1])], 'Dividieren heißt: mit dem Kehrbruch multiplizieren. Hier wurde nur multipliziert.'], [[mal(p.a[1], p.b[0]), mal(p.a[0], p.b[1])], 'Der Kehrbruch gehört zum zweiten Bruch, nicht zum ersten.']] : [[[mal(p.a[0], p.b[1]), mal(p.a[1], p.b[0])], 'Beim Multiplizieren keinen Kehrbruch bilden: Zähler mal Zähler, Nenner mal Nenner.']];
    var weg = p.d ? ['Mit dem Kehrbruch multiplizieren: ' + bruch(p.a[0], p.a[1]) + ' · ' + GW.frac(PH(B[0]), PH(B[1]))] : []; weg.push(GW.frac(f(p.a[0]) + ' · ' + f(B[0]), f(p.a[1]) + ' · ' + f(B[1]))); weg.push('kürzen: ' + bruch(S[0], S[1]));
    return { frage: (p.d ? 'Dividieren' : 'Multiplizieren') + ' und vollständig kürzen:', term: bruch(p.a[0], p.a[1]) + op + bruch(p.b[0], p.b[1]), felder: FE, tipp: (p.d ? 'Mit dem Kehrbruch des zweiten Bruchs multiplizieren.' : 'Zähler mal Zähler, Nenner mal Nenner.') + ' Vor dem Ausmultiplizieren kürzen, Summen dabei in Klammern lassen.',
      pruefe: function (w) { return pruefB(w.a, S, fa, p.d ? 'Zuerst den Kehrbruch des zweiten Bruchs bilden, dann multiplizieren und kürzen.' : 'Alles auf einen Bruchstrich schreiben, Summen in Klammern, dann gemeinsame Faktoren kürzen.'); }, loesung: '= ' + bruch(S[0], S[1]), weg: weg, muster: { a: txt(S) }, sig: sig('od', p), daten: p };
  }
  typ({ id: 'od', nr: 470, titel: 'Bruchterme multiplizieren und dividieren', op: 'berechnen', afb: 'II', k: ['K5'], make: od,
    fehler: ['Beim Dividieren den Kehrbruch vergessen', 'Kehrbruch vom ersten statt vom zweiten Bruch gebildet', 'Nicht vollständig gekürzt'],
    gen: function (r) { for (;;) { var a = r.int(1, 9), b = r.int(1, 9), c = r.int(2, 9), e = r.int(2, 9), s = r.intNZ(-6, 6), k = r.int(2, 5), d = r.chance(0.5), t = r.int(1, 4), p, A, B;
      if (t === 1) { A = [[0, a], [c]]; B = [[e], [0, b]]; if (r.chance(0.5)) B = [[e], [0, 0, b]]; }        // 3x/4 · 8/(9x²)
      if (t === 2) { A = [[a], [0, c]]; B = [[0, 0, b], [e]]; }
      if (t === 3) { A = [[s, 1], [0, 1]]; B = [[0, b], [k * s, k]]; }                                     // (x + 1)/x · 3x/(2x + 2)
      if (t === 4) { A = [[k * s, k], [e]]; B = [[c], [s, 1]]; }
      if (d) B = [B[1], B[0]]; if ([A, B].some(function (q) { return GW.ggt(inhalt(q[0]), inhalt(q[1])) > 1; })) continue; var Z = mal(A[0], B[d ? 1 : 0]), N = mal(A[1], B[d ? 0 : 1]), S = kuerz(Z, N); if (Math.max.apply(null, S[0].concat(S[1])) > 60) continue; return od({ a: A, b: B, d: d }); } } });

  /* ===== og – Bruchgleichungen: p = { v: 'e' (a/(x + b) = c) | 's' (a/x + b = c) | 'k' (a/(x + b) = c/(x + d)) | 'n' (x/(x − b) = b/(x − b), keine Lösung), a, b, c, d } ===== */
  function og(p) {
    var a = p.a, b = p.b, c = p.c, d = p.d, L, T, V, weg, fa, l1 = PH([b, 1]);
    if (p.v === 'e') { L = Q(a, c).sub(Q(b)); T = GW.frac(a, l1) + ' = ' + c; V = -b; weg = [a + ' = ' + c + '(' + l1 + ')', l1 + ' = ' + z(Q(a, c)), X + ' = ' + z(L)]; fa = [[Q(a, c), 'Noch nicht fertig: ' + z(Q(a, c)) + ' ist der Wert von ' + l1 + '.'], [Q(a, c).add(Q(b)), 'Vorzeichen: ' + l1 + ' = ' + z(Q(a, c)) + ' auflösen.'], [Q(a * c).sub(Q(b)), 'Der Nenner ist ' + a + ' geteilt durch ' + z(c) + ', nicht mal.']]; }
    if (p.v === 's') { L = Q(a, c - b); T = GW.frac(a, X) + PZ(b) + ' = ' + z(c); V = 0; weg = [GW.frac(a, X) + ' = ' + z(c - b), a + ' = ' + (c - b === 1 ? '' : c - b === -1 ? M : z(c - b)) + X, X + ' = ' + z(L)]; fa = [[c + b ? Q(a, c + b) : null, 'Beim Hinüberbringen von ' + z(b) + ' ändert sich das Rechenzeichen.'], [Q(c - b, a), 'Das ist der Kehrwert der Lösung.'], [Q(c - b), 'Das ist erst der Wert des Bruchs, noch nicht ' + X + '.']]; }
    if (p.v === 'k') { L = Q(c * b - a * d, a - c); T = GW.frac(a, l1) + ' = ' + GW.frac(c, PH([d, 1])); V = null; weg = [(a === 1 ? '' : a) + (a === 1 ? PH([d, 1]) : '(' + PH([d, 1]) + ')') + ' = ' + (c === 1 ? l1 : c + '(' + l1 + ')'), PH([a * d, a]) + ' = ' + PH([c * b, c]), X + ' = ' + z(L)]; fa = [[Q(b - d, a - c), 'Beim Ausmultiplizieren beide Glieder der Klammer multiplizieren.'], [Q(c * d - a * b, a - c), 'Über Kreuz multiplizieren: Jeder Zähler gehört zum Nenner der anderen Seite.']]; }
    if (p.v === 'n') { L = null; T = GW.frac(PH([0, a]), PH([-b, 1])) + ' = ' + GW.frac(z(a * b), PH([-b, 1])); weg = [PH([0, a]) + ' = ' + z(a * b) + ', also ' + X + ' = ' + z(b), X + ' = ' + z(b) + ' macht den Nenner 0 und ist nicht erlaubt']; fa = [[Q(b), 'Probe: ' + X + ' = ' + z(b) + ' macht den Nenner 0. Diese Zahl ist nicht erlaubt, also gibt es keine Lösung.']]; }
    var W = function (q) { return GW.leseMenge(q.toString()).werte; }, fallen = fa.filter(function (f) { return f[0] && !(L && f[0].eq(L)); }).map(function (f) { return [W(f[0]), f[1]]; }); if (L && !L.isZero()) fallen.push([W(L.neg()), 'Das Vorzeichen prüfen und die Probe machen.']);
    return { frage: 'Die Bruchgleichung lösen:', term: T, felder: [{ id: 'l', art: 'menge' }], tipp: 'Zuerst überlegen, welche Zahlen nicht erlaubt sind. Dann mit dem Nenner multiplizieren, bis kein Bruch mehr da ist.',
      pruefe: function (w) { return GW.pruefMenge(w.l, L ? W(L) : [], fallen, 'Mit dem Nenner multiplizieren, dann die Gleichung ohne Brüche lösen und die Probe machen.'); },
      loesung: L ? X + ' = ' + z(L) : 'keine Lösung, <i>L</i> = { }', weg: weg, muster: { l: L ? L.toString() : 'LEER' }, sig: sig('og', p), daten: p };
  }
  function PZ(n) { return (n < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(n); }
  typ({ id: 'og', nr: 471, titel: 'Bruchgleichungen lösen', op: 'lösen', afb: 'II', k: ['K5'], make: og,
    fehler: ['Nur einen Teil mit dem Nenner multipliziert', 'Nicht erlaubte Zahl als Lösung angegeben', 'Kehrwert der Lösung angegeben'],
    gen: function (r) { for (;;) { var v = r.pick(['e', 'e', 's', 's', 'k', 'k', 'n']), b = r.intNZ(-7, 7), c = r.int(2, 6), a = r.int(1, 24), d = r.int(-7, 7), L;
      if (v === 'n') { a = r.int(1, 5); return og({ v: v, a: a, b: b }); }
      if (v === 'e') { if (a % c && c !== 2 && c !== 4) continue; return og({ v: v, a: a, b: b, c: c }); }
      if (v === 's') { c = r.int(-6, 9); if (c === b || Math.abs(c - b) > 9 || (a % (c - b) && Math.abs(c - b) !== 2) || !c) continue; return og({ v: v, a: a, b: b, c: c }); }
      a = r.int(1, 9); c = r.int(1, 9); if (a === c || b === d) continue; L = (c * b - a * d) / (a - c); if (L % 1 || Math.abs(L) > 20 || L === -b || L === -d) continue; return og({ v: v, a: a, b: b, c: c, d: d }); } } });

  /* ===== oh – Formeln umstellen: p = { i, k } ===== */
  var FO = [   // [Zusammenhang, Formel, Variablen, [[gesucht, Eingabe, falsch, Weg], …]]
    ['Stromstärke', ['I', 'U/R'], [['R', 'U/I', 'I/U', ['mal R', 'I*R=U', 'durch I']], ['U', 'I*R', 'I/R', ['mal R']]]],
    ['Geschwindigkeit', ['v', 's/t'], [['t', 's/v', 'v/s', ['mal t', 'v*t=s', 'durch v']], ['s', 'v*t', 'v/t', ['mal t']]]],
    ['Leistung', ['P', 'W/t'], [['t', 'W/P', 'P/W', ['mal t', 'P*t=W', 'durch P']], ['W', 'P*t', 'P/t', ['mal t']]]],
    ['Dreiecksfläche', ['A', '(g*h)/2'], [['h', '2*A/g', 'A/(2*g)', ['mal 2', '2*A=g*h', 'durch g']], ['g', '2*A/h', 'A/(2*h)', ['mal 2', '2*A=g*h', 'durch h']]]],
    ['Trapezfläche', ['A', '((a+c)*h)/2'], [['h', '2*A/(a+c)', 'A/(2*(a+c))', ['mal 2', '2*A=(a+c)*h', 'durch (a+c)']], ['a', '2*A/h-c', '(2*A-c)/h', ['mal 2, dann durch h', '2*A/h=a+c', 'minus c']]]],
    ['Umfang des Rechtecks', ['U', '2*(a+b)'], [['a', 'U/2-b', 'U-2*b', ['durch 2', 'U/2=a+b', 'minus b']]]],
    ['Volumen des Quaders', ['V', 'a*b*c'], [['c', 'V/(a*b)', 'a*b/V', ['durch (a*b)']]]],
    ['Prozentwert', ['P', '(p*G)/100'], [['G', '100*P/p', 'P/(100*p)', ['mal 100', '100*P=p*G', 'durch p']], ['p', '100*P/G', 'P/(100*G)', ['mal 100', '100*P=p*G', 'durch G']]]],
    ['lineare Funktion', ['y', 'm*x+t'], [['m', '(y-t)/x', 'y/x-t', ['minus t', 'y-t=m*x', 'durch x']], ['x', '(y-t)/m', 'y/m-t', ['minus t', 'y-t=m*x', 'durch m']]]],
    ['Druck', ['p', 'F/A'], [['A', 'F/p', 'p/F', ['mal A', 'p*A=F', 'durch p']], ['F', 'p*A', 'p/A', ['mal A']]]]
  ];
  function FH(t) {   // Formel als HTML, Brüche gestapelt
    var teile = t.split('='); if (teile.length > 1) return teile.map(FH).join(' = ');
    function v(s) { return s.replace(/[A-Za-z]/g, '<i>$&</i>').replace(/\*/g, '\u2009·\u2009').replace(/([^(])([+-])/g, function (_, a, b) { return a + ' ' + (b === '-' ? M : b) + ' '; }); }
    var m = /^(\([^/]*\)|[^/+-]*)\/(\([^/]*\)|[A-Za-z0-9])([+-].*)?$/.exec(t); if (!m) return v(t); function o(s) { return /^\((?:[^()]|\([^()]*\))*\)$/.test(s) ? s.slice(1, -1) : s; }
    return GW.frac(v(o(m[1])), v(o(m[2]))) + (m[3] ? v('#' + m[3]).replace('#', '') : '');
  }
  function oh(p) {
    var F = FO[p.i], f = F[2][p.k], alle = (F[1][0] + F[1][1]).match(/[A-Za-z]/g).filter(function (x, i, l) { return l.indexOf(x) === i; }), vars = alle.filter(function (x) { return x !== f[0]; });
    function wrt(ast, s) { var b = {}; vars.forEach(function (x, i) { b[x] = Q([3, 7, 5, 11][(i + s) % 4] + 2 * s, [1, 2, 3][(i + s) % 3]); }); return GW.wert(ast, b).val(); }
    function gl(e, t) { var a = GW.versuchParse(t, vars).ast, n = 0; for (var s = 0; s < 6; s++) { var x, y; try { y = wrt(a, s); } catch (q) { continue; } try { x = wrt(e, s); } catch (q) { return false; } if (Math.abs(x - y) > 1e-9 * Math.max(1, Math.abs(y))) return false; n++; } return n > 3; }
    var L = '<i>' + f[0] + '</i>', w = f[3], ti = 'Nach ' + L + ' auflösen wie eine Gleichung: ' + w[0] + ' auf beiden Seiten' + (w[2] ? ', danach ' + w[2] : '') + '.';
    ti = ti.replace(/\b(mal|durch|minus) (\(?[A-Za-z0-9+*]+\)?)/g, function (_, a, b) { return a + ' ' + b.replace(/[A-Za-z]/g, '<i>$&</i>').replace('+', ' + ').replace('*', ' · '); });
    return { frage: 'Die Formel nach ' + L + ' auflösen (' + F[0] + '):', term: '<i>' + F[1][0] + '</i> = ' + FH(F[1][1]), felder: [{ id: 'a', art: 'term', vor: L + ' =', vars: vars }], tipp: 'Was mit ' + L + ' gerechnet wird, Schritt für Schritt rückgängig machen. Immer auf beiden Seiten.',
      pruefe: function (e) {
        if (!GW.norm(e.a)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' }; var r = GW.versuchParse(e.a, vars); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' };
        if (gl(r.ast, f[1])) return { ok: true }; if (gl(r.ast, f[2])) return { ok: false, tipp: 'Fast: Zur Probe einfache Zahlen einsetzen. ' + ti }; return { ok: false, tipp: ti };
      },
      loesung: L + ' = ' + FH(f[1]), weg: [ti.replace(/^.*Gleichung: /, '').replace(/ auf beiden Seiten.*$/, '') + ': ' + (w[1] ? FH(w[1]) : L + ' = ' + FH(f[1]))].concat(w[2] ? [ti.replace(/^.*danach /, '').replace(/\.$/, '') + ': ' + L + ' = ' + FH(f[1])] : []), muster: { a: f[1] }, sig: sig('oh', p), daten: p };
  }
  typ({ id: 'oh', nr: 472, titel: 'Formeln umstellen', op: 'umformen', afb: 'II', k: ['K5'], make: oh,
    fehler: ['Zähler und Nenner vertauscht', 'Nur einen Teil einer Seite umgeformt', 'Mal und geteilt verwechselt'],
    gen: function (r) { var i = r.int(0, FO.length - 1); return oh({ i: i, k: r.int(0, FO[i][2].length - 1) }); } });

  /* ===== oi – Fehler finden: a/x + (kx + b)/(kx) mit ak + b = ks: p = { a, k, s, err } ===== */
  function oi(p) {
    var a = p.a, k = p.k, s = p.s, b = k * s - a * k, N = [0, k];
    function kette(z1, n2, s3, l4) { var z2 = [z1 + b, k]; return [GW.frac(PH([z1]), PH(N)) + ' + ' + GW.frac(PH([b, k]), PH(N)), GW.frac(PH(z2), PH(n2)), GW.frac(k + '(' + PH([s3, 1]) + ')', PH(n2)), l4]; }
    var ri = kette(a * k, N, s, GW.frac(PH([s, 1]), X)), st = ri, kk;
    if (p.err === 'erw') { kk = 1; var s2 = (a + b) / k; st = kette(a, N, s2, GW.frac(PH([s2, 1]), X)); }
    if (p.err === 'nenner') { kk = 2; st = kette(a * k, [0, 2 * k], s, GW.frac(PH([s, 1]), PH([0, 2]))); }
    if (p.err === 'klammer') { kk = 3; st = kette(a * k, N, k * s, GW.frac(PH([k * s, 1]), X)); }
    if (p.err === 'summe') { kk = 4; st = ri.slice(0, 3).concat(['1' + PZ(s)]); }
    return GW.fehlerAufgabe({ term: GW.frac(a, X) + ' + ' + GW.frac(PH([b, k]), PH(N)), schritte: st, k: kk, art: p.err, arten: [{ w: 'erw', h: 'nur den Nenner erweitert' }, { w: 'nenner', h: 'Nenner addiert' }, { w: 'klammer', h: 'falsch ausgeklammert' }, { w: 'summe', h: 'aus einer Summe gekürzt' }], richtig: ri, sig: sig('oi', p), daten: p });
  }
  typ({ id: 'oi', nr: 473, titel: 'Fehler finden: Bruchterme', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: oi,
    fehler: ['Aus Summen gekürzt', 'Nenner addiert', 'Nur den Nenner erweitert'],
    gen: function (r) { for (;;) { var p = { a: r.int(1, 8), k: r.int(2, 5), s: r.intNZ(-6, 9), err: r.pick(['erw', 'nenner', 'klammer', 'summe']) }, b = p.k * (p.s - p.a); if (!b || Math.abs(p.s) === 1) continue; if (p.err === 'erw' && ((p.a + b) % p.k || p.a + b === 0)) continue; return oi(p); } } });
})(typeof window !== 'undefined' ? window : globalThis);
