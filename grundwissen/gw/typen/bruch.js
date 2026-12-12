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
  GW.typ({ id: 'b1', nr: 1, titel: 'Brüche kürzen', jg: 6, lb: '1.1', thema: 'Bruchrechnung', make: b1,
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
  GW.typ({ id: 'b2', nr: 2, titel: 'Brüche addieren und subtrahieren', jg: 6, lb: '1.3', thema: 'Bruchrechnung', make: b2,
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
  GW.typ({ id: 'b3', nr: 3, titel: 'Brüche multiplizieren und dividieren', jg: 6, lb: '1.4', thema: 'Bruchrechnung', make: b3,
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
  GW.typ({ id: 'b4', nr: 4, titel: 'Punkt vor Strich mit Brüchen', jg: 6, lb: '1.5', thema: 'Bruchrechnung', make: b4,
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
})(typeof window !== 'undefined' ? window : globalThis);
