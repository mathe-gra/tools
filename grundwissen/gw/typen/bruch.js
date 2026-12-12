/* Grundwissen-Trainer – Bruchrechnung (M6 LB 1.1, 1.3–1.5). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  function fr(z, n) { return n === 1 ? (z < 0 ? M : '') + Math.abs(z) : (z < 0 ? M : '') + GW.frac(Math.abs(z), n); }
  function qq(q) { return GW.q(q); }
  function gemischt(q) {
    if (q.isInt() || Math.abs(q.n) < q.d) return '';
    var g = Math.floor(Math.abs(q.n) / q.d), r = Math.abs(q.n) % q.d;
    return ' = ' + (q.n < 0 ? M : '') + g + ' ' + GW.frac(r, q.d);
  }
  function feldBruch(id) { return [{ id: id || 'a', art: 'bruch', vor: '=' }]; }
  var TIPP_FORM = 'Ergebnis als (gekürzten) Bruch oder ganze Zahl eingeben, z. B. 19/12 oder 1 7/12.';

  /* b1 – Kürzen */
  function b1(p) {
    var Z = p.z * p.k, N = p.n * p.k, soll = Q(p.z, p.n);
    return {
      frage: 'Vollständig kürzen:', term: GW.frac(Z, N), felder: feldBruch(),
      tipp: 'Zähler und Nenner durch dieselbe Zahl teilen. Der größte gemeinsame Teiler von ' + Z + ' und ' + N + ' kürzt in einem Schritt.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll, { bruch: true });
        if (r.ungueltig || r.ok) return r;
        if (r.form) return { ok: false, tipp: r.tipp };
        var z = r.z;
        if (z.art === 'bruch' && ((z.n === N && Z % z.z === 0 && z.z !== Z) || (z.z === Z && N % z.n === 0 && z.n !== N)))
          return { ok: false, tipp: 'Zähler <b>und</b> Nenner müssen durch dieselbe Zahl geteilt werden – sonst ändert sich der Wert.' };
        return { ok: false, tipp: 'Der Wert hat sich verändert. Zähler und Nenner durch dieselbe Zahl teilen; Probe: wieder erweitern.' };
      },
      loesung: qq(soll),
      weg: ['ggT(' + Z + ', ' + N + ') = ' + p.k, GW.frac(Z, N) + ' = ' + GW.frac(Z + ' : ' + p.k, N + ' : ' + p.k) + ' = ' + qq(soll)],
      muster: { a: soll.toString() }, sig: 'b1|' + Z + '/' + N, daten: p
    };
  }
  GW.typ({ id: 'b1', op: 'kürzen', afb: 'I', k: ['K5'], fehler: ['Nur Zähler oder nur Nenner geteilt', 'Nicht vollständig gekürzt (nicht mit dem ggT)'], nr: 1, titel: 'Brüche kürzen', jg: 6, lb: '1.1', thema: 'Bruchrechnung', make: b1,
    gen: function (r) {
      var n, z, k;
      do { n = r.int(2, 12); z = r.int(1, 2 * n - 1); k = r.int(2, 12); } while (GW.ggt(z, n) !== 1 || z * k > 150 || n * k > 150);
      return b1({ z: z, n: n, k: k });
    } });

  /* b2 – Addieren und Subtrahieren */
  function b2(p) {
    var A = Q(p.a, p.b), C = Q(p.c, p.d), plus = p.op === '+', soll = plus ? A.add(C) : A.sub(C);
    var hn = GW.kgv(p.b, p.d), fa = hn / p.b, fc = hn / p.d, op = plus ? '+' : M;
    var zEr = plus ? p.a * fa + p.c * fc : p.a * fa - p.c * fc;
    return {
      frage: 'Berechnen und vollständig kürzen:', term: fr(p.a, p.b) + ' ' + op + ' ' + fr(p.c, p.d), felder: feldBruch(),
      tipp: 'Erst einen gemeinsamen Nenner (Hauptnenner) suchen, beide Brüche darauf erweitern, dann nur die Zähler ' + (plus ? 'addieren' : 'subtrahieren') + '.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll, { bruch: true });
        if (r.ungueltig || r.ok) return r;
        if (r.form) return { ok: false, tipp: r.tipp };
        var u = r.z.q;
        if (p.b + (plus ? p.d : -p.d) !== 0 && u.eq(Q(plus ? p.a + p.c : p.a - p.c, plus ? p.b + p.d : p.b - p.d)))
          return { ok: false, tipp: 'Nenner werden nicht ' + (plus ? 'addiert' : 'subtrahiert')+ '. Erst auf den Hauptnenner erweitern, dann nur die Zähler ' + (plus ? 'addieren' : 'subtrahieren') + '.' };
        if (u.eq(Q(plus ? p.a + p.c : p.a - p.c, hn)) && fa * fc !== 1)
          return { ok: false, tipp: 'Hauptnenner stimmt – beim Erweitern aber auch den <b>Zähler</b> mit demselben Faktor multiplizieren.' };
        if (u.eq(plus ? A.sub(C) : A.add(C))) return { ok: false, tipp: 'Rechenzeichen beachten: hier wird ' + (plus ? 'addiert' : 'subtrahiert') + '.' };
        if (u.eq(soll.neg())) return { ok: false, tipp: 'Vorzeichen des Ergebnisses prüfen.' };
        return { ok: false, tipp: 'Hauptnenner = kgV(' + p.b + ', ' + p.d + '). Beide Brüche darauf erweitern, Zähler ' + (plus ? 'addieren' : 'subtrahieren') + ', am Ende kürzen.' };
      },
      loesung: qq(soll),
      weg: ['Hauptnenner: kgV(' + p.b + ', ' + p.d + ') = ' + hn,
        fr(p.a, p.b) + ' ' + op + ' ' + fr(p.c, p.d) + ' = ' + fr(p.a * fa, hn) + ' ' + op + ' ' + fr(p.c * fc, hn) + ' = ' + fr(zEr, hn) +
          (Q(zEr, hn).d !== hn ? ' = ' + qq(soll) : '') + gemischt(soll)],
      muster: { a: soll.toString() }, sig: 'b2|' + p.a + '/' + p.b + p.op + p.c + '/' + p.d, daten: p
    };
  }
  GW.typ({ id: 'b2', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Nenner addiert bzw. subtrahiert', 'Beim Erweitern nur den Nenner multipliziert', 'Ergebnis nicht gekürzt'], nr: 2, titel: 'Brüche addieren und subtrahieren', jg: 6, lb: '1.3', thema: 'Bruchrechnung', make: b2,
    gen: function (r) {
      var b, d, a, c;
      do { b = r.int(2, 12); d = r.int(2, 12); a = r.int(1, b - 1); c = r.int(1, d - 1); }
      while (b === d || GW.kgv(b, d) > 48 || GW.ggt(a, b) !== 1 || GW.ggt(c, d) !== 1);
      var op = r.chance(0.6) ? '+' : '-';
      if (op === '-' && a * d < c * b && r.chance(0.7)) { var t = a; a = c; c = t; t = b; b = d; d = t; }
      return b2({ a: a, b: b, c: c, d: d, op: op });
    } });

  /* b3 – Multiplizieren und Dividieren */
  function b3(p) {
    var A = Q(p.a, p.b), C = Q(p.c, p.d), mal = p.op === '*', soll = mal ? A.mul(C) : A.div(C), zei = mal ? '·' : ':';
    var zz = mal ? p.a * p.c : p.a * p.d, nn = mal ? p.b * p.d : p.b * p.c;
    return {
      frage: 'Berechnen und vollständig kürzen:', term: fr(p.a, p.b) + ' ' + zei + ' ' + fr(p.c, p.d), felder: feldBruch(),
      tipp: mal ? 'Zähler mal Zähler, Nenner mal Nenner – vorher kürzen spart Arbeit.' : 'Durch einen Bruch teilt man, indem man mit seinem Kehrwert multipliziert.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll, { bruch: true });
        if (r.ungueltig || r.ok) return r;
        if (r.form) return { ok: false, tipp: r.tipp };
        var u = r.z.q;
        if (!mal && u.eq(A.mul(C))) return { ok: false, tipp: 'Das wurde multipliziert. Beim Dividieren mit dem <b>Kehrwert</b> des zweiten Bruchs multiplizieren.' };
        if (!mal && u.eq(A.inv().mul(C))) return { ok: false, tipp: 'Kehrwert nur vom <b>zweiten</b> Bruch (dem Divisor) bilden.' };
        if (mal && u.eq(A.div(C))) return { ok: false, tipp: 'Rechenzeichen beachten: hier wird multipliziert.' };
        if (mal && p.b === p.d && u.eq(Q(p.a * p.c, p.b))) return { ok: false, tipp: 'Beim Multiplizieren braucht es keinen gemeinsamen Nenner: auch Nenner mal Nenner.' };
        return { ok: false, tipp: mal ? 'Zähler mal Zähler, Nenner mal Nenner, dann kürzen.' : 'Ersten Bruch mit dem Kehrwert des zweiten multiplizieren, dann kürzen.' };
      },
      loesung: qq(soll),
      weg: (mal ? [] : [fr(p.a, p.b) + ' : ' + fr(p.c, p.d) + ' = ' + fr(p.a, p.b) + ' · ' + fr(p.d, p.c)]).concat(
        [(mal ? fr(p.a, p.b) + ' · ' + fr(p.c, p.d) : '') + ' = ' + GW.frac(p.a + ' · ' + (mal ? p.c : p.d), p.b + ' · ' + (mal ? p.d : p.c)) + ' = ' + fr(zz, nn) + (Q(zz, nn).d !== nn || Q(zz, nn).n !== zz ? ' = ' + qq(soll) : '') + gemischt(soll)]),
      muster: { a: soll.toString() }, sig: 'b3|' + p.a + '/' + p.b + p.op + p.c + '/' + p.d, daten: p
    };
  }
  GW.typ({ id: 'b3', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Beim Dividieren nicht mit dem Kehrwert multipliziert', 'Kehrwert vom ersten statt vom zweiten Bruch', 'Beim Multiplizieren unnötig auf den Hauptnenner gebracht'], nr: 3, titel: 'Brüche multiplizieren und dividieren', jg: 6, lb: '1.4', thema: 'Bruchrechnung', make: b3,
    gen: function (r) {
      var a, b, c, d;
      do {
        b = r.chance(0.15) ? 1 : r.int(2, 10); a = r.int(1, 9); d = r.int(2, 10); c = r.int(1, 9);
      } while (GW.ggt(a, b) !== 1 || GW.ggt(c, d) !== 1 || (b === 1 && a === 1) || (a === b) || c === d);
      return b3({ a: a, b: b, c: c, d: d, op: r.chance(0.5) ? '*' : ':' });
    } });

  /* b4 – Punkt vor Strich mit Brüchen */
  function b4(p) {
    var A = Q(p.a, p.b), C = Q(p.c, p.d), E = Q(p.e, p.f), mal = p.op2 === '*', plus = p.op1 === '+';
    var prod = mal ? C.mul(E) : C.div(E), soll = plus ? A.add(prod) : A.sub(prod);
    var links = plus ? A.add(C) : A.sub(C), falsch = mal ? links.mul(E) : links.div(E);
    var o1 = plus ? '+' : M, o2 = mal ? '·' : ':';
    return {
      frage: 'Berechnen und vollständig kürzen:', term: fr(p.a, p.b) + ' ' + o1 + ' ' + fr(p.c, p.d) + ' ' + o2 + ' ' + fr(p.e, p.f), felder: feldBruch(),
      tipp: 'Punkt vor Strich: zuerst ' + (mal ? 'das Produkt' : 'den Quotienten') + ' berechnen, dann ' + (plus ? 'addieren' : 'subtrahieren') + '.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll, { bruch: true });
        if (r.ungueltig || r.ok) return r;
        if (r.form) return { ok: false, tipp: r.tipp };
        if (r.z.q.eq(falsch)) return { ok: false, tipp: 'Hier wurde von links nach rechts gerechnet. <b>Punkt vor Strich:</b> zuerst ' + fr(p.c, p.d) + ' ' + o2 + ' ' + fr(p.e, p.f) + '.' };
        return { ok: false, tipp: 'Schritt für Schritt: erst ' + fr(p.c, p.d) + ' ' + o2 + ' ' + fr(p.e, p.f) + ' ausrechnen, dann mit Hauptnenner ' + (plus ? 'addieren' : 'subtrahieren') + '.' };
      },
      loesung: qq(soll),
      weg: ['Punkt vor Strich: ' + fr(p.c, p.d) + ' ' + o2 + ' ' + fr(p.e, p.f) + ' = ' + qq(prod),
        fr(p.a, p.b) + ' ' + o1 + ' ' + qq(prod) + ' = ' + qq(soll) + gemischt(soll)],
      muster: { a: soll.toString() }, sig: 'b4|' + [p.a, p.b, p.op1, p.c, p.d, p.op2, p.e, p.f].join(','), daten: p
    };
  }
  GW.typ({ id: 'b4', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Punkt vor Strich missachtet (von links nach rechts gerechnet)'], nr: 4, titel: 'Punkt vor Strich mit Brüchen', jg: 6, lb: '1.5', thema: 'Bruchrechnung', make: b4,
    gen: function (r) {
      var p, prod, soll, falsch;
      for (;;) {
        p = { a: r.int(1, 5), b: r.int(2, 8), op1: r.chance(0.6) ? '+' : '-', c: r.int(1, 7), d: r.int(2, 9), op2: r.chance(0.5) ? '*' : ':', e: r.int(1, 7), f: r.int(2, 9) };
        if (GW.ggt(p.a, p.b) !== 1 || GW.ggt(p.c, p.d) !== 1 || GW.ggt(p.e, p.f) !== 1 || p.a >= p.b || p.c === p.d || p.e === p.f) continue;
        var C = Q(p.c, p.d), E = Q(p.e, p.f);
        prod = p.op2 === '*' ? C.mul(E) : C.div(E);
        if (prod.d > 12 || prod.n > 24) continue;
        soll = p.op1 === '+' ? Q(p.a, p.b).add(prod) : Q(p.a, p.b).sub(prod);
        if (soll.d > 40 || Math.abs(soll.n) > 80) continue;
        var l = p.op1 === '+' ? Q(p.a, p.b).add(C) : Q(p.a, p.b).sub(C);
        falsch = p.op2 === '*' ? l.mul(E) : l.div(E);
        if (falsch.eq(soll)) continue;
        return b4(p);
      }
    } });
  GW._fr = fr;

  /* ===== Ausbau 2: AFB II/III ===== */
  var ARTEN_B = [
    { w: 'nenner', h: 'Nenner addiert' },
    { w: 'erweitern', h: 'Beim Erweitern nur den Nenner multipliziert' },
    { w: 'kehrwert', h: 'Kehrwert vom falschen Bruch gebildet' },
    { w: 'pvs', h: 'Punkt vor Strich nicht beachtet' },
    { w: 'kuerzen', h: 'Beim Kürzen Zähler und Nenner nicht durch dieselbe Zahl geteilt' }
  ];
  function qf(q) { return fr(q.n, q.d); }
  function kuerzZeile(z, n) { var q = Q(z, n); return q.d !== n ? ['= ' + qf(q)] : []; }

  /* bf – Fehler finden in einer Bruchrechnung */
  function bf(p) {
    var A = Q(p.a, p.b), C = Q(p.c, p.d), richtig = [], falsch = [], k = 0, term, soll, ist;
    if (p.v === 'add') {
      var hn = GW.kgv(p.b, p.d), fa = hn / p.b, fc = hn / p.d, Z = p.a * fa + p.c * fc;
      term = fr(p.a, p.b) + ' + ' + fr(p.c, p.d); soll = A.add(C);
      richtig = ['Hauptnenner: kgV(' + p.b + ', ' + p.d + ') = ' + hn, term + ' = ' + fr(p.a * fa, hn) + ' + ' + fr(p.c * fc, hn), '= ' + fr(Z, hn)].concat(kuerzZeile(Z, hn));
      if (p.err === 'erweitern') {
        var za = fa > 1 ? p.a : p.a * fa, zc = fa > 1 ? p.c * fc : p.c;   // ein Zähler nicht erweitert
        falsch = [richtig[0], term + ' = ' + fr(za, hn) + ' + ' + fr(zc, hn), '= ' + fr(za + zc, hn)].concat(kuerzZeile(za + zc, hn)); k = 2; ist = Q(za + zc, hn);
      } else if (p.err === 'nenner') {
        falsch = [richtig[0], richtig[1], '= ' + GW.frac(p.a * fa + ' + ' + p.c * fc, hn + ' + ' + hn), '= ' + fr(Z, 2 * hn)].concat(kuerzZeile(Z, 2 * hn)); k = 3; ist = Q(Z, 2 * hn);
      } else { // kuerzen: nur der Zähler geteilt
        var g = GW.ggt(Z, hn);
        falsch = richtig.slice(0, 3).concat(['= ' + fr(Z / g, hn)]); k = 4; ist = Q(Z / g, hn);
      }
    } else if (p.v === 'div') {
      term = fr(p.a, p.b) + ' : ' + fr(p.c, p.d); soll = A.div(C);
      var zz = p.a * p.d, nn = p.b * p.c;
      richtig = [term + ' = ' + fr(p.a, p.b) + ' · ' + fr(p.d, p.c), '= ' + GW.frac(p.a + ' · ' + p.d, p.b + ' · ' + p.c), '= ' + fr(zz, nn)].concat(kuerzZeile(zz, nn));
      if (p.err === 'kehrwert') {
        var z2 = p.b * p.c, n2 = p.a * p.d;
        falsch = [term + ' = ' + fr(p.b, p.a) + ' · ' + fr(p.c, p.d), '= ' + GW.frac(p.b + ' · ' + p.c, p.a + ' · ' + p.d), '= ' + fr(z2, n2)].concat(kuerzZeile(z2, n2)); k = 1; ist = Q(z2, n2);
      } else { var g2 = GW.ggt(zz, nn); falsch = richtig.slice(0, 3).concat(['= ' + fr(zz, nn / g2)]); k = 4; ist = Q(zz, nn / g2); }
    } else { // pvs: a/b + c/d · e/f
      var E = Q(p.e, p.f), P2 = C.mul(E); soll = A.add(P2);
      term = fr(p.a, p.b) + ' + ' + fr(p.c, p.d) + ' · ' + fr(p.e, p.f);
      richtig = ['Punkt vor Strich: ' + fr(p.c, p.d) + ' · ' + fr(p.e, p.f) + ' = ' + qf(P2), term + ' = ' + fr(p.a, p.b) + ' + ' + qf(P2), '= ' + qf(soll)];
      var S1 = A.add(C); ist = S1.mul(E);
      falsch = ['Zuerst: ' + fr(p.a, p.b) + ' + ' + fr(p.c, p.d) + ' = ' + qf(S1), term + ' = ' + qf(S1) + ' · ' + fr(p.e, p.f), '= ' + qf(ist)]; k = 1;
    }
    return GW.fehlerAufgabe({ term: term, schritte: falsch, k: k, art: p.v === 'pvs' ? 'pvs' : p.err, arten: ARTEN_B, richtig: richtig,
      sig: 'bf|' + JSON.stringify(p), daten: { p: p, soll: soll.toString(), ist: ist.toString(), k: k, n: falsch.length } });
  }
  GW.typ({ id: 'bf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Schritt erkannt, Fehlerart verwechselt (z. B. Kürzen ↔ Erweitern)', 'Nur das Endergebnis geprüft statt Schritt für Schritt'],
    nr: 21, titel: 'Fehler finden: Bruchrechnung', jg: 6, lb: '1.5', thema: 'Bruchrechnung', make: bf,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['add', 'add', 'div', 'pvs']), p = { v: v, a: r.int(1, 7), b: r.int(2, 9), c: r.int(1, 7), d: r.int(2, 9) };
        if (GW.ggt(p.a, p.b) !== 1 || GW.ggt(p.c, p.d) !== 1 || p.a >= p.b && v !== 'div' || p.c === p.d) continue;
        if (v === 'add') {
          if (p.b === p.d || GW.kgv(p.b, p.d) > 36) continue;
          var hn = GW.kgv(p.b, p.d), Z = p.a * hn / p.b + p.c * hn / p.d, mg = [];
          if (hn / p.b > 1 || hn / p.d > 1) mg.push('erweitern');
          mg.push('nenner'); if (GW.ggt(Z, hn) > 1) mg.push('kuerzen', 'kuerzen');
          p.err = r.pick(mg); return bf(p);
        }
        if (v === 'div') {
          if (p.a === p.b || (p.a === p.c && p.b === p.d)) continue;
          var zz = p.a * p.d, nn = p.b * p.c, mg2 = ['kehrwert', 'kehrwert'];
          if (Q(p.b, p.a).mul(Q(p.c, p.d)).eq(Q(p.a, p.b).div(Q(p.c, p.d)))) continue;
          if (GW.ggt(zz, nn) > 1 && nn / GW.ggt(zz, nn) > 1) mg2.push('kuerzen');
          p.err = r.pick(mg2); return bf(p);
        }
        p.e = r.int(1, 7); p.f = r.int(2, 9);
        if (GW.ggt(p.e, p.f) !== 1 || p.e === p.f) continue;
        var A = Q(p.a, p.b), C = Q(p.c, p.d), E = Q(p.e, p.f), s = A.add(C.mul(E)), w = A.add(C).mul(E);
        if (s.eq(w) || s.d > 36 || w.d > 36) continue;
        return bf(p);
      }
    } });

  /* be – Entscheiden und begründen: Brüche */
  function be(p) {
    var z = p.z, o = { sig: 'be|' + JSON.stringify(p), daten: p };
    if (p.t === 'mal' || p.t === 'durch') {
      var q = Q(p.a, p.b), mal = p.t === 'mal', erg = mal ? Q(z).mul(q) : Q(z).div(q), kleiner = mal;   // a/b < 1
      o.aussage = (mal ? 'Multipliziert' : 'Dividiert') + ' man ' + z + (mal ? ' mit ' : ' durch ') + fr(p.a, p.b) + ', ist das Ergebnis ' + (p.kl ? 'kleiner' : 'größer') + ' als ' + z + '.';
      o.wahr = p.kl === kleiner;
      var gut = mal ? fr(p.a, p.b) + ' ist kleiner als 1 – man nimmt nur einen Teil von ' + z + ': ' + z + ' · ' + fr(p.a, p.b) + ' = ' + qf(erg) + '.'
        : 'Durch ' + fr(p.a, p.b) + ' teilen heißt mit ' + fr(p.b, p.a) + ' (größer als 1) multiplizieren: ' + z + ' : ' + fr(p.a, p.b) + ' = ' + qf(erg) + '.';
      o.R = gut;
      o.G = mal ? 'Multiplizieren macht eine Zahl immer größer.' : 'Dividieren macht eine Zahl immer kleiner.';
      o.S = mal ? 'Mit Brüchen wird jedes Ergebnis kleiner – egal, mit welchem Bruch man multipliziert.' : 'Beim Dividieren durch Brüche wird jedes Ergebnis größer – egal, durch welchen Bruch.';
      o.warumS = mal ? 'Mit ' + fr(3, 2) + ' multipliziert wird es größer. Entscheidend ist, ob der Bruch kleiner als 1 ist.' : 'Durch ' + fr(3, 2) + ' geteilt wird es kleiner. Entscheidend ist, ob der Bruch kleiner als 1 ist.';
      o.weg = [gut];
    } else if (p.t === 'add') {
      var hn = GW.kgv(p.b, p.d), s = Q(p.a, p.b).add(Q(p.c, p.d));
      o.aussage = fr(p.a, p.b) + ' + ' + fr(p.c, p.d) + ' = ' + GW.frac(p.a + ' + ' + p.c, p.b + ' + ' + p.d);
      o.wahr = false;
      o.R = 'Nenner werden nicht addiert: ' + fr(p.a, p.b) + ' + ' + fr(p.c, p.d) + ' = ' + fr(p.a * hn / p.b, hn) + ' + ' + fr(p.c * hn / p.d, hn) + ' = ' + qf(s) + '.';
      o.G = 'Zähler plus Zähler und Nenner plus Nenner – so addiert man Brüche.';
      o.S = 'Man muss die Nenner multiplizieren und die Zähler addieren: ' + GW.frac(p.a + ' + ' + p.c, p.b + ' · ' + p.d) + '.';
      o.warumS = 'Auch das ist falsch gerechnet. Erst auf einen gemeinsamen Nenner erweitern, dann nur die Zähler addieren.';
      o.weg = [o.R, 'Probe: ' + fr(p.a + p.c, p.b + p.d) + ' ist sogar kleiner als ' + qf(Q(p.a, p.b).cmp(Q(p.c, p.d)) > 0 ? Q(p.a, p.b) : Q(p.c, p.d)) + ' – die Summe muss aber größer als jeder Summand sein.'];
    } else { // vergleich: a/b > c/d ?
      var hn2 = GW.kgv(p.b, p.d), A2 = p.a * hn2 / p.b, C2 = p.c * hn2 / p.d, gr = A2 > C2;
      o.aussage = fr(p.a, p.b) + ' ist größer als ' + fr(p.c, p.d) + '.';
      o.wahr = gr;
      o.R = 'Auf den Hauptnenner ' + hn2 + ': ' + fr(p.a, p.b) + ' = ' + fr(A2, hn2) + ' und ' + fr(p.c, p.d) + ' = ' + fr(C2, hn2) + ' – also ist ' + (gr ? fr(p.a, p.b) : fr(p.c, p.d)) + ' größer.';
      var hZ = (p.a > p.c) === gr, zText = 'Der Bruch mit dem größeren Zähler ist größer.', nText = 'Der Bruch mit dem größeren Nenner ist größer.';
      o.S = hZ ? zText : nText; o.G = hZ ? nText : zText;
      o.warumS = 'Diese Regel gilt nicht allgemein (Gegenbeispiel: ' + (hZ ? fr(2, 5) + ' < ' + fr(1, 2) : fr(1, 3) + ' > ' + fr(1, 4)) + '). Sicher ist der Vergleich auf dem Hauptnenner.';
      o.weg = [o.R];
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'be', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['„Multiplizieren macht größer, Dividieren kleiner“ (gilt nicht bei Brüchen < 1)', 'Brüche nach Zähler oder Nenner allein vergleichen', 'Zähler plus Zähler, Nenner plus Nenner'],
    nr: 22, titel: 'Entscheiden und begründen: Brüche', jg: 6, lb: '1.4', thema: 'Bruchrechnung', make: be,
    gen: function (r) {
      for (;;) {
        var t = r.pick(['mal', 'durch', 'add', 'vgl']), p = { t: t, mix: r.int(0, 1e9) };
        if (t === 'mal' || t === 'durch') { p.b = r.int(3, 9); p.a = r.int(1, p.b - 1); if (GW.ggt(p.a, p.b) !== 1) continue; p.z = p.b * r.int(2, 6); p.kl = r.chance(0.5); return be(p); }
        p.a = r.int(1, 6); p.b = r.int(2, 9); p.c = r.int(1, 6); p.d = r.int(2, 9);
        if (GW.ggt(p.a, p.b) !== 1 || GW.ggt(p.c, p.d) !== 1 || p.a >= p.b || p.c >= p.d || p.b === p.d || p.a === p.c || GW.kgv(p.b, p.d) > 40) continue;
        if (t === 'vgl') { var A2 = p.a * p.d, C2 = p.c * p.b; if (A2 === C2) continue; if (((p.a > p.c) === (A2 > C2)) === ((p.b > p.d) === (A2 > C2))) continue; }
        return be(p);
      }
    } });

  /* bu – Umkehraufgabe: zwei Brüche mit verschiedenen Nennern zu einer gegebenen Summe/Differenz */
  function bu(p) {
    var s = Q(p.s[0], p.s[1]), plus = p.op === '+';
    var felder = [{ id: 'a', art: 'bruch', nach: plus ? '+' : M }, { id: 'b', art: 'bruch', nach: '= ' + qf(s) }];
    return {
      frage: 'Zwei Brüche mit <b>verschiedenen Nennern</b> angeben, deren ' + (plus ? 'Summe' : 'Differenz') + ' ' + qf(s) + ' ist. Keiner der beiden darf eine ganze Zahl sein. (Es gibt viele richtige Antworten.)',
      term: '', felder: felder,
      tipp: 'Einen Bruch frei wählen (Nenner anders als bei ' + qf(s) + '), dann den zweiten ausrechnen: ' + (plus ? qf(s) + ' − erster' : 'erster − ' + qf(s)) + '. Probe machen.',
      pruefe: function (w) {
        var x = GW.leseZahl(w.a), y = GW.leseZahl(w.b);
        if (!GW.norm(w.a) || !GW.norm(w.b)) return { ungueltig: true, leer: !GW.norm(w.a) && !GW.norm(w.b), tipp: 'Beide Felder ausfüllen.' };
        if (!x || !y || x.fehler || y.fehler) return { ungueltig: true, tipp: 'Nur Brüche eintragen, z. B. 1/2 oder ' + M + '3/4.' };
        if (x.q.isInt() || y.q.isInt()) return { ok: false, falsch: x.q.isInt() ? ['a'] : ['b'], tipp: 'Keine ganzen Zahlen – beide sollen echte Brüche sein (nach dem Kürzen nicht ganzzahlig).' };
        if (x.q.d === y.q.d) return { ok: false, tipp: 'Die Nenner sollen verschieden sein – auch nach dem Kürzen (hier beide ' + x.q.d + ').' };
        var e = plus ? x.q.add(y.q) : x.q.sub(y.q);
        if (!e.eq(s)) return { ok: false, tipp: 'Probe: ' + qf(x.q) + ' ' + (plus ? '+' : M) + ' ' + qf(y.q) + ' = ' + qf(e) + ' – gesucht ist ' + qf(s) + '.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + qf(Q(p.m[0], p.m[1])) + ' ' + (plus ? '+' : M) + ' ' + qf(Q(p.m[2], p.m[3])) + ' = ' + qf(s),
      weg: ['Ersten Bruch wählen, z. B. ' + qf(Q(p.m[0], p.m[1])) + '.', 'Zweiter Bruch: ' + (plus ? qf(s) + ' ' + M + ' ' + qf(Q(p.m[0], p.m[1])) : qf(Q(p.m[0], p.m[1])) + ' ' + M + ' ' + qf(s)) + ' = ' + qf(Q(p.m[2], p.m[3])), 'Nenner verschieden, beide keine ganze Zahl ✓'],
      muster: { a: p.m[0] + '/' + p.m[1], b: p.m[2] + '/' + p.m[3] }, stoer: { a: p.m[0] + '/' + p.m[1], b: (p.m[2] + p.m[3]) + '/' + p.m[3] },
      sig: 'bu|' + p.op + s, daten: p
    };
  }
  GW.typ({ id: 'bu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2'], fehler: ['Gleiche Nenner gewählt', 'Zweiten Bruch geraten statt ausgerechnet (keine Probe)'],
    nr: 23, titel: 'Umkehraufgabe: Brüche zu einer Summe finden', jg: 6, lb: '1.3', thema: 'Bruchrechnung', make: bu,
    gen: function (r) {
      for (;;) {
        var b = r.int(2, 8), d = r.int(2, 8), a = r.int(1, b - 1), c = r.int(1, d - 1);
        if (b === d || GW.ggt(a, b) !== 1 || GW.ggt(c, d) !== 1 || GW.kgv(b, d) > 30) continue;
        var plus = r.chance(0.7), A = Q(a, b), C = Q(c, d);
        if (!plus && A.cmp(C) <= 0) { var t = a; a = c; c = t; t = b; b = d; d = t; A = Q(a, b); C = Q(c, d); }
        var s = plus ? A.add(C) : A.sub(C);
        if (s.isInt()) continue;
        return bu({ op: plus ? '+' : '-', s: [s.n, s.d], m: [a, b, c, d] });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
