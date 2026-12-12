/* Grundwissen-Trainer – Potenzen (Themen-Ausbau Paket 2).
   M7 LB 1.1: Werte von Termen mit Potenzen, auch mit ganzzahligen Exponenten (q1, qu)
   M7 LB 1.2: Produkte von Potenzen (gleiche Basis bzw. gleicher Exponent) und Potenzen von Potenzen mit natürlichen
              Exponenten zu einer Potenz zusammenfassen (q2, qf, qe)
   M8 LB 4:   Rechengesetze für Potenzen mit ganzzahligen Exponenten in einfachen Fällen (q3)
   Der Termparser erlaubt Exponenten 0–9 – Aufgaben mit Term-Eingabe bleiben darunter (auch die typischen Fehler).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−';

  function qpow(q, e) { return e >= 0 ? q.pow(e) : q.inv().pow(-e); }
  function ex(e) { return String(e).replace('-', M); }
  function sup(e) { return '<sup>' + ex(e) + '</sup>'; }
  function vH(v) { return /^[a-z]$/.test(v) ? '<i>' + v + '</i>' : String(v); }
  /* Potenz als HTML: Basis b (Variable, Zahl), Exponent e (Zahl oder Text wie „3+4“); e === 1 → nur die Basis */
  function pw(b, e) { return vH(b) + (e === 1 ? '' : '<sup>' + ex(e) + '</sup>'); }
  function pwText(b, e) { return (/^[a-z]$/.test(b) ? b : b) + (e === 1 ? '' : '^' + e); }

  /* Ist der Term genau EINE Potenz (Basis: Zahl, Variable oder Produkt daraus in Klammern)? */
  function einePotenz(ast) {
    var e = GW.ohnePar(ast);
    if (e.k !== 'pow' || e.p < 2) return false;
    var b = GW.ohnePar(e.b);
    if (b.k === 'n' || b.k === 'v') return true;
    if (b.k === 'mul') return b.it.every(function (x) { return !x.div && (x.e.k === 'n' || x.e.k === 'v'); });
    return false;
  }
  /* Polynom eines Monoms c · a^i · b^j (auch für Exponenten über 9) */
  function mono(c, m) { var o = {}, k = GW.key(m); o[k] = Q(c); return o; }
  function konst(n) { return P.konst(Q(n)); }

  /* ===== q1 – Potenzen berechnen (M7 LB 1.1, auch ganzzahlige Exponenten) =====
     p = { f: 'pos'|'neg'|'null'|'vz'|'bruch'|'bneg'|'summe', t: [{ z, n, e, neg, kl }], op: '+'|'-' } */
  function basisQ(t) { return Q(t.neg && t.kl ? -t.z : t.z, t.n); }
  function wertT(t) { var v = qpow(basisQ(t), t.e); return t.neg && !t.kl ? v.neg() : v; }
  function termH(t) {
    var B = t.n === 1 ? String(t.z) : GW.frac(t.z, t.n);
    if (t.n !== 1) return '(' + (t.neg ? M : '') + B + ')' + sup(t.e);
    if (t.neg && t.kl) return '(' + M + B + ')' + sup(t.e);
    return (t.neg ? M : '') + B + sup(t.e);
  }
  function q1(p) {
    var ts = p.t, plus = p.op !== '-', v = ts.length === 1 ? wertT(ts[0]) : (plus ? wertT(ts[0]).add(wertT(ts[1])) : wertT(ts[0]).sub(wertT(ts[1])));
    var term = ts.length === 1 ? termH(ts[0]) : termH(ts[0]) + (plus ? ' + ' : ' ' + M + ' ') + termH(ts[1]);
    var weg = [], t0 = ts[0];
    function einzeln(t) {
      var B = t.n === 1 ? String(t.z) : GW.frac(t.z, t.n), bq = basisQ(t), w = wertT(t);
      if (t.e === 1 && !t.neg) return termH(t) + ' = ' + GW.q(w);
      if (t.e === 0) return termH(t) + ' = ' + (t.neg && !t.kl ? M : '') + '1  (hoch 0 ergibt 1)';
      if (t.e < 0) return termH(t) + ' = ' + (t.neg && !t.kl ? M : '') + (t.n === 1 && !(t.neg && t.kl) ? GW.frac('1', B + sup(-t.e)) : '(' + GW.q(bq.inv()) + ')' + sup(-t.e)) + ' = ' + GW.q(w);
      if (t.neg && !t.kl) return termH(t) + ' = ' + M + '(' + Array(t.e + 1).join(B + ' · ').slice(0, -3) + ') = ' + GW.q(w);
      return termH(t) + ' = ' + Array(t.e + 1).join((t.n === 1 ? (t.neg ? '(' + M + B + ')' : B) : '(' + GW.q(bq) + ')') + ' · ').slice(0, -3) + ' = ' + GW.q(w);
    }
    ts.forEach(function (t) { weg.push(einzeln(t)); });
    if (ts.length === 2) weg.push(GW.q(wertT(ts[0])) + (plus ? ' + ' : ' ' + M + ' ') + GW.zk(wertT(ts[1])) + ' = ' + GW.q(v));
    var tipp = ts.some(function (t) { return t.e < 0; }) ? 'Negativer Exponent: Kehrwert bilden, z. B. 2' + sup(-3) + ' = 1/2' + sup(3) + ' = 1/8.'
      : ts.some(function (t) { return t.e === 0; }) ? 'Jede Zahl (außer 0) hoch 0 ergibt 1.' : 'Potenzieren heißt: die Basis so oft mit sich selbst multiplizieren, wie der Exponent angibt.';
    return {
      frage: 'Berechnen:', term: term, felder: [{ id: 'a', art: 'zahl', vor: '=' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, v); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (ts.length === 1) {
          var t = t0, b = basisQ(t), ab = Math.abs(t.e);
          if (t.e < 0) {
            if (u.eq(qpow(b, ab).neg()) || (t.neg && !t.kl && u.eq(qpow(b, ab)))) return { ok: false, tipp: 'Ein negativer Exponent macht die Zahl nicht negativ – er bedeutet Kehrwert: ' + (t.n === 1 ? t.z + sup(-ab) + ' = 1/' + t.z + sup(ab) : '(a/b)' + sup(-ab) + ' = (b/a)' + sup(ab)) + '.' };
            if (u.eq(qpow(b, ab))) return { ok: false, tipp: 'Fast: Bei negativem Exponenten noch den Kehrwert nehmen.' };
            if (u.eq(b.mul(Q(t.e))) || u.eq(b.mul(Q(-t.e)))) return { ok: false, tipp: 'Potenzieren ist nicht Basis mal Exponent. Erst Kehrwert, dann ' + ab + '-mal mit sich selbst multiplizieren.' };
            if (u.eq(v.neg())) return { ok: false, tipp: 'Das Vorzeichen stimmt nicht. ' + (t.neg && t.kl ? 'Eine negative Zahl hoch ' + ex(t.e) + ': Anzahl der Minuszeichen zählen.' : 'Der Kehrwert einer positiven Zahl ist positiv.') };
          } else if (t.e === 0) {
            if (u.isZero() || u.eq(b) || u.eq(b.abs())) return { ok: false, tipp: 'Jede Zahl (außer 0) hoch 0 ergibt 1' + (t.neg && !t.kl ? ' – das Minus davor bleibt stehen.' : '.') };
            if (u.eq(v.neg())) return { ok: false, tipp: t.neg && !t.kl ? 'Ohne Klammer gehört die 0 im Exponenten nur zur Zahl, das Minus davor bleibt: ' + M + '1.' : 'Mit Klammer wird die ganze Basis hoch 0 genommen: Ergebnis 1.' };
          } else {
            if (t.n !== 1 && (u.eq(Q(Math.pow(t.z, t.e), t.n)) || u.eq(Q(t.z, Math.pow(t.n, t.e))))) return { ok: false, tipp: 'Bei einem Bruch Zähler <b>und</b> Nenner potenzieren.' };
            if (u.eq(b.abs().mul(Q(t.e))) || u.eq(b.mul(Q(t.e)))) return { ok: false, tipp: 'Potenzieren ist nicht Basis mal Exponent: ' + (t.n === 1 ? t.z : 'a') + sup(t.e) + ' bedeutet ' + t.e + ' gleiche Faktoren.' };
            if (u.eq(v.neg())) return { ok: false, tipp: t.neg && t.kl ? 'Mit Klammer wird die negative Zahl potenziert: ' + (t.e % 2 ? 'ungerade' : 'gerade') + ' Anzahl Minuszeichen → Ergebnis ' + (t.e % 2 ? 'negativ' : 'positiv') + '.' : 'Ohne Klammer gehört der Exponent nur zur Zahl ' + t.z + ' – das Minus kommt danach: ' + M + t.z + sup(t.e) + ' = ' + M + '(' + t.z + sup(t.e) + ').' };
          }
        }
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + GW.q(v), weg: weg, muster: { a: GW.qText(v) }, sig: 'q1|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'q1', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Negativer Exponent als negatives Vorzeichen gedeutet (2⁻³ = −8)', 'Basis mal Exponent statt Potenz (3⁴ = 12)', '(−3)² und −3² verwechselt', 'a⁰ = 0 statt 1'],
    nr: 39, titel: 'Potenzen berechnen', jg: 7, lb: '1.1', thema: 'Potenzen', make: q1,
    gen: function (r) {
      var f = r.pick(['pos', 'neg', 'neg', 'neg', 'null', 'vz', 'vz', 'bruch', 'bneg', 'summe', 'summe']), p = { f: f };
      function negT() {
        var z = r.pick([2, 2, 3, 4, 5, 10]), e = -r.int(1, z === 2 ? 5 : z === 10 ? 4 : z === 3 ? 4 : 3);
        return { z: z, n: 1, e: e, neg: false, kl: false };
      }
      if (f === 'pos') { var z = r.pick([2, 3, 4, 5, 10]); p.t = [{ z: z, n: 1, e: r.int(2, z === 2 ? 6 : z === 3 ? 4 : 3), neg: false, kl: false }]; }
      else if (f === 'neg') p.t = [negT()];
      else if (f === 'null') { var c = r.int(0, 3); p.t = [c === 3 ? { z: 2 * r.int(1, 2) + 1, n: r.pick([2, 4, 8]), e: 0, neg: r.chance(0.5), kl: true } : { z: r.int(2, 12), n: 1, e: 0, neg: c > 0, kl: c === 1 }]; }
      else if (f === 'vz') { var b = r.int(2, 5); p.t = [{ z: b, n: 1, e: r.int(2, b === 2 ? 5 : b === 3 ? 4 : 3), neg: true, kl: r.chance(0.5) }]; if (r.chance(0.25)) p.t[0].e = -r.int(1, 3); }
      else if (f === 'bruch' || f === 'bneg') {
        var zz, nn; do { zz = r.int(1, 5); nn = r.int(2, 6); } while (zz === nn || GW.ggt(zz, nn) !== 1);
        var ee = r.int(2, 3); if (Math.pow(Math.max(zz, nn), ee) > 216) ee = 2;
        p.t = [{ z: zz, n: nn, e: f === 'bneg' ? -ee : ee, neg: f === 'bruch' && r.chance(0.25), kl: true }];
        if (f === 'bneg' && r.chance(0.3)) p.t[0].e = -1;
      } else {
        p.op = r.chance(0.6) ? '+' : '-';
        var klein = function () { var z = r.pick([2, 2, 3, 4, 5]); return { z: z, n: 1, e: -r.int(1, z === 2 ? 3 : z === 3 ? 2 : 1), neg: false, kl: false }; };
        var a = r.chance(0.5) ? klein() : { z: r.int(2, 4), n: 1, e: r.int(0, 3), neg: false, kl: false };
        var b2 = r.chance(0.7) ? klein() : { z: r.int(2, 5), n: 1, e: r.int(0, 2), neg: false, kl: false };
        if (a.z === b2.z && a.e === b2.e) b2.e = b2.e < 0 ? b2.e + (b2.e < -1 ? 1 : -1) : b2.e + 1;
        p.t = [a, b2];
      }
      return q1(p);
    } });

  /* ===== q2 – Potenzgesetze: zu einer Potenz zusammenfassen (M7 LB 1.2, natürliche Exponenten) =====
     p = { f: 'A' (b^m·b^n) | 'D' (b^m·b^n·b^k) | 'B' ((b^m)^n) | 'C' (u^n·v^n), b, m, n, k, u, v } */
  function q2(p) {
    var f = p.f, zahl = !/^[a-z]$/.test(String(p.b || p.u)), vars = f === 'C' && !zahl ? [p.u, p.v] : [zahl ? 'x' : p.b];
    var term, muster, weg, fallen = [], S;
    if (f === 'A' || f === 'D') {
      var ex3 = f === 'D' ? [p.m, p.n, p.k] : [p.m, p.n];
      S = ex3.reduce(function (a, c) { return a + c; }, 0);
      term = ex3.map(function (e) { return pw(p.b, e); }).join(' · ');
      muster = pwText(p.b, S);
      weg = [term + ' = ' + vH(p.b) + '<sup>' + ex3.join(' + ') + '</sup>', '= ' + pw(p.b, S)];
      var prod = ex3.reduce(function (a, c) { return a * c; }, 1);
      var tMal = 'Bei gleicher Basis werden die Exponenten <b>addiert</b>, nicht multipliziert.';
      if (zahl && ex3.indexOf(1) >= 0) fallen.push([konst(Math.pow(p.b, S - 1)), String(p.b) + ' allein bedeutet ' + p.b + sup(1) + ' – diese 1 mitzählen.']);
      if (zahl) {
        fallen.push([konst(Math.pow(p.b, prod)), tMal]);
        fallen.push([konst(Math.pow(p.b * p.b, S)), 'Die Basis bleibt gleich – nur die Exponenten werden addiert.']);
        if (f === 'A') fallen.push([konst(Math.pow(p.b * p.b, prod)), 'Die Basis bleibt gleich, die Exponenten werden addiert.']);
      } else {
        var m1 = {}; m1[p.b] = S - 1; if (ex3.indexOf(1) >= 0) fallen.push([mono(1, m1), pw(p.b, 1) + ' allein bedeutet ' + vH(p.b) + sup(1) + ' – diese 1 mitzählen.']);
        var mm = {}; mm[p.b] = prod; fallen.push([mono(1, mm), tMal]);
        var mN = {}; mN[p.b] = S; fallen.push([mono(ex3.length, mN), 'Das ist ein Produkt, keine Summe: Es kommt kein Faktor ' + ex3.length + ' dazu.']);
      }
    } else if (f === 'B') {
      S = p.m * p.n;
      term = '(' + pw(p.b, p.m) + ')' + sup(p.n);
      muster = pwText(p.b, S);
      weg = [term + ' = ' + vH(p.b) + '<sup>' + p.m + ' · ' + p.n + '</sup>', '= ' + pw(p.b, S)];
      var tPl = 'Potenz einer Potenz: Die Exponenten werden <b>multipliziert</b>, nicht addiert – (' + pw(p.b, p.m) + ')' + sup(p.n) + ' hat ' + p.n + ' gleiche Faktoren ' + pw(p.b, p.m) + '.';
      if (zahl) fallen.push([konst(Math.pow(p.b, p.m + p.n)), tPl]); else { var mb = {}; mb[p.b] = p.m + p.n; fallen.push([mono(1, mb), tPl]); }
      if (zahl) fallen.push([konst(Math.pow(p.b, Math.pow(p.m, p.n))), 'Der Exponent ist ' + p.m + ' · ' + p.n + ', nicht ' + p.m + sup(p.n) + '.']);
    } else {
      S = p.n;
      term = pw(p.u, p.n) + ' · ' + pw(p.v, p.n);
      var basis = zahl ? String(p.u * p.v) : vH(p.u) + vH(p.v);
      muster = zahl ? (p.u * p.v) + '^' + p.n : '(' + p.u + p.v + ')^' + p.n;
      weg = [term + ' = (' + vH(p.u) + ' · ' + vH(p.v) + ')' + sup(p.n), '= ' + (zahl ? basis : '(' + basis + ')') + sup(p.n)];
      var tE = 'Bei gleichem Exponenten werden die Basen multipliziert – der Exponent ' + p.n + ' bleibt.';
      if (zahl) {
        fallen.push([konst(Math.pow(p.u + p.v, p.n)), 'Die Basen werden multipliziert, nicht addiert: ' + p.u + ' · ' + p.v + ' = ' + p.u * p.v + '.']);
        fallen.push([konst(Math.pow(p.u * p.v, 2 * p.n)), tE]);
      } else { var mc = {}; mc[p.u] = 2 * p.n; mc[p.v] = 2 * p.n; fallen.push([mono(1, mc), tE]); }
    }
    var soll = GW.termP(muster, vars);
    var tipp = f === 'B' ? 'Potenz einer Potenz: Exponenten multiplizieren.' : f === 'C' ? 'Gleicher Exponent: Basen multiplizieren, Exponent beibehalten.' : 'Gleiche Basis: Exponenten addieren, Basis beibehalten.';
    return {
      frage: 'Als <b>eine</b> Potenz schreiben:', term: term, felder: [{ id: 'a', art: 'term', vor: '=', vars: vars }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseTerm(w.a, vars); if (r.ungueltig) return r;
        if (P.eq(r.p, soll)) return einePotenz(r.ast) ? { ok: true } : { ok: false, tipp: 'Der Wert stimmt – aber als <b>eine</b> Potenz schreiben, z. B. ' + (f === 'C' ? (zahl ? '6' + sup(3) : '(<i>ab</i>)' + sup(3)) : (zahl ? '2' + sup(7) : '<i>a</i>' + sup(7))) + '.' };
        for (var i = 0; i < fallen.length; i++) if (P.eq(r.p, fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + weg[weg.length - 1].replace(/^= /, ''), weg: weg, muster: { a: muster }, sig: 'q2|' + JSON.stringify(p), daten: { p: p, S: S, muster: muster }
    };
  }
  GW.typ({ id: 'q2', op: 'zusammenfassen', afb: 'I', k: ['K5'], fehler: ['Bei gleicher Basis Exponenten multipliziert statt addiert', 'Bei Potenz einer Potenz Exponenten addiert statt multipliziert', 'Basen mit multipliziert (2³ · 2⁴ = 4⁷)', 'a allein nicht als a¹ gezählt'],
    nr: 40, titel: 'Potenzgesetze anwenden', jg: 7, lb: '1.2', thema: 'Potenzen', make: q2,
    gen: function (r) {
      var f = r.pick(['A', 'A', 'D', 'B', 'B', 'C', 'C']), p = { f: f }, lit = r.chance(0.65), b = lit ? r.pick(['a', 'x']) : r.pick([2, 3, 10]);
      for (;;) {
        if (f === 'A') { p.b = b; p.m = r.int(1, 5); p.n = r.int(2, 5); if (p.m + p.n > 9 || p.m * p.n > 9 || p.m * p.n === p.m + p.n) continue; if (!lit && p.b === 10 && p.m + p.n > 7) continue; }
        else if (f === 'D') { p.b = b; p.m = r.int(1, 4); p.n = r.int(1, 4); p.k = r.int(1, 3); if (p.m + p.n + p.k > 9 || p.m * p.n * p.k > 9 || (p.m === 1 && p.n === 1)) continue; if (!lit && p.b === 10 && p.m + p.n + p.k > 7) continue; }
        else if (f === 'B') { p.b = b; p.m = r.int(2, 4); p.n = r.int(2, 4); if (p.m * p.n > 9 || p.m + p.n === p.m * p.n) continue; if (!lit && p.b !== 2 && p.m * p.n > 6) continue; }
        else {
          if (lit) { p.u = 'a'; p.v = 'b'; p.n = r.int(2, 4); }
          else { var pr = r.pick([[2, 5], [2, 3], [4, 5], [3, 5], [2, 4]]); p.u = pr[0]; p.v = pr[1]; p.n = r.int(2, p.u * p.v >= 20 ? 3 : 4); }
        }
        return q2(p);
      }
    } });

  /* ===== q3 – Rechengesetze für ganzzahlige Exponenten (M8 LB 4): Exponent angeben =====
     p = { f: 'mul'|'div'|'pot'|'kehr', b: 'x'|2|10, m, n } */
  function q3(p) {
    var b = p.b, B = vH(b), lit = b === 'x', term, soll, weg, tipp;
    if (p.f === 'mul') { term = pw(b, p.m) + ' · ' + pw(b, p.n); soll = p.m + p.n; weg = [term + ' = ' + B + '<sup>' + ex(p.m) + ' + ' + (p.n < 0 ? '(' + ex(p.n) + ')' : p.n) + '</sup>', '= ' + pw(b, soll)]; tipp = 'Gleiche Basis multiplizieren: Exponenten addieren (mit Vorzeichen).'; }
    else if (p.f === 'div') { term = GW.frac(pw(b, p.m), pw(b, p.n)); soll = p.m - p.n; weg = [term + ' = ' + B + '<sup>' + ex(p.m) + ' ' + M + ' ' + (p.n < 0 ? '(' + ex(p.n) + ')' : p.n) + '</sup>', '= ' + pw(b, soll)]; tipp = 'Gleiche Basis dividieren: Exponent im Zähler minus Exponent im Nenner.'; }
    else if (p.f === 'pot') { term = '(' + pw(b, p.m) + ')' + sup(p.n); soll = p.m * p.n; weg = [term + ' = ' + B + '<sup>' + ex(p.m) + ' · ' + (p.n < 0 ? '(' + ex(p.n) + ')' : p.n) + '</sup>', '= ' + pw(b, soll)]; tipp = 'Potenz einer Potenz: Exponenten multiplizieren (Vorzeichenregel beachten).'; }
    else { term = GW.frac('1', pw(b, p.n)); soll = -p.n; weg = [term + ' = ' + pw(b, -p.n) + '  (Kehrwert: Vorzeichen des Exponenten wechselt)']; tipp = 'Kehrwert einer Potenz: ' + GW.frac('1', B + '<sup><i>n</i></sup>') + ' = ' + B + '<sup>' + M + '<i>n</i></sup>.'; }
    return {
      frage: 'Als <b>eine</b> Potenz schreiben und den Exponenten angeben' + (lit ? ' (<i>x</i> ≠ 0)' : '') + ':', term: term,
      felder: [{ id: 'a', art: 'zahl', vor: '= ' + B + ' hoch' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (!u.isInt()) return { ok: false, tipp: 'Der Exponent ist hier eine ganze Zahl.' };
        u = u.n;
        if (p.f === 'mul') {
          if (u === p.m * p.n) return { ok: false, tipp: 'Beim Multiplizieren gleicher Basen werden die Exponenten addiert, nicht multipliziert.' };
          if (u === Math.abs(p.m) + Math.abs(p.n) || u === -soll || u === p.m - p.n) return { ok: false, tipp: 'Exponenten mit Vorzeichen addieren: ' + ex(p.m) + ' + ' + (p.n < 0 ? '(' + ex(p.n) + ')' : p.n) + '.' };
        } else if (p.f === 'div') {
          if (u === p.m + p.n) return { ok: false, tipp: 'Beim Dividieren werden die Exponenten subtrahiert, nicht addiert.' };
          if (u === p.n - p.m) return { ok: false, tipp: 'Reihenfolge: Exponent im <b>Zähler</b> minus Exponent im <b>Nenner</b>.' };
          if (u === p.m - Math.abs(p.n) || u === Math.abs(p.m) - Math.abs(p.n)) return { ok: false, tipp: 'Vorzeichen beachten: ' + ex(p.m) + ' ' + M + ' (' + ex(p.n) + ').' };
        } else if (p.f === 'pot') {
          if (u === p.m + p.n) return { ok: false, tipp: 'Potenz einer Potenz: Exponenten multiplizieren, nicht addieren.' };
          if (u === -soll) return { ok: false, tipp: 'Vorzeichenregel beim Multiplizieren der Exponenten beachten.' };
        } else if (u === p.n) return { ok: false, tipp: 'Beim Kehrwert wechselt das Vorzeichen des Exponenten: ' + GW.frac('1', B + '<sup><i>n</i></sup>') + ' = ' + B + '<sup>' + M + '<i>n</i></sup>.' };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + pw(b, soll), weg: weg, muster: { a: String(soll) }, sig: 'q3|' + JSON.stringify(p), daten: { p: p, soll: soll }
    };
  }
  GW.typ({ id: 'q3', op: 'anwenden', afb: 'I', k: ['K5'], fehler: ['Exponenten ohne Vorzeichen addiert', 'Beim Dividieren Exponenten addiert oder Nenner minus Zähler gerechnet', 'Beim Kehrwert das Vorzeichen des Exponenten nicht gewechselt'],
    nr: 41, titel: 'Potenzgesetze mit ganzzahligen Exponenten', jg: 8, lb: '4', thema: 'Potenzen', make: q3,
    gen: function (r) {
      var f = r.pick(['mul', 'mul', 'div', 'div', 'pot', 'kehr']), b = r.chance(0.7) ? 'x' : r.pick([2, 10]), p = { f: f, b: b };
      for (;;) {
        if (f === 'mul') { p.m = r.intNZ(-7, 7); p.n = r.intNZ(-7, 7); if ((p.m > 0 && p.n > 0) || p.m + p.n === 0 || p.m * p.n === p.m + p.n) continue; }
        else if (f === 'div') { p.m = r.intNZ(-6, 8); p.n = r.intNZ(-6, 8); if (p.m === p.n || (p.m > p.n && p.n > 0) || p.m + p.n === p.m - p.n) continue; }
        else if (f === 'pot') { p.m = r.intNZ(-4, 4); p.n = r.intNZ(-4, 4); if (Math.abs(p.m) === 1 && Math.abs(p.n) === 1 || (p.m > 0 && p.n > 0) || Math.abs(p.m * p.n) > 12 || p.m + p.n === p.m * p.n || p.m === 1 || p.n === 1) continue; }
        else { p.n = r.chance(0.7) ? r.int(2, 6) : -r.int(2, 5); }
        return q3(p);
      }
    } });

  /* ===== qf – Fehler finden: Potenzgesetze (M7 LB 1.2) ===== */
  var ARTEN_Q = [{ w: 'koef', h: 'Zahlfaktor in der Klammer nicht mitpotenziert' }, { w: 'pp', h: 'Bei der Potenz einer Potenz die Exponenten addiert' },
    { w: 'pm', h: 'Beim Multiplizieren die Exponenten multipliziert' }, { w: 'eins', h: 'Variable ohne Exponent nicht als Exponent 1 gezählt' }];
  function qf(p) {
    var v = p.v, V = vH(v), ok, bad, k, term;
    if (p.form === 1) {   // (c·v^m)^n · v^j
      var C = Math.pow(p.c, p.n), mn = p.m * p.n;
      term = '(' + p.c + pw(v, p.m) + ')' + sup(p.n) + ' · ' + pw(v, p.j);
      ok = [p.c + sup(p.n) + ' · (' + pw(v, p.m) + ')' + sup(p.n) + ' · ' + pw(v, p.j), C + ' · ' + pw(v, mn) + ' · ' + pw(v, p.j), C + pw(v, mn + p.j)];
      if (p.err === 'koef') { bad = [p.c + ' · (' + pw(v, p.m) + ')' + sup(p.n) + ' · ' + pw(v, p.j), p.c + ' · ' + pw(v, mn) + ' · ' + pw(v, p.j), p.c + pw(v, mn + p.j)]; k = 1; }
      else if (p.err === 'pp') { bad = [ok[0], C + ' · ' + pw(v, p.m + p.n) + ' · ' + pw(v, p.j), C + pw(v, p.m + p.n + p.j)]; k = 2; }
      else { bad = [ok[0], ok[1], C + pw(v, mn * p.j)]; k = 3; }
    } else {   // v^m · (v^n)^k · v
      var nk = p.n * p.k;
      term = pw(v, p.m) + ' · (' + pw(v, p.n) + ')' + sup(p.k) + ' · ' + V;
      ok = [pw(v, p.m) + ' · ' + pw(v, nk) + ' · ' + V, pw(v, p.m + nk + 1)];
      if (p.err === 'pp') { bad = [pw(v, p.m) + ' · ' + pw(v, p.n + p.k) + ' · ' + V, pw(v, p.m + p.n + p.k + 1)]; k = 1; }
      else if (p.err === 'eins') { bad = [ok[0], pw(v, p.m + nk)]; k = 2; }
      else { bad = [ok[0], pw(v, p.m * nk)]; k = 2; }
    }
    var zeile = function (t, i) { return (i ? '= ' : term + ' = ') + t; };
    return GW.fehlerAufgabe({ term: term, schritte: bad.map(zeile), k: k, art: p.err, arten: ARTEN_Q, richtig: ok.map(zeile),
      sig: 'qf|' + JSON.stringify(p), daten: { p: p, k: k, n: bad.length } });
  }
  GW.typ({ id: 'qf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Potenz eines Produkts: Zahlfaktor nicht mitpotenziert', 'Exponenten addiert und multipliziert verwechselt', 'x ohne Exponent als x⁰ gezählt'],
    nr: 42, titel: 'Fehler finden: Potenzgesetze', jg: 7, lb: '1.2', thema: 'Potenzen', make: qf,
    gen: function (r) {
      var v = r.pick(['a', 'x']);
      for (;;) {
        if (r.chance(0.55)) {
          var p = { form: 1, v: v, c: r.pick([2, 3]), m: r.int(2, 4), n: r.int(2, 3), j: r.int(1, 5) };
          if (Math.pow(p.c, p.n) > 27 || p.m + p.n === p.m * p.n || p.m * p.n * p.j === p.m * p.n + p.j) continue;
          p.err = r.pick(['koef', 'pp', 'pm']);
          return qf(p);
        }
        var q = { form: 2, v: v, m: r.int(2, 5), n: r.int(2, 3), k: r.int(2, 3) };
        if (q.n + q.k === q.n * q.k || q.m * q.n * q.k === q.m + q.n * q.k + 1 || q.m * q.n * q.k === q.m + q.n * q.k) continue;
        q.err = r.pick(['pp', 'eins', 'pm']);
        return qf(q);
      }
    } });

  /* ===== qe – Entscheiden und begründen: Potenzen (M7 LB 1.1/1.2) ===== */
  function qe(p) {
    var o = { sig: 'qe|' + JSON.stringify(p), daten: p }, a = vH('a'), b = p.b, e = p.e;
    if (p.t === 'summe') {
      o.aussage = pw('a', e) + ' + ' + pw('a', e) + ' = ' + (p.wahr ? '2' + pw('a', e) : pw('a', 2 * e)) + '.';
      o.wahr = p.wahr;
      o.R = pw('a', e) + ' + ' + pw('a', e) + ' = 2 · ' + pw('a', e) + ' – das ist eine Summe gleicher Summanden. Die Potenzgesetze gelten für Produkte, nicht für Summen.';
      o.G = p.wahr ? 'Gleiche Basis: Exponenten addieren, also ' + pw('a', 2 * e) + '.' : 'Gleiche Basis: Exponenten addieren, also ' + pw('a', e) + ' + ' + pw('a', e) + ' = ' + pw('a', 2 * e) + '.';
      o.S = p.wahr ? 'Auf beiden Seiten kommt ' + pw('a', e) + ' vor.' : 'Potenzen darf man nie zusammenfassen.';
      o.warumS = p.wahr ? 'Das allein zeigt nicht, dass beide Seiten gleich sind. Entscheidend: zwei gleiche Summanden ergeben das Doppelte.' : 'Doch – Produkte mit gleicher Basis schon (' + pw('a', e) + ' · ' + pw('a', e) + ' = ' + pw('a', 2 * e) + '). Hier steht aber eine Summe.';
    } else if (p.t === 'vz') {
      var w1 = Math.pow(-b, e), w2 = -Math.pow(b, e);
      o.aussage = '(' + M + b + ')' + sup(e) + ' = ' + M + b + sup(e) + '.';
      o.wahr = w1 === w2;
      o.R = '(' + M + b + ')' + sup(e) + ' = ' + ex(w1) + ' und ' + M + b + sup(e) + ' = ' + M + '(' + b + sup(e) + ') = ' + ex(w2) + '.';
      o.G = o.wahr ? 'Mit Klammer wird ' + M + b + ' potenziert, ohne Klammer nur ' + b + ' – das ergibt immer verschiedene Werte.' : 'In beiden Fällen wird ' + M + b + ' mit sich selbst multipliziert, die Klammer ändert nichts.';
      o.S = o.wahr ? 'Beide Seiten enthalten die Zahl ' + b + ' und den Exponenten ' + e + '.' : 'Negative Zahlen darf man nicht potenzieren.';
      o.warumS = o.wahr ? 'Gleiche Zeichen reichen nicht – (' + M + b + ')' + sup(2) + ' und ' + M + b + sup(2) + ' sind verschieden. Hier ist der Exponent ungerade, deshalb kommt dasselbe heraus.' : 'Doch, darf man, z. B. (' + M + '2)' + sup(2) + ' = 4. Es kommt darauf an, ob die Klammer da ist.';
    } else if (p.t === 'negexp') {
      var neg = p.neg, B = neg ? '(' + M + b + ')' : String(b), w = Math.pow(neg ? -b : b, e);
      o.aussage = B + sup(-e) + ' ist eine negative Zahl.';
      o.wahr = w < 0;
      o.R = B + sup(-e) + ' = ' + GW.frac('1', B + sup(e)) + ' = ' + GW.frac('1', ex(w)) + (w < 0 ? ' < 0' : ' > 0') + '.';
      o.G = o.wahr ? 'Ein negativer Exponent bedeutet Kehrwert – der Kehrwert ist immer positiv.' : 'Der Exponent ist negativ, also ist auch der Wert negativ.';
      o.S = o.wahr ? 'Der Exponent ist negativ.' : B + sup(-e) + ' ist kleiner als 1.';
      o.warumS = o.wahr ? 'Das Vorzeichen des Exponenten sagt nichts über das Vorzeichen des Werts – entscheidend ist die negative Basis und der ungerade Exponent.' : 'Das stimmt, sagt aber nichts über das Vorzeichen: Auch ' + GW.frac('1', ex(w)) + ' ist kleiner als 1 und trotzdem positiv.';
    } else if (p.t === 'basis') {
      o.aussage = b + sup(p.m) + ' · ' + b + sup(p.n) + ' = ' + (b * b) + sup(p.m + p.n) + '.';
      o.wahr = false;
      o.R = b + sup(p.m) + ' · ' + b + sup(p.n) + ' = ' + b + sup(p.m + p.n) + ' – die Basis bleibt ' + b + ', nur die Exponenten werden addiert.';
      o.G = 'Basen multiplizieren und Exponenten addieren: ' + b + ' · ' + b + ' = ' + b * b + ' und ' + p.m + ' + ' + p.n + ' = ' + (p.m + p.n) + '.';
      o.S = 'Bei Potenzen darf man nie die Basen multiplizieren.';
      o.warumS = 'Doch – bei gleichem Exponenten, z. B. 2' + sup(3) + ' · 5' + sup(3) + ' = 10' + sup(3) + '. Hier sind die Exponenten aber verschieden.';
    } else if (p.t === 'gleichexp') {
      o.aussage = p.u + sup(e) + ' · ' + p.v + sup(e) + ' = ' + (p.u * p.v) + sup(e) + '.';
      o.wahr = true;
      o.R = p.u + sup(e) + ' · ' + p.v + sup(e) + ' = (' + p.u + ' · ' + p.v + ')' + sup(e) + ' = ' + (p.u * p.v) + sup(e) + ' – bei gleichem Exponenten werden die Basen multipliziert.';
      o.G = 'Zusammenfassen geht nur bei gleicher Basis – hier sind die Basen verschieden.';
      o.S = 'Auf beiden Seiten steht der Exponent ' + e + '.';
      o.warumS = 'Das allein reicht nicht: ' + p.u + sup(e) + ' · ' + (p.v + 1) + sup(e) + ' ist nicht ' + (p.u * p.v) + sup(e) + '. Entscheidend ist, dass ' + p.u + ' · ' + p.v + ' = ' + p.u * p.v + '.';
    } else {   // potpot
      o.aussage = '(' + pw('a', p.m) + ')' + sup(p.n) + ' = ' + pw('a', p.wahr ? p.m * p.n : p.m + p.n) + '.';
      o.wahr = p.wahr;
      o.R = '(' + pw('a', p.m) + ')' + sup(p.n) + ' = ' + Array(p.n + 1).join(pw('a', p.m) + ' · ').slice(0, -3) + ' = ' + pw('a', p.m * p.n) + '.';
      o.G = 'Exponenten addieren: ' + p.m + ' + ' + p.n + ' = ' + (p.m + p.n) + '.';
      o.S = p.wahr ? 'Der Exponent ' + p.m * p.n + ' ist größer als ' + p.m + ' und ' + p.n + '.' : 'Bei Potenzen darf man keine Klammern weglassen.';
      o.warumS = p.wahr ? 'Das gilt auch für ' + (p.m * p.n + 1) + ' – es zeigt nicht, dass genau ' + p.m * p.n + ' herauskommt.' : 'Man darf die Klammer auflösen – aber richtig: Die Exponenten werden multipliziert.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'qe', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Potenzgesetze auf Summen angewandt (a³ + a³ = a⁶)', '(−2)⁴ und −2⁴ gleichgesetzt', 'Negativen Exponenten als negativen Wert gedeutet', 'Bei gleicher Basis auch die Basen multipliziert'],
    nr: 43, titel: 'Entscheiden und begründen: Potenzen', jg: 7, lb: '1.2', thema: 'Potenzen', make: qe,
    gen: function (r) {
      var t = r.pick(['summe', 'summe', 'vz', 'vz', 'negexp', 'basis', 'gleichexp', 'potpot', 'potpot']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'summe') { p.e = r.int(2, 4); p.wahr = r.chance(0.35); }
      else if (t === 'vz') { p.b = r.int(2, 5); p.e = r.int(2, p.b === 2 ? 5 : 3); }
      else if (t === 'negexp') { p.b = r.int(2, 5); p.e = r.int(1, p.b === 2 ? 4 : 2); p.neg = r.chance(0.4); if (p.neg && p.e % 2 === 0 && r.chance(0.5)) p.e = p.e === 4 ? 3 : 1; }
      else if (t === 'basis') { p.b = r.pick([2, 3]); p.m = r.int(2, 4); p.n = r.int(2, 4); }
      else if (t === 'gleichexp') { var pr = r.pick([[2, 5], [2, 3], [4, 5], [3, 5], [2, 7]]); p.u = pr[0]; p.v = pr[1]; p.e = r.int(2, 4); }
      else { do { p.m = r.int(2, 4); p.n = r.int(2, 4); } while (p.m + p.n === p.m * p.n); p.wahr = r.chance(0.4); }
      return qe(p);
    } });

  /* ===== qu – Umkehraufgabe: Potenz mit negativem Exponenten in einem Bereich (M7 LB 1.1) ===== */
  var BER = [[[1, 5], [1, 2]], [[1, 10], [1, 5]], [[1, 20], [1, 10]], [[1, 100], [1, 20]], [[1, 1000], [1, 100]], [[1, 10000], [1, 1000]]];
  var MUSTER_U = [[[2, 2], [3, 1], [4, 1]], [[6, 1], [7, 1], [8, 1], [9, 1]], [[2, 4], [4, 2], [12, 1], [15, 1]], [[3, 3], [5, 2], [2, 5], [6, 2]], [[2, 7], [5, 3], [3, 5], [2, 8]], [[2, 10], [3, 7], [6, 4], [4, 5]]];
  function dez(q) { return GW.zahl(q); }
  function qu(p) {
    var lo = Q(BER[p.i][0][0], BER[p.i][0][1]), hi = Q(BER[p.i][1][0], BER[p.i][1][1]), mu = MUSTER_U[p.i][p.j];
    var frage = 'Eine Potenz <i>b</i><sup><i>n</i></sup> angeben – mit einer natürlichen Zahl <i>b</i> ≥ 2 als Basis und einem <b>negativen</b> Exponenten <i>n</i> –, deren Wert zwischen ' + dez(lo) + ' und ' + dez(hi) + ' liegt:';
    return {
      frage: frage, term: '', felder: [{ id: 'b', art: 'zahl', vor: 'Basis <i>b</i> =' }, { id: 'n', art: 'zahl', vor: 'Exponent <i>n</i> =' }],
      tipp: 'Ein negativer Exponent ergibt einen Kehrwert: <i>b</i><sup>' + M + 'k</sup> = 1/<i>b</i><sup>k</sup>. Je größer <i>b</i><sup>k</sup>, desto kleiner der Wert.',
      pruefe: function (w) {
        var rb = GW.pruefZahl(w.b, Q(mu[0])), rn = GW.pruefZahl(w.n, Q(-mu[1]));
        if (rb.ungueltig || rn.ungueltig) return rb.ungueltig ? (rn.ungueltig && rb.leer && rn.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : rb) : rn;
        var bq = rb.z.q, nq = rn.z.q;
        if (!bq.isInt() || bq.n < 2) return { ok: false, falsch: ['b'], tipp: 'Die Basis soll eine natürliche Zahl ab 2 sein.' };
        if (!nq.isInt()) return { ok: false, falsch: ['n'], tipp: 'Der Exponent soll eine ganze Zahl sein.' };
        if (nq.n >= 0) return { ok: false, falsch: ['n'], tipp: 'Der Exponent soll <b>negativ</b> sein, z. B. ' + M + '2.' };
        var k = -nq.n, gross = Math.pow(bq.n, k);
        if (!isFinite(gross) || gross > 1e12) return { ok: false, tipp: 'Viel zu klein: ' + bq.n + sup(-k) + ' liegt weit unter ' + dez(lo) + '. Basis oder Betrag des Exponenten kleiner wählen.' };
        var wq = Q(1, gross), wt = bq.n + sup(-k) + ' = 1/' + gross;
        if (wq.cmp(lo) === 0 || wq.cmp(hi) === 0) return { ok: false, tipp: wt + ' liegt genau auf der Grenze – gesucht ist ein Wert <b>zwischen</b> ' + dez(lo) + ' und ' + dez(hi) + '.' };
        if (wq.cmp(hi) > 0) return { ok: false, tipp: wt + ' ist zu groß. Basis größer oder Exponenten kleiner (z. B. ' + M + (k + 1) + ') wählen.' };
        if (wq.cmp(lo) < 0) return { ok: false, tipp: wt + ' ist zu klein. Basis kleiner oder Exponenten näher an 0 wählen.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + mu[0] + sup(-mu[1]) + ' = 1/' + Math.pow(mu[0], mu[1]) + ' (jede passende Potenz zählt)',
      weg: [mu[0] + sup(-mu[1]) + ' = ' + GW.frac('1', mu[0] + sup(mu[1])) + ' = ' + GW.frac('1', Math.pow(mu[0], mu[1])), dez(lo) + ' < ' + GW.frac('1', Math.pow(mu[0], mu[1])) + ' < ' + dez(hi)],
      muster: { b: String(mu[0]), n: String(-mu[1]) }, stoer: { b: String(mu[0]), n: String(mu[1]) },
      sig: 'qu|' + p.i, daten: { i: p.i, lo: [lo.n, lo.d], hi: [hi.n, hi.d] }
    };
  }
  GW.typ({ id: 'qu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Positiven Exponenten gewählt', 'Richtung verwechselt: größerer Betrag des Exponenten macht den Wert kleiner, nicht größer'],
    nr: 44, titel: 'Umkehraufgabe: Potenz in einem Bereich', jg: 7, lb: '1.1', thema: 'Potenzen', make: qu,
    gen: function (r) { var i = r.int(0, BER.length - 1); return qu({ i: i, j: r.int(0, MUSTER_U[i].length - 1) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
