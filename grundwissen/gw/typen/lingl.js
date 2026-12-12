/* Grundwissen-Trainer – Lineare Gleichungen (M7 LB 3). Code: MIT · mathe-gra (GRA)
   Antwort als Lösungsmenge: Zahl, „keine Lösung“ (L = { }) oder „alle Zahlen“ (L = ℚ). */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−', lin = GW.lin;
  function H(s) { return GW.termH(s, ['x']); }
  function lk(p) { return [P.koef(p, 'x1'), P.koef(p, '')]; } // [Koeffizient von x, Konstante]
  function LHTML(art, s) { return art === 'eine' ? 'L = {' + GW.q(s) + '}' : art === 'leer' ? 'L = { }' : 'L = ℚ'; }
  function axb(a, b) { return GW.summe([[a, '<i>x</i>'], [b, '']]); }
  function opText(q, mitX) { // „| − 2x“ bzw. „| + 7“
    return '| ' + (q.n < 0 ? '+ ' : M + ' ') + (mitX && q.abs().eq(Q(1)) ? '' : GW.q(q.abs())) + (mitX ? '<i>x</i>' : '');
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
    if (erg.art !== 'eine') return { ok: false, tipp: 'Probe: ' + GW.q(z.q) + ' einsetzen. Beide Seiten vollständig vereinfachen – was passiert mit <i>x</i>?' };
    if (z.q.eq(erg.s)) return { ok: true };
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    return { ok: false, tipp: 'Probe machen: ' + GW.q(z.q) + ' für <i>x</i> einsetzen – links und rechts muss dasselbe herauskommen.' };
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
  GW.typ({ id: 'g1', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Vorzeichenfehler beim Umformen (nicht auf beiden Seiten dasselbe)', 'Durch den Faktor multipliziert statt geteilt'], nr: 14, titel: 'Lineare Gleichungen lösen', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: g1,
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
  GW.typ({ id: 'g2', op: 'lösen', afb: 'II', k: ['K5', 'K1'], fehler: ['Klammer nur beim ersten Summanden aufgelöst', 'Sonderfälle (keine bzw. alle Zahlen) nicht erkannt'], nr: 15, titel: 'Gleichungen mit Klammern, Sonderfälle', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: g2,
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

  /* ===== Ausbau 2: AFB II/III ===== */
  var ARTEN_G = [
    { w: 'klammer', h: 'Klammer nur beim ersten Summanden aufgelöst' },
    { w: 'seite', h: 'Nicht auf beiden Seiten dasselbe gerechnet (Vorzeichen)' },
    { w: 'teilen', h: 'Multipliziert statt dividiert' },
    { w: 'menge', h: 'Lösungsmenge falsch angegeben' }
  ];
  function gl(A, B, C, D) { return [lin([[A, 'x'], [B, '']]), lin([[C, 'x'], [D, '']])]; }   // Parser-Text links/rechts
  /* gf – Fehler finden beim Lösen einer linearen Gleichung (Schritte als Paare [links, rechts, Rechenschritt]) */
  function gf(p) {
    function lauf(fehler) {
      var z = [], A, B = p.m * p.k, C = p.c, D = p.d, k = 0;
      if (p.v === 'kl') { A = p.k; if (fehler === 'klammer') { B = p.m; k = 1; } z.push(gl(A, B, C, D).concat([''])); }
      else { A = p.a; B = p.b; }
      var st = z.length;
      // |− Cx
      var A2 = fehler === 'seite1' ? A + C : A - C; if (fehler === 'seite1') k = st + 1;
      z.push(gl(A2, B, 0, D).concat([opText(Q(C), true)]));
      // |− B
      var D2 = fehler === 'seite2' ? D + B : D - B; if (fehler === 'seite2') k = st + 2;
      z.push(gl(A2, 0, 0, D2).concat([opText(Q(B), false)]));
      // |: A2
      var x = fehler === 'teilen' ? Q(D2 * A2) : Q(D2, A2); if (fehler === 'teilen') k = st + 3;
      z.push(['x', x.toString(), '| : ' + GW.zk(Q(A2))]);
      return { z: z, k: k, x: x };
    }
    var ok = lauf(''), bad = lauf(p.err), li0 = p.v === 'kl' ? lin([[p.k, '']]) + '(x' + (p.m < 0 ? '' : '+') + p.m + ')' : lin([[p.a, 'x'], [p.b, '']]), re0 = lin([[p.c, 'x'], [p.d, '']]);
    function zeile(s, i, alle) { var op = i + 1 < alle.length ? alle[i + 1][2] : ''; return H(s[0]) + ' = ' + H(s[1]) + (op ? '<span class="op">' + op + '</span>' : ''); }
    var kopf = H(li0) + ' = ' + H(re0) + '<span class="op">' + (p.v === 'kl' ? 'Klammer auflösen' : bad.z[0][2]) + '</span>';
    var zb = bad.z.map(function (s, i, a) { return zeile(s, i, a); }).concat(['L = {' + GW.q(bad.x) + '}']);
    var zo = ok.z.map(function (s, i, a) { return zeile(s, i, a); }).concat(['L = {' + GW.q(ok.x) + '}']);
    return GW.fehlerAufgabe({ term: kopf, schritte: zb, k: bad.k, art: p.err.replace(/\d/, ''), arten: ARTEN_G, richtig: [kopf].concat(zo),
      sig: 'gf|' + JSON.stringify(p), daten: { p: p, li: li0, re: re0, ok: ok.z.map(function (s) { return s[0] + '=' + s[1]; }), bad: bad.z.map(function (s) { return s[0] + '=' + s[1]; }), k: bad.k, x: ok.x.toString() } });
  }
  GW.typ({ id: 'gf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Folgefehler für den eigentlichen Fehler gehalten', 'Rechenschritt rechts neben der Zeile nicht mit der nächsten Zeile verglichen'],
    nr: 29, titel: 'Fehler finden: Gleichungen lösen', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: gf,
    gen: function (r) {
      for (;;) {
        var kl = r.chance(0.5), p = { v: kl ? 'kl' : 'ein', c: r.intNZ(-5, 5), err: '' }, A, B, s = r.intNZ(-9, 9);
        if (kl) { p.k = r.int(2, 6) * r.sign(); p.m = r.intNZ(-7, 7); A = p.k; B = p.k * p.m; }
        else { p.a = r.intNZ(-8, 8); p.b = r.intNZ(-12, 12); A = p.a; B = p.b; }
        if (A === p.c || A + p.c === 0 || Math.abs(A - p.c) === 1) continue;
        p.d = (A - p.c) * s + B; if (Math.abs(p.d) > 40 || p.d === 0) continue;
        var mg = ['seite1', 'seite2', 'teilen']; if (kl && p.m !== p.k * p.m) mg.push('klammer', 'klammer');
        p.err = r.pick(mg);
        if (p.err === 'seite2' && B === 0) continue;
        if (p.err === 'klammer' && (A - p.c) === 0) continue;
        return gf(p);
      }
    } });

  /* gu – Umkehraufgabe: Gleichung mit vorgegebener Lösungsmenge angeben */
  function gu(p) {
    var ziel = p.art === 'eine' ? 'die Lösungsmenge L = {' + GW.q(Q(p.s)) + '}' : p.art === 'leer' ? '<b>keine</b> Lösung (L = { })' : '<b>alle</b> Zahlen als Lösung (L = ℚ)';
    var muster = p.art === 'leer' ? '2x+1=2x+3' : p.art === 'alle' ? '2(x+3)=2x+6' : '3x' + (p.b < 0 ? '' : '+') + p.b + '=2x' + (p.b + p.s < 0 ? '' : '+') + (p.b + p.s);
    var stoer = p.art === 'leer' ? '2(x+3)=2x+6' : p.art === 'alle' ? '2x+1=2x+3' : '3x' + (p.b < 0 ? '' : '+') + p.b + '=2x' + (p.b + p.s + 1 < 0 ? '' : '+') + (p.b + p.s + 1);
    return {
      frage: 'Eine lineare Gleichung angeben, die ' + ziel + ' hat. Auf <b>beiden</b> Seiten soll <i>x</i> vorkommen. (Es gibt viele richtige Antworten.)',
      term: '', felder: [{ id: 'a', art: 'gleichung', vars: ['x'] }],
      tipp: p.art === 'eine' ? 'Mit der Lösung anfangen: x = ' + GW.zahl(p.s) + ', dann auf beiden Seiten dasselbe rechnen, z. B. „+ 2x“.' : p.art === 'leer' ? 'Die x-Glieder sollen sich beim Umformen wegheben – und dann soll eine <b>falsche</b> Aussage übrig bleiben (z. B. 1 = 3).' : 'Beide Seiten sollen nach dem Vereinfachen genau gleich sein.',
      pruefe: function (w) {
        var g = GW.leseGleichung(w.a, ['x']); if (g.ungueltig) return g;
        if (P.grad(g.L, 'x') > 1 || P.grad(g.R, 'x') > 1) return { ok: false, tipp: 'Eine <b>lineare</b> Gleichung: kein x², nur x.' };
        if (P.grad(g.L, 'x') < 1 || P.grad(g.R, 'x') < 1) return { ok: false, tipp: 'Auf beiden Seiten soll <i>x</i> vorkommen (nach dem Vereinfachen).' };
        var l = GW.linLoesung(g.L, g.R);
        if (l.art === p.art && (l.art !== 'eine' || l.s.eq(Q(p.s)))) return { ok: true };
        var hat = l.art === 'eine' ? 'L = {' + GW.q(l.s) + '}' : l.art === 'leer' ? 'keine Lösung' : 'alle Zahlen als Lösung';
        return { ok: false, tipp: 'Diese Gleichung hat ' + hat + '. ' + (p.art === 'eine' ? 'Probe: Für x = ' + GW.zahl(p.s) + ' müssen beide Seiten gleich sein.' : p.art === 'leer' ? 'Gleicher Faktor vor x auf beiden Seiten, aber verschiedene Zahlen.' : 'Gleicher Faktor vor x und gleiche Zahl auf beiden Seiten.') };
      },
      loesung: 'z. B. ' + H(muster.split('=')[0]) + ' = ' + H(muster.split('=')[1]),
      weg: p.art === 'eine' ? ['Rückwärts aufbauen: <i>x</i> = ' + GW.zahl(p.s) + ', auf beiden Seiten 2<i>x</i> ' + (p.b < 0 ? '− ' + (-p.b) : '+ ' + p.b) + ' addieren:', H(muster.split('=')[0]) + ' = ' + H(muster.split('=')[1]), 'Probe: links ' + GW.zahl(3 * p.s + p.b) + ', rechts ' + GW.zahl(2 * p.s + p.b + p.s) + ' ✓']
        : p.art === 'leer' ? ['2x + 1 = 2x + 3  | − 2x', '1 = 3 – falsche Aussage, also L = { }'] : ['2(x + 3) = 2x + 6', '2x + 6 = 2x + 6 – wahr für jedes x, also L = ℚ'],
      muster: { a: muster }, stoer: { a: stoer }, sig: 'gu|' + p.art + '|' + p.s, daten: p
    };
  }
  GW.typ({ id: 'gu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['x nur auf einer Seite', 'Für „keine Lösung“ eine wahre statt einer falschen Aussage erzeugt'],
    nr: 30, titel: 'Umkehraufgabe: Gleichung zur Lösungsmenge', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: gu,
    gen: function (r) { var art = r.pick(['eine', 'eine', 'leer', 'alle']); return gu({ art: art, s: art === 'eine' ? r.intNZ(-9, 9) : 0, b: r.intNZ(-6, 6) }); } });

  /* ge – Entscheiden und begründen: Gleichungen, Prozent (M7 LB 3) */
  function ge(p) {
    var o = { sig: 'ge|' + JSON.stringify(p), daten: p };
    if (p.t === 'pm') {
      var X = Q(p.G).mul(Q(100 + p.p, 100)), Y = X.mul(Q(100 - p.p, 100));
      o.aussage = 'Ein Preis von ' + p.G + ' € wird erst um ' + p.p + ' % erhöht und danach um ' + p.p + ' % gesenkt. Danach kostet er wieder ' + p.G + ' €.';
      o.wahr = false;
      o.R = 'Die Senkung bezieht sich auf den erhöhten Preis: ' + p.G + ' € → ' + GW.zahl(X) + ' € → ' + GW.zahl(Y) + ' €.';
      o.G = '+ ' + p.p + ' % und − ' + p.p + ' % heben sich auf.';
      o.S = 'Danach ist der Preis höher als vorher.';
      o.warumS = 'Er ist danach sogar niedriger: ' + GW.zahl(Y) + ' €.';
    } else if (p.t === 'anz') {
      var eine = p.k !== p.c, li = lin([[p.k, 'x'], [p.b, '']]), re = lin([[p.c, 'x'], [p.d, '']]);
      o.aussage = 'Die Gleichung ' + H(li) + ' = ' + H(re) + ' hat genau eine Lösung.';
      o.wahr = eine;
      if (eine) { var s = Q(p.d - p.b, p.k - p.c); o.R = 'Die x-Glieder heben sich nicht auf (' + p.k + ' ≠ ' + p.c + '): x = ' + GW.q(s) + '.'; o.G = 'Auf beiden Seiten steht x – solche Gleichungen haben keine Lösung.'; o.S = 'In der Gleichung kommen nur ganze Zahlen vor.'; o.warumS = 'Das spielt keine Rolle. Entscheidend ist, ob sich die x-Glieder aufheben.'; }
      else { o.R = 'Die x-Glieder heben sich auf, es bleibt ' + GW.zahl(p.b) + ' = ' + GW.zahl(p.d) + (p.b === p.d ? ' – wahr für jedes x: L = ℚ.' : ' – falsch: L = { }.'); o.G = 'Jede lineare Gleichung hat genau eine Lösung.'; o.S = 'Vor x steht auf beiden Seiten dieselbe Zahl – deshalb hat sie zwei Lösungen.'; o.warumS = 'Zwei Lösungen hat eine lineare Gleichung nie. Hier fällt x ganz weg.'; }
    } else { // Probe
      var li2 = lin([[p.a, 'x'], [p.b, '']]), re2 = lin([[p.c, 'x'], [p.d, '']]), vl = p.a * p.s + p.b, vr = p.c * p.s + p.d;
      o.aussage = '<i>x</i> = ' + GW.zahl(p.s) + ' ist eine Lösung der Gleichung ' + H(li2) + ' = ' + H(re2) + '.';
      o.wahr = vl === vr;
      o.R = 'Probe: links ' + GW.zahl(p.a) + ' · ' + GW.zk(Q(p.s)) + (p.b < 0 ? ' − ' : ' + ') + Math.abs(p.b) + ' = ' + GW.zahl(vl) + ', rechts ' + GW.zahl(p.c) + ' · ' + GW.zk(Q(p.s)) + (p.d < 0 ? ' − ' : ' + ') + Math.abs(p.d) + ' = ' + GW.zahl(vr) + (o.wahr ? ' – gleich.' : ' – verschieden.');
      o.G = o.wahr ? 'Bei einer Probe müssen beide Seiten 0 ergeben – das tun sie hier nicht.' : 'Setzt man ' + GW.zahl(p.s) + ' ein, steht links und rechts eine Zahl – also ist es eine Lösung.';
      o.S = o.wahr ? 'Lösungen von Gleichungen sind immer ganze Zahlen.' : 'In der Gleichung kommen negative Zahlen vor.';
      o.warumS = 'Das ist kein Grund. Entscheidend ist die Probe: Beide Seiten müssen denselben Wert haben.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ge', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['„+p % und −p % heben sich auf“', 'Sonderfälle bei linearen Gleichungen übersehen', 'Probe nicht auf beiden Seiten gerechnet'],
    nr: 31, titel: 'Entscheiden und begründen: Gleichungen und Prozent', jg: 7, lb: '3', thema: 'Lineare Gleichungen', make: ge,
    gen: function (r) {
      for (;;) {
        var t = r.pick(['pm', 'anz', 'anz', 'probe', 'probe']), p = { t: t, mix: r.int(0, 1e9) };
        if (t === 'pm') { p.p = r.pick([10, 20, 25, 50]); p.G = r.pick([40, 80, 100, 120, 200]); return ge(p); }
        if (t === 'anz') { p.k = r.int(2, 7); p.c = r.chance(0.5) ? p.k : r.int(1, 7); p.b = r.intNZ(-9, 9); p.d = r.chance(0.25) ? p.b : r.intNZ(-9, 9); if (p.k !== p.c && (p.d - p.b) % (p.k - p.c)) continue; return ge(p); }
        p.a = r.intNZ(-6, 6); p.c = r.int(-6, 6); p.s = r.intNZ(-5, 5); p.b = r.intNZ(-9, 9);
        if (p.a === p.c) continue;
        p.d = p.a * p.s + p.b - p.c * p.s + (r.chance(0.5) ? 0 : r.intNZ(-3, 3)); if (p.d === 0) continue;
        return ge(p);
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
