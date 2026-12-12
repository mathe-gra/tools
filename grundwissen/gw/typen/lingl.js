/* Grundwissen-Trainer – Lineare Gleichungen (M7 LB 3). Code: MIT · mathe-gra (GRA)
   Antwort als Lösungsmenge: Zahl, „keine Lösung“ (L = { }) oder „alle Zahlen“ (L = ℚ). */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−', lin = GW.lin;
  function H(s) { return GW.termH(s, ['x']); }
  function lk(p) { return [P.koef(p, 'x1'), P.koef(p, '')]; } // [Koeffizient von x, Konstante]
  function LHTML(art, s) { return art === 'eine' ? 'L = {' + GW.q(s) + '}' : art === 'leer' ? 'L = { }' : 'L = ℚ'; }
  function axb(a, b) { return GW.summe([[a, '<i>x</i>'], [b, '']]); }
  function opText(q, mitX) { // „| − 2x“ bzw. „| + 7“
    return '| ' + (q.n < 0 ? '+ ' : M + ' ') + GW.q(q.abs()) + (mitX ? '<i>x</i>' : '');
  }
  /* Lösung einer Gleichung links = rechts (als Text) */
  function loese(li, re) {
    var L = lk(GW.termP(li, ['x'])), R = lk(GW.termP(re, ['x'])), a = L[0].sub(R[0]), b = R[1].sub(L[1]);
    if (a.isZero()) return { art: b.isZero() ? 'alle' : 'leer', L: L, R: R };
    return { art: 'eine', s: b.div(a), L: L, R: R };
  }
  GW.loeseLin = loese;
  function wegLin(li, re, erg, mitKlammer) {
    var w = [H(li) + ' = ' + H(re)], L = erg.L, R = erg.R;
    if (mitKlammer) w.push(axb(L[0], L[1]) + ' = ' + axb(R[0], R[1]) + '  (Klammern aufgelöst, zusammengefasst)');
    var a = L[0], b = L[1], c = R[0], d = R[1];
    if (!c.isZero()) { w[w.length - 1] += '  ' + opText(c, true); a = a.sub(c); c = Q(0); w.push(axb(a, b) + ' = ' + GW.q(d)); }
    if (erg.art !== 'eine') {
      w.push(GW.q(b) + ' = ' + GW.q(d) + (erg.art === 'leer' ? '  – falsche Aussage, für kein x erfüllt' : '  – wahre Aussage, für jedes x erfüllt'));
    } else {
      if (!b.isZero()) { w[w.length - 1] += '  ' + opText(b, false); d = d.sub(b); b = Q(0); w.push(axb(a, 0) + ' = ' + GW.q(d)); }
      if (!a.eq(Q(1))) { w[w.length - 1] += '  | : ' + GW.zk(a); w.push('<i>x</i> = ' + GW.q(erg.s)); }
    }
    w.push(LHTML(erg.art, erg.s));
    return w;
  }
  function pruefMenge(w, erg, fallen) {
    var v = (w.a || '').trim();
    if (!v) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben: Zahl eintragen oder „keine Lösung“ bzw. „alle Zahlen“ wählen.' };
    if (v === 'LEER' || v === 'ALLE') {
      if (erg.art === (v === 'LEER' ? 'leer' : 'alle')) return { ok: true };
      if (erg.art === 'eine') return { ok: false, tipp: 'Beide Seiten vollständig vereinfachen: Bleibt <i>x</i> stehen, gibt es genau eine Lösung.' };
      return { ok: false, tipp: v === 'LEER' ? 'Am Ende bleibt eine <b>wahre</b> Aussage stehen – was heißt das für die Lösungsmenge?' : 'Am Ende bleibt eine <b>falsche</b> Aussage stehen – was heißt das für die Lösungsmenge?' };
    }
    var z = GW.leseZahl(v);
    if (!z || z.fehler) return { ungueltig: true, tipp: 'Nur eine Zahl eintragen, z. B. 12, ' + M + '3 oder 5/2.' };
    if (erg.art !== 'eine') return { ok: false, tipp: 'Probe: ' + GW.zahl(z.q) + ' einsetzen. Beide Seiten vollständig vereinfachen – was passiert mit <i>x</i>?' };
    if (z.q.eq(erg.s)) return { ok: true };
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    return { ok: false, tipp: 'Probe machen: ' + GW.zahl(z.q) + ' für <i>x</i> einsetzen – links und rechts muss dasselbe herauskommen.' };
  }
  function safeDiv(a, b) { return b.isZero() ? null : a.div(b); }

  /* g1 – ax + b = cx + d */
  function g1(p) {
    var li = lin([[p.a, 'x'], [p.b, '']]), re = lin([[p.c, 'x'], [p.d, '']]), erg = loese(li, re);
    var A = Q(p.a), B = Q(p.b), C = Q(p.c), D = Q(p.d);
    var fallen = [
      [safeDiv(D.add(B), A.sub(C)), 'Beim Seitenwechsel ändert sich das Vorzeichen: auf beiden Seiten ' + (p.b < 0 ? '+ ' + Math.abs(p.b) : M + ' ' + p.b) + ' rechnen.'],
      [safeDiv(D.sub(B), A.add(C)), 'Das <i>x</i>-Glied rechts wird auf beiden Seiten <b>abgezogen</b> (bzw. addiert) – Vorzeichen beachten.'],
      [erg.s.neg(), 'Vorzeichen prüfen – Probe durch Einsetzen.'],
      [D.sub(B).mul(A.sub(C)), 'Am Ende durch den Faktor vor <i>x</i> <b>teilen</b>, nicht multiplizieren.']
    ];
    return {
      frage: 'Gleichung lösen (Grundmenge ℚ):', term: H(li) + ' = ' + H(re),
      felder: [{ id: 'a', art: 'menge' }],
      tipp: 'Alle <i>x</i>-Glieder auf eine Seite, alle Zahlen auf die andere – immer auf beiden Seiten dasselbe rechnen.',
      pruefe: function (w) { return pruefMenge(w, erg, fallen); },
      loesung: LHTML(erg.art, erg.s), weg: wegLin(li, re, erg, false),
      muster: { a: erg.s.toString() }, sig: 'g1|' + li + '=' + re, daten: { li: li, re: re, art: erg.art, s: erg.s && erg.s.toString() }
    };
  }
  GW.typ({ id: 'g1', nr: 14, titel: 'Lineare Gleichungen lösen', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: g1,
    gen: function (r) {
      for (;;) {
        var s = r.int(-12, 12), a = r.intNZ(-9, 9), c = r.chance(0.25) ? 0 : r.int(-9, 9), b = r.int(-15, 15);
        if (a === c || a - c === 1 && r.chance(0.5)) continue;
        var d = (a - c) * s + b;
        if (Math.abs(d) > 40 || (b === 0 && c === 0)) continue;
        return g1({ a: a, b: b, c: c, d: d });
      }
    } });

  /* g2 – mit Klammern, auch keine bzw. unendlich viele Lösungen */
  function g2(p) {
    var li = p.li, re = p.re, erg = loese(li, re), fallen = [];
    if (p.falschKlammer) { var e2 = loese(p.falschKlammer, re); if (e2.art === 'eine') fallen.push([e2.s, 'Klammer auflösen: Der Faktor vor der Klammer wird mit <b>jedem</b> Summanden multipliziert.']); }
    if (erg.art === 'eine') fallen.push([erg.s.neg(), 'Vorzeichen prüfen – Probe durch Einsetzen.']);
    return {
      frage: 'Gleichung lösen (Grundmenge ℚ):', term: H(li) + ' = ' + H(re),
      felder: [{ id: 'a', art: 'menge' }],
      tipp: 'Erst die Klammern auflösen und jede Seite zusammenfassen, dann wie gewohnt umformen.',
      pruefe: function (w) { return pruefMenge(w, erg, fallen); },
      loesung: LHTML(erg.art, erg.s), weg: wegLin(li, re, erg, true),
      muster: { a: erg.art === 'eine' ? erg.s.toString() : erg.art === 'leer' ? 'LEER' : 'ALLE' }, sig: 'g2|' + li + '=' + re,
      daten: { li: li, re: re, art: erg.art, s: erg.s && erg.s.toString() }
    };
  }
  GW.typ({ id: 'g2', nr: 15, titel: 'Gleichungen mit Klammern, Sonderfälle', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: g2,
    gen: function (r) {
      for (;;) {
        var k = r.int(2, 6) * (r.chance(0.2) ? -1 : 1), m = r.intNZ(-8, 8), fall = r.pick(['eine', 'eine', 'leer', 'alle']);
        var kl = lin([[k, '']]) + '(' + lin([[1, 'x'], [m, '']]) + ')', falsch = lin([[k, 'x'], [m, '']]), li, re, fk;
        if (fall === 'eine') {
          var e = r.intNZ(-5, 5), c = r.int(-6, 6), d = r.int(-20, 20);
          if (k + e - c === 0) continue;
          li = kl + (e > 0 ? '+' : '') + lin([[e, 'x']]); re = lin([[c, 'x'], [d, '']]); fk = falsch + (e > 0 ? '+' : '') + lin([[e, 'x']]);
          var er = loese(li, re); if (er.s.d > 4 || Math.abs(er.s.n) > 30) continue;
        } else {
          var n = r.int(1, 5) * r.sign(), dd = k * m + (fall === 'leer' ? r.intNZ(-9, 9) : 0);
          li = kl + (n > 0 ? '+' : '') + lin([[n, 'x']]); re = lin([[k + n, 'x'], [dd, '']]); fk = falsch + (n > 0 ? '+' : '') + lin([[n, 'x']]);
          if (k + n === 0 && r.chance(0.6)) continue;
        }
        return g2({ li: li, re: re, falschKlammer: fk });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
