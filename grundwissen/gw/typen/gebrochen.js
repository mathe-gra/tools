/* Grundwissen-Trainer – Jgst. 11 LB 2 Gebrochen-rationale Funktionen: Grenzwerte und Asymptoten (Paket 27, 12/2026)
   qa Definitionsmenge und Nullstellen, qb Linearfaktoren, qc waagrechte Asymptote, qd schräge Asymptote ablesen, qg Verhalten an der Polstelle,
   qh Term umformen, qi Term ↔ Graph, qj Term aus dem Graphen, qk Schnitt mit einer Geraden, ql Schnitt zweier Graphen,
   qm Fehler finden, qn Entscheiden, qo Umkehraufgabe. Texte neutral (Jgst. 11 „du“), ohne Taschenrechner.
   LehrplanPLUS: Zähler und Nenner höchstens Grad 2, Term vollständig gekürzt. Polynome intern als [a, b, c] für ax² + bx + c.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', GX = '<i>g</i>(<i>x</i>)', UNE = '+∞', MUNE = M + '∞', TH = 'Gebrochen-rationale Funktionen';

  /* ---------- Hilfen ---------- */
  function q_(a) { return GW.istQ(a) ? a : Q(a); }
  function z(n) { return GW.q(q_(n)); }
  function S(t) {   // Summe als Eingabetext: [[Zahl, Körper], …], ganze Zahlen
    var s = '';
    t.forEach(function (e) { var n = e[0]; if (!n) return; var a = Math.abs(n), k = e[1] ? (a === 1 && !/^\//.test(e[1]) ? '' : a) + e[1] : String(a); s += n < 0 ? '-' + k : (s ? '+' : '') + k; });
    return s || '0';
  }
  function H(txt) { return GW.fHTML(GW.parseF(txt)); }
  function nah(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }
  function pol(P) { return S([[P[0], 'x^2'], [P[1], 'x'], [P[2], '']]); }
  function wert(P, x) { return (P[0] * x + P[1]) * x + P[2]; }
  function grad(P) { return P[0] ? 2 : P[1] ? 1 : 0; }
  function br(Z, N) { return '(' + Z + ')/(' + N + ')'; }
  /* Nullstellen (rational, aufsteigend, ohne Wiederholung); null = irrational */
  function nst(P) {
    if (!P[0]) return P[1] ? [Q(-P[2], P[1])] : [];
    var D = P[1] * P[1] - 4 * P[0] * P[2], w = Math.round(Math.sqrt(D));
    if (D < 0) return []; if (w * w !== D) return null;
    var l = [Q(-P[1] - w, 2 * P[0])]; if (w) l.push(Q(-P[1] + w, 2 * P[0]));
    return l.sort(function (a, b) { return a.val() - b.val(); });
  }
  function aus(a, u, v) { return [a, -a * (u + v), a * u * v]; }   // a(x − u)(x − v)
  function teilerfremd(Z, N) {   // Term vollständig gekürzt?
    var a = nst(Z), b = nst(N);
    if (a && b) return !a.some(function (x) { return b.some(function (y) { return y.eq(x); }); });
    return !(a === null && b === null) || Z[0] * N[1] !== Z[1] * N[0] || Z[0] * N[2] !== Z[2] * N[0];
  }
  function lin(r) { return r ? 'x' + (r > 0 ? '-' + r : '+' + -r) : 'x'; }   // x − r
  function fak(r) { return r ? '(' + lin(r) + ')' : 'x'; }
  function menge(l) { return '{' + l.map(function (q) { return z(q); }).join('; ') + '}'; }
  function dMenge(l) { return '<span class="nw"><i>D</i> = ℝ' + (l.length ? ' \\ ' + menge(l) : '') + '</span>'; }
  function oder(l) { return l.map(function (q) { return X + ' = ' + z(q); }).join(' oder '); }
  function leerOder(r) { return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : { ungueltig: true, tipp: r.fehler + '.' }; }
  var XL = [-8.7, -7.3, -6.6, -5.2, -4.4, -3.7, -2.9, -2.3, -1.6, -0.9, -0.4, 0.3, 0.8, 1.4, 1.9, 2.7, 3.3, 4.2, 5.1, 6.4, 7.7, 8.6];
  function gleichFn(f, g) { return XL.every(function (x) { return nah(f(x), g(x)); }); }
  function pruefT(eingabe, soll, fallen, tipp) {
    var r = GW.leseF(eingabe); if (r.fehler) return leerOder(r);
    if (GW.fGleich(r.ast, soll, XL)) return { ok: true, ast: r.ast };
    for (var i = 0; i < fallen.length; i++) if (!gleichFn(fallen[i].f, soll) && GW.fGleich(r.ast, fallen[i].f, XL)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function pruefMix(w, felder, soll, tipps) {   // Zahl- und Auswahlfelder gemeinsam
    var falsch = [], zn = {}, leer = 0;
    for (var i = 0; i < felder.length; i++) {
      var f = felder[i], r, o = {}; o[f.id] = soll[f.id];
      if (f.art === 'wahl') r = GW.pruefWahl(w, [f], o); else { r = GW.pruefZahl(w[f.id], soll[f.id]); if (r.z) zn[f.id] = r.z.q; }
      if (r.ungueltig) { if (r.leer) leer++; return { ungueltig: true, leer: leer === felder.length, tipp: r.tipp }; }
      if (!r.ok) falsch.push(f.id);
    }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipps(falsch, w, zn) } : { ok: true };
  }
  var MENGE = { id: 'a', art: 'menge', mehr: true, reell: true, ohneAlle: true };
  function mText(l) { return l.length ? l.map(function (q) { return q.toString(); }).join('; ') : 'LEER'; }
  function wz(l) { return l.map(function (q) { return GW.W(q_(q)); }); }

  /* ===== qa – Definitionsmenge und Nullstellen =====  p = { Z, N, mix } */
  function qa(p) {
    var nz = nst(p.Z), nn = nst(p.N), neg = nn.map(function (q) { return q.neg(); }).reverse(), kand = [nn, neg, nz, [], [Q(0)], [Q(p.N[2])], [Q(1)]], l = [];
    kand.forEach(function (k) { var h = dMenge(k); if (l.length < 4 && l.indexOf(h) < 0) l.push(h); });
    var opt = GW.rng(p.mix).shuffle(l).map(function (h, i) { return { w: GW.buchst(i), h: h }; }), dw = opt.filter(function (o) { return o.h === l[0]; })[0].w;
    var felder = [GW.wahl('d', 'Maximale Definitionsmenge', opt), MENGE], tN = 'Der Nenner darf nicht 0 werden: ' + H(pol(p.N)) + ' = 0 lösen.';
    return {
      frage: 'Die maximale Definitionsmenge von <i>f</i> auswählen und alle Nullstellen von <i>f</i> angeben (Lösungsmenge <i>L</i> von ' + FX + ' = 0):', term: FX + ' = ' + H(br(pol(p.Z), pol(p.N))), felder: felder,
      tipp: 'Definitionsmenge: Wann ist der Nenner 0? Nullstellen: Wann ist der Zähler 0?',
      pruefe: function (w) {
        var d = GW.pruefWahl(w, [felder[0]], { d: dw }), m = GW.pruefMenge(w.a, wz(nz), [[wz(nn), 'Das sind die Nullstellen des Nenners. Dort ist <i>f</i> nicht definiert.'], [wz(nz.map(function (q) { return q.neg(); })), 'Vorzeichen prüfen: eine Zahl in den Zähler einsetzen.']], 'Der Zähler ' + H(pol(p.Z)) + ' muss 0 sein.');
        if (d.ungueltig) return { ungueltig: true, leer: d.leer && m.leer, tipp: d.tipp }; if (m.ungueltig) return m.leer ? { ungueltig: true, tipp: m.tipp } : m;
        if (!d.ok) return { ok: false, tipp: tN + (m.ok ? ' Die Nullstellen stimmen.' : '') };
        return m.ok ? { ok: true } : { ok: false, tipp: 'Die Definitionsmenge stimmt. ' + m.tipp };
      },
      loesung: dMenge(nn) + ', <span class="nw"><i>L</i> = ' + (nz.length ? menge(nz) : '{ }') + '</span>',
      weg: [nn.length ? 'Nenner: ' + H(pol(p.N)) + ' = 0 für ' + oder(nn) : 'Nenner: ' + H(pol(p.N)) + ' ist nie 0.',
        nz.length ? 'Zähler: ' + H(pol(p.Z)) + ' = 0 für ' + oder(nz) + '. ' + (nz.length > 1 ? 'Beide Zahlen gehören' : 'Diese Zahl gehört') + ' zu <i>D</i>.' : 'Zähler: ' + H(pol(p.Z)) + ' ist nie 0, also gibt es keine Nullstelle.'],
      muster: { d: dw, a: mText(nz) }, sig: 'qa|' + JSON.stringify([p.Z, p.N]), daten: p
    };
  }
  GW.typ({ id: 'qa', op: 'bestimmen', afb: 'I', k: ['K5'], fehler: ['Nullstellen von Zähler und Nenner verwechselt', 'x² = 9 nur mit x = 3 gelöst', 'Vorzeichen beim Ablesen aus (x − 3) falsch'],
    nr: 343, titel: 'Definitionsmenge und Nullstellen', jg: 11, lb: '2', thema: TH, make: qa,
    gen: function (r) {
      for (;;) {
        var u = r.int(-5, 5), v = r.int(-5, 5), s = r.int(-5, 5), t = r.int(-5, 5), k = r.int(1, 9);
        var N = r.pick([function () { return aus(1, u, v); }, function () { return aus(1, u, -u); }, function () { return aus(1, u, 0); }, function () { return [0, 1, -u]; }, function () { return [0, 2, -2 * u]; }, function () { return [1, 0, k]; }])();
        var Z = r.pick([function () { return aus(1, s, t); }, function () { return aus(r.pick([1, 1, 2]), s, -s); }, function () { return aus(1, s, 0); }, function () { return [0, r.pick([1, 2, 3, 5]), r.intNZ(-9, 9)]; }, function () { return [1, 0, k]; }, function () { return [0, 0, r.int(2, 9)]; }])();
        if (N[0] && !N[1] && !N[2] || !Z[0] && !Z[1] && r.chance(0.6)) continue;
        if (!teilerfremd(Z, N) || N[0] + N[1] === 1 && !N[2]) continue;
        if (Math.max.apply(null, Z.concat(N).map(Math.abs)) > 25) continue;
        return qa({ Z: Z, N: N, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== qb – Zähler und Nenner in Linearfaktoren zerlegen =====  p = { a, z: [r1, r2], n: [r1, r2] } */
  function prod(a, l) { var k = l[0] === l[1] ? (l[0] ? fak(l[0]) + '^2' : 'x^2') : l.slice().sort(function (x, y) { return Math.abs(x) - Math.abs(y); }).map(fak).join('*'); return (a === 1 ? '' : a === -1 ? '-' : a + '*') + k; }
  function linearProdukt(e) {   // jeder Faktor mit x ist linear
    if (e.k === 'par' || e.k === 'neg') return linearProdukt(e.e);
    if (e.k === 'add' && e.it.length === 1) return linearProdukt(e.it[0].e);
    if (e.k === 'mul') return e.it.every(function (i) { return i.div ? !/"k":"v"/.test(JSON.stringify(i.e)) : linearProdukt(i.e); });
    if (e.k === 'pow') { var ex = GW.fWert(e.p, 0); return !/"k":"v"/.test(JSON.stringify(e.p)) && ex > 0 && ex === Math.round(ex) && linearProdukt(e.b); }
    var f = function (x) { return GW.fWert(e, x); };
    return nah(f(0) + f(2), 2 * f(1)) && nah(f(-3) + f(5), 2 * f(1));
  }
  function qb(p) {
    var Z = aus(p.a, p.z[0], p.z[1]), N = aus(1, p.n[0], p.n[1]), mz = prod(p.a, p.z), mn = prod(1, p.n);
    function pruef(txt, P, a, l, name) {
      var f = function (x) { return wert(P, x); }, um = aus(a, -l[0], -l[1]);
      var r = pruefT(txt, f, [{ f: function (x) { return wert(um, x); }, tipp: name + ': Zur Nullstelle ' + z(l[0] || l[1]) + ' gehört der Faktor ' + H('(' + lin(l[0] || l[1]) + ')') + '.' },
        { f: function (x) { return wert(P, x) / a; }, tipp: name + ': Der Faktor ' + z(a) + ' fehlt noch.' }], name + ': zuerst Nullstellen bestimmen oder ausklammern, dann zur Probe ausmultiplizieren.');
      if (r.ok && !linearProdukt(r.ast)) return { ok: false, form: true, tipp: name + ': Der Wert stimmt, es ist aber noch kein Produkt aus Linearfaktoren.' };
      return r;
    }
    function wegZ(P, a, l, name, m) {
      var h = H(pol(P)) + ' = ', u = l[0], v = l[1];
      if (u === v) return name + ': ' + h + H(m) + ' (binomische Formel)';
      if (u === -v) return name + ': ' + (a === 1 ? h : h + H(a + '*(x^2-' + u * u + ')') + ' = ') + H(m) + ' (3. binomische Formel)';
      if (!u || !v) return name + ': ' + h + H(m) + ' (ausklammern)';
      return name + ': ' + h + H(m) + ', Nullstellen ' + z(Math.min(u, v)) + ' und ' + z(Math.max(u, v));
    }
    return {
      frage: 'Zähler und Nenner jeweils als Produkt aus Linearfaktoren schreiben:', term: FX + ' = ' + H(br(pol(Z), pol(N))),
      felder: [{ id: 'z', art: 'fterm', vor: 'Zähler', vars: ['x'] }, { id: 'n', art: 'fterm', vor: 'Nenner', vars: ['x'] }], tipp: 'Ausklammern, binomische Formel erkennen oder die Nullstellen bestimmen. Beispiel: ' + H('x^2-2x-3') + ' = ' + H('(x-3)(x+1)') + '.',
      pruefe: function (w) {
        var a = pruef(w.z, Z, p.a, p.z, 'Zähler'), b = pruef(w.n, N, 1, p.n, 'Nenner');
        if (a.ungueltig || b.ungueltig) return { ungueltig: true, leer: !!(a.leer && b.leer), tipp: a.ungueltig ? 'Zähler: ' + a.tipp : 'Nenner: ' + b.tipp };
        return a.ok ? b.ok ? { ok: true } : b : a;
      },
      loesung: FX + ' = ' + H(br(mz, mn)), weg: [wegZ(Z, p.a, p.z, 'Zähler', mz), wegZ(N, 1, p.n, 'Nenner', mn)], muster: { z: mz, n: mn }, sig: 'qb|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qb', op: 'zerlegen', afb: 'I', k: ['K5', 'K4'], fehler: ['Vorzeichen: Nullstelle 3 als (x + 3) geschrieben', 'Leitkoeffizient vergessen', 'x² − 4x nicht ausgeklammert'],
    nr: 344, titel: 'Zähler und Nenner in Linearfaktoren zerlegen', jg: 11, lb: '2', thema: TH, make: qb,
    gen: function (r) {
      for (;;) {
        var paar = function () { var u = r.intNZ(-6, 6); return r.pick([function () { return [u, r.intNZ(-6, 6)]; }, function () { return [u, r.intNZ(-6, 6)]; }, function () { return [u, -u]; }, function () { return [0, u]; }, function () { return [u, u]; }])(); };
        var p = { a: r.pick([1, 1, 1, 2, 3, -1]), z: paar(), n: paar() };
        if (p.z.some(function (x) { return p.n.indexOf(x) >= 0; }) || p.a !== 1 && p.z[0] !== -p.z[1] && p.z[0]) continue;
        return qb(p);
      }
    } });

  /* ===== qc – waagrechte Asymptote =====  p = { v: 'bruch'|'summe', Z, N, o (Reihenfolge umgekehrt) | c, a, N } */
  function polO(P, um) { var t = [[P[0], 'x^2'], [P[1], 'x'], [P[2], '']]; return S(um ? t.reverse() : t); }
  function durch(P, g) { return S([[P[0], g === 2 ? '' : 'x^2'], [P[1], g === 1 ? '' : '/x'], [P[2], g === 1 ? '/x' : '/x^2']]); }
  function qc(p) {
    var su = p.v === 'summe', g = su ? 0 : grad(p.N), soll = su ? Q(p.c) : grad(p.Z) < g ? Q(0) : g === 2 ? Q(p.Z[0], p.N[0]) : Q(p.Z[1], p.N[1]);
    var term = su ? S([[p.c, '']]) : '', fa = [], t0 = 'Für sehr große ' + X + ' zählen nur die höchsten Potenzen im Zähler und im Nenner.';
    if (su) term = p.c + (p.a < 0 ? '-' : '+') + br(String(Math.abs(p.a)), pol(p.N)); else {
      term = br(polO(p.Z, p.o), polO(p.N, p.o));
      var lz = p.Z[0] || p.Z[1] || p.Z[2], ln = p.N[0] || p.N[1];
      if (soll.isZero()) fa.push([Q(lz, ln), 'Der Zähler hat einen kleineren Grad als der Nenner. Der Nenner wächst also viel schneller.']);
      else fa.push([Q(ln, lz), 'Kehrwert erwischt: Zahl aus dem Zähler durch Zahl aus dem Nenner.'], [Q(0), 'Zähler und Nenner haben den gleichen Grad, der Bruch geht dann nicht gegen 0.']);
      if (p.N[2]) fa.push([Q(p.Z[2], p.N[2]), 'Das ist der Wert für ' + X + ' = 0. ' + t0]);
    }
    return {
      frage: 'Die Gleichung der waagrechten Asymptote des Graphen von <i>f</i> angeben:', term: FX + ' = ' + H(term), felder: [{ id: 'a', art: 'zahl', vor: '<i>y</i> =' }], tipp: t0,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r;
        for (var i = 0; i < fa.length; i++) if (r.z.q.eq(fa[i][0])) return { ok: false, tipp: fa[i][1] };
        return { ok: false, tipp: t0 };
      },
      loesung: '<i>y</i> = ' + z(soll),
      weg: su ? ['Der Bruch ' + H(br(String(Math.abs(p.a)), pol(p.N))) + ' geht für ' + X + ' → ±∞ gegen 0.', 'Übrig bleibt ' + z(soll) + '.']
        : ['Zähler und Nenner durch ' + H(g === 2 ? 'x^2' : 'x') + ' teilen: ' + FX + ' = ' + H(br(durch(p.Z, g), durch(p.N, g))), 'Alle Teile mit ' + X + ' im Nenner gehen gegen 0, also ' + FX + ' → ' + z(soll) + ' für ' + X + ' → ±∞.'],
      muster: { a: soll.toString() }, sig: 'qc|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qc', op: 'angeben', afb: 'I', k: ['K5'], fehler: ['Zahlen ohne x statt der höchsten Potenzen verglichen', 'Zählergrad kleiner: trotzdem Quotient gebildet', 'Kehrwert angegeben'],
    nr: 345, titel: 'Waagrechte Asymptote', jg: 11, lb: '2', thema: TH, make: qc,
    gen: function (r) {
      for (;;) {
        if (r.chance(0.2)) return qc({ v: 'summe', c: r.intNZ(-6, 6), a: r.intNZ(-9, 9), N: r.pick([[0, 1, r.intNZ(-7, 7)], [1, 0, r.int(1, 9)], [0, 2, r.pick([-5, -3, -1, 1, 3, 5])]]) });
        var g = r.pick([1, 2, 2]), kl = r.chance(0.3), b = r.chance(0.4) ? r.intNZ(-5, 5) : 0, o = r.chance(0.35) ? 1 : 0;
        var N = g === 2 ? [r.pick([1, 2, 3, 4, 5, -1, -2]), r.chance(0.3) ? r.intNZ(-5, 5) : 0, r.intNZ(-9, 9)] : [0, r.pick([1, 2, 3, 4, 5, -1, -2]), r.intNZ(-9, 9)];
        var Z = kl ? (g === 2 ? [0, r.intNZ(-6, 6), r.int(-9, 9)] : [0, 0, r.int(2, 9)]) : g === 2 ? [r.intNZ(-6, 6), b, r.int(-9, 9)] : [0, r.intNZ(-6, 6), r.intNZ(-9, 9)];
        if (!teilerfremd(Z, N) || grad(Z) && !Z[1] && !Z[2]) continue;
        return qc({ v: 'bruch', Z: Z, N: N, o: o });
      }
    } });

  /* ===== qd – schräge Asymptote ablesen =====  p = { m, t, a, N, o (0…2 Reihenfolge) } */
  function qd(p) {
    var bt = function (v) { return (p.a < 0 ? '-' : v ? '+' : '') + br(String(Math.abs(p.a)), pol(p.N)); }, g = S([[p.m, 'x'], [p.t, '']]);
    var gu = p.t ? S([[p.t, ''], [p.m, 'x']]) : g, vz = function (n) { return n < 0 ? '' : '+'; };
    var term = p.o === 0 ? g + bt(1) : p.o === 1 ? bt(0) + vz(p.m) + g : p.t ? S([[p.t, '']]) + bt(1) + vz(p.m) + S([[p.m, 'x']]) : gu + bt(1);
    var soll = function (x) { return p.m * x + p.t; }, f = GW.fFn(term);
    return {
      frage: 'Die Gleichung der schrägen Asymptote des Graphen von <i>f</i> angeben:', term: FX + ' = ' + H(term), felder: [{ id: 'a', art: 'fterm', vor: '<i>y</i> =', vars: ['x'] }],
      tipp: 'Welcher Teil des Terms geht für ' + X + ' → ±∞ gegen 0? Der Rest ist die Asymptote.',
      pruefe: function (w) {
        return pruefT(w.a, soll, [{ f: f, tipp: 'Das ist noch der ganze Term. Der Bruch geht für große ' + X + ' gegen 0 und fällt weg.' }, { f: function (x) { return p.m * x; }, tipp: 'Die Steigung stimmt. Es fehlt noch der Summand ohne ' + X + '.' },
          { f: function () { return p.t; }, tipp: 'Auch der Summand mit ' + X + ' bleibt stehen, die Asymptote ist nicht waagrecht.' }], 'Nur der Bruch geht gegen 0. Alles andere bleibt genau so stehen.');
      },
      loesung: '<i>y</i> = ' + H(g), weg: [H(br(String(Math.abs(p.a)), pol(p.N))) + ' → 0 für ' + X + ' → ±∞', 'Übrig bleibt ' + H(g) + '.'], muster: { a: g }, sig: 'qd|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qd', op: 'ablesen', afb: 'I', k: ['K4', 'K5'], fehler: ['Summand ohne x vergessen', 'Ganzen Funktionsterm als Asymptote angegeben', 'Senkrechte statt schräge Asymptote angegeben'],
    nr: 346, titel: 'Schräge Asymptote ablesen', jg: 11, lb: '2', thema: TH, make: qd,
    gen: function (r) { return qd({ m: r.pick([1, 1, 2, 3, 4, -1, -2, -3]), t: r.int(-7, 7), a: r.intNZ(-9, 9), N: r.pick([[0, 1, r.intNZ(-7, 7)], [0, 1, 0], [1, 0, r.int(1, 9)], [0, 2, r.pick([-5, -3, -1, 1, 3, 5])]]), o: r.int(0, 2) }); } });

  /* ===== qg – Verhalten an der Polstelle =====  p = { v: 'ein'|'dop'|'um'|'zwei', b, d, Z } */
  function qg(p) {
    var nT = p.v === 'ein' ? lin(p.b) : p.v === 'dop' ? '(' + lin(p.b) + ')^2' : p.v === 'um' ? S([[p.b, ''], [-1, 'x']]) : fak(p.b) + '*' + fak(p.d);
    if (p.v === 'dop' && !p.b) nT = 'x^2';
    var N = function (x) { var u = x - p.b; return p.v === 'ein' ? u : p.v === 'dop' ? u * u : p.v === 'um' ? -u : u * (x - p.d); };
    var zb = wert(p.Z, p.b), e = 1e-6, li = N(p.b - e) > 0, re = N(p.b + e) > 0, sl = li === zb > 0 ? 'p' : 'm', sr = re === zb > 0 ? 'p' : 'm', zwei = p.v === 'zwei';
    var o = [{ w: 'p', h: UNE }, { w: 'm', h: MUNE }], felder = (zwei ? [] : [{ id: 's', art: 'zahl', vor: 'Polstelle ' + X + ' =' }]).concat([GW.wahl('l', 'links davon: ' + FX + ' →', o, { klein: true, beamer: false }), GW.wahl('r', 'rechts davon: ' + FX + ' →', o, { klein: true, beamer: false })]);
    var soll = { l: sl, r: sr }; if (!zwei) soll.s = Q(p.b);
    var inf = function (c) { return c === 'p' ? UNE : MUNE; }, vz = function (b) { return b ? 'positiv' : 'negativ'; };
    return {
      frage: zwei ? 'Das Verhalten von <i>f</i> links und rechts von der Polstelle ' + X + ' = ' + z(p.b) + ' angeben:' : 'Die Polstelle von <i>f</i> und das Verhalten links und rechts davon angeben:',
      term: FX + ' = ' + H(br(pol(p.Z), nT)), felder: felder, tipp: 'Eine Zahl knapp links und eine Zahl knapp rechts von der Polstelle in Zähler und Nenner einsetzen: Welche Vorzeichen ergeben sich?',
      pruefe: function (w) {
        return pruefMix(w, felder, soll, function (f, w, zn) {
          if (f.indexOf('s') >= 0) return zn.s.eq(Q(-p.b)) ? 'Vorzeichen: Für welche Zahl wird der Nenner wirklich 0?' : 'An der Polstelle ist der Nenner 0, nicht der Zähler.';
          if (f.length === 2) return w.l === w.r ? 'Der Nenner wechselt hier sein Vorzeichen. Links und rechts verhält sich <i>f</i> also verschieden.' : p.v === 'dop' ? 'Der Nenner ist ein Quadrat und hat auf beiden Seiten dasselbe Vorzeichen.' : 'Links und rechts sind vertauscht. Vorzeichen von Zähler und Nenner prüfen.';
          return (f[0] === 'l' ? 'Links' : 'Rechts') + ' davon stimmt es noch nicht. Vorzeichen des Nenners dort bestimmen.';
        });
      },
      loesung: (zwei ? '' : 'Polstelle ' + X + ' = ' + z(p.b) + '; ') + 'links ' + FX + ' → ' + inf(sl) + ', rechts ' + FX + ' → ' + inf(sr),
      weg: ['Für ' + X + ' → ' + z(p.b) + ' geht der Nenner gegen 0, der Zähler gegen ' + z(zb) + '.', 'Links (' + X + ' &lt; ' + z(p.b) + '): Nenner ' + vz(li) + ', Zähler ' + vz(zb > 0) + ', also ' + FX + ' → ' + inf(sl), 'Rechts (' + X + ' &gt; ' + z(p.b) + '): Nenner ' + vz(re) + ', Zähler ' + vz(zb > 0) + ', also ' + FX + ' → ' + inf(sr), 'Senkrechte Asymptote: ' + X + ' = ' + z(p.b)],
      muster: (function () { var m = { l: sl, r: sr }; if (!zwei) m.s = String(p.b); return m; })(), sig: 'qg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qg', op: 'untersuchen', afb: 'II', k: ['K5', 'K6'], fehler: ['Vorzeichen des Zählers nicht beachtet', 'Bei (x − 2)² im Nenner einen Vorzeichenwechsel angenommen', 'Polstelle mit falschem Vorzeichen abgelesen'],
    nr: 347, titel: 'Verhalten an der Polstelle', jg: 11, lb: '2', thema: TH, make: qg,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['ein', 'ein', 'dop', 'dop', 'um', 'zwei']), b: r.int(-6, 6), Z: r.chance(0.5) ? [0, 0, r.intNZ(-7, 7)] : [0, r.pick([1, 1, 2, -1, -2]), r.int(-7, 7)] };
        if (p.v === 'zwei') p.d = r.int(-6, 6);
        if (p.d === p.b || p.v === 'um' && !p.b || !wert(p.Z, p.b) || p.d !== undefined && !wert(p.Z, p.d)) continue;
        return qg(p);
      }
    } });

  /* ===== qh – Term umformen: (ax + b)/(x + c) = a + k/(x + c) =====  p = { a, k, c } */
  function qh(p) {
    var b = p.a * p.c + p.k, N = pol([0, 1, p.c]), Z = pol([0, p.a, b]), sum = z(p.a) + (p.k < 0 ? ' ' + M + ' ' : ' + ') + H(br(String(Math.abs(p.k)), N));
    var felder = [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }, { id: 'b', art: 'zahl', vor: '<i>b</i> =' }];
    return {
      frage: 'Den Term in der Form <span class="nw">' + FX + ' = <i>a</i> + ' + GW.frac('<i>b</i>', H(N)) + '</span> schreiben:', term: FX + ' = ' + H(br(Z, N)), felder: felder,
      tipp: 'Wie oft passt der Nenner in den Zähler? Im Zähler ein Vielfaches des Nenners bilden und den Rest ergänzen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { a: Q(p.a), b: Q(p.k) }, function (f, w, zn) {
          if (f.indexOf('a') >= 0) return '<i>a</i> ist die Zahl, der sich <i>f</i> für große ' + X + ' nähert.';
          if (zn.b.eq(Q(b))) return '<i>a</i> stimmt. Aber ' + H((p.a === 1 ? '' : p.a === -1 ? '-' : p.a) + '(' + N + ')') + ' liefert schon ' + z(p.a * p.c) + ' mit, das muss ausgeglichen werden.';
          if (zn.b.eq(Q(p.a * p.c + b))) return '<i>a</i> stimmt. Beim Rest das Vorzeichen prüfen: ' + z(b) + ' minus ' + (p.a * p.c < 0 ? '(' + z(p.a * p.c) + ')' : z(p.a * p.c)) + '.';
          return '<i>a</i> stimmt. <i>b</i> ist der Rest, der im Zähler noch fehlt.';
        });
      },
      loesung: FX + ' = ' + sum,
      weg: ['Zähler: ' + H(Z) + ' = ' + H((p.a === 1 ? '' : p.a === -1 ? '-' : p.a) + '(' + N + ')') + (p.k < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(p.k), 'Durch ' + H('(' + N + ')') + ' teilen: ' + FX + ' = ' + sum], muster: { a: String(p.a), b: String(p.k) }, sig: 'qh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qh', op: 'umformen', afb: 'II', k: ['K5'], fehler: ['Zahl im Zähler einfach übernommen', 'Vorzeichen beim Rest falsch', 'Nur einen Summanden durch den Nenner geteilt'],
    nr: 348, titel: 'Term umformen: Zahl plus Bruch', jg: 11, lb: '2', thema: TH, make: qh,
    gen: function (r) { return qh({ a: r.pick([1, 2, 3, 4, 5, -1, -2, -3]), k: r.intNZ(-9, 9), c: r.intNZ(-6, 6) }); } });

  /* ===== qi – Zuordnen: Term und Graph =====  Funktion [art, a, b, c]; p = { k: 4 × Funktion, mix } */
  function fu(k) {
    var a = k[1], b = k[2], c = k[3], A = Math.abs(a), s = a < 0 ? '-' : '', cT = c ? (c > 0 ? '+' : '') + c : '', wa = '<i>y</i> = ' + z(c);
    var F = {
      hyp: { t: s + br(String(A), lin(b)) + cT, f: function (x) { return a / (x - b) + c; }, e: 'Pol bei ' + z(b) + ' mit Vorzeichenwechsel, waagrechte Asymptote ' + wa },
      quad: { t: s + br(String(A), b ? '(' + lin(b) + ')^2' : 'x^2') + cT, f: function (x) { return a / (x - b) / (x - b) + c; }, e: 'Pol bei ' + z(b) + ' ohne Vorzeichenwechsel, waagrechte Asymptote ' + wa },
      zwei: { t: s + br(String(A), 'x^2-' + b * b) + cT, f: function (x) { return a / (x * x - b * b) + c; }, e: 'Pole bei ' + z(-b) + ' und ' + z(b) + ', waagrechte Asymptote ' + wa },
      glo: { t: s + br(String(A), 'x^2+1') + cT, f: function (x) { return a / (x * x + 1) + c; }, e: 'kein Pol, waagrechte Asymptote ' + wa },
      xg: { t: s + br((A === 1 ? '' : A) + 'x', 'x^2+1') + cT, f: function (x) { return a * x / (x * x + 1) + c; }, e: 'kein Pol, geht durch (0 | ' + z(c) + '), waagrechte Asymptote ' + wa }
    };
    return F[k[0]];
  }
  function werteJ(f) { var o = []; for (var x = -3.75; x <= 3.76; x += 0.5) { var y = f(x); o.push(isFinite(y) && Math.abs(y) <= 4 ? y : null); } return o; }
  function abstJ(a, b) { return a.filter(function (y, i) { return (y === null) !== (b[i] === null) || y !== null && Math.abs(y - b[i]) > 0.5; }).length; }
  function qi(p) {
    var F = p.k.map(fu);
    return GW.zuordAufgabe(GW.rng(p.mix), {
      frage: 'Jedem Term den passenden Graphen zuordnen (ein Graph bleibt übrig):', links: F.slice(0, 3).map(function (f) { return '<span class="nw">' + FX + ' = ' + H(f.t) + '</span>'; }), bildKarten: true,
      rechts: F.map(function (f, i) { return { h: GW.svgKS({ fs: [f.f], x0: -4, x1: 4, y0: -4, y1: 4, S: 18, schritt: 2, fein: 80 }), zu: i < 3 ? i : -1 }; }),
      tipp: 'Zuerst die Nullstellen des Nenners suchen (senkrechte Asymptoten), dann das Verhalten für große ' + X + ' (waagrechte Asymptote).',
      weg: F.slice(0, 3).map(function (f, i) { return '(' + (i + 1) + ') ' + f.e; }), sig: 'qi|' + JSON.stringify(p.k), daten: p });
  }
  GW.typ({ id: 'qi', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Pol mit falschem Vorzeichen abgelesen', 'Pol mit und ohne Vorzeichenwechsel verwechselt', 'Waagrechte Asymptote übersehen'],
    nr: 349, titel: 'Zuordnen: gebrochen-rationaler Term und Graph', jg: 11, lb: '2', thema: TH, make: qi,
    gen: function (r) {
      for (;;) {
        var l = [], v = [], n = 0;
        while (l.length < 4 && n++ < 60) {
          var k = [r.pick(['hyp', 'hyp', 'quad', 'quad', 'zwei', 'glo', 'xg']), r.pick([1, 1, 2, -1, -2]), r.int(-2, 2), r.pick([0, 0, 1, 2, -1, -2])];
          if (k[0] === 'zwei') k[2] = r.int(1, 2); if (k[0] === 'glo' || k[0] === 'xg') { k[1] = r.pick([2, 3, -2, -3]); k[2] = 0; }
          if (l.length === 3 && l[0][0] === 'hyp' && l[0][2] && r.chance(0.7)) k = ['hyp', l[0][1], -l[0][2], l[0][3]];   // Ablenker: falsches Vorzeichen
          var w = werteJ(fu(k).f); if (w.filter(function (y) { return y !== null; }).length < 7 || v.some(function (g) { return abstJ(w, g) < 4; })) continue;
          l.push(k); v.push(w);
        }
        if (l.length === 4) return qi({ k: l, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== qj – Term aus dem Graphen ablesen: a/(x − b) + c =====  p = { a, b, c } */
  function qj(p) {
    var F = fu(['hyp', p.a, p.b, p.c]), v = function (a, b, c) { return function (x) { return a / (x - b) + c; }; };
    return {
      frage: 'Den Funktionsterm in der Form <span class="nw">' + FX + ' = ' + GW.frac('<i>a</i>', X + ' ' + M + ' <i>b</i>') + ' + <i>c</i></span> angeben (<i>a</i>, <i>b</i>, <i>c</i> ganze Zahlen):', term: '',
      bild: '<div class="gwf">' + GW.svgKS({ fs: [F.f], x0: -5, x1: 5, y0: -5, y1: 5, S: 26, schritt: 1, fein: 80, pkt: [[p.b + 1, p.c + p.a], [p.b - 1, p.c - p.a]] }) + '</div>',
      felder: [{ id: 'a', art: 'fterm', vor: FX + ' =', vars: ['x'] }], tipp: 'Zuerst die beiden Asymptoten suchen: ' + X + ' = <i>b</i> und <i>y</i> = <i>c</i>. Dann einen markierten Punkt einsetzen und <i>a</i> bestimmen.',
      pruefe: function (w) {
        return pruefT(w.a, F.f, [{ f: v(p.a, -p.b, p.c), tipp: 'Die senkrechte Asymptote liegt bei ' + X + ' = ' + z(p.b) + '. Dort muss der Nenner 0 sein.' }, { f: v(-p.a, p.b, p.c), tipp: 'Die Asymptoten stimmen. Einen markierten Punkt einsetzen: Welches Vorzeichen hat <i>a</i>?' },
          { f: v(p.a, p.b, 0), tipp: 'Die waagrechte Asymptote ist nicht die ' + X + '-Achse.' }, { f: v(1, p.b, p.c), tipp: 'Die Asymptoten stimmen. Jetzt <i>a</i> mit einem markierten Punkt bestimmen.' }], 'Mit einem markierten Punkt die Probe machen.');
      },
      loesung: FX + ' = ' + H(F.t), weg: ['Senkrechte Asymptote ' + X + ' = ' + z(p.b) + ', also Nenner ' + H(lin(p.b)), 'Waagrechte Asymptote <i>y</i> = ' + z(p.c), 'Punkt (' + z(p.b + 1) + ' | ' + z(p.c + p.a) + '): Dort ist der Nenner 1, also <i>a</i> = ' + z(p.a)],
      muster: { a: F.t }, sig: 'qj|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qj', op: 'ablesen', afb: 'II', k: ['K4', 'K5'], fehler: ['Vorzeichen im Nenner falsch (x + 2 statt x − 2)', 'Verschiebung nach oben/unten vergessen', 'Vorzeichen von a nicht beachtet'],
    nr: 350, titel: 'Term aus dem Graphen ablesen', jg: 11, lb: '2', thema: TH, make: qj,
    gen: function (r) { for (;;) { var p = { a: r.pick([1, 2, 3, -1, -2, -3]), b: r.int(-3, 3), c: r.int(-3, 3) }; if (Math.abs(p.c) + Math.abs(p.a) > 4 || !p.b && !p.c) continue; return qj(p); } } });

  /* ===== qk – Schnittpunkte mit einer Geraden =====  p = { k, u, m, t }: k/(x + u) = mx + t */
  function qk(p) {
    var P = [p.m, p.m * p.u + p.t, p.t * p.u - p.k], l = nst(P) || [], N = pol([0, 1, p.u]), g = S([[p.m, 'x'], [p.t, '']]), pq = p.m < 0 ? P.map(function (c) { return -c; }) : P;
    var D = P[1] * P[1] - 4 * P[0] * P[2], kl = p.t ? '(' + g + ')' : g, mal = p.u ? '(' + N + ')' : 'x';
    return {
      frage: 'Die ' + X + '-Koordinaten aller Schnittpunkte der Graphen von <i>f</i> und <i>g</i> bestimmen:', term: '<span class="nw">' + FX + ' = ' + H(br(String(p.k), N)) + '</span>, <span class="nw">' + GX + ' = ' + H(g) + '</span>', felder: [MENGE],
      tipp: 'Terme gleichsetzen, mit dem Nenner multiplizieren und die quadratische Gleichung lösen.',
      pruefe: function (w) { return GW.pruefMenge(w.a, wz(l), [[l.length && wz(l.map(function (q) { return q.neg(); })), 'Vorzeichen prüfen: Probe in der ursprünglichen Gleichung machen.']], 'Nach dem Multiplizieren alle Summanden der Klammer beachten.'); },
      loesung: l.length ? oder(l) : 'keine Schnittpunkte, <i>L</i> = { }',
      weg: [H(p.k + '') + ' = ' + H(kl + '*' + mal), 'Ordnen: ' + H(pol(pq)) + ' = 0', D < 0 ? 'Die Diskriminante ' + z(D) + ' ist negativ, es gibt keine Lösung.' : l.length === 1 ? 'Lösung ' + oder(l) + ' (nur ein gemeinsamer Punkt, Nenner dort nicht 0)' : 'Lösungen ' + oder(l) + ' (Nenner dort nicht 0)'],
      muster: { a: mText(l) }, sig: 'qk|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qk', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Klammer beim Multiplizieren mit dem Nenner vergessen', 'Nur eine Lösung der quadratischen Gleichung angegeben', 'Vorzeichen der Lösungen vertauscht'],
    nr: 351, titel: 'Schnittpunkte mit einer Geraden', jg: 11, lb: '2', thema: TH, make: qk,
    gen: function (r) {
      for (;;) {
        var u = r.int(-5, 5), m = r.pick([1, 1, 1, 2, -1, -1]), p;
        if (r.chance(0.12)) { p = { k: r.intNZ(-9, 9), u: u, m: m, t: r.int(-5, 5) }; var b = p.m * u + p.t; if (b * b - 4 * p.m * (p.t * u - p.k) >= 0) continue; }
        else { var x1 = r.int(-6, 6), x2 = r.chance(0.12) ? x1 : r.int(-6, 6); p = { k: -m * (u + x1) * (u + x2), u: u, m: m, t: -m * (x1 + x2) - m * u }; }
        if (!p.k || Math.abs(p.k) > 15 || Math.abs(p.t) > 9) continue;
        return qk(p);
      }
    } });

  /* ===== ql – Schnittpunkt zweier gebrochen-rationaler Graphen =====  p = { v: 'zwei', a, u, b, w }: a/(x+u) = b/(x+w) | { v: 'quad', a, b }: a/x² = b/x */
  function ql(p) {
    var qd2 = p.v === 'quad', x0 = qd2 ? Q(p.a, p.b) : Q(p.b * p.u - p.a * p.w, p.a - p.b), y0 = qd2 ? Q(p.b * p.b, p.a) : Q(p.a).div(x0.add(Q(p.u)));
    var n1 = qd2 ? 'x^2' : lin(-p.u), n2 = qd2 ? 'x' : lin(-p.w), felder = [{ id: 'x', art: 'zahl', vor: X + '-Koordinate' }, { id: 'y', art: 'zahl', vor: '<i>y</i>-Koordinate' }];
    function ma(a, l) { return l === 'x' ? (a === 1 ? '' : a === -1 ? '-' : a) + 'x' : (a === 1 ? '' : a === -1 ? '-' : a) + '(' + l + ')'; }
    return {
      frage: 'Den Schnittpunkt der Graphen von <i>f</i> und <i>g</i> bestimmen:', term: '<span class="nw">' + FX + ' = ' + H(br(String(p.a), n1)) + '</span>, <span class="nw">' + GX + ' = ' + H(br(String(p.b), n2)) + '</span>', felder: felder,
      tipp: 'Terme gleichsetzen und mit beiden Nennern multiplizieren. Danach die ' + X + '-Koordinate in einen der Terme einsetzen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { x: x0, y: y0 }, function (f, w, zn) {
          if (f.indexOf('x') < 0) return 'Die ' + X + '-Koordinate stimmt. Jetzt in ' + FX + ' oder ' + GX + ' einsetzen.';
          return zn.x.eq(x0.neg()) && !x0.isZero() ? 'Vorzeichen prüfen: ' + z(zn.x) + ' in beide Terme einsetzen.' : 'Beide Terme müssen für diese Zahl denselben Wert haben. Beim Multiplizieren mit dem Nenner Klammern setzen.';
        });
      },
      loesung: '(' + z(x0) + ' | ' + z(y0) + ')',
      weg: [qd2 ? 'Mit ' + H('x^2') + ' multiplizieren (' + X + ' ≠ 0): ' + z(p.a) + ' = ' + H(ma(p.b, 'x')) : H(ma(p.a, n2)) + ' = ' + H(ma(p.b, n1)), X + ' = ' + z(x0) + ' (Nenner dort nicht 0)', '<i>y</i> = <i>g</i>(' + z(x0) + ') = ' + z(y0)],
      muster: { x: x0.toString(), y: y0.toString() }, sig: 'ql|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ql', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Klammern beim Über-Kreuz-Multiplizieren vergessen', 'y-Koordinate nicht berechnet', 'Vorzeichen beim Sortieren'],
    nr: 352, titel: 'Schnittpunkt zweier gebrochen-rationaler Graphen', jg: 11, lb: '2', thema: TH, make: ql,
    gen: function (r) {
      for (;;) {
        if (r.chance(0.2)) { var b = r.intNZ(-4, 4), k = r.intNZ(-4, 4); return ql({ v: 'quad', a: b * k, b: b }); }
        var p = { v: 'zwei', a: r.intNZ(-6, 8), u: r.int(-5, 5), b: r.intNZ(-6, 8), w: r.int(-5, 5) };
        if (p.a === p.b || p.u === p.w || p.u && p.w && r.chance(0.3)) continue;
        var x0 = Q(p.b * p.u - p.a * p.w, p.a - p.b); if (!x0.isInt() || Math.abs(x0.val()) > 12) continue;
        var y0 = Q(p.a, x0.val() + p.u); if (y0.d > 4) continue;
        return ql(p);
      }
    } });

  /* ===== qm – Fehler finden =====  p = { v: 'nst'|'grenz'|'mul'|'seite', a, b, c, d } */
  var ARTEN = [{ w: 'nst', h: 'Nullstelle und Polstelle verwechselt' }, { w: 'grenz', h: 'Falsche Summanden für den Grenzwert verwendet' }, { w: 'mul', h: 'Klammer beim Multiplizieren vergessen' }, { w: 'seite', h: 'Vorzeichen des Nenners falsch bestimmt' }];
  function qmZ(p, f) {
    var a = p.a, b = p.b, c = p.c, d = p.d;
    if (p.v === 'nst') {
      var n = f ? b : a, q = f ? a : b;
      return { term: 'Nullstelle und Asymptote von ' + FX + ' = ' + H(br(lin(a), lin(b))) + ' bestimmen.', z: ['Der Zähler ist 0 für ' + X + ' = ' + z(a) + '.', 'Der Nenner ist 0 für ' + X + ' = ' + z(b) + '.', 'Also hat <i>f</i> die Nullstelle ' + z(n) + ' und die Polstelle ' + z(q) + '.', 'Die senkrechte Asymptote ist ' + X + ' = ' + z(q) + '.'] };
    }
    if (p.v === 'grenz') {
      var g = f ? Q(b, d) : Q(a, c), Z = [a, 0, b], N = [c, 0, d];
      return { term: 'Die waagrechte Asymptote zu ' + FX + ' = ' + H(br(pol(Z), pol(N))) + ' bestimmen.', z: ['Durch ' + H('x^2') + ' teilen: ' + FX + ' = ' + H(br(durch(Z, 2), durch(N, 2))), H(S([[Math.abs(b), '/x^2']])) + ' und ' + H(S([[Math.abs(d), '/x^2']])) + ' gehen für ' + X + ' → ±∞ gegen 0.', 'Also ' + FX + ' → ' + z(g) + ' für ' + X + ' → ±∞.', 'Die waagrechte Asymptote ist <i>y</i> = ' + z(g) + '.'] };
    }
    if (p.v === 'mul') {   // a/(x + b) = c
      var r = f ? b : b * c;
      return { term: 'Die Gleichung ' + H(br(String(a), pol([0, 1, b]))) + ' = ' + c + ' lösen.', z: ['Beide Seiten mit ' + H('(' + pol([0, 1, b]) + ')') + ' multiplizieren.', a + ' = ' + H(S([[c, 'x'], [r, '']])), H(c + 'x') + ' = ' + z(a - r), X + ' = ' + z(Q(a - r, c))] };
    }
    var neg = !f;   // a/(x − b), links von b
    return { term: 'Das Verhalten von ' + FX + ' = ' + H(br(String(a), lin(b))) + ' links von der Polstelle ' + z(b) + ' bestimmen.', z: ['Für ' + X + ' → ' + z(b) + ' geht der Nenner gegen 0.', 'Für ' + X + ' &lt; ' + z(b) + ' ist ' + H(lin(b)) + (neg ? ' negativ.' : ' positiv.'), 'Der Zähler ' + z(a) + ' ist ' + (a > 0 ? 'positiv.' : 'negativ.'), 'Also ' + FX + ' → ' + (neg === a > 0 ? MUNE : UNE) + ' links von der Polstelle.'] };
  }
  function qm(p) { var x = qmZ(p, 1); return GW.fehlerAufgabe({ term: x.term, schritte: x.z, k: { nst: 3, grenz: 3, mul: 2, seite: 2 }[p.v], art: p.v, arten: ARTEN, richtig: qmZ(p, 0).z, sig: 'qm|' + JSON.stringify(p), daten: p }); }
  GW.typ({ id: 'qm', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Nullstelle und Polstelle verwechselt', 'Grenzwert aus den Zahlen ohne x gebildet', '3(x + 2) = 3x + 2 gerechnet', 'x − 2 für x < 2 als positiv angesehen'],
    nr: 353, titel: 'Fehler finden: gebrochen-rationale Funktionen', jg: 11, lb: '2', thema: TH, make: qm,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['nst', 'grenz', 'mul', 'seite']), p = { v: v, a: r.intNZ(-7, 7), b: r.intNZ(-7, 7), c: r.int(2, 5), d: r.intNZ(-6, 6) };
        if (v === 'nst') { if (p.a === p.b) continue; return qm({ v: v, a: p.a, b: p.b }); }
        if (v === 'grenz') { if (p.a * p.d === p.b * p.c) continue; return qm(p); }
        if (v === 'mul') { p.a = r.int(2, 18); if (p.b * p.c === p.a || p.a === p.b) continue; return qm({ v: v, a: p.a, b: p.b, c: p.c }); }
        return qm({ v: v, a: p.a, b: p.b });
      }
    } });

  /* ===== qn – Entscheiden und begründen =====  p = { t, c, mix } */
  function qn(p) {
    var c = p.c, o = { sig: 'qn|' + p.t + '|' + c, daten: p }, F = function (t) { return '<span class="nw">' + FX + ' = ' + H(t) + '</span>'; };
    if (p.t === 'nie') {
      o.aussage = 'Der Graph einer gebrochen-rationalen Funktion schneidet seine waagrechte Asymptote nie.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + F(br((c - 1 > 1 ? c - 1 : '') + 'x', 'x^2+' + c)) + ' hat die Asymptote <i>y</i> = 0 und geht durch (0 | 0).';
      o.G = 'Der Graph nähert sich der Asymptote nur beliebig nahe an.'; o.S = 'Manche Graphen haben auch eine schräge Asymptote.'; o.warumS = 'Das stimmt, sagt aber nichts über Schnittpunkte mit der waagrechten Asymptote.';
    } else if (p.t === 'pol') {
      o.aussage = 'Jede Funktion mit ' + X + ' im Nenner hat mindestens eine Polstelle.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + F(br('1', 'x^2+' + c)) + '. Der Nenner ist für kein ' + X + ' gleich 0.';
      o.G = 'Der Nenner wird immer für irgendeine Zahl 0.'; o.S = 'Zum Beispiel hat ' + F(br('1', lin(c))) + ' genau eine Polstelle.'; o.warumS = 'Das Beispiel hat eine Polstelle, es widerlegt die Aussage also nicht.';
    } else if (p.t === 'vz') {
      o.aussage = 'Links und rechts von einer Polstelle haben die Funktionswerte immer verschiedene Vorzeichen.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + F(br('1', '(' + lin(c) + ')^2')) + ' ist auf beiden Seiten von ' + X + ' = ' + c + ' positiv.';
      o.G = 'Der Nenner wechselt beim Durchgang durch 0 immer sein Vorzeichen.'; o.S = 'An der Polstelle selbst gibt es keinen Funktionswert.'; o.warumS = 'Das stimmt, sagt aber nichts über die Vorzeichen daneben.';
    } else if (p.t === 'null') {
      o.aussage = 'Ein Bruchterm hat genau dann den Wert 0, wenn der Zähler 0 ist und der Nenner nicht.'; o.wahr = true;
      o.R = 'Eine Zahl geteilt durch eine Zahl ungleich 0 ergibt nur dann 0, wenn die erste Zahl 0 ist.';
      o.G = 'Auch wenn der Nenner 0 ist, wird der Bruch 0.'; o.S = 'Zum Beispiel hat ' + F(br(lin(c), 'x')) + ' die Nullstelle ' + c + '.'; o.warumS = 'Ein Beispiel beweist keine Aussage über alle Bruchterme.';
    } else if (p.t === 'grad') {
      o.aussage = 'Ist der Grad des Zählers kleiner als der Grad des Nenners, dann ist die ' + X + '-Achse waagrechte Asymptote.'; o.wahr = true;
      o.R = 'Teilt man Zähler und Nenner durch die höchste Potenz im Nenner, geht der Zähler gegen 0, der Nenner aber gegen eine Zahl ungleich 0.';
      o.G = 'Die Asymptote ist der Quotient der Zahlen vor den höchsten Potenzen.'; o.S = 'Für ' + F(br(c + 'x', 'x^2+1')) + ' stimmt es.'; o.warumS = 'Ein Beispiel beweist keine Aussage über alle Funktionen.';
    } else if (p.t === 'zwei') {
      o.aussage = 'Steht im Nenner ein Term mit ' + H('x^2') + ', dann hat der Graph genau zwei senkrechte Asymptoten.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + F(br('1', '(' + lin(-c) + ')^2')) + ' hat nur die senkrechte Asymptote ' + X + ' = ' + z(-c) + '.';
      o.G = 'Eine quadratische Gleichung hat immer zwei Lösungen.'; o.S = 'Zum Beispiel hat ' + F(br('1', 'x^2-' + c * c)) + ' zwei senkrechte Asymptoten.'; o.warumS = 'Dieses Beispiel passt zur Aussage und widerlegt sie nicht.';
    } else {
      o.aussage = 'Der Graph von ' + F(br(c + 'x+1', 'x')) + ' hat dieselbe waagrechte Asymptote wie der Graph von ' + '<span class="nw">' + GX + ' = ' + H(br(c + 'x^2+1', 'x^2')) + '</span>.'; o.wahr = true;
      o.R = 'Umgeformt ist ' + F(c + '+1/x') + ' und <span class="nw">' + GX + ' = ' + H(c + '+1/x^2') + '</span>. Beide gehen gegen ' + c + '.';
      o.G = 'Die Grade der Terme sind verschieden, also auch die Asymptoten.'; o.S = 'Beide Graphen haben die senkrechte Asymptote ' + X + ' = 0.'; o.warumS = 'Das stimmt, begründet aber nichts zur waagrechten Asymptote.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'qn', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['„Asymptoten werden nie geschnitten“', 'Jeder Nenner mit x hat eine Nullstelle', 'Ein passendes Beispiel als Beweis angesehen'],
    nr: 354, titel: 'Entscheiden und begründen: gebrochen-rationale Funktionen', jg: 11, lb: '2', thema: TH, make: qn,
    gen: function (r) { return qn({ t: r.pick(['nie', 'pol', 'vz', 'null', 'grad', 'zwei', 'glei']), c: r.int(2, 6), mix: r.int(0, 1e9) }); } });

  /* ===== qo – Umkehraufgabe =====  p = { v: 'pa'|'pn'|'pg', b (Pol), c (Asymptote), n (Nullstelle) } */
  function rational(e) {   // nur Grundrechenarten und ganze Hochzahlen
    if (e.k === 'fn' || e.k === 'e' || e.k === 'pi') return false;
    if (e.k === 'par' || e.k === 'neg') return rational(e.e);
    if (e.k === 'add' || e.k === 'mul') return e.it.every(function (i) { return rational(i.e); });
    if (e.k === 'pow') { var h = GW.fWert(e.p, 0.37); return !/"k":"v"/.test(JSON.stringify(e.p)) && h === Math.round(h) && rational(e.b); }
    return true;
  }
  function qo(p) {
    var gl = p.v === 'pg', pn = p.v === 'pn', cT = p.c ? (p.c > 0 ? '+' : '') + p.c : '', c1 = p.c === 1 ? '' : p.c === -1 ? '-' : p.c + (p.n ? '' : '*');
    var hyp = function (c) { return '1/(' + lin(p.b) + ')' + (c ? (c > 0 ? '+' : '') + c : ''); };
    var n2 = p.n + 1 === p.b ? p.n + 2 : p.n + 1, mu = gl ? '1/' + (p.b ? '(' + lin(p.b) + ')^2' : 'x^2') + cT : pn ? '(' + c1 + fak(p.n) + ')/(' + lin(p.b) + ')' : hyp(p.c);
    var st = gl ? hyp(p.c) : pn ? '(' + p.c + '*(' + lin(n2) + '))/(' + lin(p.b) + ')' : hyp(p.c + 1);
    var bed = [X + ' = ' + z(p.b) + ' ist Polstelle' + (gl ? ' ohne Vorzeichenwechsel' : ''), '<i>y</i> = ' + z(p.c) + ' ist waagrechte Asymptote'].concat(pn ? [X + ' = ' + z(p.n) + ' ist Nullstelle'] : []);
    return {
      frage: 'Den Term einer gebrochen-rationalen Funktion <i>f</i> mit diesen Eigenschaften angeben:', term: bed.map(function (b) { return '<span class="nw">' + b + '</span>'; }).join(',<br>'), satz: true, felder: [{ id: 'a', art: 'fterm', vor: FX + ' =', vars: ['x'] }],
      tipp: pn ? 'Nullstelle: passender Faktor im Zähler. Pol: passender Faktor im Nenner. Für die Asymptote den Zähler mit einer Zahl multiplizieren.' : 'Den Pol mit einem Bruch erzeugen, dessen Nenner für ' + X + ' = ' + z(p.b) + ' gleich 0 ist. Dann den Graphen nach oben oder unten verschieben.',
      pruefe: function (w) {
        var r = GW.leseF(w.a); if (r.fehler) return leerOder(r);
        if (!rational(r.ast)) return { ok: false, tipp: 'Gebrochen-rational heißt: Bruch aus zwei Termen mit Potenzen von ' + X + ', also ohne Wurzel, <i>e</i>, sin oder ' + X + ' in der Hochzahl.' };
        var f = function (x) { return GW.fWert(r.ast, x); }, li = f(p.b - 1e-4), re = f(p.b + 1e-4), l2 = f(p.b - 1e-6), r2 = f(p.b + 1e-6);
        var pol1 = Math.abs(l2) > 20 * Math.abs(li) && Math.abs(r2) > 20 * Math.abs(re) && Math.abs(l2) > 1e3 && Math.abs(r2) > 1e3;
        if (!pol1) { var g1 = f(-p.b - 1e-6), g2 = f(-p.b - 1e-4); return { ok: false, tipp: p.b && Math.abs(g1) > 20 * Math.abs(g2) && Math.abs(g1) > 1e3 ? 'Die Polstelle liegt bei ' + z(-p.b) + ' statt bei ' + z(p.b) + '. Für welche Zahl wird der Nenner 0?' : 'Bei ' + X + ' = ' + z(p.b) + ' ist keine Polstelle. Dort muss der Nenner 0 sein, der Zähler aber nicht.' }; }
        if (![1e6, -1e6, 3.1e7, -3.1e7].every(function (x) { return Math.abs(f(x) - p.c) < 1e-3; })) return { ok: false, tipp: 'Die Polstelle stimmt. Aber für große ' + X + ' nähert sich <i>f</i> nicht der Zahl ' + z(p.c) + '.' };
        if (gl && l2 > 0 !== r2 > 0) return { ok: false, tipp: 'Pol und Asymptote stimmen. Aber an der Polstelle wechselt das Vorzeichen. Wie muss der Nenner aussehen, damit er auf beiden Seiten positiv ist?' };
        if (pn && !(Math.abs(f(p.n)) < 1e-9)) return { ok: false, tipp: 'Pol und Asymptote stimmen. Aber <i>f</i>(' + z(p.n) + ') ist nicht 0.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(mu),
      weg: gl ? ['Nenner ' + H(p.b ? '(' + lin(p.b) + ')^2' : 'x^2') + ': auf beiden Seiten von ' + z(p.b) + ' positiv, also kein Vorzeichenwechsel', 'Der Bruch geht gegen 0, ' + (p.c ? 'mit dem Summanden ' + z(p.c) + ' ist <i>y</i> = ' + z(p.c) + ' Asymptote.' : 'also ist <i>y</i> = 0 schon Asymptote.')]
        : pn ? ['Nullstelle ' + z(p.n) + ': Faktor ' + H(fak(p.n)) + ' im Zähler; Pol ' + z(p.b) + ': Nenner ' + H(lin(p.b)), 'Zähler und Nenner haben Grad 1: Die Zahl vor ' + X + ' im Zähler muss ' + z(p.c) + ' sein.']
          : ['Nenner ' + H(lin(p.b)) + ': Pol bei ' + X + ' = ' + z(p.b), 'Der Bruch geht gegen 0, mit dem Summanden ' + z(p.c) + ' ist <i>y</i> = ' + z(p.c) + ' Asymptote.'],
      muster: { a: mu }, stoer: { a: st }, sig: 'qo|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'qo', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Pol mit falschem Vorzeichen im Nenner', 'Waagrechte Asymptote vergessen', 'Pol mit Vorzeichenwechsel statt ohne'],
    nr: 355, titel: 'Umkehraufgabe: Term mit Pol und Asymptote angeben', jg: 11, lb: '2', thema: TH, make: qo,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['pa', 'pn', 'pg']), b: r.int(-6, 6), c: r.int(-6, 6) };
        if (p.v !== 'pg' && !p.c) continue; if (p.v === 'pn') { p.n = r.int(-6, 6); if (p.n === p.b) continue; }
        return qo(p);
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
