/* Grundwissen-Trainer – Jgst. 13 LB 3 Geraden und Ebenen im Raum, Teil 1: Gleichungen und Lage (Paket 23, 12/2026)
   ja Geradengleichung und Punktprobe, jb lineare Abhängigkeit und Linearkombination, jc Ebene aus drei Punkten, jd Parameterform → Koordinatenform,
   jg besondere Lage einer Ebene, jh Lage zweier Geraden, ji Lage Gerade/Ebene, jk Lage zweier Ebenen, jl Sachaufgabe, jm Fehler finden, jn Umkehraufgabe.
   Ganzzahlige Ergebnisse, ohne Taschenrechner. Bei Aufgaben mit vielen Lösungen gilt jede passende. Anrede „Sie“. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', R = GW.R3;
  var mm = R.mm, zk = R.zk, zq = R.zq, add = R.add, sub = R.sub, mul = R.mul, dot = R.dot, kreuz = R.kreuz, istNull = R.istNull, V = R.V, P = R.P, vn = R.vn, AB = R.AB, vek = R.vek;
  var IDX = ['₁', '₂', '₃'], L = 'λ', MU = 'μ', TH = 'Geraden und Ebenen im Raum';
  function I(t) { return '<i>' + t + '</i>'; }
  function nowr(t) { return '<span class="nw">' + t + '</span>'; }
  function pt(n, a) { return P(I(n), a); }
  function xi(i) { return I('x') + IDX[i]; }
  /* Gleichungen zur Anzeige */
  function ger(n, A, u, par) { return nowr(I(n) + ': ' + vn('X') + ' = ' + V(A) + ' + ' + (par || L) + ' · ' + V(u)); }
  function lin(n) {   // „2x₁ − x₂ + 3x₃“
    var s = ''; n.forEach(function (k, i) { if (!k) return; var b = Math.abs(k); s += (s ? (k < 0 ? ' ' + M + ' ' : ' + ') : k < 0 ? M : '') + (b === 1 ? '' : b) + xi(i); }); return s;
  }
  function ebe(name, n, d) { return nowr(I(name) + ': ' + lin(n) + ' = ' + mm(d)); }
  function einsetzen(n, a) { return n.map(function (k, i) { return k ? zk(k) + ' · ' + zk(a[i]) : ''; }).filter(Boolean).join(' + '); }
  function plus(a, k, t) { return mm(a) + (k ? (k < 0 ? ' ' + M + ' ' : ' + ') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + t : ''); }   // „3 − 2λ“
  function skal(a, b) { return a.map(function (x, i) { return zk(x) + ' · ' + zk(b[i]); }).join(' + '); }
  function kuerz(a) { var g = GW.ggt(GW.ggt(Math.abs(a[0]), Math.abs(a[1])), Math.abs(a[2])) || 1, v = 1; for (var i = 0; i < 3; i++) if (a[i]) { v = a[i] < 0 ? -1 : 1; break; } return a.map(function (x) { return x ? x / g * v : 0; }); }
  function par(a, b) { return istNull(kreuz(a, b)); }
  /* Feld-Gruppen: drei Zahlfelder als Spaltenvektor oder Punkt; ids z. B. a1, a2, a3 */
  function VG(id, vor, zeile) { return [0, 1, 2].map(function (i) { return { id: id + (i + 1), art: 'zahl', vek: id, vekVor: vor, zeile: !!zeile, vor: (zeile ? 'Koordinate x' : 'Komponente ') + IDX[i] }; }); }
  function mus(o) { var m = {}; Object.keys(o).forEach(function (id) { o[id].forEach(function (x, i) { m[id + (i + 1)] = String(x); }); }); return m; }
  /* Zahlfelder lesen → { q: { id: Q } } oder { ungueltig … } */
  function lies(w, ids) {
    var o = {}, rs = ids.map(function (id) { return GW.pruefZahl(w[id], Q(0)); });
    if (rs.every(function (r) { return r.leer; })) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
    for (var i = 0; i < rs.length; i++) if (rs[i].ungueltig) return { ungueltig: true, tipp: rs[i].leer ? 'Bitte alle Felder ausfüllen.' : rs[i].tipp };
    ids.forEach(function (id, k) { o[id] = rs[k].z.q; }); return { q: o };
  }
  function gr(q, id) { return [q[id + 1], q[id + 2], q[id + 3]]; }
  function idg() { return [].concat.apply([], [].map.call(arguments, function (id) { return [id + 1, id + 2, id + 3]; })); }
  function qdot(a, b) { return R.qv(a).reduce(function (s, x, i) { return s.add(x.mul(R.qv(b)[i])); }, Q(0)); }
  function qkreuz(a, b) { a = R.qv(a); b = R.qv(b); return [a[1].mul(b[2]).sub(a[2].mul(b[1])), a[2].mul(b[0]).sub(a[0].mul(b[2])), a[0].mul(b[1]).sub(a[1].mul(b[0]))]; }
  function qnull(a) { return a.every(function (x) { return x.isZero(); }); }
  function qsub(a, b) { a = R.qv(a); b = R.qv(b); return a.map(function (x, i) { return x.sub(b[i]); }); }
  function klein(r, n) { var v; do { v = vek(r, -n, n); } while (kuerz(v).join() !== v.join() && kuerz(v).join() !== mul(-1, v).join()); return v.map(function (x) { return x || 0; }); }   // teilerfremde Komponenten
  function senk(r, n) { var u; do { u = kuerz(kreuz(n, vek(r, -2, 2))); } while (istNull(u) || Math.max.apply(null, u.map(Math.abs)) > 6); return u; }   // Vektor senkrecht zu n
  GW.G3 = { nowr: nowr, pt: pt, xi: xi, ger: ger, lin: lin, ebe: ebe, einsetzen: einsetzen, plus: plus, skal: skal, kuerz: kuerz, par: par, VG: VG, mus: mus, lies: lies, gr: gr, idg: idg, qdot: qdot, qkreuz: qkreuz, qnull: qnull, qsub: qsub, klein: klein, senk: senk };   // auch für abstand.js
  GW.mehr = GW.mehr || {};
  function typ(o) { o.jg = 13; o.lb = '3'; o.thema = TH; GW.typ(o); GW.mehr[o.id] = R.GEO; }

  /* ===== ja – Geradengleichung und Punktprobe =====  p = { v: 'aufst'|'koord'|'probe', A, u, l, i, P } */
  function ja(p) {
    var A = p.A, u = p.u, t0;
    if (p.v === 'aufst') {
      var B = add(A, u); t0 = 'Ein Richtungsvektor ist der Verbindungsvektor ' + AB('A', 'B') + ' = ' + I('B') + ' ' + M + ' ' + I('A') + ' (oder ein Vielfaches davon).';
      return { frage: 'Die Gerade ' + I('g') + ' verläuft durch ' + pt('A', A) + ' und ' + pt('B', B) + '. Geben Sie einen passenden Richtungsvektor ' + vn('u') + ' an.', term: nowr(I('g') + ': ' + vn('X') + ' = ' + V(A) + ' + ' + L + ' · ' + vn('u')), felder: VG('a', vn('u') + ' ='), tipp: t0,
        pruefe: function (w) {
          var r = lies(w, idg('a')); if (!r.q) return r; var x = gr(r.q, 'a');
          if (qnull(x)) return { ok: false, tipp: 'Der Nullvektor hat keine Richtung.' };
          if (qnull(qkreuz(x, u))) return { ok: true };
          if (qnull(qsub(x, B))) return { ok: false, tipp: 'Das ist der Ortsvektor von ' + I('B') + '. ' + t0 };
          if (qnull(qsub(x, add(A, B)))) return { ok: false, tipp: 'Subtrahieren statt addieren: ' + t0 };
          return { ok: false, tipp: t0 };
        },
        loesung: 'zum Beispiel ' + vn('u') + ' = ' + V(u) + ' (jedes Vielfache außer dem Nullvektor passt)', weg: [vn('u') + ' = ' + AB('A', 'B') + ' = ' + V(u), ger('g', A, u)], muster: mus({ a: u }), stoer: mus({ a: add(u, [1, 0, 0]) }), sig: 'ja|' + JSON.stringify(p), daten: p };
    }
    if (p.v === 'koord') {
      var S = add(A, mul(p.l, u)), o = [0, 1, 2].filter(function (i) { return i !== p.i; }), NM = ['a', 'b'];
      var txtP = S.map(function (x, i) { return i === p.i ? mm(x) : I(NM[o.indexOf(i)]); }).join(' | '), falle = o.map(function (i) { return A[i] - p.l * u[i]; });
      t0 = 'Mit der Koordinate ' + xi(p.i) + ' = ' + mm(S[p.i]) + ' den Parameter ' + L + ' bestimmen, dann ' + L + ' in die anderen Zeilen einsetzen.';
      return { frage: 'Der Punkt ' + nowr(I('P') + '(' + txtP + ')') + ' liegt auf der Geraden ' + I('g') + '. Bestimmen Sie ' + I('a') + ' und ' + I('b') + '.', term: ger('g', A, u), felder: o.map(function (i, k) { return { id: NM[k], art: 'zahl', vor: I(NM[k]) + ' =' }; }), tipp: t0,
        pruefe: function (w) {
          var r = lies(w, NM); if (!r.q) return r; var f = NM.filter(function (n, k) { return !r.q[n].eq(Q(S[o[k]])); });
          if (!f.length) return { ok: true };
          return { ok: false, falsch: f, tipp: r.q.a.eq(Q(falle[0])) && r.q.b.eq(Q(falle[1])) ? 'Vorzeichen von ' + L + ' prüfen. ' + t0 : t0 };
        },
        loesung: I('a') + ' = ' + mm(S[o[0]]) + ', ' + I('b') + ' = ' + mm(S[o[1]]),
        weg: ['Zeile ' + (p.i + 1) + ': ' + mm(A[p.i]) + ' + ' + L + ' · ' + zk(u[p.i]) + ' = ' + mm(S[p.i]) + ' ⇒ ' + L + ' = ' + mm(p.l)].concat(o.map(function (i, k) { return I(NM[k]) + ' = ' + mm(A[i]) + ' + ' + zk(p.l) + ' · ' + zk(u[i]) + ' = ' + mm(S[i]); })),
        muster: { a: String(S[o[0]]), b: String(S[o[1]]) }, sig: 'ja|' + JSON.stringify(p), daten: p };
    }
    var auf = par(sub(p.P, A), u), ls = [0, 1, 2].map(function (i) { return (p.P[i] - A[i]) / u[i]; }), l2 = auf ? -ls[0] : ls[p.i], o2 = [ls[0], l2].sort(function (a, b) { return a - b; });
    var opt = o2.map(function (l) { return { w: 'l' + l, h: 'ja, für ' + L + ' = ' + mm(l) }; }).concat([{ w: 'n', h: 'nein' }]), felder = [GW.wahl('a', I('P') + ' liegt auf ' + I('g') + ':', opt)], soll = { a: auf ? 'l' + ls[0] : 'n' };
    t0 = 'Alle drei Zeilen müssen denselben Wert für ' + L + ' liefern.';
    return { frage: 'Prüfen Sie, ob der Punkt ' + pt('P', p.P) + ' auf der Geraden ' + I('g') + ' liegt.', term: ger('g', A, u), felder: felder, tipp: t0, pruefe: function (w) { return GW.pruefWahl(w, felder, soll, function () { return t0; }); },
      loesung: auf ? 'ja, für ' + L + ' = ' + mm(ls[0]) : 'nein, ' + I('P') + ' liegt nicht auf ' + I('g'),
      weg: [0, 1, 2].map(function (i) { return 'Zeile ' + (i + 1) + ': ' + mm(A[i]) + ' + ' + L + ' · ' + zk(u[i]) + ' = ' + mm(p.P[i]) + ' ⇒ ' + L + ' = ' + mm(ls[i]); }).concat([auf ? 'Überall ' + L + ' = ' + mm(ls[0]) + ': ' + I('P') + ' liegt auf ' + I('g') + '.' : 'Die Werte sind verschieden: ' + I('P') + ' liegt nicht auf ' + I('g') + '.']),
      muster: soll, sig: 'ja|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'ja', op: 'bestimmen', afb: 'I', k: ['K5'], fehler: ['Ortsvektor von B als Richtungsvektor', 'Nur eine Zeile geprüft', 'Vorzeichen des Parameters'], nr: 290, titel: 'Geradengleichung und Punktprobe', make: ja,
    gen: function (r) {
      var v = r.pick(['aufst', 'koord', 'probe']), A = vek(r, -4, 5), u = vek(r, -3, 4, true), l = r.pick([-3, -2, 2, 3]);
      if (v !== 'probe') return ja({ v: v, A: A, u: u, l: l, i: r.int(0, 2) });
      var S = add(A, mul(l, u)), i = r.int(1, 2), l3 = r.pick([-3, -2, -1, 1, 2, 3].filter(function (x) { return x !== l; }));
      if (r.chance(0.55)) S[i] = A[i] + l3 * u[i];
      return ja({ v: v, A: A, u: u, i: i, P: S });
    } });

  /* ===== jb – lineare Abhängigkeit, Linearkombination =====  p = { v: 'par'|'lk', a, b, k, i, r, s } */
  function jb(p) {
    var a = p.a, b = p.b, t0;
    if (p.v === 'par') {
      b = mul(p.k, a); var soll = b[p.i], j = [0, 1, 2].filter(function (i) { return i !== p.i; }), bt = b.map(function (x, i) { return i === p.i ? I('t') : x; });
      t0 = 'Zwei Vektoren sind genau dann linear abhängig, wenn einer ein Vielfaches des anderen ist. Den Faktor aus den bekannten Komponenten bestimmen.';
      return R.zAufg({ frage: 'Bestimmen Sie ' + I('t') + ' so, dass die Vektoren ' + vn('a') + ' und ' + vn('b') + ' linear abhängig sind.', term: vn('a') + ' = ' + V(a) + ', ' + vn('b') + ' = ' + V(bt), vor: I('t') + ' =', soll: Q(soll),
        fallen: [{ q: Q(-(a[j[0]] * b[j[0]] + a[j[1]] * b[j[1]]), a[p.i]), tipp: 'So sind die Vektoren senkrecht zueinander. Linear abhängig heißt parallel.' }, { q: Q(-soll), tipp: 'Vorzeichen des Faktors prüfen: ' + vn('b') + ' = ' + mm(p.k) + ' · ' + vn('a') + '.' }],
        tipp: t0, loesung: I('t') + ' = ' + mm(soll), weg: ['Faktor aus den bekannten Komponenten: ' + mm(b[j[0]]) + ' : ' + zk(a[j[0]]) + ' = ' + mm(p.k) + ' und ' + mm(b[j[1]]) + ' : ' + zk(a[j[1]]) + ' = ' + mm(p.k), I('t') + ' = ' + mm(p.k) + ' · ' + zk(a[p.i]) + ' = ' + mm(soll)], sig: 'jb|' + JSON.stringify(p), daten: p });
    }
    var c = add(mul(p.r, a), mul(p.s, b)); t0 = 'Aus ' + vn('c') + ' = ' + I('r') + ' · ' + vn('a') + ' + ' + I('s') + ' · ' + vn('b') + ' drei Gleichungen aufstellen, zwei davon lösen, mit der dritten prüfen.';
    return { frage: 'Stellen Sie ' + vn('c') + ' als Linearkombination von ' + vn('a') + ' und ' + vn('b') + ' dar: ' + nowr(vn('c') + ' = ' + I('r') + ' · ' + vn('a') + ' + ' + I('s') + ' · ' + vn('b')) + '.', term: [['a', a], ['b', b], ['c', c]].map(function (x) { return nowr(vn(x[0]) + ' = ' + V(x[1])); }).join(', '),
      felder: [{ id: 'r', art: 'zahl', vor: I('r') + ' =' }, { id: 's', art: 'zahl', vor: I('s') + ' =' }], tipp: t0,
      pruefe: function (w) {
        var x = lies(w, ['r', 's']); if (!x.q) return x; var ok = x.q.r.eq(Q(p.r)), ok2 = x.q.s.eq(Q(p.s)); if (ok && ok2) return { ok: true };
        if (x.q.r.eq(Q(p.s)) && x.q.s.eq(Q(p.r))) return { ok: false, falsch: ['r', 's'], tipp: I('r') + ' und ' + I('s') + ' sind vertauscht: ' + I('r') + ' gehört zu ' + vn('a') + '.' };
        return { ok: false, falsch: [ok ? null : 'r', ok2 ? null : 's'].filter(Boolean), tipp: t0 };
      },
      loesung: I('r') + ' = ' + mm(p.r) + ', ' + I('s') + ' = ' + mm(p.s),
      weg: [0, 1, 2].map(function (i) { return 'Zeile ' + (i + 1) + ': ' + zk(a[i]) + ' · ' + I('r') + ' + ' + zk(b[i]) + ' · ' + I('s') + ' = ' + mm(c[i]); }).concat(['Zwei Gleichungen lösen: ' + I('r') + ' = ' + mm(p.r) + ', ' + I('s') + ' = ' + mm(p.s) + '. Die dritte stimmt damit auch.']),
      muster: { r: String(p.r), s: String(p.s) }, sig: 'jb|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jb', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Linear abhängig mit senkrecht verwechselt', 'Dritte Gleichung nicht geprüft'], nr: 291, titel: 'Lineare Abhängigkeit und Linearkombination', make: jb,
    gen: function (r) {
      if (r.chance(0.5)) return jb({ v: 'par', a: vek(r, -4, 5, true), k: r.pick([-3, -2, 2, 3, 4]), i: r.int(0, 2) });
      for (;;) { var a = vek(r, -3, 3), b = vek(r, -3, 3), x = r.intNZ(-3, 3), y = r.intNZ(-3, 3); if (kreuz(a, b).every(Boolean) && x !== y) return jb({ v: 'lk', a: a, b: b, r: x, s: y }); }
    } });

  /* ===== jc – Ebene in Parameterform aus drei Punkten =====  p = { A, u, w } */
  function jc(p) {
    var A = p.A, B = add(A, p.u), C = add(A, p.w), n = kreuz(p.u, p.w), t0 = 'Zwei Richtungsvektoren sind zum Beispiel ' + AB('A', 'B') + ' und ' + AB('A', 'C') + '.';
    return { frage: 'Die Ebene ' + I('E') + ' enthält die Punkte ' + pt('A', A) + ', ' + pt('B', B) + ' und ' + pt('C', C) + '. Geben Sie zwei passende Richtungsvektoren an.', term: nowr(I('E') + ': ' + vn('X') + ' = ' + V(A) + ' + ' + L + ' · ' + vn('u') + ' + ' + MU + ' · ' + vn('v')),
      felder: VG('a', vn('u') + ' =').concat(VG('b', vn('v') + ' =')), tipp: t0,
      pruefe: function (w) {
        var r = lies(w, idg('a', 'b')); if (!r.q) return r; var x = gr(r.q, 'a'), y = gr(r.q, 'b'), okx = qdot(x, n).isZero() && !qnull(x), oky = qdot(y, n).isZero() && !qnull(y);
        if (okx && oky) return qnull(qkreuz(x, y)) ? { ok: false, tipp: 'Die beiden Richtungsvektoren sind parallel zueinander. So entsteht nur eine Gerade.' } : { ok: true };
        return { ok: false, falsch: (okx ? [] : idg('a')).concat(oky ? [] : idg('b')), tipp: qnull(qsub(x, B)) || qnull(qsub(y, C)) || qnull(qsub(x, C)) || qnull(qsub(y, B)) ? 'Das sind Ortsvektoren der Punkte. ' + t0 : t0 };
      },
      loesung: 'zum Beispiel ' + vn('u') + ' = ' + V(p.u) + ', ' + vn('v') + ' = ' + V(p.w) + ' (viele Lösungen sind möglich)', weg: [vn('u') + ' = ' + AB('A', 'B') + ' = ' + V(p.u) + ' und ' + vn('v') + ' = ' + AB('A', 'C') + ' = ' + V(p.w), 'Die Vektoren sind nicht parallel, also spannen sie eine Ebene auf.'],
      muster: mus({ a: p.u, b: p.w }), stoer: mus({ a: p.u, b: mul(2, p.u) }), sig: 'jc|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jc', op: 'angeben', afb: 'I', k: ['K5'], fehler: ['Ortsvektoren als Richtungsvektoren', 'Parallele Richtungsvektoren'], nr: 292, titel: 'Ebene in Parameterform aufstellen', make: jc,
    gen: function (r) { for (;;) { var u = vek(r, -4, 4), w = vek(r, -4, 4); if (!par(u, w)) return jc({ A: vek(r, -4, 5), u: u, w: w }); } } });

  /* ===== jd – Parameterform → Koordinatenform =====  p = { A, u, w } */
  function jd(p) {
    var A = p.A, n0 = kreuz(p.u, p.w), n = kuerz(n0), d = dot(n, A), t0 = 'Normalenvektor: ' + vn('n') + ' = ' + vn('u') + ' × ' + vn('v') + ' (kürzen erlaubt). Dann ' + I('d') + ' durch Einsetzen des Aufpunkts bestimmen.';
    return { frage: 'Bestimmen Sie die Koordinatenform ' + nowr(I('n') + '₁' + xi(0) + ' + ' + I('n') + '₂' + xi(1) + ' + ' + I('n') + '₃' + xi(2) + ' = ' + I('d')) + ' der Ebene ' + I('E') + '. Geben Sie ' + vn('n') + ' und ' + I('d') + ' an.', term: nowr(I('E') + ': ' + vn('X') + ' = ' + V(A) + ' + ' + L + ' · ' + V(p.u)) + ' ' + nowr('+ ' + MU + ' · ' + V(p.w)),
      felder: VG('n', vn('n') + ' =').concat([{ id: 'd', art: 'zahl', vor: I('d') + ' =' }]), tipp: t0,
      pruefe: function (w) {
        var r = lies(w, idg('n').concat(['d'])); if (!r.q) return r; var x = gr(r.q, 'n');
        if (qnull(x)) return { ok: false, falsch: idg('n'), tipp: 'Der Nullvektor ist kein Normalenvektor.' };
        if (!qnull(qkreuz(x, n))) {
          var a = qdot(x, p.u).isZero(), b = qdot(x, p.w).isZero();
          return { ok: false, falsch: idg('n'), tipp: a !== b ? vn('n') + ' ist nur zu einem der beiden Richtungsvektoren senkrecht. Er muss zu beiden senkrecht sein.' : 'Probe: ' + vn('n') + ' ∘ ' + vn('u') + ' und ' + vn('n') + ' ∘ ' + vn('v') + ' müssen 0 sein. ' + t0 };
        }
        var dd = qdot(x, A); if (r.q.d.eq(dd)) return { ok: true };
        return { ok: false, falsch: ['d'], tipp: r.q.d.eq(dd.neg()) ? 'Vorzeichen: ' + I('d') + ' steht auf der rechten Seite der Gleichung.' : 'Der Normalenvektor passt. Setzen Sie den Aufpunkt (' + A.map(mm).join(' | ') + ') ein, um ' + I('d') + ' zu bestimmen.' };
      },
      loesung: ebe('E', n, d) + ' (Vielfache der Gleichung sind auch richtig)', weg: [vn('n') + ' = ' + V(p.u) + ' × ' + V(p.w) + ' = ' + V(n0) + (n0.join() === n.join() ? '' : ', gekürzt ' + V(n)), I('d') + ' = ' + einsetzen(n, A) + ' = ' + mm(d), ebe('E', n, d)],
      muster: Object.assign(mus({ n: n }), { d: String(d) }), stoer: Object.assign(mus({ n: n }), { d: String(d + 1) }), sig: 'jd|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jd', op: 'bestimmen', afb: 'II', k: ['K5'], fehler: ['Vorzeichen beim Vektorprodukt', 'Aufpunkt nicht eingesetzt', 'Vorzeichen von d'], nr: 293, titel: 'Von der Parameterform zur Koordinatenform', make: jd,
    gen: function (r) { for (;;) { var u = klein(r, 3), w = klein(r, 3), A = vek(r, -3, 4); if (par(u, w)) continue; var n = kuerz(kreuz(u, w)); if (Math.max.apply(null, n.map(Math.abs)) <= 9 && Math.abs(dot(n, A)) <= 40) return jd({ A: A, u: u, w: w }); } } });

  /* ===== jg – besondere Lage einer Ebene =====  p = { n, d, mix } */
  var EBN = ['x₂x₃-Ebene', 'x₁x₃-Ebene', 'x₁x₂-Ebene'];   // Ebene senkrecht zur Achse i
  function lageW(n, d) {   // alle wahren Aussagen (Schlüssel), die genaueste zuerst
    var o = [], nz = [0, 1, 2].filter(function (i) { return n[i]; });
    if (nz.length === 1) o.push((d ? 'pe' : 'ie') + nz[0]);
    [0, 1, 2].forEach(function (i) { if (!n[i]) o.push((d ? 'pa' : 'ea') + i); });
    if (!d) o.push('ur'); if (nz.length === 3 && d) o.push('ke');
    return o;
  }
  function lageT(k) { var i = +k[2]; return k === 'ur' ? 'Sie enthält den Ursprung, aber keine Koordinatenachse.' : k === 'ke' ? 'Sie ist zu keiner Koordinatenachse parallel und enthält den Ursprung nicht.' : k[0] === 'p' && k[1] === 'e' ? 'Sie ist echt parallel zur ' + EBN[i] + '.' : k[0] === 'i' ? 'Sie ist die ' + EBN[i] + '.' : k[0] === 'p' ? 'Sie ist echt parallel zur x' + IDX[i] + '-Achse.' : 'Sie enthält die x' + IDX[i] + '-Achse.'; }
  function jg(p) {
    var wahr = lageW(p.n, p.d), ri = wahr[0], r = GW.rng(p.mix), nz = [0, 1, 2].filter(function (i) { return p.n[i]; });
    var kand = []; nz.forEach(function (i) { kand.push((p.d ? 'pa' : 'ea') + i, (p.d ? 'pe' : 'ie') + i); }); [0, 1, 2].forEach(function (i) { kand.push('pa' + i, 'pe' + i, 'ea' + i); }); kand.push('ur', 'ke');
    var fal = []; kand.forEach(function (k) { if (fal.length < 3 && wahr.indexOf(k) < 0 && fal.indexOf(k) < 0) fal.push(k); });
    var opt = r.shuffle([ri].concat(fal)).map(function (k) { return { w: k, h: lageT(k) }; }), felder = [GW.wahl('a', 'Lage von ' + I('E') + ':', opt)];
    var tipp = 'Welche Koordinaten fehlen in der Gleichung? Fehlt ' + I('x') + '₁, ist ' + I('E') + ' parallel zur x₁-Achse (oder enthält sie). Steht rechts 0, liegt der Ursprung in ' + I('E') + '.';
    var fe = [0, 1, 2].filter(function (i) { return !p.n[i]; });
    return { frage: 'Welche besondere Lage hat die Ebene ' + I('E') + ' im Koordinatensystem?', term: ebe('E', p.n, p.d), felder: felder, tipp: tipp, pruefe: function (w) { return GW.pruefWahl(w, felder, { a: ri }, function () { return tipp; }); },
      loesung: lageT(ri), weg: [fe.length ? 'In der Gleichung ' + (fe.length === 1 ? 'fehlt ' : 'fehlen ') + fe.map(xi).join(' und ') + ': Der Normalenvektor ' + V(p.n) + ' ist senkrecht zur ' + fe.map(function (i) { return 'x' + IDX[i] + '-Achse'; }).join(' und zur ') + '.' : 'Alle drei Koordinaten kommen vor: ' + I('E') + ' ist zu keiner Achse parallel.', p.d ? '0 ≠ ' + mm(p.d) + ': Der Ursprung liegt nicht in ' + I('E') + '.' : 'Der Ursprung erfüllt die Gleichung, liegt also in ' + I('E') + '.', lageT(ri)],
      muster: { a: ri }, sig: 'jg|' + p.n.join() + '|' + p.d, daten: p };
  }
  typ({ id: 'jg', op: 'angeben', afb: 'I', k: ['K4', 'K6'], fehler: ['Fehlende Koordinate falsch gedeutet', 'Parallel zur Achse und zur Ebene verwechselt'], nr: 294, titel: 'Besondere Lage einer Ebene', make: jg,
    gen: function (r) { var z = r.pick([1, 1, 2, 2, 2, 3]), o = r.shuffle([0, 1, 2]), n = [0, 0, 0], d = r.chance(0.35) ? 0 : r.intNZ(-9, 9); for (var i = 0; i < z; i++) n[o[i]] = r.intNZ(-5, 5); n = kuerz(n); if (z === 1 && d) n[o[0]] = r.pick([1, 2, 3]); return jg({ n: n, d: d, mix: r.int(0, 1e9) }); } });

  /* ===== jh – Lage zweier Geraden =====  p = { v: 'lage'|'schnitt', t: 'id'|'par'|'sch'|'wind', A, u, B, w, l, m } */
  var LG = { id: 'identisch', par: 'echt parallel', sch: 'schneiden sich in einem Punkt', wind: 'windschief' };
  function jh(p) {
    var t = ger('g', p.A, p.u, L) + '<br class="gl"> ' + ger('h', p.B, p.w, MU), S = p.t === 'sch' ? add(p.A, mul(p.l, p.u)) : null, weg, kk = [0, 1, 2].filter(function (i) { return p.u[i]; })[0];
    if (p.t === 'id' || p.t === 'par') weg = [V(p.w) + ' = ' + zq(Q(p.w[kk], p.u[kk])) + ' · ' + V(p.u) + ': Die Richtungsvektoren sind parallel.', 'Punktprobe mit ' + pt('B', p.B) + ' in ' + I('g') + ': ' + (p.t === 'id' ? I('B') + ' liegt auf ' + I('g') + ' ⇒ identisch' : I('B') + ' liegt nicht auf ' + I('g') + ' ⇒ echt parallel')];
    else weg = ['Die Richtungsvektoren sind nicht parallel. Gleichsetzen: ' + [0, 1, 2].map(function (i) { return nowr(plus(p.A[i], p.u[i], L) + ' = ' + plus(p.B[i], p.w[i], MU)); }).join('; '),
      p.t === 'sch' ? 'Lösung: ' + L + ' = ' + mm(p.l) + ', ' + MU + ' = ' + mm(p.m) + ' (erfüllt alle drei Gleichungen)' : 'Das Gleichungssystem hat keine Lösung ⇒ windschief'];
    if (p.v === 'schnitt') return Object.assign(R.vAufg({ frage: 'Die Geraden ' + I('g') + ' und ' + I('h') + ' schneiden sich. Bestimmen Sie den Schnittpunkt ' + I('S') + '.', term: t, vor: I('S'), zeile: true, soll: S,
      fallen: [{ v: add(p.A, mul(p.m, p.u)), tipp: 'Sie haben den Wert von ' + MU + ' in ' + I('g') + ' eingesetzt. In ' + I('g') + ' gehört ' + L + '.' }, { v: add(p.B, mul(p.l, p.w)), tipp: 'Sie haben den Wert von ' + L + ' in ' + I('h') + ' eingesetzt. In ' + I('h') + ' gehört ' + MU + '.' }],
      tipp: 'Gleichsetzen, aus zwei Zeilen ' + L + ' und ' + MU + ' bestimmen, mit der dritten prüfen und in eine der Geraden einsetzen.', loesung: pt('S', S), weg: weg.concat([L + ' in ' + I('g') + ' einsetzen: ' + pt('S', S)]), sig: 'jh|' + JSON.stringify(p), daten: p }), {});
    var felder = [GW.wahl('a', I('g') + ' und ' + I('h') + ':', ['id', 'par', 'sch', 'wind'].map(function (k) { return { w: k, h: LG[k] }; }))];
    var tipp = 'Erst prüfen, ob die Richtungsvektoren parallel sind. Wenn ja: Punktprobe. Wenn nein: gleichsetzen und das Gleichungssystem lösen.';
    return { frage: 'Untersuchen Sie die gegenseitige Lage der Geraden ' + I('g') + ' und ' + I('h') + '.', term: t, felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: p.t }, function (f, w) { var a = w.a === 'id' || w.a === 'par', b = p.t === 'id' || p.t === 'par'; return a !== b ? (b ? 'Die Richtungsvektoren sind Vielfache voneinander.' : 'Die Richtungsvektoren sind keine Vielfachen voneinander.') : b ? 'Die Richtungen sind parallel, das stimmt. Entscheidend ist jetzt die Punktprobe.' : 'Gleichsetzen: Erfüllen ' + L + ' und ' + MU + ' alle drei Gleichungen?'; }); },
      loesung: I('g') + ' und ' + I('h') + (p.t === 'sch' ? ' ' : ' sind ') + LG[p.t], weg: weg.concat(p.t === 'sch' ? ['Schnittpunkt ' + pt('S', S)] : []), muster: { a: p.t }, sig: 'jh|' + JSON.stringify(p), daten: p };
  }
  function genGG(r, t) {
    for (;;) {
      var A = vek(r, -4, 5), u = klein(r, 3), w, B, l = 0, m = 0;
      if (t === 'id' || t === 'par') { w = mul(r.pick([-2, -1, 2, 3]), u); B = t === 'id' ? add(A, mul(r.pick([-2, -1, 1, 2]), u)) : vek(r, -4, 5); if ((t === 'par') === par(sub(B, A), u)) continue; }
      else { w = klein(r, 3); if (par(u, w)) continue; if (t === 'sch') { l = r.intNZ(-3, 3); m = r.intNZ(-3, 3); if (l === m) continue; B = sub(add(A, mul(l, u)), mul(m, w)); } else { B = vek(r, -4, 5); if (!dot(kreuz(u, w), sub(B, A))) continue; } }
      if (Math.max.apply(null, B.map(Math.abs)) > 12) continue;
      return { t: t, A: A, u: u, B: B, w: w, l: l, m: m };
    }
  }
  typ({ id: 'jh', op: 'untersuchen', afb: 'II', k: ['K2', 'K5'], fehler: ['Punktprobe vergessen', 'Dritte Gleichung nicht geprüft', 'λ und μ vertauscht'], nr: 295, titel: 'Lage zweier Geraden, Schnittpunkt', make: jh,
    gen: function (r) { var v = r.pick(['lage', 'schnitt']), p = genGG(r, v === 'schnitt' ? 'sch' : r.pick(['id', 'par', 'sch', 'wind', 'wind'])); p.v = v; return jh(p); } });

  /* ===== ji – Lage Gerade und Ebene =====  p = { v: 'lage'|'schnitt', t: 'in'|'par'|'sch', A, u, n, d, l } */
  var LE = { 'in': 'g liegt in E', par: 'g ist echt parallel zu E', sch: 'g schneidet E in einem Punkt' };
  function leH(k) { return LE[k].replace('g ', I('g') + ' ').replace(/E/, I('E')); }
  function ji(p) {
    var t = ger('g', p.A, p.u) + '<br class="gl"> ' + ebe('E', p.n, p.d), nu = dot(p.n, p.u), nA = dot(p.n, p.A), S = p.t === 'sch' ? add(p.A, mul(p.l, p.u)) : null;
    var w1 = vn('n') + ' ∘ ' + vn('u') + ' = ' + skal(p.n, p.u) + ' = ' + mm(nu);
    var tipp = 'Die Gerade in die Ebenengleichung einsetzen: ' + vn('n') + ' ∘ ' + vn('u') + ' entscheidet, ob es einen Schnittpunkt gibt.';
    var wS = ['Einsetzen: ' + plus(nA, nu, L) + ' = ' + mm(p.d) + ' ⇒ ' + L + ' = ' + mm(p.l), L + ' in ' + I('g') + ' einsetzen: ' + (S ? pt('S', S) : '')];
    if (p.v === 'schnitt') return R.vAufg({ frage: 'Bestimmen Sie den Schnittpunkt ' + I('S') + ' der Geraden ' + I('g') + ' mit der Ebene ' + I('E') + '.', term: t, vor: I('S'), zeile: true, soll: S,
      fallen: [{ v: add(p.A, mul(-p.l, p.u)), tipp: 'Vorzeichen von ' + L + ' prüfen: Gleichung nach ' + L + ' auflösen.' }], tipp: 'Die Zeilen von ' + I('g') + ' für ' + xi(0) + ', ' + xi(1) + ', ' + xi(2) + ' in ' + I('E') + ' einsetzen und nach ' + L + ' auflösen.', loesung: pt('S', S), weg: wS, sig: 'ji|' + JSON.stringify(p), daten: p });
    var felder = [GW.wahl('a', 'Lage:', ['in', 'par', 'sch'].map(function (k) { return { w: k, h: leH(k) }; }))];
    return { frage: 'Untersuchen Sie die gegenseitige Lage der Geraden ' + I('g') + ' und der Ebene ' + I('E') + '.', term: t, felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: p.t }, function (f, w) { return p.t === 'sch' ? w1 + ' ≠ 0: Die Gerade ist nicht parallel zur Ebene.' : w.a === 'sch' ? w1 + ': Die Gerade ist parallel zur Ebene oder liegt darin.' : 'Parallel stimmt. Liegt der Aufpunkt von ' + I('g') + ' in ' + I('E') + '? Einsetzen!'; }); },
      loesung: leH(p.t), weg: p.t === 'sch' ? [w1 + ' ≠ 0 ⇒ ' + leH('sch')].concat(wS) : [w1 + ' ⇒ ' + I('g') + ' ist parallel zu ' + I('E') + ' oder liegt darin.', 'Aufpunkt einsetzen: ' + einsetzen(p.n, p.A) + ' = ' + mm(nA) + (p.t === 'in' ? ' ✓' : ' ≠ ' + mm(p.d)) + ' ⇒ ' + leH(p.t)],
      muster: { a: p.t }, sig: 'ji|' + JSON.stringify(p), daten: p };
  }
  function genGE(r, t) {
    for (;;) {
      var n = kuerz(vek(r, -4, 4)), A = vek(r, -4, 5), u, d, l = 0;
      if (t === 'sch') { u = klein(r, 3); var nu = dot(n, u); if (!nu || Math.abs(nu) > 9) continue; l = r.intNZ(-3, 3); d = dot(n, A) + l * nu; }
      else { u = senk(r, n); if (Math.max.apply(null, u.map(Math.abs)) > 5) continue; d = dot(n, A) + (t === 'par' ? r.intNZ(-5, 5) : 0); }
      if (Math.abs(d) > 30) continue; return { t: t, A: A, u: u, n: n, d: d, l: l };
    }
  }
  typ({ id: 'ji', op: 'untersuchen', afb: 'II', k: ['K2', 'K5'], fehler: ['n ∘ u = 0 als senkrecht zur Ebene gedeutet', 'Aufpunkt nicht eingesetzt', 'Vorzeichen des Parameters'], nr: 296, titel: 'Lage von Gerade und Ebene, Schnittpunkt', make: ji,
    gen: function (r) { var v = r.pick(['lage', 'schnitt']), p = genGE(r, v === 'schnitt' ? 'sch' : r.pick(['in', 'par', 'sch'])); p.v = v; return ji(p); } });

  /* ===== jk – Lage zweier Ebenen, Schnittgerade =====  p = { v: 'lage'|'gerade', t: 'id'|'par'|'sch', n, d, m, e, S } */
  var LEE = { id: 'identisch', par: 'echt parallel', sch: 'schneiden sich in einer Geraden' };
  function jk(p) {
    var t = ebe('E', p.n, p.d) + '<br class="gl"> ' + ebe('F', p.m, p.e);
    if (p.v === 'gerade') {
      var u0 = kreuz(p.n, p.m), u = kuerz(u0), i = [0, 1, 2].filter(function (k) { return u[k]; })[0], tg = 'Richtungsvektor: ' + vn('u') + ' = ' + vn('n') + '<sub>' + I('E') + '</sub> × ' + vn('n') + '<sub>' + I('F') + '</sub>. Einen gemeinsamen Punkt finden Sie, indem Sie eine Koordinate wählen und das Gleichungssystem lösen.';
      return { frage: 'Die Ebenen ' + I('E') + ' und ' + I('F') + ' schneiden sich in einer Geraden. Geben Sie einen Punkt ' + I('A') + ' und einen Richtungsvektor ' + vn('u') + ' der Schnittgeraden an.', term: t, felder: VG('a', I('A'), true).concat(VG('u', vn('u') + ' =')), tipp: tg,
        pruefe: function (w) {
          var r = lies(w, idg('a', 'u')); if (!r.q) return r; var a = gr(r.q, 'a'), x = gr(r.q, 'u'), o1 = qdot(p.n, a).eq(Q(p.d)), o2 = qdot(p.m, a).eq(Q(p.e)), ou = !qnull(x) && qnull(qkreuz(x, u));
          if (o1 && o2 && ou) return { ok: true };
          return { ok: false, falsch: (o1 && o2 ? [] : idg('a')).concat(ou ? [] : idg('u')), tipp: !(o1 && o2) ? (o1 || o2 ? 'Der Punkt ' + I('A') + ' liegt nur in ' + I(o1 ? 'E' : 'F') + '. Er muss beide Gleichungen erfüllen.' : 'Setzen Sie ' + I('A') + ' in beide Gleichungen ein. ' + tg) : 'Der Punkt passt. ' + vn('u') + ' muss zu beiden Normalenvektoren senkrecht sein.' };
        },
        loesung: 'zum Beispiel ' + ger('s', p.S, u) + ' (viele Lösungen sind möglich)',
        weg: [vn('u') + ' = ' + V(p.n) + ' × ' + V(p.m) + ' = ' + V(u0) + (u0.join() === u.join() ? '' : ', vereinfacht ' + V(u)), 'Punkt: zum Beispiel ' + xi(i) + ' = ' + mm(p.S[i]) + ' setzen und das Gleichungssystem lösen: ' + pt('A', p.S), 'Probe: ' + einsetzen(p.n, p.S) + ' = ' + mm(p.d) + ' und ' + einsetzen(p.m, p.S) + ' = ' + mm(p.e)],
        muster: mus({ a: p.S, u: u }), stoer: mus({ a: add(p.S, p.n), u: u }), sig: 'jk|' + JSON.stringify(p), daten: p };
    }
    var pa = p.t !== 'sch', kk = [0, 1, 2].filter(function (i) { return p.n[i]; })[0], f = Q(p.m[kk], p.n[kk]), felder = [GW.wahl('a', I('E') + ' und ' + I('F') + ':', ['id', 'par', 'sch'].map(function (k) { return { w: k, h: LEE[k] }; }))];
    var tipp = 'Sind die Normalenvektoren Vielfache voneinander? Wenn ja: Gilt derselbe Faktor auch für die rechten Seiten?';
    return { frage: 'Untersuchen Sie die gegenseitige Lage der Ebenen ' + I('E') + ' und ' + I('F') + '.', term: t, felder: felder, tipp: tipp, pruefe: function (w) { return GW.pruefWahl(w, felder, { a: p.t }, function (x, w) { return pa === (w.a !== 'sch') ? 'Die Normalenvektoren sind parallel, das stimmt. Vergleichen Sie jetzt die rechten Seiten mit demselben Faktor.' : pa ? 'Die Normalenvektoren sind Vielfache voneinander.' : 'Die Normalenvektoren sind keine Vielfachen voneinander.'; }); },
      loesung: I('E') + ' und ' + I('F') + (pa ? ' sind ' : ' ') + LEE[p.t], weg: pa ? [V(p.m) + ' = ' + zq(f) + ' · ' + V(p.n) + ': Die Normalenvektoren sind parallel.', 'Rechte Seiten: ' + zq(f) + ' · ' + zk(p.d) + ' = ' + zq(f.mul(Q(p.d))) + (p.t === 'id' ? ' ✓' : ' ≠ ' + mm(p.e)) + ' ⇒ ' + LEE[p.t]] : [V(p.n) + ' und ' + V(p.m) + ' sind keine Vielfachen voneinander.', 'Also schneiden sich die Ebenen in einer Geraden.'],
      muster: { a: p.t }, sig: 'jk|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'jk', op: 'untersuchen', afb: 'II', k: ['K2', 'K5'], fehler: ['Nur die Normalenvektoren verglichen', 'Punkt liegt nur in einer Ebene', 'Richtung nicht über das Vektorprodukt'], nr: 297, titel: 'Lage zweier Ebenen, Schnittgerade', make: jk,
    gen: function (r) {
      for (;;) {
        var n = kuerz(vek(r, -4, 4)), S = vek(r, -3, 4), v = r.pick(['lage', 'gerade']), t = v === 'gerade' ? 'sch' : r.pick(['id', 'par', 'sch']), d = dot(n, S), m, e, k = r.pick([-3, -2, -1, 2, 3]);
        if (t === 'sch') { m = kuerz(vek(r, -3, 3)); if (par(n, m)) continue; e = dot(m, S); if (v === 'gerade' && Math.max.apply(null, kuerz(kreuz(n, m)).map(Math.abs)) > 7) continue; }
        else { m = mul(k, n).map(function (x) { return x || 0; }); e = k * d; if (t === 'par') { e += r.intNZ(-5, 5); if (!d && !e) continue; } if (t === 'id' && !d) continue; }
        if (Math.abs(d) > 20 || Math.abs(e) > 40) continue;
        return jk({ v: v, t: t, n: n, d: d, m: m, e: e, S: S });
      }
    } });

  /* ===== jl – Sachaufgabe: Gerade trifft Ebene =====  p = { c: 0|1|2, S, v, n, d, l, h } */
  function jl(p) {
    var T = add(p.S, mul(p.l, p.v)), F = p.c === 0 ? [p.S[0], p.S[1], p.S[2] - p.h] : null, nm = ['S′', 'T', 'T'][p.c], nu = dot(p.n, p.v), nA = dot(p.n, p.S);
    var frage = ['Ein Mast steht senkrecht zur x₁x₂-Ebene auf einem Hang, der in der Ebene ' + I('E') + ' liegt. Sein Fußpunkt ist ' + (F ? pt('F', F) : '') + ', seine Spitze ' + pt('S', p.S) + '. Sonnenlicht fällt in Richtung ' + vn('v') + ' ein. Bestimmen Sie den Schattenpunkt ' + I('S') + '′ der Mastspitze auf dem Hang.',
      'Vom Punkt ' + pt('S', p.S) + ' aus wird geradlinig in Richtung ' + vn('v') + ' gebohrt. Die Oberkante einer Gesteinsschicht liegt in der Ebene ' + I('E') + '. Bestimmen Sie den Punkt ' + I('T') + ', in dem die Bohrung auf die Schicht trifft.',
      'Eine Lampe im Punkt ' + pt('S', p.S) + ' sendet einen Lichtstrahl in Richtung ' + vn('v') + ' aus. Eine Wand liegt in der Ebene ' + I('E') + '. Bestimmen Sie den Punkt ' + I('T') + ', in dem der Strahl auf die Wand trifft.'][p.c];
    var L0 = pt(nm[0], T).replace(/<\/i>/, '</i>' + nm.slice(1));
    return R.vAufg({ frage: frage, term: nowr(vn('v') + ' = ' + V(p.v)) + ', ' + ebe('E', p.n, p.d), vor: I(nm[0]) + nm.slice(1), zeile: true, soll: T,
      fallen: [{ v: add(p.S, p.v), tipp: 'Das ist nur ein Schritt in Richtung ' + vn('v') + '. Der Punkt muss in ' + I('E') + ' liegen: Gerade in die Ebenengleichung einsetzen.' }, { v: add(p.S, mul(-p.l, p.v)), tipp: 'Vorzeichen von ' + L + ' prüfen.' }].filter(function (f) { return f.v.join() !== T.join(); }),
      tipp: 'Gerade durch ' + I('S') + ' in Richtung ' + vn('v') + ' aufstellen und mit ' + I('E') + ' schneiden.', loesung: L0,
      weg: [ger('g', p.S, p.v), 'In ' + I('E') + ' einsetzen: ' + plus(nA, nu, L) + ' = ' + mm(p.d) + ' ⇒ ' + L + ' = ' + mm(p.l), L0], sig: 'jl|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'jl', op: 'bestimmen', afb: 'II', k: ['K3', 'K5'], fehler: ['Richtung nur einmal addiert', 'Punkt liegt nicht in der Ebene'], nr: 298, titel: 'Schattenpunkt, Bohrung, Lichtstrahl', make: jl,
    gen: function (r) {
      for (;;) {
        var c = r.int(0, 2), l = r.pick([2, 2, 3, 4]), n, v, S;
        if (c === 0) {
          n = r.pick([[1, 0, 4], [0, 1, 3], [-1, 0, 3], [0, -1, 4], [1, 1, 5], [-1, 1, 4], [1, 2, 6], [0, 1, 5]]); v = [r.int(-3, 3), r.int(-3, 3), -r.int(1, 3)]; if (!v[0] && !v[1]) continue;
          var h = -l * dot(n, v) / n[2]; if (h !== Math.round(h) || h < 3 || h > 12) continue;
          var T = [r.int(-4, 6), r.int(-4, 6), r.int(0, 4)]; S = sub(T, mul(l, v)); var d = dot(n, T); if (Math.max(Math.abs(S[0]), Math.abs(S[1])) > 14) continue;
          return jl({ c: 0, S: S, v: v, n: n, d: d, l: l, h: h });
        }
        if (c === 1) { S = [r.int(-3, 5), r.int(-3, 5), 0]; v = [r.int(-2, 2), r.int(-2, 2), -r.int(1, 3)]; n = r.pick([[1, 0, 2], [0, 1, 3], [1, -1, 4], [1, 2, 5], [-1, 1, 3]]); }
        else { S = [r.int(-2, 4), r.int(-2, 4), r.int(1, 5)]; v = [r.int(1, 3), r.int(1, 3), r.int(-1, 1)]; n = r.pick([[1, 2, 0], [2, 1, 0], [1, 0, 0], [0, 1, 0], [3, 1, 0]]); }
        var nu = dot(n, v); if (!nu || (c === 1 && nu > 0)) continue; var e = dot(n, S) + l * nu; if (Math.abs(e) > 60 || !e) continue;
        if (c === 2 && S[2] + l * v[2] < 0) continue;
        return jl({ c: c, S: S, v: v, n: n, d: e, l: l, h: 0 });
      }
    } });

  /* ===== jm – Fehler finden =====  p = { v: 'normal'|'param'|'punkt'|'senk', … } */
  var ARTEN = [{ w: 'normal', h: 'Normalenvektor falsch abgelesen' }, { w: 'param', h: 'Für beide Geraden denselben Parameter benutzt' }, { w: 'punkt', h: 'Punktprobe vergessen' }, { w: 'senk', h: vn('n') + ' ∘ ' + vn('u') + ' = 0 falsch gedeutet' }];
  function jm(p) {
    var st, ri, k, term, g1;
    if (p.v === 'normal' || p.v === 'senk') {
      term = ger('g', p.A, p.u) + '<br class="gl"> ' + ebe('E', p.n, p.d); g1 = function (n) { return vn('n') + ' ∘ ' + vn('u') + ' = ' + skal(n, p.u) + ' = ' + mm(dot(n, p.u)); };
      if (p.v === 'normal') {
        var nf = p.n.filter(function (x) { return x; }).concat([p.d]), fol = function (n) { return dot(n, p.u) ? leH('sch') : I('g') + ' ist parallel zu ' + I('E') + ' oder liegt darin'; }; k = 1;
        st = [vn('n') + ' = ' + V(nf), g1(nf), fol(nf)]; ri = [vn('n') + ' = ' + V(p.n), g1(p.n), fol(p.n)];
      } else { k = 3; st = [vn('n') + ' = ' + V(p.n), g1(p.n), I('g') + ' steht senkrecht auf ' + I('E')]; ri = st.slice(0, 2).concat([I('g') + ' ist parallel zu ' + I('E') + ' oder liegt darin']); }
    } else {
      term = ger('g', p.A, p.u, L) + '<br class="gl"> ' + ger('h', p.B, p.w, MU);
      if (p.v === 'param') {
        k = 2; var an = function (q) { return nowr(V(p.A) + ' + ' + L + ' · ' + V(p.u)) + ' = ' + nowr(V(p.B) + ' + ' + q + ' · ' + V(p.w)); }, S = add(p.A, mul(p.l, p.u));
        st = ['Die Richtungsvektoren sind nicht parallel.', an(L), 'Kein Wert für ' + L + ' passt ⇒ windschief']; ri = [st[0], an(MU), L + ' = ' + mm(p.l) + ', ' + MU + ' = ' + mm(p.m) + ' ⇒ Schnittpunkt ' + pt('S', S)];
      } else { k = 2; var i = [0, 1, 2].filter(function (j) { return p.u[j]; })[0]; st = [V(p.w) + ' = ' + mm(p.w[i] / p.u[i]) + ' · ' + V(p.u) + ': Die Richtungen sind parallel.', I('g') + ' und ' + I('h') + ' sind identisch']; ri = [st[0], pt('B', p.B) + ' liegt nicht auf ' + I('g') + ' ⇒ ' + I('g') + ' und ' + I('h') + ' sind echt parallel']; }
    }
    return GW.fehlerAufgabe({ term: term, schritte: st, k: k, art: p.v, arten: ARTEN, richtig: ri, sig: 'jm|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'jm', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Konstante als Komponente des Normalenvektors', 'Gleicher Parameter für zwei Geraden', 'Punktprobe vergessen', 'n ∘ u = 0 als senkrecht gedeutet'], nr: 299, titel: 'Fehler finden: Lagebeziehungen', make: jm,
    gen: function (r) {
      var v = r.pick(['normal', 'param', 'punkt', 'senk']);
      if (v === 'param' || v === 'punkt') { var q = genGG(r, v === 'param' ? 'sch' : 'par'); q.v = v; return jm(q); }
      if (v === 'senk') { var e = genGE(r, 'par'); e.v = v; return jm(e); }
      for (;;) { var i = r.int(0, 2), n = [0, 1, 2].map(function (k) { return k === i ? 0 : r.intNZ(-4, 4); }), u = klein(r, 3), d = r.intNZ(-6, 6), nf = n.filter(Boolean).concat([d]); if ((!dot(n, u)) !== (!dot(nf, u)) && nf.join() !== n.join()) return jm({ v: v, A: vek(r, -4, 5), u: u, n: n, d: d }); }
    } });

  /* ===== jn – Umkehraufgabe: Gerade zu einer Ebene angeben =====  p = { v: 'in'|'par', n, d, A, u, S (Punkt in E) } */
  function jn(p) {
    var inn = p.v === 'in', t0 = 'Der Richtungsvektor muss zum Normalenvektor ' + V(p.n) + ' senkrecht sein. Der Punkt ' + I('A') + ' ' + (inn ? 'muss die Ebenengleichung erfüllen.' : 'darf die Ebenengleichung nicht erfüllen.');
    var nA = dot(p.n, p.A);
    return { frage: 'Geben Sie einen Punkt ' + I('A') + ' und einen Richtungsvektor ' + vn('u') + ' einer Geraden an, die ' + (inn ? 'in ' + I('E') + ' liegt.' : 'echt parallel zu ' + I('E') + ' ist.'), term: ebe('E', p.n, p.d), felder: VG('a', I('A'), true).concat(VG('u', vn('u') + ' =')), tipp: t0,
      pruefe: function (w) {
        var r = lies(w, idg('a', 'u')); if (!r.q) return r; var a = gr(r.q, 'a'), u = gr(r.q, 'u'), liegt = qdot(p.n, a).eq(Q(p.d));
        if (qnull(u)) return { ok: false, falsch: idg('u'), tipp: 'Der Nullvektor ist kein Richtungsvektor.' };
        if (!qdot(p.n, u).isZero()) return { ok: false, falsch: idg('u'), tipp: qnull(qkreuz(p.n, u)) ? 'Diese Gerade steht senkrecht auf ' + I('E') + '. ' + t0 : vn('n') + ' ∘ ' + vn('u') + ' = ' + zq(qdot(p.n, u)) + ' ≠ 0: Die Gerade schneidet ' + I('E') + '.' };
        if (liegt !== inn) return { ok: false, falsch: idg('a'), tipp: inn ? 'Die Richtung passt, aber ' + I('A') + ' liegt nicht in ' + I('E') + '. Einsetzen und prüfen.' : 'Die Richtung passt, aber ' + I('A') + ' liegt in ' + I('E') + '. Dann liegt die ganze Gerade in ' + I('E') + '.' };
        return { ok: true };
      },
      loesung: 'zum Beispiel ' + ger('g', p.A, p.u) + ' (viele Lösungen sind möglich)',
      weg: ['Richtung senkrecht zu ' + vn('n') + ': ' + skal(p.n, p.u) + ' = 0 ✓', 'Punkt einsetzen: ' + einsetzen(p.n, p.A) + ' = ' + mm(nA) + (inn ? ' ✓' : ' ≠ ' + mm(p.d) + ', also liegt ' + I('A') + ' nicht in ' + I('E') + '.')],
      muster: mus({ a: p.A, u: p.u }), stoer: mus({ a: inn ? add(p.A, p.n) : p.S, u: p.u }), sig: 'jn|' + p.v + p.n.join() + '|' + p.d, daten: p };
  }
  typ({ id: 'jn', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Normalenvektor als Richtung gewählt', 'Punkt nicht geprüft'], nr: 300, titel: 'Umkehraufgabe: Gerade zu einer Ebene', make: jn,
    gen: function (r) {
      for (;;) {
        var n = vek(r, -4, 5); if (Math.abs(GW.ggt(GW.ggt(Math.abs(n[0]), Math.abs(n[1])), Math.abs(n[2]))) !== 1) continue;
        var S = vek(r, -2, 3), d = dot(n, S), v = r.pick(['in', 'par']), A = v === 'in' ? S : [0, 0, 0], i = r.shuffle([0, 1, 2]), u = [0, 0, 0]; if (Math.abs(d) > 20 || (v === 'par' && !d)) continue;
        u[i[0]] = n[i[1]]; u[i[1]] = -n[i[0]] || 0; if (istNull(u)) u[i[0]] = 1; return jn({ v: v, n: n, d: d, A: A, u: kuerz(u), S: S });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
