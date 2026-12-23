/* Grundwissen-Trainer – Jgst. 13 LB 4 Anwendungen der Differential- und Integralrechnung (Paket 25, 12/2026)
   la verknüpfte Funktion, lb Funktionenschar, lc Funktion aus Bedingungen, ld a·e^(bx) aus zwei Punkten, lh Rechteck unter einem Graphen, li Extremwert im Sachzusammenhang,
   lj Randextremum, lk Bestand und Änderungsrate, lm Fehler finden, lo Umkehraufgabe.
   Exakte Ergebnisse, ohne Taschenrechner. Anrede „Sie“. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', A3 = GW.A3;
  var S = A3.S, kz = A3.kz, H = A3.H, z = A3.z, zk = A3.zk, pT = A3.pT, pW = A3.pW, mm = A3.mm, FK = A3.FK, FT = A3.FT, leerOder = A3.leerOder, nah = A3.nah, wertK = A3.wertK;
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', F1 = '<i>f</i>′', F2 = '<i>f</i>″', TH = 'Anwendungen der Differential- und Integralrechnung';
  function I(t) { return '<i>' + t + '</i>'; }
  function nowr(t) { return '<span class="nw">' + t + '</span>'; }
  function HA(t) { return GW.fHTML(GW.parseF(t, ['x', 'a'])); }   // Term mit Parameter a
  function HV(t, v) { return GW.fHTML(GW.parseF(t, [v])); }
  function P(n, x, y) { return nowr(I(n) + '(' + z(x) + ' | ' + z(y) + ')'); }
  function abl(c) { return c.slice(1).map(function (a, k) { return (GW.istQ(a) ? a : Q(a)).mul(Q(k + 1)); }); }   // Ableitung eines Polynoms
  function typ(o) { o.jg = 13; o.lb = '4'; o.thema = TH; GW.typ(o); GW.mehr[o.id] = A3.GTR; }
  /* mehrere Felder mit Funktionsterm-Eingabe (nur Zahlen mit e, ln, √) bzw. Auswahl prüfen: soll { id: Zahl | Auswahl }, tipps(id, wert) */
  function pruefMehr(felder, soll, tipps) {
    return function (w) {
      var v = {}, leer = 0, i, f, r;
      for (i = 0; i < felder.length; i++) if (!String(w[felder[i].id] || '').trim()) leer++;
      if (leer === felder.length) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
      if (leer) return { ungueltig: true, tipp: 'Bitte alle Felder ausfüllen.' };
      for (i = 0; i < felder.length; i++) {
        f = felder[i];
        if (f.art === 'wahl') v[f.id] = w[f.id];
        else if (f.art === 'fterm') { r = GW.leseF(w[f.id], f.vars); if (r.fehler) return leerOder(r); v[f.id] = f.vars.length ? r.ast : GW.fWert(r.ast, 0); }
        else { r = GW.pruefZahl(w[f.id], Q(0)); if (r.ungueltig) return r; v[f.id] = r.z.q.val(); }
      }
      var falsch = felder.filter(function (g) { var s = soll[g.id]; return g.art === 'wahl' ? v[g.id] !== s : typeof s === 'function' ? !s(v[g.id]) : !nah(v[g.id], s); }).map(function (g) { return g.id; });
      return falsch.length ? { ok: false, falsch: falsch, tipp: tipps(falsch[0], v) } : { ok: true };
    };
  }
  function ZF(id, vor, nach) { return { id: id, art: 'zahl', vor: vor, nach: nach || '' }; }

  /* ===== la – verknüpfte Funktion, Extrempunkt =====  p = { v: 'xln'|'lex'|'pex', a, n | b, c } */
  function la(p) {
    var a = p.a, f, f1, x, y, art, nst, def = '', t1;
    if (p.v === 'xln') { var xn = p.n === 1 ? 'x' : 'x^' + p.n, xm = p.n === 1 ? '' : p.n === 2 ? 'x' : 'x^2'; f = kz(a, xn + '*ln(x)'); f1 = (a === 1 ? '' : a === -1 ? '-' : a) + xm + '(' + (p.n === 1 ? '' : p.n) + 'ln(x)+1)'; x = p.n === 1 ? '1/e' : 'e^(-1/' + p.n + ')'; y = (-a) + '/' + (p.n === 1 ? 'e' : '(' + p.n + 'e)'); art = a > 0 ? 't' : 'h'; nst = 'ln ' + X + ' = ' + (p.n === 1 ? M + '1' : M + GW.q(Q(1, p.n))); def = ' (' + X + ' > 0)'; t1 = 'Produktregel: (' + H(xn) + ')′ · ln ' + X + ' + ' + H(xn) + ' · 1/' + X + '.'; }
    else if (p.v === 'lex') { f = kz(a, 'ln(x)') + '/x'; f1 = (a === 1 ? '' : a === -1 ? '-' : a + '*') + '(1-ln(x))/x^2'; x = 'e'; y = a + '/e'; art = a > 0 ? 'h' : 't'; nst = 'ln ' + X + ' = 1'; def = ' (' + X + ' > 0)'; t1 = 'Quotientenregel anwenden und den Zähler gleich 0 setzen.'; }
    else { var k = S([[1, 'x'], [p.c, '']]), ex = p.b === 1 ? 'e^x' : p.b === -1 ? 'e^(-x)' : 'e^(' + p.b + 'x)', xx = Q(-p.c).sub(Q(1, p.b)), yy = Q(-a, p.b), ho = xx.mul(Q(p.b));
      f = (a === 1 ? '' : a === -1 ? '-' : a) + (p.c ? '(' + k + ')' : 'x') + '*' + ex; f1 = (a === 1 ? '' : a === -1 ? '-' : a) + '(' + S([[p.b, 'x'], [p.b * p.c + 1, '']]) + ')*' + ex; x = xx.toString(); y = ho.isZero() ? yy.toString() : S([[yy, ho.eq(Q(1)) ? 'e' : 'e^(' + ho.toString() + ')']]); art = a * p.b > 0 ? 't' : 'h'; nst = H(S([[p.b, 'x'], [p.b * p.c + 1, '']])) + ' = 0, denn ' + H(ex) + ' ist nie 0'; t1 = 'Produktregel anwenden, ' + H(ex) + ' ausklammern. Der andere Faktor muss 0 sein.'; }
    var felder = [FK(X + ' =', 'x'), FK(I('y') + ' =', 'y'), GW.wahl('a', 'Art:', [{ w: 'h', h: 'Hochpunkt' }, { w: 't', h: 'Tiefpunkt' }])], tipp = F1 + '(' + X + ') = 0 lösen. ' + t1;
    return { frage: 'Der Graph der Funktion ' + I('f') + ' hat genau einen Extrempunkt. Bestimmen Sie seine Koordinaten (exakt) und seine Art.', term: FX + ' = ' + H(f) + def, felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { x: wertK(x), y: wertK(y), a: art }, function (id) { return id === 'x' ? tipp : id === 'y' ? 'Die ' + X + '-Koordinate passt. Für ' + I('y') + ' den Wert in ' + FX + ' einsetzen, nicht in die Ableitung.' : 'Das Vorzeichen von ' + F1 + ' links und rechts der Stelle prüfen: Wechsel von + nach ' + M + ' bedeutet Hochpunkt.'; }),
      loesung: (art === 'h' ? 'Hochpunkt' : 'Tiefpunkt') + ' (' + H(x) + ' | ' + H(y) + ')', weg: [F1 + '(' + X + ') = ' + H(f1), F1 + '(' + X + ') = 0 ⇔ ' + nst + ' ⇔ ' + X + ' = ' + H(x), I('y') + ' = ' + I('f') + '(' + H(x) + ') = ' + H(y), F1 + ' wechselt dort das Vorzeichen von ' + (art === 'h' ? '+ nach ' + M : M + ' nach +') + ' ⇒ ' + (art === 'h' ? 'Hochpunkt' : 'Tiefpunkt')],
      muster: { x: x, y: y, a: art }, stoer: { x: x, y: y, a: art === 'h' ? 't' : 'h' }, sig: 'la|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'la', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Produktregel vergessen', 'y-Koordinate mit f′ berechnet'], nr: 312, titel: 'Extrempunkt einer verknüpften Funktion', make: la,
    gen: function (r) { var v = r.pick(['xln', 'lex', 'pex', 'pex']), a = r.pick([-5, -4, -3, -2, -1, 1, 1, 2, 3, 4, 5]); if (v === 'xln') return la({ v: v, a: a, n: r.int(1, 3) }); if (v === 'lex') return la({ v: v, a: a }); var c = r.int(-4, 4); return la({ v: v, a: a, b: c ? r.pick([-1, 1]) : r.pick([-3, -2, -1, 1, 2, 3]), c: c }); } });

  /* ===== lb – Funktionenschar =====  p = { v, k } */
  var FA = '<i>f</i><sub><i>a</i></sub>(<i>x</i>)', FA1 = '<i>f</i><sub><i>a</i></sub>′(<i>x</i>)';
  function scharD(p) {
    var k = p.k, ks = k === 1 ? '' : k === -1 ? '-' : String(k);
    return {
      xe: { f: ks + 'x*e^(-ax)', f1: ks + '(1-ax)*e^(-ax)', x: '1/a', y: k + '/(a*e)', gl: '1 ' + M + ' ' + HA('ax') + ' = 0' },
      xq: { f: ks + 'x*e^(-x/a)', f1: ks + '(1-x/a)*e^(-x/a)', x: 'a', y: ks + 'a/e', gl: '1 ' + M + ' ' + HA('x/a') + ' = 0' },
      pa: { f: 'x^2-2ax' + (k < 0 ? k : '+' + k), f1: '2x-2a', x: 'a', y: (k < 0 ? '-' + -k : k) + '-a^2', gl: HA('2x') + ' = ' + HA('2a') },
      ln: { f: 'ln(x)-ax' + (k < 0 ? k : '+' + k), f1: '1/x-a', x: '1/a', y: k === 1 ? '-ln(a)' : '-ln(a)' + S([[k - 1, '']]).replace(/^(\d)/, '+$1'), gl: HA('1/x') + ' = ' + I('a'), def: true },
      ex: { f: 'e^x-ax' + (k < 0 ? k : '+' + k), f1: 'e^x-a', x: 'ln(a)', y: 'a-a*ln(a)' + (k < 0 ? k : '+' + k), gl: HA('e^x') + ' = ' + I('a') },
      ku: { f: ks + 'x^3' + (k > 0 ? '-' : '+') + 3 * Math.abs(k) + 'a^2x', f1: 3 * k + 'x^2' + (k > 0 ? '-' : '+') + 3 * Math.abs(k) + 'a^2', x: 'a', y: -2 * k + 'a^3', gl: HA('x^2') + ' = ' + HA('a^2') + ', ' + X + ' > 0', pos: true }
    }[p.v];
  }
  var AS = [0.31, 0.57, 0.83, 1.29, 1.71, 2.13, 2.9, 4.1];
  function lb(p) {
    var d = scharD(p), felder = [{ id: 'x', art: 'fterm', vor: X + ' =', vars: ['a'] }, { id: 'y', art: 'fterm', vor: I('y') + ' =', vars: ['a'] }], sx = GW.parseF(d.x, ['a']), sy = GW.parseF(d.y, ['a']);
    function gl(soll) { return function (ast) { return AS.every(function (a) { return nah(GW.fWert(ast, a), GW.fWert(soll, a)); }); }; }
    var tipp = I('a') + ' wie eine feste Zahl behandeln: ' + FA1 + ' = 0 nach ' + X + ' auflösen.';
    return { frage: 'Gegeben ist die Funktionenschar mit ' + nowr(I('a') + ' > 0') + '. Bestimmen Sie die Koordinaten des Extrempunkts' + (d.pos ? ' mit ' + nowr(X + ' > 0') : '') + ' in Abhängigkeit von ' + I('a') + '.', term: FA + ' = ' + HA(d.f) + (d.def ? ' (' + X + ' > 0)' : ''), felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { x: gl(sx), y: gl(sy) }, function (id) { return id === 'x' ? tipp : 'Die Extremstelle passt. Setzen Sie sie in ' + FA + ' ein, nicht in die Ableitung.'; }),
      loesung: nowr('(' + HV(d.x, 'a') + ' | ' + HV(d.y, 'a') + ')'), weg: [FA1 + ' = ' + HA(d.f1), FA1 + ' = 0 ⇔ ' + d.gl + ' ⇔ ' + X + ' = ' + HV(d.x, 'a'), 'Einsetzen in ' + FA + ': ' + I('y') + ' = ' + HV(d.y, 'a')], muster: { x: d.x, y: d.y }, stoer: { x: d.x, y: d.y + '+1' }, sig: 'lb|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lb', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Nach a statt nach x abgeleitet', 'y-Koordinate vergessen'], nr: 313, titel: 'Extrempunkt einer Funktionenschar', make: lb,
    gen: function (r) { return lb({ v: r.pick(['xe', 'xq', 'pa', 'ln', 'ex', 'ku']), k: r.intNZ(-6, 6) }); } });

  /* ===== lc – ganzrationale Funktion aus Bedingungen =====  p = { v: 'par'|'sym'|'wen'|'ber', k, u, w } */
  function lcD(p) {
    var k = p.k, u = p.u, c, B, txt, an;
    if (p.v === 'par') { c = [k * u * u + p.w, -2 * k * u, k]; var x1 = u + (u > 0 ? -1 : 1) * p.s; B = [[0, u, 'Extrempunkt'], [1, u, 'Extrempunkt'], [0, x1, 'Punkt']]; txt = 'zweiten Grades hat den Extrempunkt ' + P('E', u, p.w) + ' und geht durch den Punkt ' + P('A', x1, pW(c, x1)) + '.'; an = 'ax^2+bx+c'; }
    else if (p.v === 'sym') { c = [0, -3 * k * u * u, 0, k]; B = [[0, u, 'Extrempunkt'], [1, u, 'Extrempunkt']]; txt = 'dritten Grades ist punktsymmetrisch zum Ursprung und hat den Extrempunkt ' + P('E', u, pW(c, u)) + '.'; an = 'ax^3+bx'; }
    else if (p.v === 'wen') { c = [0, p.w, -3 * k * u, k]; B = [[0, 0, 'Ursprung'], [1, 0, 'Steigung im Ursprung'], [0, u, 'Wendepunkt'], [2, u, 'Wendepunkt']]; txt = 'dritten Grades geht durch den Ursprung und hat dort die Steigung ' + z(p.w) + '. Der Wendepunkt ist ' + P('W', u, pW(c, u)) + '.'; an = 'ax^3+bx^2+cx+d'; }
    else { c = [0, 0, -3 * k * u, 2 * k]; B = [[0, 0, 'Berührung im Ursprung'], [1, 0, 'Berührung im Ursprung'], [0, u, 'Extrempunkt'], [1, u, 'Extrempunkt']]; txt = 'dritten Grades berührt im Ursprung die ' + X + '-Achse und hat den Extrempunkt ' + P('E', u, pW(c, u)) + '.'; an = 'ax^3+bx^2+cx+d'; }
    return { c: c, B: B, txt: txt, an: an };
  }
  var FS = ['<i>f</i>', F1, F2];
  function abn(c, n) { for (var i = 0; i < n; i++) c = abl(c); return c.length ? c : [Q(0)]; }
  function numAbl(ast, x, n) { var h = n === 2 ? 1e-3 : 1e-4, f = function (t) { return GW.fWert(ast, t); }; return n === 0 ? f(x) : n === 1 ? (f(x + h) - f(x - h)) / (2 * h) : (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); }
  function lc(p) {
    var d = lcD(p), c = d.c, fn = A3.pFn(c), txtB = d.B.map(function (b) { return nowr(FS[b[0]] + '(' + z(b[1]) + ') = ' + z(pW(abn(c, b[0]), b[1]))) + ' (' + b[2] + ')'; }), tipp = 'Jede Angabe in eine Gleichung übersetzen: Punkt ⇒ ' + I('f') + ', Extremstelle ⇒ ' + F1 + ' = 0, Wendestelle ⇒ ' + F2 + ' = 0.';
    var soll = pT(c), an = GW.fHTML(GW.parseF(d.an, ['a', 'b', 'c', 'd', 'x']));
    return { frage: 'Bestimmen Sie den Funktionsterm.', term: 'Der Graph einer ganzrationalen Funktion ' + I('f') + ' ' + d.txt, satz: true, felder: [FT(FX + ' =')], tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return leerOder(r); if (GW.fGleich(r.ast, fn)) return { ok: true };
        for (var i = 0; i < d.B.length; i++) { var b = d.B[i], v = numAbl(r.ast, b[1], b[0]), s = pW(abn(c, b[0]), b[1]).val(); if (!(Math.abs(v - s) < 1e-3 * Math.max(1, Math.abs(s)))) return { ok: false, tipp: 'Bei Ihrem Term stimmt die Bedingung ' + txtB[i] + ' noch nicht.' }; }
        return { ok: false, tipp: 'Die einzelnen Bedingungen passen, aber der Grad oder die Symmetrie stimmt nicht. ' + tipp };
      },
      loesung: FX + ' = ' + H(soll), weg: ['Ansatz: ' + FX + ' = ' + an, 'Bedingungen: ' + txtB.join(', '), 'Gleichungssystem lösen: ' + FX + ' = ' + H(soll)], muster: { a: soll }, stoer: { a: soll + '+x^2' }, sig: 'lc|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lc', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['f statt f′ gleich 0 gesetzt', 'Bedingung vergessen'], nr: 314, titel: 'Funktion aus Bedingungen bestimmen', make: lc,
    gen: function (r) {
      var v = r.pick(['par', 'sym', 'wen', 'ber']);
      if (v === 'par') return lc({ v: v, k: r.pick([-3, -2, -1, 1, 2, 3]), u: r.intNZ(-4, 4), w: r.int(-5, 6), s: r.int(1, 2) });
      return lc({ v: v, k: r.pick(v === 'wen' ? [-2, -1, 1, 2] : [-3, -2, -1, 1, 2, 3]), u: r.pick([-2, -1, 1, 2]), w: r.intNZ(-6, 6) });
    } });

  /* ===== ld – f(x) = a·e^(bx) aus zwei Punkten =====  p = { a, q (Wert e^b·s als ganze Zahl), s, x0 } mit q = e^(b·s) */
  function ld(p) {
    var x0 = p.x0 ? p.s : 0, x1 = x0 + p.s, y0 = p.x0 ? p.a * p.q : p.a, y1 = y0 * p.q, inv = p.inv; if (inv) { var h = y0; y0 = y1; y1 = h; }   // inv: Abnahme
    var aa = inv ? (p.x0 ? p.a * p.q * p.q * p.q : y0) : p.a, b = (inv ? '-' : '') + 'ln(' + p.q + ')' + (p.s === 1 ? '' : '/' + p.s), felder = [ZF('a', I('a') + ' ='), FK(I('b') + ' =', 'b')], tipp = 'Beide Punkte einsetzen und die Gleichungen durcheinander teilen, dann fällt ' + I('a') + ' weg. ' + I('b') + ' folgt mit dem natürlichen Logarithmus.';
    var bw = wertK(b), quo = inv ? GW.q(Q(1, p.q)) : p.q, eb = '<i>e</i><sup>' + (p.s === 1 ? '' : p.s) + '<i>b</i></sup>';
    return { frage: 'Der Graph von ' + nowr(FX + ' = ' + I('a') + ' · <i>e</i><sup><i>bx</i></sup>') + ' geht durch ' + P('P', x0, y0) + ' und ' + P('Q', x1, y1) + '. Bestimmen Sie ' + I('a') + ' und ' + I('b') + ' (exakt).', term: '', felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { a: aa, b: bw }, function (id, v) { return id === 'a' ? (p.x0 && nah(v.a, y0) ? I('a') + ' ist der Funktionswert an der Stelle 0, nicht an der Stelle ' + x0 + '. ' + tipp : tipp) : nah(v.b, -bw) ? 'Vorzeichen von ' + I('b') + ' prüfen: Die Funktionswerte ' + (inv ? 'nehmen ab.' : 'nehmen zu.') : nah(v.b, inv ? 1 / p.q : p.q) ? 'Das ist ' + eb + '. Es fehlt noch der Logarithmus.' : p.s > 1 && nah(v.b, bw * p.s) ? 'Noch durch ' + p.s + ' teilen: Aus ' + eb + ' = ' + quo + ' folgt ' + p.s + I('b') + ' = ln ' + (inv ? '(' + quo + ')' : quo) + '.' : tipp; }),
      loesung: I('a') + ' = ' + aa + ', ' + I('b') + ' = ' + H(b), weg: (p.x0 ? [] : [I('f') + '(0) = ' + I('a') + ' = ' + aa]).concat([I('f') + '(' + x1 + ') : ' + I('f') + '(' + x0 + ') = ' + eb + ' = ' + y1 + ' : ' + y0 + ' = ' + quo, (p.s === 1 ? '' : p.s) + I('b') + ' = ln ' + (inv ? '(' + quo + ') = ' + M + ' ln ' + p.q : p.q) + (p.s === 1 ? '' : ' ⇒ ' + I('b') + ' = ' + H(b))], p.x0 ? [I('a') + ' = ' + I('f') + '(' + x0 + ') : ' + eb + ' = ' + y0 + ' : ' + (inv ? '(' + quo + ')' : quo) + ' = ' + aa] : []),
      muster: { a: String(aa), b: b }, sig: 'ld|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'ld', op: 'bestimmen', afb: 'II', k: ['K3', 'K5'], fehler: ['Logarithmus vergessen', 'Nicht durch den Abstand der Stellen geteilt'], nr: 315, titel: 'Exponentialfunktion durch zwei Punkte', make: ld,
    gen: function (r) { return ld({ a: r.int(1, 9), q: r.pick([2, 3, 4, 5, 6]), s: r.int(1, 5), x0: r.chance(0.4) ? 1 : 0, inv: r.chance(0.4) ? 1 : 0 }); } });

  /* ===== lh – Rechteck unter einem Graphen =====  p = { v: 'par'|'ger'|'exp', k (Q-Paar), u, m } */
  function lh(p) {
    var f, u, A, zf, zf1, gl, wo, tipp = 'Zielfunktion aufstellen: Flächeninhalt = Breite · Höhe, Höhe = ' + I('f') + '(' + I('u') + '). Dann ableiten und 0 setzen.';
    if (p.v === 'par') { var k = Q(p.k[0], p.k[1]), c = k.mul(Q(3 * p.u * p.u)); f = pT([c, 0, k.neg()]); u = String(p.u); A = k.mul(Q(4 * p.u * p.u * p.u)); zf = '2u*(' + pT([c, 0, k.neg()], 'u') + ')'; zf1 = pT([c.mul(Q(2)), 0, k.mul(Q(-6))], 'u'); wo = 'Ein Rechteck liegt mit einer Seite auf der ' + X + '-Achse. Die beiden anderen Ecken ' + nowr('(' + M + I('u') + ' | ' + I('f') + '(' + I('u') + '))') + ' und ' + nowr('(' + I('u') + ' | ' + I('f') + '(' + I('u') + '))') + ' liegen mit ' + I('u') + ' > 0 oberhalb der ' + X + '-Achse auf dem Graphen von ' + I('f') + '.'; }
    else { wo = 'Ein Rechteck hat die Ecken ' + nowr('(0 | 0)') + ', ' + nowr('(' + I('u') + ' | 0)') + ', ' + nowr('(' + I('u') + ' | ' + I('f') + '(' + I('u') + '))') + ' und ' + nowr('(0 | ' + I('f') + '(' + I('u') + '))') + ' mit ' + I('u') + ' > 0' + (p.v === 'ger' ? ' und ' + I('f') + '(' + I('u') + ') > 0.' : '.');
      if (p.v === 'ger') { f = pT([2 * p.m * p.u, -p.m]); u = String(p.u); A = Q(p.m * p.u * p.u); zf = 'u*(' + pT([2 * p.m * p.u, -p.m], 'u') + ')'; zf1 = pT([2 * p.m * p.u, -2 * p.m], 'u'); }
      else { var ex = p.u === 1 ? '-x' : '-x/' + p.u, eu = ex.replace('x', 'u'); f = kz(p.m, 'e^(' + ex + ')'); u = String(p.u); A = null; zf = kz(p.m, 'u*e^(' + eu + ')'); zf1 = kz(p.m, '(1-' + (p.u === 1 ? 'u' : 'u/' + p.u) + ')*e^(' + eu + ')'); } }
    var At = A ? A.toString() : p.m * p.u + '/e', felder = [ZF('u', I('u') + ' ='), FK(I('A') + ' =', 'a')], fw = p.v === 'exp' ? p.m / Math.E : p.v === 'ger' ? p.m * p.u : A.val() / (2 * p.u);
    return { frage: wo + ' Bestimmen Sie ' + I('u') + ' so, dass der Flächeninhalt am größten ist, und geben Sie diesen größten Inhalt ' + I('A') + ' an (exakt).', term: FX + ' = ' + H(f), felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { u: +u, a: wertK(At) }, function (id, v) { return id === 'u' ? tipp : nah(v.a, fw) ? 'Das ist die Höhe ' + I('f') + '(' + I('u') + '). Es fehlt noch die Breite.' : p.v === 'par' && nah(v.a, A.val() / 2) ? 'Das ist nur die rechte Hälfte. Das Rechteck ist 2' + I('u') + ' breit.' : I('u') + ' passt. Jetzt ' + I('u') + ' in die Zielfunktion ' + I('A') + '(' + I('u') + ') einsetzen.'; }),
      loesung: I('u') + ' = ' + u + ', ' + I('A') + ' = ' + H(At), weg: ['Zielfunktion: ' + I('A') + '(' + I('u') + ') = ' + HV(zf, 'u'), I('A') + '′(' + I('u') + ') = ' + HV(zf1, 'u') + ' = 0 ⇒ ' + I('u') + ' = ' + u + ' (' + I('u') + ' > 0)', I('A') + '(' + u + ') = ' + H(At)], muster: { u: u, a: At }, sig: 'lh|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lh', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Breite u statt 2u', 'Höhe statt Flächeninhalt angegeben'], nr: 316, titel: 'Größtes Rechteck unter einem Graphen', make: lh,
    gen: function (r) { var v = r.pick(['par', 'par', 'ger', 'exp']); return lh(v === 'par' ? { v: v, k: r.pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [1, 4]]), u: r.int(1, 5) } : { v: v, m: r.int(1, 8), u: r.int(1, 6) }); } });

  /* ===== li – Extremwertproblem im Sachzusammenhang =====  p = { v: 'zaun'|'zaun2'|'kiste'|'preis'|'becken', … } */
  function li(p) {
    var fr, felder, sx, sy, weg, tipp, fallen = {}, n;
    if (p.v === 'zaun' || p.v === 'zaun2') {
      n = p.v === 'zaun' ? 2 : 3; var Lg = 2 * n * p.x, b = n * p.x; sx = p.x; sy = p.x * b;
      fr = 'Eine rechteckige Weide grenzt mit einer Seite an eine lange Hauswand, dort ist kein Zaun nötig. ' + (n === 2 ? '' : 'Ein weiterer Zaun senkrecht zur Wand teilt sie in zwei Teile. ') + 'Insgesamt stehen ' + Lg + ' m Zaun zur Verfügung. Bestimmen Sie die Länge ' + X + ' der Zaunstücke senkrecht zur Wand, für die die Fläche am größten ist, und diesen Flächeninhalt.';
      felder = [ZF('x', X + ' =', 'm'), ZF('a', I('A') + ' =', 'm²')]; tipp = 'Nebenbedingung: ' + n + X + ' + ' + I('y') + ' = ' + Lg + ' (' + I('y') + ' parallel zur Wand). Damit ' + I('A') + ' nur durch ' + X + ' ausdrücken.';
      weg = ['Nebenbedingung: ' + I('y') + ' = ' + H(pT([Lg, -n])), 'Zielfunktion: ' + I('A') + '(' + X + ') = ' + H('x*(' + pT([Lg, -n]) + ')'), I('A') + '′(' + X + ') = ' + H(pT([Lg, -2 * n])) + ' = 0 ⇒ ' + X + ' = ' + sx, I('A') + '(' + sx + ') = ' + sx + ' · ' + b + ' = ' + sy];
    } else if (p.v === 'kiste') {
      var s = 6 * p.x; sx = p.x; sy = 16 * p.x * p.x * p.x; fr = 'Aus einem quadratischen Karton mit der Seitenlänge ' + s + ' cm werden an den Ecken Quadrate der Seitenlänge ' + X + ' cm ausgeschnitten. Die Ränder werden zu einer oben offenen Schachtel hochgeklappt. Bestimmen Sie ' + X + ' für das größte Volumen und dieses Volumen.';
      felder = [ZF('x', X + ' =', 'cm'), ZF('a', I('V') + ' =', 'cm³')]; tipp = 'Die Grundfläche hat die Seitenlänge ' + H(pT([s, -2])) + ', die Höhe ist ' + X + '.';
      weg = ['Zielfunktion: ' + I('V') + '(' + X + ') = ' + H('x*(' + pT([s, -2]) + ')^2') + ' für 0 &lt; ' + X + ' &lt; ' + s / 2, I('V') + '′(' + X + ') = ' + H('(' + pT([s, -2]) + ')(' + pT([s, -6]) + ')') + ' = 0 ⇒ ' + X + ' = ' + sx + ' (' + X + ' = ' + s / 2 + ' ergibt ' + I('V') + ' = 0)', I('V') + '(' + sx + ') = ' + sx + ' · ' + 4 * sx + '² = ' + sy];
    } else if (p.v === 'preis') {
      var N0 = p.n * (p.p + 2 * p.x); sx = p.p + p.x; sy = sx * p.n * (p.p + p.x); fr = 'Bei einem Eintrittspreis von ' + p.p + ' € kommen ' + N0 + ' Personen zu einem Konzert. Mit jedem Euro mehr kommen ' + p.n + ' Personen weniger. Bestimmen Sie den Preis mit der größten Einnahme und diese Einnahme.';
      felder = [ZF('x', 'Preis:', '€'), ZF('a', 'Einnahme:', '€')]; tipp = 'Mit ' + X + ' = Preiserhöhung in Euro: Einnahme = Preis · Personenzahl = ' + H('(' + p.p + '+x)(' + N0 + '-' + kz(p.n, 'x') + ')') + '. Gefragt ist der Preis, nicht die Erhöhung.';
      fallen.x = [p.x, 'Das ist die Preiserhöhung. Gefragt ist der neue Preis.'];
      weg = ['Preiserhöhung ' + X + ' (in €): ' + I('E') + '(' + X + ') = ' + H('(' + p.p + '+x)(' + N0 + '-' + kz(p.n, 'x') + ')') + ' = ' + H(pT([p.p * N0, N0 - p.n * p.p, -p.n])), I('E') + '′(' + X + ') = ' + H(pT([N0 - p.n * p.p, -2 * p.n])) + ' = 0 ⇒ ' + X + ' = ' + p.x + ', Preis ' + sx + ' €', 'Einnahme: ' + sx + ' € · ' + p.n * sx + ' = ' + sy + ' €'];
    } else {
      var V = 4 * p.x * p.x * p.x; sx = 2 * p.x; sy = 12 * p.x * p.x; fr = 'Ein oben offener Behälter mit quadratischer Grundfläche (Seitenlänge ' + X + ') soll ' + V + ' dm³ fassen. Bestimmen Sie ' + X + ' für den kleinsten Materialverbrauch und die zugehörige Oberfläche (Boden und vier Wände).';
      felder = [ZF('x', X + ' =', 'dm'), ZF('a', I('O') + ' =', 'dm²')]; tipp = 'Nebenbedingung: ' + H('x^2') + ' · ' + I('h') + ' = ' + V + '. Oberfläche: Boden ' + H('x^2') + ' und vier Wände ' + X + ' · ' + I('h') + '.';
      weg = ['Nebenbedingung: ' + I('h') + ' = ' + H(V + '/x^2'), 'Zielfunktion: ' + I('O') + '(' + X + ') = ' + H('x^2+' + 4 * V + '/x'), I('O') + '′(' + X + ') = ' + H('2x-' + 4 * V + '/x^2') + ' = 0 ⇒ ' + H('x^3') + ' = ' + 2 * V + ' ⇒ ' + X + ' = ' + sx, I('O') + '(' + sx + ') = ' + sx * sx + ' + ' + 4 * V / sx + ' = ' + sy];
    }
    return { frage: fr, term: '', felder: felder, tipp: tipp, pruefe: pruefMehr(felder, { x: sx, a: sy }, function (id, v) { return id === 'x' ? (fallen.x && nah(v.x, fallen.x[0]) ? fallen.x[1] : tipp) : 'Der erste Wert passt. Setzen Sie ihn in die Zielfunktion ein. ' + tipp; }),
      loesung: felder.map(function (f, i) { return f.vor + ' ' + (i ? sy : sx) + ' ' + f.nach; }).join(', '), weg: weg, muster: { x: String(sx), a: String(sy) }, sig: 'li|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'li', op: 'bestimmen', afb: 'II', k: ['K3', 'K5'], fehler: ['Nebenbedingung falsch aufgestellt', 'Nur die Stelle, nicht den Extremwert angegeben'], nr: 317, titel: 'Extremwertproblem im Sachzusammenhang', make: li,
    gen: function (r) { var v = r.pick(['zaun', 'zaun2', 'kiste', 'preis', 'becken']); return li(v === 'preis' ? { v: v, p: r.int(4, 20), x: r.int(1, 8), n: r.pick([5, 10, 15, 20]) } : { v: v, x: v === 'kiste' ? r.int(1, 6) : v === 'becken' ? r.int(1, 5) : r.int(3, 30) }); } });

  /* ===== lj – Randextremum =====  p = { c, u, o } (größter und kleinster Wert auf [u; o]) */
  function ljD(p) {   // Kandidaten: Ränder und innere Extremstellen (ganzzahlig, p.e)
    var W = [p.u].concat(p.e, [p.o]).map(function (x) { return { x: x, y: pW(p.c, x).val(), rand: x === p.u || x === p.o }; }), mx = Math.max.apply(null, W.map(function (w) { return w.y; })), mn = Math.min.apply(null, W.map(function (w) { return w.y; }));
    return { W: W, mx: mx, mn: mn };
  }
  function lj(p) {
    var d = ljD(p), felder = [ZF('g', 'größter Wert:'), ZF('k', 'kleinster Wert:')], inn = d.W.filter(function (w) { return !w.rand; }), iv = '[' + z(p.u) + ';\u00A0' + z(p.o) + ']', tipp = 'Die Funktionswerte an den Extremstellen im Inneren mit den Werten an den Rändern ' + X + ' = ' + z(p.u) + ' und ' + X + ' = ' + z(p.o) + ' vergleichen.';
    return { frage: 'Bestimmen Sie den größten und den kleinsten Funktionswert von ' + I('f') + ' auf dem Intervall ' + nowr(iv) + '.', term: FX + ' = ' + H(pT(p.c)), felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { g: d.mx, k: d.mn }, function (id, v) {
        var s = id === 'g' ? d.mx : d.mn, x = v[id]; if (inn.some(function (w) { return nah(w.y, x); })) return 'Das ist ein lokaler Extremwert im Inneren. Am Rand ' + (id === 'g' ? 'wird ein größerer' : 'wird ein kleinerer') + ' Wert erreicht.';
        if (d.W.some(function (w) { return nah(w.x, x) && nah(w.y, s); })) return 'Das ist die Stelle ' + X + '. Gefragt ist der Funktionswert.'; return tipp; }),
      loesung: 'größter Wert ' + z(d.mx) + ', kleinster Wert ' + z(d.mn), weg: [F1 + '(' + X + ') = ' + H(pT(abl(p.c))) + ' = 0 ⇒ im Inneren ' + p.e.map(function (x) { return X + ' = ' + z(x); }).join(' oder '), d.W.map(function (w) { return nowr(I('f') + '(' + z(w.x) + ') = ' + z(w.y) + (w.rand ? ' (Rand)' : '')); }).join(', '), 'Vergleich: größter Wert ' + z(d.mx) + ', kleinster Wert ' + z(d.mn)],
      muster: { g: String(d.mx), k: String(d.mn) }, sig: 'lj|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lj', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Ränder nicht geprüft', 'Stelle statt Wert angegeben'], nr: 318, titel: 'Größter und kleinster Wert auf einem Intervall', make: lj,
    gen: function (r) {
      for (;;) {
        var c, e; if (r.chance(0.35)) { var s = r.int(-3, 3), k = r.pick([-2, -1, 1, 2]); c = [k * s * s + r.int(-6, 6), -2 * k * s, k]; e = [s]; }
        else { var m = r.int(-1, 1), h = r.int(1, 2), g = r.pick([-1, 1]); /* g·((x−m)³ − 3h²(x−m)) + t */ c = [g * (-m * m * m + 3 * h * h * m) + r.int(-6, 6), g * (3 * m * m - 3 * h * h), -3 * m * g, g]; e = [m - h, m + h]; }
        var u = r.int(-5, 1), o = u + r.int(3, 6), p = { c: c, u: u, o: o, e: e.filter(function (x) { return x > u && x < o; }) }; if (!p.e.length) continue;
        var d = ljD(p), nurR = function (y) { return d.W.every(function (w) { return !nah(w.y, y) || w.rand; }); }; if (Math.max(d.mx, -d.mn) > 60 || !(nurR(d.mx) || nurR(d.mn))) continue; return lj(p);
      }
    } });

  /* ===== lk – Bestand und Änderungsrate =====  p = { v: 'lin'|'qu'|'pr', T, m, B0, s } */
  var KTX = [['In ein Becken fließt Wasser zu und ab. Die Änderungsrate der Wassermenge ist ', 'm³', 'Stunden', 'h', 'Zu Beginn sind ', ' m³ im Becken.', 'Wassermenge'], ['Ein Pufferspeicher wird geladen und entladen. Die Änderungsrate des Inhalts ist ', 'Liter', 'Minuten', 'min', 'Zu Beginn sind ', ' Liter im Speicher.', 'Inhalt'], ['In ein Freibad kommen und gehen Menschen. Die Änderungsrate der Besucherzahl ist ', 'Personen', 'Stunden', 'h', 'Zu Beginn sind ', ' Personen im Bad.', 'Besucherzahl']];
  function lk(p) {
    var k = KTX[p.s], T = p.T, r, R, zu, end = T + p.d;
    if (p.v === 'lin') { r = pT([p.m * T, -p.m], 't'); R = pT([0, p.m * T, Q(-p.m, 2)], 't'); zu = p.m * T * T / 2; }
    else if (p.v === 'qu') { r = pT([p.m * T * T, 0, -p.m], 't'); R = pT([0, p.m * T * T, 0, Q(-p.m, 3)], 't'); zu = 2 * p.m * T * T * T / 3; }
    else { r = pT([0, p.m * T, -p.m], 't'); R = pT([0, 0, Q(p.m * T, 2), Q(-p.m, 3)], 't'); zu = p.m * T * T * T / 6; }
    var felder = [ZF('t', I('t') + ' =', k[3]), ZF('b', k[6] + ':', k[1])], tipp = 'Der Bestand wächst, solange die Änderungsrate positiv ist. Er ist am größten, wenn ' + I('r') + '(' + I('t') + ') von + nach ' + M + ' wechselt. Den Zuwachs liefert das Integral von ' + I('r') + '.', rt = HV(r, 't');
    return { frage: k[0] + I('r') + '(' + I('t') + ') in ' + (k[1] === 'Personen' ? 'Personen pro Stunde' : k[1] + ' pro ' + k[2].slice(0, -1)) + ' für ' + nowr('0 ≤ ' + I('t') + ' ≤ ' + end) + ' (' + I('t') + ' in ' + k[2] + '). ' + k[4] + p.B0 + k[5] + ' Bestimmen Sie, wann der Bestand am größten ist und wie groß er dann ist.', term: I('r') + '(' + I('t') + ') = ' + rt, felder: felder, tipp: tipp,
      pruefe: pruefMehr(felder, { t: T, b: p.B0 + zu }, function (id, v) {
        if (id === 't') return (p.v === 'pr' && nah(v.t, T / 2)) || (p.v !== 'pr' && nah(v.t, 0)) ? 'Dort ist die Änderungsrate am größten, der Bestand wächst danach aber weiter. ' + tipp : tipp;
        return nah(v.b, zu) ? 'Das ist nur der Zuwachs. Der Anfangsbestand ' + p.B0 + ' kommt noch dazu.' : 'Der Zeitpunkt passt. Bestand = Anfangsbestand + ' + GW.integral('0', String(T), I('r') + '(' + I('t') + ')', 't') + '.'; }),
      loesung: 'nach ' + T + ' ' + k[3] + ', dann ' + (p.B0 + zu) + ' ' + k[1], weg: [I('r') + '(' + I('t') + ') = 0 für ' + I('t') + ' = ' + T + '. Vorher ist ' + I('r') + ' positiv, danach negativ.', 'Zuwachs: ' + GW.integral('0', String(T), '(' + rt + ')', 't') + ' = ' + GW.stammGrenzen(HV(R, 't'), '0', String(T)) + ' = ' + zu, 'Bestand: ' + p.B0 + ' + ' + zu + ' = ' + (p.B0 + zu)], muster: { t: String(T), b: String(p.B0 + zu) }, sig: 'lk|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lk', op: 'bestimmen', afb: 'II', k: ['K3', 'K6'], fehler: ['Größte Änderungsrate statt größter Bestand', 'Anfangsbestand vergessen'], nr: 319, titel: 'Bestand und Änderungsrate', make: lk,
    gen: function (r) {
      for (;;) { var v = r.pick(['lin', 'qu', 'pr']), T = r.int(2, 8), m = r.int(1, 8), zu = v === 'lin' ? m * T * T / 2 : v === 'qu' ? 2 * m * T * T * T / 3 : m * T * T * T / 6; if (zu !== Math.round(zu) || zu > 400 || zu < 4) continue; var B0 = 10 * r.int(1, 20), d = r.int(1, 2), e = T + d, R = v === 'lin' ? m * T * e - m * e * e / 2 : v === 'qu' ? m * T * T * e - m * e * e * e / 3 : m * T * e * e / 2 - m * e * e * e / 3; if (B0 + R < 0) continue;   // Bestand bleibt bis zum Ende ≥ 0
        return lk({ v: v, T: T, m: m, B0: B0, s: r.int(0, 2), d: d }); }
    } });

  /* ===== lm – Fehler finden =====  p = { v: 'bed'|'rand'|'prod'|'neben', … } */
  var ARTEN = [{ w: 'bed', h: 'Bedingung falsch übersetzt' }, { w: 'rand', h: 'Ränder des Intervalls nicht geprüft' }, { w: 'prod', h: 'Produktregel nicht beachtet' }, { w: 'neben', h: 'Nebenbedingung falsch aufgestellt' }];
  function lm(p) {
    var term, st, ri, k;
    if (p.v === 'bed') {
      var g3 = [nowr(I('f') + '(' + z(p.u) + ') = ' + z(p.y)), nowr(F1 + '(' + z(p.u) + ') = 0'), nowr(F2 + '(' + z(p.w) + ') = 0')], fa = [nowr(I('f') + '(' + z(p.y) + ') = ' + z(p.u)), nowr(I('f') + '(' + z(p.u) + ') = 0'), nowr(F1 + '(' + z(p.w) + ') = 0')];
      k = p.k; term = 'Gegeben: Extrempunkt ' + P('E', p.u, p.y) + ', Wendestelle ' + z(p.w) + '. Gesucht: Bedingungen für ' + I('f'); ri = g3; st = g3.map(function (x, i) { return i === k - 1 ? fa[i] : x; });
    } else if (p.v === 'rand') {
      var d = ljD(p), in_ = d.W.filter(function (w) { return !w.rand; }), hoch = in_[0], ro = d.W[d.W.length - 1]; k = 3; term = 'Gesucht: größter Wert von ' + FX + ' = ' + H(pT(p.c)) + ' auf ' + nowr('[' + z(p.u) + ';\u00A0' + z(p.o) + ']');
      st = [F1 + '(' + X + ') = ' + H(pT(abl(p.c))) + ' = 0 ⇒ ' + p.e.map(function (x) { return X + ' = ' + z(x); }).join(' oder '), 'Hochpunkt ' + P('H', hoch.x, hoch.y), 'Der größte Wert ist ' + z(hoch.y) + '.']; ri = [st[0], st[1], nowr(I('f') + '(' + z(ro.x) + ') = ' + z(ro.y)) + ' > ' + z(hoch.y) + ': Der größte Wert ist ' + z(ro.y) + '.'];
    } else if (p.v === 'prod') {
      var ex = p.b === 1 ? 'e^x' : p.b === -1 ? 'e^(-x)' : 'e^(' + p.b + 'x)'; k = 1; term = 'Gesucht: Extremstelle von ' + FX + ' = ' + H((p.a === 1 ? '' : p.a) + 'x*' + ex);
      st = [F1 + '(' + X + ') = ' + H(kz(p.a * p.b, ex)), H(ex) + ' ist nie 0.', 'Es gibt keine Extremstelle.']; ri = [F1 + '(' + X + ') = ' + H((p.a === 1 ? '' : p.a) + '(' + S([[1, ''], [p.b, 'x']]) + ')*' + ex), st[1], 'Extremstelle: ' + X + ' = ' + z(Q(-1, p.b))];
    } else {
      var Lg = 4 * p.x; k = 1; term = 'Gesucht: größte rechteckige Weide an einer Hauswand mit ' + Lg + ' m Zaun (' + X + ' senkrecht zur Wand)';
      var fo = function (n) { return [nowr(kz(n, 'x').replace('x', X) + ' + ' + I('y') + ' = ' + Lg), I('A') + '(' + X + ') = ' + H('x*(' + pT([Lg, -n]) + ')'), I('A') + '′(' + X + ') = 0 ⇒ ' + X + ' = ' + Lg / (2 * n)]; }; st = fo(1); ri = fo(2);
    }
    return GW.fehlerAufgabe({ term: term, schritte: st, k: k, art: p.v, arten: ARTEN, richtig: ri, sig: 'lm|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'lm', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Bedingung falsch übersetzt', 'Rand vergessen', 'Produktregel vergessen', 'Nebenbedingung falsch'], nr: 320, titel: 'Fehler finden: Anwendungen', make: lm,
    gen: function (r) {
      var v = r.pick(['bed', 'rand', 'prod', 'neben']);
      if (v === 'bed') for (;;) { var u = r.intNZ(-4, 4), y = r.intNZ(-6, 6), w = r.int(-3, 3); if (u !== w && u !== y) return lm({ v: v, u: u, y: y, w: w, k: r.int(1, 3) }); }
      if (v === 'rand') for (;;) { var h = r.int(1, 2), t = r.int(-6, 6), uu = -h - r.int(1, 2), o = 2 * h + r.int(1, 2), p = { v: v, c: [t, -3 * h * h, 0, 1], u: uu, o: o, e: [-h, h] }; if (pW(p.c, o).val() <= 60) return lm(p); }
      if (v === 'prod') return lm({ v: v, a: r.int(1, 5), b: r.pick([-4, -3, -2, -1, 1, 2, 3, 4]) });
      return lm({ v: v, x: r.int(3, 30) });
    } });

  /* ===== lo – Umkehraufgabe: Funktion mit Extrempunkt =====  p = { u, k, v } (Muster k(x−u)² + v, y-Achsenabschnitt c) */
  function lo(p) {
    var c = p.k * p.u * p.u + p.v, hoch = p.k < 0, mus = pT([c, -2 * p.k * p.u, p.k]), tipp = 'Einfach geht es mit der Scheitelform ' + FX + ' = ' + I('k') + '(' + X + ' ' + M + ' ' + zk(p.u) + ')² ' + (p.v < 0 ? M : '+') + ' ' + Math.abs(p.v) + '. ' + I('k') + ' folgt aus ' + I('f') + '(0) = ' + z(c) + '.';
    return { frage: 'Geben Sie den Term einer Funktion ' + I('f') + ' an, deren Graph den ' + (hoch ? 'Hochpunkt ' : 'Tiefpunkt ') + P(hoch ? 'H' : 'T', p.u, p.v) + ' hat und die ' + I('y') + '-Achse bei ' + z(c) + ' schneidet.', term: '', felder: [FT(FX + ' =')], tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return leerOder(r); var f = function (x) { return GW.fWert(r.ast, x); }, y = f(p.u);
        if (!isFinite(y) || Math.abs(y - p.v) > 1e-7) return { ok: false, tipp: 'Der Punkt ' + P(hoch ? 'H' : 'T', p.u, p.v) + ' liegt nicht auf dem Graphen. ' + tipp };
        var ok = [1e-2, 3e-3].every(function (h) { return [f(p.u + h), f(p.u - h)].every(function (t) { return isFinite(t) && (hoch ? t < y - 1e-13 : t > y + 1e-13); }); }), st = numAbl(r.ast, p.u, 1);
        if (!ok) return { ok: false, tipp: Math.abs(st) > 1e-3 ? 'Der Punkt liegt auf dem Graphen, aber ' + F1 + '(' + z(p.u) + ') ist nicht 0.' : 'An dieser Stelle liegt kein ' + (hoch ? 'Hochpunkt' : 'Tiefpunkt') + '. Vorzeichen des Faktors vor ' + H('x^2') + ' prüfen.' };
        if (!isFinite(f(0)) || Math.abs(f(0) - c) > 1e-7) return { ok: false, tipp: 'Der ' + (hoch ? 'Hochpunkt' : 'Tiefpunkt') + ' passt. ' + I('f') + '(0) muss noch ' + z(c) + ' sein.' };
        return { ok: true };
      },
      loesung: 'zum Beispiel ' + FX + ' = ' + H(mus) + ' (viele Lösungen sind möglich)', weg: ['Ansatz: ' + FX + ' = ' + I('k') + '(' + X + ' ' + M + ' ' + zk(p.u) + ')² ' + (p.v < 0 ? M : '+') + ' ' + Math.abs(p.v), I('f') + '(0) = ' + (p.u * p.u === 1 ? '' : p.u * p.u) + I('k') + ' ' + (p.v < 0 ? M : '+') + ' ' + Math.abs(p.v) + ' = ' + z(c) + ' ⇒ ' + I('k') + ' = ' + z(p.k), FX + ' = ' + H(mus)], muster: { a: mus }, stoer: { a: pT([c, 2 * p.k * p.u, p.k]) }, sig: 'lo|' + JSON.stringify(p), daten: p };
  }
  typ({ id: 'lo', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Hoch- und Tiefpunkt verwechselt', 'Zweite Bedingung vergessen'], nr: 321, titel: 'Umkehraufgabe: Funktion mit Extrempunkt', make: lo,
    gen: function (r) { return lo({ u: r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), v: r.intNZ(-6, 6), k: r.pick([-3, -2, -1, 1, 2, 3]) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
