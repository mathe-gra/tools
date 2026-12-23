/* Grundwissen-Trainer – Jgst. 11 LB 1 Spezielle Eigenschaften von Funktionen (Paket 26, 12/2026)
   fa Grenzverhalten, fb Funktionstyp und Eigenschaften zuordnen, fc Symmetrie über f(−x), fd Term nach Verschieben/Strecken/Spiegeln,
   fg Veränderung aus dem Term ablesen, fh Bildpunkt, fi Reihenfolge, fj Term ↔ Graph, fk schmaler Streifen, fl Stetigkeit,
   fm Fehler finden, fo Entscheiden, fp Umkehraufgabe. Texte neutral (Jgst. 11 „du“), ohne Taschenrechner.
   Veränderungen intern als [A, B, C, D]: g(x) = A · f(B · x + C) + D.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', GX = '<i>g</i>(<i>x</i>)', FMX = '<i>f</i>(' + M + '<i>x</i>)', UNE = '+∞', MUNE = M + '∞';
  var XP = X + ' → ' + UNE, XM = X + ' → ' + MUNE;

  /* ---------- Hilfen ---------- */
  function q_(a) { return GW.istQ(a) ? a : Q(a); }
  function z(n) { return GW.q(q_(n)); }
  function kz(a, body, mal) { var q = q_(a); if (!body) return q.toString(); if (q.eq(Q(1))) return body; if (q.eq(Q(-1))) return '-' + body; return q.toString() + (mal ? '*' : '') + body; }
  function S(t) {
    var s = '';
    t.forEach(function (e) { var q = q_(e[0]); if (q.isZero()) return; var k = kz(q.abs(), e[1], e[2]); s += q.n < 0 ? '-' + k : (s ? '+' : '') + k; });
    return s || '0';
  }
  function H(txt) { return GW.fHTML(GW.parseF(txt)); }
  function nah(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }
  function lim(wo, was) { return '<span class="nw">lim<sub>' + wo + '</sub> ' + was + '</span>'; }
  function leerOder(r) { return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : { ungueltig: true, tipp: r.fehler + '.' }; }
  /* viele Stellen, damit auch √(x/2 − 5) oder √(−x − 3) an genug Stellen verglichen wird */
  var XL = [-21.3, -18.6, -16.2, -14.3, -12.8, -11.4, -10.3, -8.7, -7.9, -7.3, -6.6, -6.1, -5.2, -4.4, -3.7, -2.9, -2.3, -1.6, -0.9, -0.4, 0.3, 0.8, 1.4, 1.9, 2.7, 3.3, 4.2, 5.1, 5.8, 6.4, 7.1, 7.7, 8.6, 10.4, 11.3, 12.7, 14.4, 16.1, 18.7, 21.4];
  function pruefT(eingabe, soll, fallen, tipp) {
    var r = GW.leseF(eingabe); if (r.fehler) return leerOder(r);
    if (GW.fGleich(r.ast, soll, XL)) return { ok: true };
    for (var i = 0; i < fallen.length; i++) if (!gleichFn(fallen[i].f, soll) && GW.fGleich(r.ast, fallen[i].f, XL)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function gleichFn(f, g) { return XL.every(function (x) { var a = f(x), b = g(x); return isFinite(a) === isFinite(b) && (!isFinite(a) || nah(a, b)); }); }
  /* mehrere Zahlfelder und Auswahlfelder gemeinsam: soll = { id: Q | Text }, tipps(falsch, w, zahlen) */
  function pruefMix(w, felder, soll, tipps) {
    var falsch = [], zn = {}, leer = 0;
    for (var i = 0; i < felder.length; i++) {
      var f = felder[i], r;
      if (f.art === 'wahl') { r = GW.pruefWahl(w, [f], (function () { var o = {}; o[f.id] = soll[f.id]; return o; })()); }
      else { r = GW.pruefZahl(w[f.id], soll[f.id]); if (r.z) zn[f.id] = r.z.q; }
      if (r.ungueltig) { if (r.leer) leer++; return { ungueltig: true, leer: leer === felder.length, tipp: r.tipp }; }
      if (!r.ok) falsch.push(f.id);
    }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipps(falsch, w, zn) } : { ok: true };
  }

  /* ---------- Grundfunktionen und Veränderungen ---------- */
  var B0 = {
    quad: { f: function (u) { return u * u; }, t: function (a) { return (a === 'x' ? 'x' : '(' + a + ')') + '^2'; } },
    kub: { f: function (u) { return u * u * u; }, t: function (a) { return (a === 'x' ? 'x' : '(' + a + ')') + '^3'; } },
    wurz: { f: function (u) { return u >= 0 ? Math.sqrt(u) : NaN; }, t: function (a) { return 'sqrt(' + a + ')'; } },
    exp2: { f: function (u) { return Math.pow(2, u); }, t: function (a) { return '2^' + (a === 'x' ? 'x' : '(' + a + ')'); }, mal: true },
    sin: { f: function (u) { return Math.sin(u); }, t: function (a) { return 'sin(' + a + ')'; } },
    kehr: { f: function (u) { return u ? 1 / u : NaN; }, t: function (a) { return '1/' + (a === 'x' ? 'x' : '(' + a + ')'); }, mal: true }
  };
  function argT(T) { return S([[T[1], 'x'], [T[2], '']]); }
  function termT(b, T) {   // Term von A · f(Bx + C) + D (Eingabe-Schreibweise)
    var a = argT(T), A = q_(T[0]);
    if (b === 'kehr' && A.isInt()) return S([[1, (A.n < 0 ? '-' : '') + Math.abs(A.n) + '/' + (a === 'x' ? 'x' : '(' + a + ')')]]).replace(/^\+/, '') + (q_(T[3]).isZero() ? '' : (q_(T[3]).n > 0 ? '+' : '') + T[3]);
    return S([[A, B0[b].t(a), B0[b].mal], [T[3], '']]);
  }
  function fnT(b, T) { var A = q_(T[0]).val(), B = q_(T[1]).val(), C = q_(T[2]).val(), D = q_(T[3]).val(), f = B0[b].f; return function (x) { return A * f(B * x + C) + D; }; }
  function symT(T) {   // „−2 · f(x + 3) − 1“
    var A = q_(T[0]), D = q_(T[3]);
    return (A.eq(Q(1)) ? '' : A.eq(Q(-1)) ? M : z(A) + ' · ') + '<i>f</i>(' + H(argT(T)) + ')' + (D.isZero() ? '' : D.n < 0 ? ' ' + M + ' ' + z(D.abs()) : ' + ' + z(D));
  }
  function wende(T, op) {   // eine Veränderung auf [A, B, C, D] anwenden
    var A = q_(T[0]), B = q_(T[1]), C = q_(T[2]), D = q_(T[3]), k = op.length > 1 ? (GW.istQ(op[1]) ? op[1] : typeof op[1] === 'number' ? Q(op[1]) : Q(op[1][0], op[1][1])) : null;
    if (op[0] === 'vy') D = D.add(k);
    if (op[0] === 'vx') C = C.sub(B.mul(k));
    if (op[0] === 'sy') { A = A.mul(k); D = D.mul(k); }
    if (op[0] === 'sx') B = B.div(k);
    if (op[0] === 'mx') { A = A.neg(); D = D.neg(); }
    if (op[0] === 'my') B = B.neg();
    return [A, B, C, D];
  }
  var ID = [Q(1), Q(1), Q(0), Q(0)];
  function alle(ops) { return ops.reduce(wende, ID); }
  function kF(k) { return typeof k === 'number' ? z(k) : z(Q(k[0], k[1])); }
  function opTxt(op) {
    var k = op[1];
    return { vy: function () { return 'um ' + Math.abs(k) + ' nach ' + (k > 0 ? 'oben' : 'unten') + ' verschoben'; }, vx: function () { return 'um ' + Math.abs(k) + ' nach ' + (k > 0 ? 'rechts' : 'links') + ' verschoben'; },
      sy: function () { return 'in <i>y</i>-Richtung mit dem Faktor ' + kF(k) + ' gestreckt'; }, sx: function () { return 'in ' + X + '-Richtung mit dem Faktor ' + kF(k) + ' gestreckt'; },
      mx: function () { return 'an der ' + X + '-Achse gespiegelt'; }, my: function () { return 'an der <i>y</i>-Achse gespiegelt'; } }[op[0]]();
  }
  function opRegel(op) {
    var k = op[1], kq = op.length > 1 ? (typeof k === 'number' ? Q(k) : Q(k[0], k[1])) : null;
    return { vy: function () { return 'nach ' + (k > 0 ? 'oben' : 'unten') + ' verschieben: zum ganzen Term ' + (k > 0 ? '+ ' : M + ' ') + Math.abs(k); }, vx: function () { return 'nach ' + (k > 0 ? 'rechts' : 'links') + ' verschieben: ' + X + ' durch (' + H(S([[1, 'x'], [-k, '']])) + ') ersetzen'; },
      sy: function () { return 'in <i>y</i>-Richtung strecken: den ganzen Term mit ' + kF(k) + ' multiplizieren'; }, sx: function () { return 'in ' + X + '-Richtung strecken: ' + X + ' durch ' + H(S([[Q(1).div(kq), 'x']])) + ' ersetzen'; },
      mx: function () { return 'an der ' + X + '-Achse spiegeln: das Vorzeichen des ganzen Terms ändern'; }, my: function () { return 'an der <i>y</i>-Achse spiegeln: ' + X + ' durch ' + M + X + ' ersetzen'; } }[op[0]]();
  }
  function fallenOp(b, op) {   // typische Verwechslungen bei einer einzelnen Veränderung
    var k = op[1], o = [];
    function add(op2, t) { o.push({ f: fnT(b, wende(ID, op2)), tipp: t }); }
    if (op[0] === 'vx') { add(['vx', -k], 'Richtung: Nach ' + (k > 0 ? 'rechts' : 'links') + ' verschieben heißt ' + X + ' durch (' + H(S([[1, 'x'], [-k, '']])) + ') ersetzen. Mit einem Punkt nachprüfen.'); add(['vy', k], 'Das verschiebt nach oben oder unten. Hier muss ' + X + ' ersetzt werden.'); add(['vy', -k], 'Das verschiebt nach oben oder unten. Hier muss ' + X + ' ersetzt werden.'); }
    if (op[0] === 'vy') { add(['vy', -k], 'Nach ' + (k > 0 ? 'oben' : 'unten') + ' verschieben: Alle <i>y</i>-Werte werden um ' + Math.abs(k) + (k > 0 ? ' größer.' : ' kleiner.')); add(['vx', -k], 'Das verschiebt nach links oder rechts. Hier ändert sich der <i>y</i>-Wert.'); add(['vx', k], 'Das verschiebt nach links oder rechts. Hier ändert sich der <i>y</i>-Wert.'); }
    if (op[0] === 'sy') add(['sx', k], 'Das ist eine Streckung in ' + X + '-Richtung. In <i>y</i>-Richtung wird der ganze Term multipliziert.');
    if (op[0] === 'sy' || op[0] === 'sx') { var kq = typeof k === 'number' ? [1, k] : [k[1], k[0]]; if (op[0] === 'sx') add(['sx', kq], 'In ' + X + '-Richtung ist es umgekehrt: Bei Faktor ' + kF(k) + ' wird ' + X + ' durch ' + H(S([[Q(kq[0], kq[1]), 'x']])) + ' ersetzt.'); else add(['sx', kq], 'Das ist eine Streckung in ' + X + '-Richtung. In <i>y</i>-Richtung wird der ganze Term multipliziert.'); }
    if (op[0] === 'sx') add(['sy', k], 'Das ist eine Streckung in <i>y</i>-Richtung. Hier muss ' + X + ' ersetzt werden.');
    if (op[0] === 'mx') add(['my'], 'Das ist die Spiegelung an der <i>y</i>-Achse. An der ' + X + '-Achse ändern alle <i>y</i>-Werte ihr Vorzeichen.');
    if (op[0] === 'my') add(['mx'], 'Das ist die Spiegelung an der ' + X + '-Achse. An der <i>y</i>-Achse wird ' + X + ' durch ' + M + X + ' ersetzt.');
    return o;
  }
  var TH = 'Eigenschaften von Funktionen', FT = { id: 'a', art: 'fterm', vor: GX + ' =', vars: ['x'] };

  /* ===== fa – Grenzverhalten =====  p = { v: 'exp'|'kehr'|'kehr2'|'poly'|'sin', a, b ([z, n]), c, d } */
  function faD(p) {
    var a = p.a, c = p.c, t, r, l, w1, w2;
    if (p.v === 'exp') {
      var bq = Q(p.b[0], p.b[1]), bt = p.b[1] === 1 ? String(p.b[0]) : p.b[1] === 2 ? String(p.b[0] / 2) : p.b[1] === 10 ? '0.' + p.b[0] : '(' + p.b[0] + '/' + p.b[1] + ')', wachs = bq.val() > 1;
      t = S([[a, bt + '^x', true], [c, '']]); if (c && p.d) t = c + (a < 0 ? '' : '+') + S([[a, bt + '^x', true]]);
      var inf = a > 0 ? 'p' : 'm'; r = wachs ? inf : 'c'; l = wachs ? 'c' : inf;
      var bH = H(bt + '^x');
      w1 = 'Für ' + XP + ': ' + bH + (wachs ? ' → ' + UNE : ' → 0') + ', also ' + FX + ' → ' + (r === 'c' ? z(c) : r === 'p' ? UNE : MUNE);
      w2 = 'Für ' + XM + ': ' + bH + (wachs ? ' → 0' : ' → ' + UNE) + ', also ' + FX + ' → ' + (l === 'c' ? z(c) : l === 'p' ? UNE : MUNE);
    } else if (p.v === 'kehr' || p.v === 'kehr2') {
      var br = Math.abs(a) + '/x' + (p.v === 'kehr2' ? '^2' : ''); t = c ? c + (a < 0 ? '-' : '+') + br : (a < 0 ? '-' : '') + br; r = l = 'c';
      w1 = 'Für ' + XP + ' und für ' + XM + ' gilt ' + H(br) + ' → 0.'; w2 = 'Also ' + FX + ' → ' + z(c) + ' auf beiden Seiten.';
    } else if (p.v === 'poly') {
      t = S([[a, 'x^' + p.d], [p.b[0], 'x'], [c, '']]); r = a > 0 ? 'p' : 'm'; l = (p.d % 2 === 0) === (a > 0) ? 'p' : 'm';
      w1 = 'Für große |' + X + '| entscheidet ' + H(S([[a, 'x^' + p.d]])) + '.'; w2 = 'Exponent ' + p.d + ' ist ' + (p.d % 2 ? 'ungerade: Die Seiten gehen in verschiedene Richtungen.' : 'gerade: Beide Seiten gehen in dieselbe Richtung.');
    } else {
      t = S([[a, 'sin(x)'], [c, '']]); r = l = 's'; w1 = 'sin ' + X + ' schwankt immer weiter zwischen ' + M + '1 und 1.'; w2 = FX + ' nimmt immer wieder die Werte ' + z(c - Math.abs(a)) + ' und ' + z(c + Math.abs(a)) + ' an, es gibt keinen Grenzwert.';
    }
    return { t: t, r: r, l: l, weg: [w1, w2] };
  }
  function fa(p) {
    var d = faD(p), nb = p.c ? 0 : p.a;   // zweite Zahl zur Auswahl: 0 bzw. der Faktor
    var opt = [{ w: 'c', h: z(p.c) }, { w: 'n', h: z(nb) }, { w: 'p', h: UNE }, { w: 'm', h: MUNE }, { w: 's', h: 'kein Grenzwert, schwankt' }];
    if (p.c > nb) opt = [opt[1], opt[0], opt[2], opt[3], opt[4]];
    var felder = [GW.wahl('r', lim(XP, FX) + ' =', opt, { klein: true, beamer: false }), GW.wahl('l', lim(XM, FX) + ' =', opt, { klein: true, beamer: false })];
    var soll = { r: d.r, l: d.l }, name = function (k) { return { c: z(p.c), p: UNE, m: MUNE, s: 'kein Grenzwert (schwankt)' }[k]; };
    return {
      frage: 'Das Grenzverhalten für ' + XP + ' und für ' + XM + ' angeben:', term: FX + ' = ' + H(d.t), felder: felder, tipp: 'Überlegen, welcher Teil des Terms gegen 0 geht und welcher immer größer wird. Notfalls ' + X + ' = 10 und ' + X + ' = ' + M + '10 einsetzen.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          if (f.length === 2 && w.r === d.l && w.l === d.r) return 'Die beiden Seiten sind vertauscht. ' + d.weg[0] + '.';
          if (w[f[0]] === 'n' && p.c) return 'Der Summand ' + z(p.c) + ' bleibt stehen: Nur der andere Teil des Terms geht gegen 0.';
          return f[0] === 'r' ? d.weg[0].replace(/\.?$/, '.') : d.weg[1].replace(/\.?$/, '.');
        });
      },
      loesung: XP + ': ' + name(d.r) + '; ' + XM + ': ' + name(d.l), weg: d.weg, muster: soll, sig: 'fa|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fa', op: 'angeben', afb: 'I', k: ['K5', 'K6'], fehler: ['Seiten x → +∞ und x → −∞ vertauscht', 'Konstanten Summanden vergessen (Grenzwert 0 statt c)', 'Bei Sinus einen Grenzwert angegeben'],
    nr: 330, titel: 'Grenzverhalten für x → ±∞', jg: 11, lb: '1', thema: TH, make: fa,
    gen: function (r) {
      var v = r.pick(['exp', 'exp', 'exp', 'kehr', 'kehr2', 'poly', 'sin']), p = { v: v, a: r.pick([1, 1, 2, 3, 4, -1, -2, -3]), c: r.int(-5, 5) };
      if (v === 'exp') { p.b = r.pick([[1, 2], [1, 2], [2, 1], [3, 1], [1, 3], [8, 10], [2, 3], [3, 2]]).slice(); if (p.b[1] === 10) p.b = [8, 10]; p.d = r.int(0, 1); }
      if (v === 'kehr' || v === 'kehr2') p.a = r.intNZ(-6, 6);
      if (v === 'poly') { p.d = r.int(2, 5); p.b = [r.intNZ(-6, 6), 1]; }
      if (v === 'sin') p.a = r.intNZ(-3, 3);
      return fa(p);
    } });

  /* ===== fb – Zuordnen: Funktionstyp und Eigenschaften =====  p = { k: [[art, a, b], …] (3 Einträge + 1 übrige Karte), mix } */
  var FB = {
    lin: function (a, b) { return { t: S([[a, 'x'], [b, '']]), e: 'Der Graph ' + (a > 0 ? 'steigt' : 'fällt') + ' überall gleich stark.' }; },
    quad: function (a, b) { return { t: S([[1, '(x' + (a > 0 ? '-' + a : '+' + -a) + ')^2'], [b, '']]), e: 'Der Graph ist achsensymmetrisch zur Geraden ' + X + ' = ' + z(a) + ' und hat einen tiefsten Punkt.' }; },
    exp: function (a, b) { return { t: S([[a, b + '^x', true]]), e: 'Der Graph liegt ganz ' + (a > 0 ? 'oberhalb' : 'unterhalb') + ' der ' + X + '-Achse und nähert sich ihr für ' + XM + '.' }; },
    sin: function (a) { return { t: S([[a, 'sin(x)']]), e: 'Die Werte wiederholen sich regelmäßig und liegen zwischen ' + z(-Math.abs(a)) + ' und ' + z(Math.abs(a)) + '.' }; },
    kehr: function (a) { return { t: (a < 0 ? '-' : '') + Math.abs(a) + '/x', e: 'Die Funktion ist für ' + X + ' = 0 nicht definiert, beide Achsen sind Asymptoten.' }; },
    kub: function (a, b) { return { t: 'x^3-' + (b === 1 ? '' : b * b) + 'x', e: 'Der Graph ist punktsymmetrisch zum Ursprung und schneidet die ' + X + '-Achse dreimal.' }; }
  };
  function fb(p) {
    var d = p.k.map(function (k) { return FB[k[0]](k[1], k[2]); });
    return GW.zuordAufgabe(GW.rng(p.mix), {
      lang: true, frage: 'Jeder Beschreibung den Term zuordnen (einer bleibt übrig):', links: d.slice(0, 3).map(function (x) { return x.e; }),
      rechts: d.map(function (x, i) { return { h: FX + ' = ' + H(x.t), zu: i < 3 ? i : -1 }; }),
      tipp: 'Zu jedem Term zuerst den Funktionstyp benennen und den Graphen grob skizzieren.',
      weg: d.slice(0, 3).map(function (x, i) { return '(' + (i + 1) + ') ' + { lin: 'lineare Funktion', quad: 'quadratische Funktion', exp: 'Exponentialfunktion', sin: 'Sinusfunktion', kehr: 'Potenzfunktion (Hochzahl −1)', kub: 'ganzrational, Grad 3' }[p.k[i][0]]; }),
      sig: 'fb|' + JSON.stringify(p.k), daten: p });
  }
  GW.typ({ id: 'fb', op: 'zuordnen', afb: 'I', k: ['K4', 'K6'], fehler: ['Exponential- und Potenzfunktion verwechselt (2ˣ und x²)', 'Punkt- und Achsensymmetrie verwechselt', 'Asymptote nicht am Term erkannt'],
    nr: 331, titel: 'Zuordnen: Funktionstyp und Eigenschaften', jg: 11, lb: '1', thema: TH, make: fb,
    gen: function (r) {
      var arten = r.shuffle(['lin', 'quad', 'exp', 'sin', 'kehr', 'kub']).slice(0, 4);
      return fb({ mix: r.int(0, 1e9), k: arten.map(function (a) {
        if (a === 'lin') return [a, r.pick([2, 3, -1, -2, 4]), r.intNZ(-5, 5)];
        if (a === 'quad') return [a, r.intNZ(-4, 4), r.int(-4, 4)];
        if (a === 'exp') return [a, r.pick([1, 3, 5, -1, -4]), r.int(2, 4)];
        if (a === 'sin') return [a, r.pick([2, 3, 4, -2, 5]), 0];
        if (a === 'kehr') return [a, r.pick([1, 2, 3, -1, -4]), 0];
        return [a, 1, r.int(1, 4)];
      }) });
    } });

  /* ===== fc – Symmetrie über f(−x) =====  p = { i } (Index in SYM) oder { i, k } mit Zahl k */
  var SYM = [
    ['x*sin(x)', 'achse', '(-x)*sin(-x)', '(-x)*(-sin(x))'], ['x*cos(x)', 'punkt', '(-x)*cos(-x)', '-x*cos(x)'], ['x^2*sin(x)', 'punkt', '(-x)^2*sin(-x)', 'x^2*(-sin(x))'], ['x^2*cos(x)', 'achse', '(-x)^2*cos(-x)', 'x^2*cos(x)'],
    ['x^3+sin(x)', 'punkt', '(-x)^3+sin(-x)', '-x^3-sin(x)'], ['x^2+cos(x)', 'achse', '(-x)^2+cos(-x)', 'x^2+cos(x)'], ['x^2+sin(x)', 'keine', '(-x)^2+sin(-x)', 'x^2-sin(x)'], ['x+cos(x)', 'keine', '-x+cos(-x)', '-x+cos(x)'],
    ['2^x+2^(-x)', 'achse', '2^(-x)+2^x', '2^x+2^(-x)'], ['2^x-2^(-x)', 'punkt', '2^(-x)-2^x', '-(2^x-2^(-x))'], ['K/x^2', 'achse', 'K/(-x)^2', 'K/x^2'], ['x+K/x', 'punkt', '-x+K/(-x)', '-x-K/x'],
    ['x^2+K/x', 'keine', '(-x)^2+K/(-x)', 'x^2-K/x'], ['x^3+K', 'keine', '(-x)^3+K', '-x^3+K'], ['K*sin(x)+1', 'keine', 'K*sin(-x)+1', '-K*sin(x)+1'], ['K*cos(x)-1', 'achse', 'K*cos(-x)-1', 'K*cos(x)-1'],
    ['x^4-K*x^2', 'achse', '(-x)^4-K*(-x)^2', 'x^4-K*x^2'], ['x^5-K*x', 'punkt', '(-x)^5-K*(-x)', '-x^5+K*x'], ['x*(x^2+K)', 'punkt', '(-x)*((-x)^2+K)', '-x*(x^2+K)'], ['x^2*(x+K)', 'keine', '(-x)^2*(-x+K)', 'x^2*(-x+K)'], ['K^x', 'keine', 'K^(-x)', '(1/K)^x'], ['x*2^x', 'keine', '(-x)*2^(-x)', '-x*2^(-x)']
  ];
  function fc(p) {
    var s = SYM[p.i].map(function (t) { return t.replace(/K/g, String(p.k)); }), art = s[1];
    var felder = [GW.wahl('a', 'Es gilt', [{ w: 'achse', h: FMX + ' = ' + FX + ': achsensymmetrisch zur <i>y</i>-Achse' }, { w: 'punkt', h: FMX + ' = ' + M + FX + ': punktsymmetrisch zum Ursprung' }, { w: 'keine', h: 'weder noch' }])];
    var tipp = X + ' durch (' + M + X + ') ersetzen und vereinfachen. Merken: sin(' + M + X + ') = ' + M + 'sin ' + X + ', cos(' + M + X + ') = cos ' + X + '.';
    return {
      frage: 'Rechnerisch prüfen, ob der Graph eine der beiden Symmetrien hat:', term: FX + ' = ' + H(s[0]), felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: art }, function () { return FMX + ' = ' + H(s[2]) + '. Jetzt vereinfachen und mit ' + FX + ' und mit ' + M + FX + ' vergleichen.'; }); },
      loesung: { achse: 'achsensymmetrisch zur y-Achse', punkt: 'punktsymmetrisch zum Ursprung', keine: 'weder noch' }[art],
      weg: [FMX + ' = ' + H(s[2]) + ' = ' + H(s[3]), { achse: FMX + ' = ' + FX, punkt: FMX + ' = ' + M + FX, keine: 'Das ist weder ' + FX + ' noch ' + M + FX + '.' }[art]],
      muster: { a: art }, sig: 'fc|' + p.i + '|' + (/K/.test(SYM[p.i][0]) ? p.k : ''), daten: p
    };
  }
  GW.typ({ id: 'fc', op: 'prüfen', afb: 'II', k: ['K5', 'K1'], fehler: ['Minuszeichen beim Potenzieren von (−x) falsch', 'sin(−x) = sin x gesetzt', 'Konstanten Summanden bei der Punktsymmetrie übersehen'],
    nr: 332, titel: 'Symmetrie über f(−x) prüfen', jg: 11, lb: '1', thema: TH, make: fc,
    gen: function (r) { return fc({ i: r.int(0, SYM.length - 1), k: r.int(2, 6) }); } });

  /* ===== fd – Term nach Verschieben, Strecken, Spiegeln =====  p = { b, op, op2? (zweite Verschiebung) } */
  function fd(p) {
    var ops = p.op2 ? [p.op, p.op2] : [p.op], T = alle(ops), soll = fnT(p.b, T), t = termT(p.b, T);
    var fallen = p.op2 ? [{ f: fnT(p.b, alle([[p.op[0], -p.op[1]], p.op2])), tipp: 'Richtung bei ' + X + ' prüfen: ' + opRegel(p.op) + '.' }, { f: fnT(p.b, alle([p.op, [p.op2[0], -p.op2[1]]])), tipp: 'Richtung bei <i>y</i> prüfen: ' + opRegel(p.op2) + '.' }] : fallenOp(p.b, p.op);
    var tipp = ops.map(function (o) { return opRegel(o); }).map(function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('. ') + '.';
    return {
      frage: 'Der Graph von <i>f</i> wird ' + ops.map(opTxt).join(' und ').replace(' verschoben und um', ' und um') + '. Den Term der neuen Funktion <i>g</i> angeben:', term: FX + ' = ' + H(B0[p.b].t('x')), felder: [FT], tipp: tipp,
      pruefe: function (w) { return pruefT(w.a, soll, fallen, tipp); },
      loesung: GX + ' = ' + H(t), weg: [tipp, GX + ' = ' + symT(T) + ' = ' + H(t)], muster: { a: t }, sig: 'fd|' + JSON.stringify(p), daten: p
    };
  }
  function ops1(r, b) {
    for (;;) {
      var o = r.pick([['vx', r.intNZ(-5, 5)], ['vx', r.intNZ(-5, 5)], ['vy', r.intNZ(-5, 5)], ['sy', r.pick([2, 3, 4, [1, 2]])], ['sx', r.pick([2, 3, [1, 2], [1, 3]])], ['mx'], ['my']]);
      if (o[0] === 'my' && b === 'quad') continue;   // ändert nichts
      if ((o[0] === 'my' || o[0] === 'mx') && (b === 'kub' || b === 'sin' || b === 'kehr') && r.chance(0.5)) continue;
      return o;
    }
  }
  GW.typ({ id: 'fd', op: 'angeben', afb: 'I', k: ['K5', 'K4'], fehler: ['Verschiebung in x-Richtung mit falschem Vorzeichen', 'Streckung in x-Richtung mit Faktor statt Kehrwert', 'Spiegelachse verwechselt'],
    nr: 333, titel: 'Term nach Verschieben, Strecken, Spiegeln', jg: 11, lb: '1', thema: TH, make: fd,
    gen: function (r) {
      var b = r.pick(['quad', 'kub', 'wurz', 'exp2', 'sin', 'kehr']);
      if (r.chance(0.3)) return fd({ b: b, op: ['vx', r.intNZ(-5, 5)], op2: ['vy', r.intNZ(-5, 5)] });
      return fd({ b: b, op: ops1(r, b) });
    } });

  /* ===== fg – Veränderung aus dem Term ablesen =====  p = { r: 'y'|'x', k: [z, n], m: ''|'x'|'y', s: ['x'|'y', d] } */
  function fgT(p) {
    var ops = [[p.r === 'y' ? 'sy' : 'sx', p.k]]; if (p.m) ops.push([p.m === 'x' ? 'mx' : 'my']); ops.push([p.s[0] === 'x' ? 'vx' : 'vy', p.s[1]]);
    return alle(ops);
  }
  function fg(p) {
    var T = fgT(p), k = Q(p.k[0], p.k[1]), kk = Q(1).div(k), d = Math.abs(p.s[1]);
    var kl = k.val() < 1 ? [k, kk] : [kk, k], fo = [];
    ['y', 'x'].forEach(function (ri) { kl.forEach(function (q) { fo.push({ w: ri + q.n + '_' + q.d, h: 'in <i>' + ri + '</i>-Richtung, Faktor ' + z(q) }); }); });
    var felder = [GW.wahl('s', 'Streckung', fo), GW.wahl('m', 'Spiegelung', [{ w: 'x', h: 'an der ' + X + '-Achse' }, { w: 'y', h: 'an der <i>y</i>-Achse' }, { w: '0', h: 'keine' }], { klein: true, beamer: false }),
      GW.wahl('v', 'Verschiebung um ' + d + ' nach', [{ w: 'l', h: 'links' }, { w: 'r', h: 'rechts' }, { w: 'o', h: 'oben' }, { w: 'u', h: 'unten' }], { klein: true, beamer: false })];
    var vs = p.s[0] === 'x' ? (p.s[1] > 0 ? 'r' : 'l') : (p.s[1] > 0 ? 'o' : 'u'), soll = { s: p.r + k.n + '_' + k.d, m: p.m || '0', v: vs };
    var ry = 'Zahlen außerhalb von <i>f</i>( ) wirken in <i>y</i>-Richtung.', rx = 'Zahlen in der Klammer wirken in ' + X + '-Richtung, und zwar „umgekehrt“.';
    var text = [opTxt([p.r === 'y' ? 'sy' : 'sx', p.k])].concat(p.m ? [opTxt([p.m === 'x' ? 'mx' : 'my'])] : [], [opTxt([p.s[0] === 'x' ? 'vx' : 'vy', p.s[1]])]);
    return {
      frage: 'Wie entsteht der Graph von <i>g</i> aus dem Graphen von <i>f</i>? (Reihenfolge: strecken, spiegeln, verschieben)', term: GX + ' = ' + symT(T), felder: felder, tipp: ry + ' ' + rx,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          if (f.indexOf('s') >= 0) return (p.r === 'y' ? ry : rx + ' Bei <i>f</i>(' + H(S([[kk, 'x']])) + ') ist der Faktor der Kehrwert ' + z(k) + '.');
          if (f.indexOf('m') >= 0) return p.m === 'x' ? 'Ein Minus vor <i>f</i> ändert alle <i>y</i>-Werte: Spiegelung an der ' + X + '-Achse.' : p.m === 'y' ? 'Ein Minus vor ' + X + ' in der Klammer: Spiegelung an der <i>y</i>-Achse.' : 'Kein Faktor ist negativ, also wird nicht gespiegelt.';
          return p.s[0] === 'x' ? 'In der Klammer gilt „umgekehrt“: <i>f</i>(' + H(argT([1, 1, -p.s[1], 0])) + ') verschiebt nach ' + (p.s[1] > 0 ? 'rechts' : 'links') + '.' : 'Der Summand steht außerhalb von <i>f</i>( ), er verschiebt nach oben oder unten.';
        });
      },
      loesung: text.join(', dann '), weg: text.map(function (t, i) { return (i + 1) + '. ' + t; }), muster: soll, sig: 'fg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fg', op: 'beschreiben', afb: 'II', k: ['K6', 'K5'], fehler: ['f(x + 3) als Verschiebung nach rechts gedeutet', 'f(2x) als Streckung mit Faktor 2 gedeutet', 'Minus vor f und Minus vor x verwechselt'],
    nr: 334, titel: 'Veränderung aus dem Term ablesen', jg: 11, lb: '1', thema: TH, make: fg,
    gen: function (r) {
      var ri = r.pick(['y', 'x']), k = r.pick([[2, 1], [3, 1], [1, 2], [1, 3], [4, 1]]);
      return fg({ r: ri, k: k, m: ri === 'y' ? r.pick(['', 'x', 'x']) : r.pick(['', 'y', 'x']), s: [ri === 'y' ? r.pick(['x', 'x', 'y']) : 'y', r.intNZ(-5, 5)] });   // Streckung und Verschiebung in x-Richtung nicht mischen
    } });

  /* ===== fh – Bildpunkt =====  p = { x, y, A, B ([z, n]), C, D } g(x) = A f(Bx + C) + D (B ≠ 1 nur mit C = 0) */
  function fh(p) {
    var B = Q(p.B[0], p.B[1]), xs = Q(p.x - p.C).div(B), ys = Q(p.A * p.y + p.D), T = [Q(p.A), B, Q(p.C), Q(p.D)];
    var felder = [{ id: 'x', art: 'zahl', vor: X + '-Koordinate', schmal: true }, { id: 'y', art: 'zahl', vor: '<i>y</i>-Koordinate', schmal: true }];
    var arg = H(argT(T));
    return {
      frage: 'Der Punkt <span class="nw">P(' + z(p.x) + ' | ' + z(p.y) + ')</span> liegt auf dem Graphen von <i>f</i>. Welcher Punkt P′ gehört dann zum Graphen von <i>g</i>?', term: GX + ' = ' + symT(T), felder: felder,
      tipp: 'Die Klammer muss den Wert ' + z(p.x) + ' haben, damit <i>f</i>(' + z(p.x) + ') = ' + z(p.y) + ' benutzt werden kann. Dann ' + GX + ' ausrechnen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { x: xs, y: ys }, function (f, w, zn) {
          if (f.indexOf('x') >= 0) {
            if (zn.x.eq(Q(p.x + p.C)) && p.C) return 'Richtung in ' + X + ' prüfen: ' + arg + ' = ' + z(p.x) + ' nach ' + X + ' auflösen.';
            if (zn.x.eq(Q(p.x).mul(B))) return 'Bei <i>f</i>(' + arg + ') muss ' + arg + ' = ' + z(p.x) + ' sein. Nach ' + X + ' auflösen.';
            return 'Die Klammer muss ' + z(p.x) + ' ergeben: ' + arg + ' = ' + z(p.x) + '.';
          }
          if (p.D && zn.y.eq(Q(p.A * (p.y + p.D)))) return 'Reihenfolge: erst ' + z(p.y) + ' mit ' + z(p.A) + ' multiplizieren, dann ' + (p.D > 0 ? '+ ' : M + ' ') + Math.abs(p.D) + '.';
          return 'Für den <i>y</i>-Wert ' + z(p.y) + ' an der Stelle von <i>f</i>( ) einsetzen und ausrechnen.';
        });
      },
      loesung: 'P′(' + z(xs) + ' | ' + z(ys) + ')', weg: [arg + ' = ' + z(p.x) + (arg === X ? '' : ' ⇒ ' + X + ' = ' + z(xs)), '<i>g</i>(' + z(xs) + ') = ' + symT(T).replace(/<i>f<\/i>\(.*?\)(?!<)/, function () { return (p.A === 1 || p.A === -1 && p.y >= 0) ? (p.y < 0 && p.A < 0 ? '(' + z(p.y) + ')' : z(p.y)) : GW.zk(Q(p.y)); }) + ' = ' + z(ys)],
      muster: { x: xs.toString(), y: ys.toString() }, sig: 'fh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fh', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['x-Koordinate in die falsche Richtung verschoben', 'Bei f(2x) die x-Koordinate verdoppelt statt halbiert', 'Erst addiert, dann multipliziert'],
    nr: 335, titel: 'Bildpunkt bestimmen', jg: 11, lb: '1', thema: TH, make: fh,
    gen: function (r) {
      for (;;) {
        var p = { x: r.int(-6, 6), y: r.intNZ(-6, 6), A: r.pick([1, 2, 3, -1, -2, 4]), B: [1, 1], C: 0, D: r.int(-5, 5) };
        if (r.chance(0.6)) p.C = r.intNZ(-5, 5); else { p.B = r.pick([[2, 1], [3, 1], [1, 2], [-1, 1]]); if (p.B[1] === 1 && p.x % p.B[0] || !p.x) continue; }
        if (p.A === 1 && !p.D) continue;
        return fh(p);
      }
    } });

  /* ===== fi – Reihenfolge =====  p = { b, o: [op1, op2] } */
  function fi(p) {
    var T = alle(p.o), Tf = alle([p.o[1], p.o[0]]), T1 = wende(ID, p.o[0]), t = termT(p.b, T), soll = fnT(p.b, T);
    var tipp = 'Schritt für Schritt: Zuerst den Term nach der ersten Veränderung aufschreiben, dann die zweite Veränderung auf diesen neuen Term anwenden.';
    return {
      frage: 'Der Graph von <i>f</i> wird <b>zuerst</b> ' + opTxt(p.o[0]) + ' und <b>danach</b> ' + opTxt(p.o[1]) + '. Den Term der neuen Funktion <i>g</i> angeben:', term: FX + ' = ' + H(B0[p.b].t('x')), felder: [FT], tipp: tipp,
      pruefe: function (w) { return pruefT(w.a, soll, [{ f: fnT(p.b, Tf), tipp: 'Das ist die umgekehrte Reihenfolge. ' + tipp }, { f: fnT(p.b, T1), tipp: 'Das ist erst der Term nach der ersten Veränderung.' }], tipp); },
      loesung: GX + ' = ' + H(t), weg: ['Zuerst: ' + opRegel(p.o[0]) + ': ' + H(termT(p.b, T1)), 'Danach: ' + opRegel(p.o[1]) + ': ' + GX + ' = ' + H(t), 'Umgekehrte Reihenfolge ergäbe ' + H(termT(p.b, Tf)) + ', also einen anderen Graphen.'],
      muster: { a: t }, sig: 'fi|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fi', op: 'angeben', afb: 'II', k: ['K5', 'K2'], fehler: ['Reihenfolge der Veränderungen vertauscht', 'Nur einen Summanden mit dem Faktor multipliziert', 'Beim Spiegeln an der y-Achse die Verschiebung mitgespiegelt'],
    nr: 336, titel: 'Reihenfolge beim Verschieben und Strecken', jg: 11, lb: '1', thema: TH, make: fi,
    gen: function (r) {
      for (;;) {
        var b = r.pick(['quad', 'kub', 'wurz', 'exp2', 'sin']), o;
        if (r.chance(0.6)) o = [['vy', r.intNZ(-5, 5)], r.pick([['sy', 2], ['sy', 3], ['sy', 4], ['mx']])]; else o = [['vx', r.intNZ(-5, 5)], r.pick([['sx', 2], ['sx', [1, 2]], ['my'], ['my']])];
        if (r.chance(0.5)) o.reverse();
        if (gleichFn(fnT(b, alle(o)), fnT(b, alle([o[1], o[0]])))) continue;
        return fi({ b: b, o: o });
      }
    } });

  /* ===== fj – Zuordnen: veränderter Term und Graph =====  p = { b, T: 4 × op-Liste, mix } */
  var KJ = { x0: -4, x1: 4, y0: -4, y1: 4 };
  function werteJ(f) { var o = []; for (var x = -3.75; x <= 3.76; x += 0.5) { var y = f(x); o.push(isFinite(y) && Math.abs(y) <= 4 ? y : null); } return o; }
  function abstJ(a, b) { return a.filter(function (y, i) { return (y === null) !== (b[i] === null) || y !== null && Math.abs(y - b[i]) > 0.4; }).length; }
  function fj(p) {
    var Ts = p.T.map(alle);
    return GW.zuordAufgabe(GW.rng(p.mix), {
      frage: 'Gegeben ist <span class="nw">' + FX + ' = ' + H(B0[p.b].t('x')) + '.</span> Jedem Term den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: Ts.slice(0, 3).map(symT), bildKarten: true,
      rechts: Ts.map(function (T, i) { return { h: GW.svgKS({ fs: [fnT(p.b, T)], x0: -4, x1: 4, y0: -4, y1: 4, S: 18, schritt: 2 }), zu: i < 3 ? i : -1 }; }),
      tipp: 'Einen einfachen Punkt des Graphen von <i>f</i> verfolgen. Zahlen in der Klammer wirken in ' + X + '-Richtung („umgekehrt“), außerhalb in <i>y</i>-Richtung.',
      weg: p.T.slice(0, 3).map(function (o, i) { return '(' + (i + 1) + ') Graph von <i>f</i> ' + o.map(opTxt).join(', dann '); }), sig: 'fj|' + JSON.stringify([p.b, p.T]), daten: p });
  }
  GW.typ({ id: 'fj', op: 'zuordnen', afb: 'II', k: ['K4', 'K1'], fehler: ['Verschiebung in x-Richtung falsch herum', 'Spiegelung an der falschen Achse', 'Streckung in x- und y-Richtung verwechselt'],
    nr: 337, titel: 'Zuordnen: veränderter Term und Graph', jg: 11, lb: '1', thema: TH, make: fj,
    gen: function (r) {
      for (;;) {
        var b = r.pick(['wurz', 'exp2', 'quad', 'wurz', 'exp2', 'sin']), l = [], tries = 0, v = [];
        while (l.length < 4 && tries++ < 60) {
          var e = r.chance(0.3) ? r.pick([[['mx'], ['vy', r.intNZ(-3, 3)]], [['vx', r.intNZ(-2, 2)], ['vy', r.intNZ(-3, 3)]], [['sy', 2], ['vy', r.intNZ(-3, 3)]]])
            : [r.pick([['vx', r.intNZ(-3, 3)], ['vx', r.intNZ(-3, 3)], ['vy', r.intNZ(-3, 3)], ['mx'], ['my'], ['sy', 2], ['sy', [1, 2]], ['sx', 2], ['sx', [1, 2]]])];
          if (l.length === 3 && l[0].length === 1 && l[0][0][0] === 'vx' && r.chance(0.7)) e = [['vx', -l[0][0][1]]];   // Ablenker: falsche Richtung
          var f = werteJ(fnT(b, alle(e))), n = f.filter(function (y) { return y !== null; }).length;
          if (n < 6 || v.some(function (g) { return abstJ(f, g) < 4; })) continue;
          if (gleichFn(fnT(b, alle(e)), B0[b].f)) continue;
          l.push(e); v.push(f);
        }
        if (l.length === 4) return fj({ b: b, T: l, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== fk – schmaler Streifen =====  p = { v: 'kehr'|'quad'|'exp', c, a, e: [z, n] (halbe Streifenbreite) } */
  function fk(p) {
    var e = Q(p.e[0], p.e[1]), a = Math.abs(p.a), br, soll, w1, w2, eH = p.v === 'exp' ? z(e) : GW.zahl(e);
    if (p.v === 'kehr') { br = a + '/x'; soll = Q(a).div(e); w2 = X + ' > ' + a + ' : ' + eH + ' = ' + z(soll); }
    else if (p.v === 'quad') { br = a + '/x^2'; soll = Q(Math.round(Math.sqrt(a / e.val()))); w2 = X + '<sup>2</sup> > ' + a + ' : ' + eH + ' = ' + z(Q(a).div(e)) + ', also ' + X + ' > ' + z(soll); }
    else { br = kz(a, '0.5^x', true); soll = Q(Math.round(Math.log(a / e.val()) / Math.LN2)); w2 = (a > 1 ? '0,5<sup><i>x</i></sup> &lt; ' + z(e.div(Q(a))) + ' = ' : z(e) + ' = ') + '0,5<sup>' + z(soll) + '</sup>, also ' + X + ' > ' + z(soll); }
    var t = p.c + (p.a < 0 ? '-' : '+') + br, kehrw = p.v === 'exp' ? null : Q(a).mul(e);
    w1 = 'Abstand zur Geraden: ' + H(br) + ' &lt; ' + eH;
    return {
      frage: 'Für ' + XP + ' nähert sich der Graph der Geraden <i>y</i> = ' + z(p.c) + '. Die kleinste Zahl <i>s</i> > 0 angeben, sodass der Abstand für alle ' + X + ' > <i>s</i> kleiner als ' + eH + ' ist:', term: FX + ' = ' + H(t),
      felder: [{ id: 'a', art: 'zahl', vor: '<i>s</i> =' }], tipp: 'Der Abstand zur Geraden <i>y</i> = ' + z(p.c) + ' ist ' + H(br) + '. Diese Zahl soll kleiner als ' + eH + ' sein.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        if (kehrw && r.z.q.eq(kehrw)) return { ok: false, tipp: 'Durch ' + eH + ' teilen, nicht mit ' + eH + ' multiplizieren: ' + w1 + '.' };
        if (p.v === 'quad' && r.z.q.eq(Q(a).div(e))) return { ok: false, tipp: 'Das ist der Wert für ' + X + '<sup>2</sup>. Noch die Wurzel ziehen.' };
        return { ok: false, tipp: 'Die Ungleichung aufstellen: ' + w1 + ', dann nach ' + X + ' auflösen.' };
      },
      loesung: '<i>s</i> = ' + z(soll), weg: [w1, w2, 'Ab dort bleibt der Graph im Streifen zwischen ' + (p.v === 'exp' ? '<i>y</i> = ' + z(Q(p.c).sub(e)) + ' und <i>y</i> = ' + z(Q(p.c).add(e)) : '<i>y</i> = ' + GW.zahl(Q(p.c).sub(e)) + ' und <i>y</i> = ' + GW.zahl(Q(p.c).add(e))) + '.'],
      muster: { a: soll.toString() }, sig: 'fk|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fk', op: 'bestimmen', afb: 'II', k: ['K1', 'K5'], fehler: ['Mit der Streifenbreite multipliziert statt dividiert', 'Beim Quadrat die Wurzel vergessen', 'Asymptote in den Abstand mit eingerechnet'],
    nr: 338, titel: 'Grenzwert und schmaler Streifen', jg: 11, lb: '1', thema: TH, make: fk,
    gen: function (r) {
      var v = r.pick(['kehr', 'kehr', 'quad', 'exp']), p = { v: v, c: r.intNZ(-5, 6), a: r.intNZ(-6, 6) };
      if (v === 'kehr') p.e = r.pick([[1, 10], [1, 100], [1, 1000], [1, 20], [1, 50], [2, 10]]);
      if (v === 'quad') { p.a = r.pick([1, 4, 9, -1, -4, -9, 16]); p.e = r.pick([[1, 100], [1, 10000], [4, 100], [25, 100]]); if (Math.sqrt(Math.abs(p.a) * p.e[1] / p.e[0]) % 1) p.e = [1, 100]; }
      if (v === 'exp') { p.a = r.pick([1, 1, 2, 4, 8, -1, -2]); p.e = [1, r.pick([4, 8, 16, 32])]; }
      return fk(p);
    } });

  /* ===== fl – Stetigkeit abschnittsweise definierter Funktionen =====
     p = { v: 'par'|'ent', s, a, b (links a·x² + b), m, c (rechts m·x + c) } */
  GW.abschnitte = function (z1, b1, z2, b2) { return '<span class="abd"><span class="abk">{</span><span class="abz"><span>' + z1 + '</span><span>für ' + b1 + '</span><span>' + z2 + '</span><span>für ' + b2 + '</span></span></span>'; };
  function fl(p) {
    var s = p.s, li = p.a * s * s + p.b, re = p.m * s + p.c, l = S([[p.a, 'x^2'], [p.b, '']]);
    var rechts = p.v === 'par' ? H(S([[p.m, 'x']])) + ' + <i>c</i>' : H(S([[p.m, 'x'], [p.c, '']]));
    var term = FX + ' = ' + GW.abschnitte(H(l), X + ' ≤ ' + z(s), rechts, X + ' > ' + z(s));
    var wl = 'Linker Term bei ' + X + ' = ' + z(s) + ': ' + z(li), einH = z(p.m).replace(/^1$/, '1') + ' · ' + GW.zk(Q(s));
    if (p.v === 'par') {
      return {
        frage: 'Die Zahl <i>c</i> so bestimmen, dass <i>f</i> an der Stelle ' + X + ' = ' + z(s) + ' stetig ist:', term: term, felder: [{ id: 'a', art: 'zahl', vor: '<i>c</i> =' }],
        tipp: 'Beide Terme müssen an der Stelle ' + z(s) + ' denselben Wert haben, damit die Graphen dort ohne Sprung zusammenpassen.',
        pruefe: function (w) {
          var r = GW.pruefZahl(w.a, Q(p.c)); if (r.ok || r.ungueltig) return r;
          if (r.z.q.eq(Q(li))) return { ok: false, tipp: 'Das ist der Wert des linken Terms. Rechts steht aber noch ' + einH + ' dabei.' };
          if (r.z.q.eq(Q(-p.c))) return { ok: false, tipp: 'Vorzeichen prüfen: ' + z(li) + ' = ' + z(p.m * s) + ' + <i>c</i>.' };
          return { ok: false, tipp: wl + '. Rechts: ' + einH + ' + <i>c</i>. Gleichsetzen.' };
        },
        loesung: '<i>c</i> = ' + z(p.c), weg: [wl, 'Rechter Term bei ' + X + ' = ' + z(s) + ': ' + z(p.m * s) + ' + <i>c</i>', z(li) + ' = ' + z(p.m * s) + ' + <i>c</i> ⇒ <i>c</i> = ' + z(p.c)],
        muster: { a: String(p.c) }, sig: 'fl|' + JSON.stringify(p), daten: p
      };
    }
    var felder = [{ id: 'l', art: 'zahl', vor: 'linker Term', schmal: true }, { id: 'r', art: 'zahl', vor: 'rechter Term', schmal: true }, GW.wahl('s', '<i>f</i> ist dort', [{ w: 'ja', h: 'stetig' }, { w: 'nein', h: 'nicht stetig' }], { klein: true, beamer: false })];
    return {
      frage: 'Welchen Wert hat jeder der beiden Terme an der Stelle ' + X + ' = ' + z(s) + '? Ist <i>f</i> dort stetig?', term: term, felder: felder, tipp: 'In beide Terme ' + X + ' = ' + z(s) + ' einsetzen. Nur bei gleichen Werten passen die Graphen ohne Sprung zusammen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { l: Q(li), r: Q(re), s: li === re ? 'ja' : 'nein' }, function (f) {
          if (f.indexOf('l') >= 0) return 'Linker Term: ' + X + ' = ' + z(s) + ' in ' + H(l) + ' einsetzen.' + (s < 0 ? ' Achtung: ' + GW.zk(Q(s)) + '<sup>2</sup> ist positiv.' : '');
          if (f.indexOf('r') >= 0) return 'Rechter Term: ' + X + ' = ' + z(s) + ' in ' + rechts + ' einsetzen.';
          return li === re ? 'Beide Werte sind gleich, also gibt es keinen Sprung.' : 'Die Werte sind verschieden, also springt der Graph.';
        });
      },
      loesung: z(li) + ' und ' + z(re) + ', also ' + (li === re ? 'stetig' : 'nicht stetig'), weg: [wl, 'Rechter Term bei ' + X + ' = ' + z(s) + ': ' + z(re), li === re ? 'Gleiche Werte: kein Sprung, <i>f</i> ist stetig.' : 'Verschiedene Werte: Der Graph springt, <i>f</i> ist nicht stetig.'],
      muster: { l: String(li), r: String(re), s: li === re ? 'ja' : 'nein' }, sig: 'fl|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fl', op: 'bestimmen', afb: 'II', k: ['K5', 'K1'], fehler: ['Nur den linken Wert als c angegeben', 'Vorzeichen beim Quadrieren negativer Zahlen', 'Aus zwei verschiedenen Termen auf „nicht stetig“ geschlossen'],
    nr: 339, titel: 'Stetig oder nicht?', jg: 11, lb: '1', thema: TH, make: fl,
    gen: function (r) {
      for (;;) {
        var p = { v: r.chance(0.55) ? 'par' : 'ent', s: r.int(-3, 3), a: r.pick([1, 1, 2, -1, -2]), b: r.int(-5, 5), m: r.intNZ(-4, 4) };
        p.c = p.a * p.s * p.s + p.b - p.m * p.s; if (p.v === 'ent' && r.chance(0.5)) p.c += r.intNZ(-3, 3);
        if (Math.abs(p.c) > 25 || !p.c && p.v === 'par' && r.chance(0.7)) continue;
        return fl(p);
      }
    } });

  /* ===== fm – Fehler finden =====  p = { v: 'richt'|'reihe'|'pot'|'grenz', a, b, c } */
  var ARTEN_F = [{ w: 'richt', h: 'In die falsche Richtung verschoben' }, { w: 'reihe', h: 'Reihenfolge der Veränderungen nicht beachtet' }, { w: 'pot', h: 'Vorzeichen beim Einsetzen von ' + M + X + ' falsch' }, { w: 'grenz', h: 'Grenzverhalten falsch angegeben' }];
  function fmZ(p, f) {
    var a = p.a, b = p.b, c = p.c;
    if (p.v === 'richt') {
      var u = f ? a : -a, k1 = 'sqrt(x' + (u > 0 ? '+' + u : u) + ')';   // a > 0: nach rechts
      return { term: 'Den Graphen von ' + FX + ' = ' + H('sqrt(x)') + ' um ' + Math.abs(a) + ' nach ' + (a > 0 ? 'rechts' : 'links') + ' und dann um ' + b + ' nach oben verschieben.',
        z: ['Um ' + Math.abs(a) + ' nach ' + (a > 0 ? 'rechts' : 'links') + ': <i>g</i><sub>1</sub>(<i>x</i>) = ' + H(k1), 'Um ' + b + ' nach oben: ' + GX + ' = <i>g</i><sub>1</sub>(<i>x</i>) + ' + b, GX + ' = ' + H(k1 + '+' + b), 'Der Graph beginnt im Punkt (' + z(-u) + ' | ' + b + ').'] };
    }
    if (p.v === 'reihe') {
      return { term: 'Den Graphen von ' + FX + ' = ' + H('x^2') + ' erst um ' + b + ' nach oben verschieben, dann in <i>y</i>-Richtung mit dem Faktor ' + a + ' strecken.',
        z: ['Verschieben: <i>g</i><sub>1</sub>(<i>x</i>) = ' + H('x^2+' + b), 'Strecken: ' + GX + ' = ' + a + ' · <i>g</i><sub>1</sub>(<i>x</i>)', GX + ' = ' + H(a + 'x^2+' + (f ? b : a * b)), 'Der tiefste Punkt ist (0 | ' + (f ? b : a * b) + ').'] };
    }
    if (p.v === 'pot') {
      var t = 'x^3' + (b > 0 ? '+' : '-') + Math.abs(b) + 'x^2';
      return { term: 'Die Symmetrie des Graphen von ' + FX + ' = ' + H(t) + ' prüfen.',
        z: [FMX + ' = ' + H('(-x)^3' + (b > 0 ? '+' : '-') + Math.abs(b) + '*(-x)^2'), FMX + ' = ' + H('-x^3' + ((b > 0) === !f ? '+' : '-') + Math.abs(b) + 'x^2'), f ? 'Das ist ' + M + FX + '.' : 'Das ist weder ' + FX + ' noch ' + M + FX + '.', f ? 'Der Graph ist punktsymmetrisch zum Ursprung.' : 'Der Graph hat keine der beiden Symmetrien.'] };
    }
    var ex = H('0.5^x');
    return { term: 'Das Grenzverhalten von ' + FX + ' = ' + H(S([[a, '0.5^x', true], [c, '']])) + ' angeben.',
      z: ['Für ' + XP + ' gilt ' + ex + ' → 0.', 'Also ' + FX + ' → ' + z(c) + ' für ' + XP + '.', 'Für ' + XM + ' gilt ' + ex + ' → ' + (f ? MUNE : UNE) + '.', 'Also ' + FX + ' → ' + (f ? MUNE : UNE) + ' für ' + XM + '.'] };
  }
  function fm(p) {
    return GW.fehlerAufgabe({ term: fmZ(p, 1).term, schritte: fmZ(p, 1).z, k: { richt: 1, reihe: 3, pot: 2, grenz: 3 }[p.v], art: p.v, arten: ARTEN_F, richtig: fmZ(p, 0).z, sig: 'fm|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'fm', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['f(x + 3) statt f(x − 3) beim Verschieben nach rechts', 'Nur einen Summanden gestreckt', '(−x)² = −x² gerechnet', '0,5ˣ → −∞ für x → −∞ angegeben'],
    nr: 340, titel: 'Fehler finden: Verschieben, Strecken, Grenzverhalten', jg: 11, lb: '1', thema: TH, make: fm,
    gen: function (r) {
      var v = r.pick(['richt', 'reihe', 'pot', 'grenz']);
      return fm({ v: v, a: v === 'richt' ? r.intNZ(-6, 6) : r.int(2, 5), b: v === 'pot' ? r.pick([2, 3, 4, 5, -2, -3, -4, -5]) : r.int(1, 6), c: r.intNZ(-5, 5) });
    } });

  /* ===== fo – Entscheiden und begründen =====  p = { t, c, mix } */
  function fo(p) {
    var c = p.c, o = { sig: 'fo|' + p.t + '|' + c, daten: p };
    if (p.t === 'nie') {
      o.aussage = 'Hat eine Funktion für ' + XP + ' den Grenzwert ' + c + ', dann nimmt sie den Wert ' + c + ' nie an.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + FX + ' = ' + H(c + '+x*0.5^x') + ' hat den Grenzwert ' + c + ', und es gilt <i>f</i>(0) = ' + c + '.';
      o.G = 'Der Graph kommt der Geraden <i>y</i> = ' + c + ' beliebig nahe, darf sie aber nicht berühren.';
      o.S = 'Für ' + XM + ' kann sich die Funktion ganz anders verhalten.'; o.warumS = 'Das stimmt, sagt aber nichts darüber, ob der Wert ' + c + ' angenommen wird.';
    } else if (p.t === 'schwank') {
      o.aussage = 'Die Werte von ' + FX + ' = ' + H(c + 'sin(x)') + ' bleiben immer zwischen ' + z(-c) + ' und ' + c + '. Also hat <i>f</i> für ' + XP + ' einen Grenzwert.'; o.wahr = false;
      o.R = 'Die Werte ' + z(-c) + ' und ' + c + ' werden immer wieder angenommen. Der Graph verlässt daher jeden schmalen Streifen immer wieder.';
      o.G = 'Eine Funktion, deren Werte beschränkt sind, muss sich einer Zahl annähern.';
      o.S = 'Der Graph ist punktsymmetrisch zum Ursprung.'; o.warumS = 'Das stimmt, hat aber mit dem Grenzwert nichts zu tun.';
    } else if (p.t === 'hoch') {
      o.aussage = 'Ist der Graph von <i>f</i> achsensymmetrisch zur <i>y</i>-Achse, dann ist es auch der Graph von ' + GX + ' = ' + FX + ' + ' + c + '.'; o.wahr = true;
      o.R = 'Es gilt <i>g</i>(' + M + X + ') = ' + FMX + ' + ' + c + ' = ' + FX + ' + ' + c + ' = ' + GX + '.';
      o.G = 'Beim Verschieben um ' + c + ' ändert sich der Schnittpunkt mit der <i>y</i>-Achse, die Symmetrie geht verloren.';
      o.S = 'Zum Beispiel ist der Graph zu ' + H('x^2+' + c) + ' achsensymmetrisch zur <i>y</i>-Achse.'; o.warumS = 'Ein Beispiel beweist keine Aussage über alle Funktionen.';
    } else if (p.t === 'punkt') {
      o.aussage = 'Ist der Graph von <i>f</i> punktsymmetrisch zum Ursprung, dann ist es auch der Graph von ' + GX + ' = ' + FX + ' + ' + c + '.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + FX + ' = ' + X + '. Dann ist <i>g</i>(0) = ' + c + ', ein zum Ursprung punktsymmetrischer Graph müsste aber durch (0 | 0) gehen.';
      o.G = 'Eine Verschiebung ändert die Form des Graphen nicht, also bleibt auch diese Symmetrie erhalten.';
      o.S = 'Der Graph von <i>g</i> liegt um ' + c + ' höher als der Graph von <i>f</i>.'; o.warumS = 'Das stimmt, beantwortet aber noch nicht, ob die Symmetrie zum Ursprung verloren geht.';
    } else if (p.t === 'prod') {
      o.aussage = 'Das Produkt der Terme ' + H('x^3') + ' und ' + H(c + 'sin(x)') + ' gehört zu einem Graphen, der punktsymmetrisch zum Ursprung ist.'; o.wahr = false;
      o.R = 'Beim Ersetzen von ' + X + ' durch ' + M + X + ' wechseln beide Faktoren das Vorzeichen. Das Produkt bleibt gleich, der Graph ist achsensymmetrisch zur <i>y</i>-Achse.';
      o.G = 'Beide Faktoren gehören zu punktsymmetrischen Graphen, also auch das Produkt.';
      o.S = 'Der Graph geht durch den Ursprung.'; o.warumS = 'Das wäre bei einem punktsymmetrischen Graphen genauso.';
    } else if (p.t === 'naht') {
      o.aussage = 'Eine Funktion, die links und rechts von ' + X + ' = ' + c + ' durch verschiedene Terme gegeben ist, ist an dieser Stelle nie stetig.'; o.wahr = false;
      o.R = 'Gegenbeispiel: links ' + H('x^2') + ', rechts ' + H(c + 'x') + '. Beide Terme haben bei ' + X + ' = ' + c + ' den Wert ' + c * c + ', es gibt keinen Sprung.';
      o.G = 'Beim Wechsel des Terms entsteht immer ein Sprung im Graphen.';
      o.S = 'Links und rechts von ' + X + ' = ' + c + ' können beide Teile stetig sein.'; o.warumS = 'Entscheidend ist, was genau an der Stelle ' + c + ' passiert.';
    } else {
      o.aussage = 'Der Graph von ' + GX + ' = <i>f</i>(' + H(c + 'x') + ') entsteht aus dem Graphen von <i>f</i> durch Strecken in ' + X + '-Richtung mit dem Faktor ' + c + '.'; o.wahr = false;
      o.R = 'Es ist <i>g</i>(1) = <i>f</i>(' + c + '): Der Punkt mit ' + X + ' = ' + c + ' rückt zu ' + X + ' = 1. Der Faktor ist ' + z(Q(1, c)) + '.';
      o.G = 'Alle ' + X + '-Werte werden mit ' + c + ' multipliziert, also wird der Graph ' + c + '-mal so breit.';
      o.S = 'Der Schnittpunkt mit der <i>y</i>-Achse bleibt gleich.'; o.warumS = 'Das gilt bei jeder Streckung in x-Richtung und sagt nichts über den Faktor.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'fo', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['„Asymptoten werden nie berührt“', 'Aus beschränkten Werten auf einen Grenzwert geschlossen', 'Faktor bei f(2x) nicht als Kehrwert erkannt'],
    nr: 341, titel: 'Entscheiden und begründen: Eigenschaften von Funktionen', jg: 11, lb: '1', thema: TH, make: fo,
    gen: function (r) { return fo({ t: r.pick(['nie', 'schwank', 'hoch', 'punkt', 'prod', 'naht', 'xfak']), c: r.int(2, 6), mix: r.int(0, 1e9) }); } });

  /* ===== fp – Umkehraufgabe =====  p = { v: 'grenz'|'sym', c, y } */
  function hatTrig(ast) { return /"f":"(sin|cos)"/.test(JSON.stringify(ast)); }
  function grenzOk(f, c) {   // Annäherung an c für x → +∞, an mehreren weit entfernten Stellen
    var weit = [1e6, 1.37e6, 2.9e6, 1e7 + 0.3, 4.1e7].map(f), mitte = [400, 431.7, 517.3, 612.9, 700.1].map(f), w = weit.every(isFinite) ? weit : mitte;
    return w.every(function (y) { return isFinite(y) && Math.abs(y - c) < 1e-2; });
  }
  function fp(p) {
    var gr = p.v === 'grenz', d = p.y - p.c, mu = gr ? S([[p.c, ''], [d, '0.5^x', true]]) : S([[1, 'cos(x)'], [p.y - 1, '']]);
    if (gr && !p.c) mu = S([[d, '0.5^x', true]]);
    var st = gr ? S([[p.c, ''], [d, '2^x', true]]) : S([[1, 'sin(x)'], [p.y, '']]);
    return {
      frage: gr ? 'Eine Funktion <i>f</i> angeben, die für ' + XP + ' den Grenzwert ' + z(p.c) + ' hat und deren Graph durch den Punkt <span class="nw">(0 | ' + z(p.y) + ')</span> geht:'
        : 'Eine Funktion <i>f</i> angeben, in deren Term sin oder cos vorkommt und deren Graph achsensymmetrisch zur <i>y</i>-Achse ist und durch den Punkt <span class="nw">(0 | ' + z(p.y) + ')</span> geht:',
      term: '', felder: [{ id: 'a', art: 'fterm', vor: FX + ' =', vars: ['x'] }],
      tipp: gr ? 'Zum Beispiel mit ' + H('0.5^x') + ' arbeiten: Dieser Term geht gegen 0 und hat für ' + X + ' = 0 den Wert 1.' : 'cos ' + X + ' gehört zu einem achsensymmetrischen Graphen durch (0 | 1). Dann passend verschieben.',
      pruefe: function (w) {
        var r = GW.leseF(w.a); if (r.fehler) return leerOder(r);
        var f = function (x) { return GW.fWert(r.ast, x); }, y0 = f(0), pkt = isFinite(y0) && nah(y0, p.y), y0H = isFinite(y0) ? GW.zahl(Math.round(y0 * 100) / 100) : '';
        if (gr) {
          var g = grenzOk(f, p.c);
          if (g && pkt) return { ok: true };
          if (!g) return { ok: false, tipp: 'Für große ' + X + ' nähern sich die Funktionswerte nicht der Zahl ' + z(p.c) + '.' + (pkt ? ' Der Punkt passt schon.' : '') };
          return { ok: false, tipp: 'Der Grenzwert passt. Aber ' + (isFinite(y0) ? '<i>f</i>(0) = ' + y0H + ' statt ' + z(p.y) + '.' : '<i>f</i> ist für ' + X + ' = 0 nicht definiert.') };
        }
        var xs = [0.31, 0.77, 1.3, 2.1, 2.9, 4.7], def = xs.every(function (x) { return isFinite(f(x)) && isFinite(f(-x)); }), sy = def && xs.every(function (x) { return nah(f(x), f(-x)); }), konst = xs.every(function (x) { return nah(f(x), y0); });
        if (!hatTrig(r.ast) || konst && pkt) return { ok: false, tipp: 'Im Term muss sin oder cos wirklich vorkommen.' };
        if (!sy) return { ok: false, tipp: 'Der Graph ist nicht achsensymmetrisch zur <i>y</i>-Achse: ' + FMX + ' = ' + FX + ' muss für alle ' + X + ' gelten.' };
        return pkt ? { ok: true } : { ok: false, tipp: 'Die Symmetrie passt. Aber ' + (isFinite(y0) ? '<i>f</i>(0) = ' + y0H + ' statt ' + z(p.y) + '.' : '<i>f</i> ist für ' + X + ' = 0 nicht definiert.') };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(mu), weg: gr ? [H('0.5^x') + ' → 0 für ' + XP + ', also hat ' + H(mu) + ' den Grenzwert ' + z(p.c) + '.', '<i>f</i>(0) = ' + (p.c ? z(p.c) + (d < 0 ? ' ' + M + ' ' : ' + ') + Math.abs(d) + ' = ' : '') + z(p.y)] : ['cos(' + M + X + ') = cos ' + X + ', der Graph ist achsensymmetrisch zur <i>y</i>-Achse.', 'cos 0 = 1' + (p.y === 1 ? '' : ', also ' + (p.y > 1 ? 'um ' + (p.y - 1) + ' nach oben' : 'um ' + (1 - p.y) + ' nach unten') + ' verschieben')],
      muster: { a: mu }, stoer: { a: st }, sig: 'fp|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'fp', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Grenzwert passt, aber der Punkt nicht', 'Term mit b > 1 gewählt (geht gegen ±∞)', 'sin statt cos bei der Achsensymmetrie'],
    nr: 342, titel: 'Umkehraufgabe: Funktion mit Eigenschaften angeben', jg: 11, lb: '1', thema: TH, make: fp,
    gen: function (r) {
      for (;;) { var p = { v: r.chance(0.65) ? 'grenz' : 'sym', c: r.int(-5, 6), y: r.int(-6, 8) }; if (p.v === 'sym') p.c = 0; if (p.v === 'grenz' && p.c === p.y) continue; return fp(p); }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
