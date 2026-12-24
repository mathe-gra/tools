/* Grundwissen-Trainer – Jgst. 8 LB 1: Funktion und Term (Paket 34, 12/2026)
   xa Funktionswert, xb Funktion oder nicht, xc Punkt und Graph, xd Achsenschnittpunkte, xg Definitions- und Wertemenge, xh Term aufstellen,
   xi Gefäße füllen, xj Änderung des Funktionswerts, xk Entscheiden, xl Umkehraufgabe. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl, A1 = GW.zahlA, wahlA = GW.wahlA, X = '<i>x</i>', F = '<i>f</i>', FX = F + '(' + X + ')';
  function sig(id, p) { return id + '|' + JSON.stringify(p); }
  function typ(d) { d.jg = 8; d.lb = '1'; d.thema = 'Funktion und Term'; GW.typ(d); }
  function kl(x) { return x < 0 ? '(' + z(x) + ')' : z(x); }
  function plus(c) { return c ? ' ' + (c < 0 ? M : '+') + ' ' + z(Math.abs(c)) : ''; }
  function mal(a, t) { return (a === 1 ? '' : a === -1 ? M : z(a)) + t; }
  /* Terme: t = [Art, a, b]: l = ax + b, q = ax² + b, k = (x + a)² + b, h = a/x + b */
  function term(t) { return t[0] === 'l' ? mal(t[1], X) + plus(t[2]) : t[0] === 'q' ? mal(t[1], X + '<sup>2</sup>') + plus(t[2]) : t[0] === 'k' ? '(' + X + plus(t[1]) + ')<sup>2</sup>' + plus(t[2]) : GW.frac(z(t[1]), X) + plus(t[2]); }
  function f(t, x) { return t[0] === 'l' ? t[1] * x + t[2] : t[0] === 'q' ? t[1] * x * x + t[2] : t[0] === 'k' ? (x + t[1]) * (x + t[1]) + t[2] : t[1] / x + t[2]; }
  function ein(t, x) {   // eingesetzt: Text mit der Zahl statt x
    var k = kl(x); return t[0] === 'l' ? (t[1] === 1 ? z(x) : t[1] === -1 ? M + k : z(t[1]) + ' · ' + k) + plus(t[2]) : t[0] === 'q' ? (t[1] === 1 ? '' : t[1] === -1 ? M : z(t[1]) + ' · ') + k + '<sup>2</sup>' + plus(t[2]) : t[0] === 'k' ? '(' + z(x) + plus(t[1]) + ')<sup>2</sup>' + plus(t[2]) : GW.frac(z(t[1]), z(x)) + plus(t[2]);
  }
  function ganz(v) { return Math.abs(v - Math.round(v)) < 1e-9; }
  function zufTerm(r) { var a = r.pick(['l', 'l', 'q', 'q', 'k', 'h']); return a === 'l' ? ['l', r.pick([-5, -4, -3, -2, -1, 2, 3, 4, 5]), r.int(-9, 9)] : a === 'q' ? ['q', r.pick([1, 1, -1, 2, 3, -2]), r.int(-9, 9)] : a === 'k' ? ['k', r.intNZ(-5, 5), r.pick([0, 0, r.int(-6, 6)])] : ['h', r.pick([6, 8, 12, 24, -6, -12]), r.int(-4, 4)]; }

  /* ===== xa – Funktionswert: p = { t, x } ===== */
  function falsch(t, x) {   // typische Falschwerte beim Einsetzen
    var a = t[1], b = t[2]; if (t[0] === 'l') return [[a * (x + b), 'Punkt vor Strich: Zuerst multiplizieren.'], [-a * x + b, 'Vorzeichen beim Multiplizieren prüfen.'], [a + x + b, 'Zwischen Zahl und ' + X + ' steht ein Malzeichen.']];
    if (t[0] === 'q') return [[a * a * x * x + b, 'Das Quadrat gehört nur zu ' + X + ', nicht zum Faktor davor.'], [-a * x * x + b, x < 0 ? 'Beim Einsetzen Klammer setzen: (' + z(x) + ')² ist positiv.' : 'Das Vorzeichen prüfen: Erst quadrieren, dann multiplizieren.'], [2 * a * x + b, 'Hoch 2 bedeutet: mal sich selbst, nicht mal 2.']];
    if (t[0] === 'k') return [[x * x + a * a + b, 'Zuerst die Klammer berechnen, dann quadrieren.'], [2 * (x + a) + b, 'Hoch 2 bedeutet: mal sich selbst, nicht mal 2.'], [x + a * a + b, 'Zuerst die Klammer berechnen, dann quadrieren.'], [-(x + a) * (x + a) + b, 'Ein Quadrat ist nie negativ.']];
    return [[a * x + b, 'Der Bruchstrich bedeutet: ' + z(a) + ' geteilt durch ' + X + '.'], [-a / x + b, 'Vorzeichen beim Teilen prüfen.'], [a / (x + b), 'Zuerst der Bruch, dann ' + (b < 0 ? 'subtrahieren.' : 'addieren.')]];
  }
  function xa(p) {
    var s = f(p.t, p.x), e = ein(p.t, p.x);
    return A1({ frage: 'Den Funktionswert ' + F + '(' + z(p.x) + ') berechnen:', term: FX + ' = ' + term(p.t), vor: F + '(' + z(p.x) + ') =', lvor: F + '(' + z(p.x) + ') = ', soll: s, tipp: 'Für ' + X + ' die Zahl ' + z(p.x) + ' einsetzen' + (p.x < 0 ? ', am besten in Klammern.' : '.'), fall: falsch(p.t, p.x), weg: [F + '(' + z(p.x) + ') = ' + e, '= ' + z(s)], sig: sig('xa', p), daten: p });
  }
  typ({ id: 'xa', nr: 457, titel: 'Funktionswert berechnen', op: 'berechnen', afb: 'I', k: ['K5'], make: xa,
    fehler: ['Negative Zahl ohne Klammer eingesetzt', 'Faktor mitquadriert', 'Hoch 2 als mal 2 gerechnet'],
    gen: function (r) { for (;;) { var t = zufTerm(r), x = r.int(-6, 8); if (t[0] === 'h' && (!x || t[1] % x)) continue; if (!x && r.chance(0.7) || Math.abs(f(t, x)) > 150) continue; return xa({ t: t, x: x }); } } });

  /* ===== xb – Funktion oder nicht: p = { v: 'tab', x: [], y: [] } | { v: 'bild', k: Kurve, c, s } ===== */
  var KU = {   // [Äste, Funktion?, Achse]: jede Kurve als Liste von Ästen y = g(x)
    par: [function (c, s) { return [function (x) { return s * (x - c) * (x - c) / 2 - 2 * s; }]; }, 1], ger: [function (c, s) { return [function (x) { return s * x / 2 + c; }]; }, 1], kub: [function (c, s) { return [function (x) { return s * (x * x * x / 6 - x) + c; }]; }, 1],
    lieg: [function (c, s) { return [1, -1].map(function (q) { return function (x) { return s * (x - s * -3) >= 0 ? c + q * Math.sqrt(Math.max(0, 2 * s * (x + 3 * s))) : NaN; }; }); }, 0],
    kreis: [function (c, s) { return [1, -1].map(function (q) { return function (x) { var d = 9 - (x - c) * (x - c); return d >= -1e-9 ? s + q * Math.sqrt(Math.max(0, d)) : NaN; }; }); }, 0], halb: [function (c, s) { return [function (x) { var d = 9 - (x - c) * (x - c); return d >= -1e-9 ? s * Math.sqrt(Math.max(0, d)) : NaN; }]; }, 1]
  };
  function xb(p) {
    var ok, w, mehr = [], bild; if (p.v === 'tab') { ok = !p.x.some(function (a, i) { return p.x.some(function (b, j) { return j > i && a === b && p.y[i] !== p.y[j]; }); }); mehr = p.x.filter(function (a, i) { return p.x.some(function (b, j) { return i !== j && a === b; }); });
      bild = '<div class="vfw"><table class="wt"><tr><th>' + X + '</th>' + p.x.map(function (a) { return '<td>' + z(a) + '</td>'; }).join('') + '</tr><tr><th>' + '<i>y</i>' + '</th>' + p.y.map(function (a) { return '<td>' + z(a) + '</td>'; }).join('') + '</tr></table></div>'; w = ok ? 'Jeder x-Wert kommt nur mit einem y-Wert vor.' : 'Zum x-Wert ' + z(mehr[0]) + ' gehören verschiedene y-Werte.'; }
    else { ok = !!KU[p.k][1]; bild = GW.svgKS({ fs: KU[p.k][0](p.c, p.s), x0: -6, x1: 6, y0: -5, y1: 5, S: 22, fein: 100, rechts: true, label: 'Kurve im Koordinatensystem' }); w = ok ? 'Jede Parallele zur y-Achse trifft die Kurve höchstens einmal.' : 'Eine Parallele zur y-Achse trifft die Kurve zweimal.'; }
    return wahlA({ frage: (p.v === 'tab' ? 'Beschreibt die Tabelle' : 'Ist die Kurve der Graph') + (p.v === 'tab' ? ' eine Funktion ' : ' einer Funktion ') + X + ' ↦ <i>y</i>?', satz: true, bild: bild, opt: [['ja', 'Ja, zu jedem x-Wert gehört nur ein y-Wert.'], ['nein', 'Nein, zu einem x-Wert gehören mehrere y-Werte.'], ['fal', 'Nein, zwei x-Werte haben denselben y-Wert.']], soll: ok ? 'ja' : 'nein',
      tipps: { fal: 'Gleiche y-Werte sind erlaubt. Entscheidend ist, ob zu einem x-Wert verschiedene y-Werte gehören.', nein: 'Jeden x-Wert einzeln prüfen: Gehört wirklich mehr als ein y-Wert dazu?' }, tipp: p.v === 'tab' ? 'Kommt ein x-Wert mit verschiedenen y-Werten vor?' : 'In Gedanken Parallelen zur y-Achse zeichnen: Treffen sie die Kurve mehrmals?', loesung: ok ? 'Ja, eine Funktion.' : 'Nein, keine Funktion.', weg: [w], sig: sig('xb', p), daten: p });
  }
  typ({ id: 'xb', nr: 458, titel: 'Funktion oder nicht?', op: 'entscheiden', afb: 'I', k: ['K1', 'K4'], make: xb,
    fehler: ['Gleiche y-Werte für verboten gehalten', 'x- und y-Achse beim Prüfen verwechselt', 'Nur einen x-Wert geprüft'],
    gen: function (r) { if (r.chance(0.5)) return xb({ v: 'bild', k: r.pick(['par', 'ger', 'kub', 'halb', 'lieg', 'lieg', 'kreis']), c: r.int(-2, 2), s: r.pick([1, -1]) }); for (;;) { var x = r.shuffle([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]).slice(0, 5).sort(function (a, b) { return a - b; }), y = x.map(function () { return r.int(-5, 9); }), i = r.int(0, 3); if (r.chance(0.6)) y[i + 1] = y[i]; if (r.chance(0.5)) { x[i + 1] = x[i]; if (y[i] === y[i + 1]) y[i + 1] += r.pick([1, 2, 3]); } if (new Set(y).size === 5) continue; return xb({ v: 'tab', x: x, y: y }); } } });

  /* ===== xc – Punkt und Graph: p = { t, x, y } ===== */
  function xc(p) {
    var s = f(p.t, p.x), l = p.y === s ? 'auf' : p.y > s ? 'ob' : 'unt', fe = [{ id: 'f', art: 'zahl', vor: F + '(' + z(p.x) + ') =' }, GW.wahl('a', 'Der Punkt liegt', [{ w: 'auf', h: 'auf dem Graphen' }, { w: 'ob', h: 'oberhalb des Graphen' }, { w: 'unt', h: 'unterhalb des Graphen' }])], fa = falsch(p.t, p.x);
    return { frage: 'Wie liegt der Punkt ' + GW.ptxt('P', [p.x, p.y]) + ' zum Graphen von ' + F + '?', term: FX + ' = ' + term(p.t), felder: fe, tipp: 'Die x-Koordinate einsetzen und das Ergebnis mit der y-Koordinate vergleichen.',
      pruefe: function (w) { var r = GW.pruefZahl(w.f, Q(s)); if (r.ungueltig) return r; if (!w.a) return { ungueltig: true, tipp: 'Noch die Lage auswählen.' }; if (!r.ok) { var u = r.z.q.val(), i; for (i = 0; i < fa.length; i++) if (u === fa[i][0]) return { ok: false, tipp: fa[i][1] }; return { ok: false, tipp: u === p.y ? 'Das ist die y-Koordinate von P. Erst ' + F + '(' + z(p.x) + ') ausrechnen, dann vergleichen.' : 'Die x-Koordinate ' + z(p.x) + ' in den Term einsetzen und neu rechnen.' }; } return w.a === l ? { ok: true } : { ok: false, tipp: 'Der Funktionswert stimmt. Jetzt ' + z(s) + ' mit der y-Koordinate ' + z(p.y) + ' vergleichen.' }; },
      loesung: F + '(' + z(p.x) + ') = ' + z(s) + ', P liegt ' + { auf: 'auf dem', ob: 'oberhalb des', unt: 'unterhalb des' }[l] + ' Graphen', weg: [F + '(' + z(p.x) + ') = ' + ein(p.t, p.x) + ' = ' + z(s), 'y-Koordinate ' + z(p.y) + (l === 'auf' ? ' = ' : l === 'ob' ? ' &gt; ' : ' &lt; ') + z(s)], muster: { f: String(s), a: l }, sig: sig('xc', p), daten: p };
  }
  typ({ id: 'xc', nr: 459, titel: 'Liegt der Punkt auf dem Graphen?', op: 'überprüfen', afb: 'I', k: ['K4', 'K5'], make: xc,
    fehler: ['x- und y-Koordinate vertauscht eingesetzt', 'Oberhalb und unterhalb verwechselt', 'Vorzeichenfehler beim Einsetzen'],
    gen: function (r) { for (;;) { var t = zufTerm(r), x = r.intNZ(-5, 6); if (t[0] === 'h' && t[1] % x) continue; var s = f(t, x); if (Math.abs(s) > 60) continue; return xc({ t: t, x: x, y: s + r.pick([0, 0, r.intNZ(-4, 4)]) }); } } });

  /* ===== xd – Schnittpunkte mit den Achsen: p = { t } (l oder q oder k ohne b) ===== */
  function xd(p) {
    var t = p.t, y0 = f(t, 0), N = t[0] === 'l' ? [Q(-t[2], t[1])] : t[0] === 'k' ? [Q(-t[1])] : [Math.sqrt(-t[2] / t[1]), -Math.sqrt(-t[2] / t[1])].map(function (x) { return Q(x); }), ns = N.map(function (q) { return q.toString(); }).join('; ');
    var fe = [{ id: 'n', art: 'menge', vor: 'Nullstellen:', mehr: true, liste: '4; −1' }, { id: 'y', art: 'zahl', vor: 'y-Achse bei <i>y</i> =' }], ti = 'Schnitt mit der x-Achse: ' + FX + ' = 0 lösen. Schnitt mit der y-Achse: ' + X + ' = 0 einsetzen.';
    return { frage: 'Wo schneidet der Graph die Koordinatenachsen? Alle Nullstellen und den Schnitt mit der y-Achse angeben:', term: FX + ' = ' + term(t), felder: fe, tipp: ti,
      pruefe: function (w) {
        if (!String(w.n || '').trim()) return { ungueltig: true, leer: !String(w.y || '').trim(), tipp: 'Noch keine Nullstelle eingegeben.' }; var m = GW.leseMenge(w.n), r = GW.pruefZahl(w.y, Q(y0)); if (m.fehler || !m.werte) return { ungueltig: true, tipp: 'Nullstellen nur als Zahlen eintragen, mehrere mit ; getrennt.' }; if (r.ungueltig) return r;
        var S = N.map(function (q) { return q.val(); }), u = m.werte.map(function (x) { return x.val(); }), nah = function (a, l) { return l.some(function (b) { return Math.abs(a - b) < 1e-9; }); }, falsch = u.filter(function (a) { return !nah(a, S); }), fehlt = S.filter(function (a) { return !nah(a, u); });
        if (!falsch.length && !fehlt.length) return r.ok ? { ok: true } : { ok: false, tipp: r.z.q.val() === S[0] ? 'Das ist die Nullstelle. Für die y-Achse ' + X + ' = 0 einsetzen.' : 'Die Nullstellen stimmen. Für den Schnitt mit der y-Achse ' + X + ' = 0 einsetzen.' };
        if (falsch.length) return { ok: false, tipp: nah(-falsch[0], S) ? 'Das Vorzeichen der Nullstelle prüfen: ' + z(falsch[0]) + ' einsetzen ergibt nicht 0.' : falsch[0] === y0 ? 'Das ist der Schnitt mit der y-Achse. Für die Nullstelle ' + FX + ' = 0 lösen.' : z(Math.round(falsch[0] * 1000) / 1000) + ' ist keine Nullstelle: Zur Probe einsetzen.' };
        return { ok: false, tipp: 'Es fehlt noch eine Nullstelle: Auch die negative Zahl quadriert ergibt den gleichen Wert.' };
      },
      loesung: 'Nullstellen: ' + N.map(z).join('; ') + ', y-Achse bei ' + z(y0), weg: [t[0] === 'l' ? mal(t[1], X) + ' = ' + z(-t[2]) + ', also ' + X + ' = ' + z(N[0]) : t[0] === 'k' ? X + plus(t[1]) + ' = 0, also ' + X + ' = ' + z(N[0]) : X + '<sup>2</sup> = ' + z(-t[2] / t[1]) + ', also ' + X + ' = ' + z(N[0]) + ' oder ' + X + ' = ' + z(N[1]), F + '(0) = ' + z(y0)], muster: { n: ns, y: String(y0) }, sig: sig('xd', p), daten: p };
  }
  typ({ id: 'xd', nr: 460, titel: 'Schnittpunkte mit den Achsen', op: 'berechnen', afb: 'II', k: ['K4', 'K5'], make: xd,
    fehler: ['x-Achse und y-Achse verwechselt', 'Vorzeichen der Nullstelle falsch', 'Zweite Nullstelle vergessen'],
    gen: function (r) { for (;;) { var a = r.pick(['l', 'l', 'l', 'q', 'q', 'k']); if (a === 'l') { var m = r.pick([-5, -4, -2, 2, 4, 5, 1, -1, 3, -3]), b = r.intNZ(-15, 15); if (100 * b % m) continue; return xd({ t: ['l', m, b] }); } if (a === 'k') return xd({ t: ['k', r.intNZ(-9, 9), 0] }); var c = r.pick([1, 1, 1, 2, 3, -1, -2]), w = r.int(1, 9); return xd({ t: ['q', c, -c * w * w] }); } } });

  /* ===== xg – Definitions- und Wertemenge am Graphen: p = { l: [[x, y], …] } Streckenzug ===== */
  function xg(p) {
    var l = p.l, n = l.length, ys = l.map(function (q) { return q[1]; }), s = { a: l[0][0], b: l[n - 1][0], c: Math.min.apply(0, ys), d: Math.max.apply(0, ys) };
    var fe = [['a', 'D: von'], ['b', 'bis'], ['c', 'W: von'], ['d', 'bis']].map(function (q) { return { id: q[0], art: 'zahl', vor: q[1] }; }), mu = {}; Object.keys(s).forEach(function (k) { mu[k] = String(s[k]); });
    function g(x) { for (var i = 1; i < n; i++) if (x >= l[i - 1][0] - 1e-9 && x <= l[i][0] + 1e-9) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return NaN; }
    var y1 = l[0][1], y2 = l[n - 1][1], ra = [Math.min(y1, y2), Math.max(y1, y2)];
    return { frage: 'Definitionsmenge D und Wertemenge W der Funktion ablesen (die Randpunkte gehören dazu):', term: '', satz: true, felder: fe, bild: GW.svgKS({ fs: [g], x0: -7, x1: 7, y0: -6, y1: 6, S: 20, schritt: 1, rechts: true, pkt: [l[0], l[n - 1]], label: 'Graph mit zwei Randpunkten' }), tipp: 'D: alle x-Werte, von links nach rechts. W: alle y-Werte, vom tiefsten bis zum höchsten Punkt.',
      pruefe: function (w) { var u = {}, k; for (k in s) { var r = GW.pruefZahl(w[k], Q(s[k])); if (r.ungueltig) return r; u[k] = r.z.q.val(); } var D = u.a === s.a && u.b === s.b, W = u.c === s.c && u.d === s.d; if (D && W) return { ok: true };
        if (u.a === s.c && u.b === s.d) return { ok: false, tipp: 'D und W sind vertauscht: D gehört zur x-Achse, W zur y-Achse.' }; if (!D) return { ok: false, tipp: u.a > u.b ? 'Die kleinere Zahl zuerst.' : 'D: Bei welchem x-Wert beginnt der Graph links, bei welchem endet er rechts?' };
        return { ok: false, tipp: u.c > u.d ? 'D stimmt. Bei W die kleinere Zahl zuerst.' : u.c === ra[0] && u.d === ra[1] ? 'D stimmt. Bei W zählen nicht nur die Randpunkte: Wo liegt der tiefste, wo der höchste Punkt?' : 'D stimmt. W: Wo liegt der tiefste, wo der höchste Punkt des Graphen?' }; },
      loesung: 'D: von ' + z(s.a) + ' bis ' + z(s.b) + ', W: von ' + z(s.c) + ' bis ' + z(s.d), weg: ['links: ' + X + ' = ' + z(s.a) + ', rechts: ' + X + ' = ' + z(s.b), 'tiefster Punkt: <i>y</i> = ' + z(s.c) + ', höchster Punkt: <i>y</i> = ' + z(s.d)], muster: mu, sig: sig('xg', p), daten: p };
  }
  typ({ id: 'xg', nr: 461, titel: 'Definitions- und Wertemenge ablesen', op: 'ablesen', afb: 'II', k: ['K4', 'K6'], make: xg,
    fehler: ['D und W vertauscht', 'Wertemenge nur aus den Randpunkten bestimmt', 'Höchsten oder tiefsten Punkt im Inneren übersehen'],
    gen: function (r) { for (;;) { var n = r.int(3, 4), x = r.int(-6, -2), l = [[x, r.int(-5, 5)]]; while (l.length < n) { x += r.int(2, 4); l.push([x, r.int(-5, 5)]); } if (x > 6 || x < 0 || l.some(function (q, i) { return i && Math.abs(q[1] - l[i - 1][1]) < 1; })) continue; var ys = l.map(function (q) { return q[1]; }); if (Math.max.apply(0, ys) === Math.max(ys[0], ys[n - 1]) && Math.min.apply(0, ys) === Math.min(ys[0], ys[n - 1])) continue; return xg({ l: l }); } } });

  /* ===== xh – Term aufstellen: p = { v: 'tab' | Sachsituation 0–5, t: [Art, a, b] } ===== */
  var SA = [
    function (a, b) { return ['Ein Fahrrad zu leihen kostet ' + b + ' € Grundgebühr und ' + a + ' € je Stunde. Term für den Preis in Euro nach ' + X + ' Stunden:', 1]; }, function (a, b) { return ['Eine ' + b + ' cm hohe Kerze wird beim Brennen jede Stunde ' + a + ' cm kürzer. Term für die Höhe in cm nach ' + X + ' Stunden:', -1]; },
    function (a, b) { return ['In einem Becken stehen ' + b + ' cm Wasser. Der Wasserstand steigt jede Minute um ' + a + ' cm. Term für den Wasserstand in cm nach ' + X + ' Minuten:', 1]; }, function (a, b) { return ['Mia hat ' + b + ' € gespart und gibt jede Woche ' + a + ' € aus. Term für den Rest in Euro nach ' + X + ' Wochen:', -1]; }
  ];
  function xh(p) {
    var t = p.t, xs = [0, 1, 2, 3, 4], S = p.v === 'tab' ? null : SA[p.v](Math.abs(t[1]), t[2]), m = (t[0] === 'l' ? (t[1] === 1 ? '' : t[1] === -1 ? '-' : t[1]) + 'x' : (t[1] === 1 ? '' : t[1] === -1 ? '-' : t[1]) + 'x^2') + (t[2] > 0 ? '+' : '') + (t[2] || '');
    var tab = '<div class="vfw"><table class="wt"><tr><th>' + X + '</th>' + xs.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr><tr><th>' + FX + '</th>' + xs.map(function (x) { return '<td>' + z(f(t, x)) + '</td>'; }).join('') + '</tr></table></div>';
    var ti = p.v === 'tab' ? 'Der Wert bei ' + X + ' = 0 ist der Summand ohne ' + X + '. Dann die Unterschiede zwischen den Werten ansehen.' : 'Startwert und Änderung unterscheiden: Was ist am Anfang da, was kommt mit jedem Schritt dazu oder weg?';
    return { frage: S ? S[0] : 'Welcher Funktionsterm passt zur Tabelle?', term: '', satz: true, bild: S ? '' : tab, felder: [{ id: 'a', art: 'term', vor: FX + ' =', vars: ['x'] }], tipp: ti,
      pruefe: function (w) {
        if (!GW.norm(w.a)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' }; var r = GW.versuchParse(w.a, ['x']); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' }; var g; try { g = function (x) { return GW.wert(r.ast, { x: Q(x) }).val(); }; g(1); } catch (e) { return { ok: false, tipp: ti }; }
        function gl(t2) { return [0, 1, 2, 3, 5, 7].every(function (x) { return Math.abs(g(x) - f(t2, x)) < 1e-9; }); } if (gl(t)) return { ok: true };
        if (gl([t[0], -t[1], t[2]])) return { ok: false, tipp: 'Wird der Wert mit wachsendem ' + X + ' größer oder kleiner? Das Vorzeichen vor ' + X + ' prüfen.' }; if (gl(['l', t[2], t[1]]) || gl(['l', t[2], -t[1]])) return { ok: false, tipp: 'Startwert und Änderung sind vertauscht.' }; if (gl([t[0], t[1], 0])) return { ok: false, tipp: 'Der Startwert fehlt: Für ' + X + ' = 0 muss ' + z(t[2]) + ' herauskommen.' };
        for (var i = 0; i < 5; i++) if (Math.abs(g(i) - f(t, i)) > 1e-9) return { ok: false, tipp: 'Probe: Für ' + X + ' = ' + i + ' ergibt dieser Term ' + z(g(i)) + ', richtig ist ' + z(f(t, i)) + '.' }; return { ok: false, tipp: ti };
      },
      loesung: FX + ' = ' + term(t), weg: S ? ['Start: ' + z(t[2]), 'Änderung je Schritt: ' + (t[1] < 0 ? M : '+') + ' ' + Math.abs(t[1])] : [F + '(0) = ' + z(t[2]), t[0] === 'l' ? 'Von Wert zu Wert immer ' + (t[1] < 0 ? M : '+') + ' ' + Math.abs(t[1]) : 'Unterschiede nicht gleich: mit ' + X + '<sup>2</sup> = 0; 1; 4; 9; 16 vergleichen'], muster: { a: m }, sig: sig('xh', p), daten: p };
  }
  typ({ id: 'xh', nr: 462, titel: 'Term zu Tabelle oder Text aufstellen', op: 'aufstellen', afb: 'II', k: ['K3', 'K4'], make: xh,
    fehler: ['Startwert und Änderung vertauscht', 'Abnahme mit Plus geschrieben', 'Nicht lineare Tabelle für linear gehalten'],
    gen: function (r) { if (r.chance(0.5)) return xh({ v: 'tab', t: r.chance(0.6) ? ['l', r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]), r.int(-6, 9)] : ['q', r.pick([1, 1, -1, 2]), r.int(-5, 6)] }); for (;;) { var i = r.int(0, 3), v = SA[i](1, 1)[1], a = r.int(2, i === 1 ? 4 : 9), b = v < 0 ? r.int(5, 12) * a + r.int(0, 3) : r.int(3, 40); if (a === b) continue; return xh({ v: i, t: ['l', v * a, b] }); } } });

  /* ===== xi – Gefäße füllen: p = { s: [4 Schlüssel], m } ===== */
  var GE = {   // halbe Breite in der Höhe h (0 bis 1); gefüllt wird gleichmäßig, Querschnittsfläche ~ Breite²
    zyl: function () { return 0.55; }, auf: function (h) { return 0.2 + 0.75 * h; }, ab: function (h) { return 0.95 - 0.75 * h; }, bs: function (h) { return h < 0.5 ? 0.9 : 0.35; }, sb: function (h) { return h < 0.5 ? 0.35 : 0.9; }, bau: function (h) { return 0.22 + 0.75 * Math.sin(Math.PI * h); }
  };
  function gefaess(k) { var l = [], r = [], i, n = 40; for (i = 0; i <= n; i++) { var h = i / n, w = GE[k](h - (i === n / 2 ? 1e-6 : 0)); l.push([(50 - 40 * w).toFixed(1), (88 - 76 * h).toFixed(1)]); r.push([(50 + 40 * w).toFixed(1), (88 - 76 * h).toFixed(1)]); if (i === n / 2) { w = GE[k](h); l.push([(50 - 40 * w).toFixed(1), (88 - 76 * h).toFixed(1)]); r.push([(50 + 40 * w).toFixed(1), (88 - 76 * h).toFixed(1)]); } }
    return '<svg class="mini" data-g="1" viewBox="0 0 100 96" role="img" aria-label="Gefäß im Querschnitt"><path class="gef" d="M' + l.reverse().concat(r).map(function (q) { return q.join(' '); }).join('L') + '"/></svg>'; }
  function fuell(k) { var t = 0, p = [[0, 0]], n = 80, i; for (i = 0; i < n; i++) { var w = GE[k]((i + 0.5) / n); t += w * w; p.push([t, (i + 1) / n]); } return '<svg class="mini" data-h="1" viewBox="0 0 110 96" role="img" aria-label="Füllhöhe in Abhängigkeit von der Zeit"><path class="gax" d="M10 6V88H104M7 11L10 4L13 11M98 85L105 88L98 91"/><polyline class="gku" points="' + p.map(function (q) { return (10 + 84 * q[0] / t).toFixed(1) + ',' + (88 - 74 * q[1]).toFixed(1); }).join(' ') + '"/></svg>'; }
  var GT = { zyl: 'gleich breit: steigt gleichmäßig', auf: 'oben breiter: steigt immer langsamer', ab: 'oben schmaler: steigt immer schneller', bs: 'unten breit: erst langsam, dann schnell', sb: 'unten schmal: erst schnell, dann langsam', bau: 'Mitte am breitesten: dort am langsamsten' };
  function xi(p) {
    return GW.zuordAufgabe(GW.rng(p.m), { frage: 'In jedes Gefäß fließt gleichmäßig Wasser. Welcher Graph zeigt die Füllhöhe? Ein Graph bleibt übrig.', links: p.s.slice(0, 3).map(gefaess), rechts: p.s.map(function (k, j) { return { h: fuell(k), zu: j < 3 ? j : -1 }; }), tipp: 'Wo das Gefäß breit ist, steigt das Wasser langsam. Wo es schmal ist, steigt es schnell.', weg: p.s.slice(0, 3).map(function (k, i) { return '(' + (i + 1) + ') ' + GT[k]; }), sig: sig('xi', p), daten: p });
  }
  typ({ id: 'xi', nr: 463, titel: 'Situation und Graph: Gefäße füllen', op: 'zuordnen', afb: 'II', k: ['K3', 'K4'], make: xi,
    fehler: ['Graph für ein Bild des Gefäßes gehalten', 'Breite Stelle mit schnellem Anstieg verbunden', 'Knick und Krümmung verwechselt'],
    gen: function (r) { return xi({ s: r.shuffle(Object.keys(GE)).slice(0, 4), m: r.int(1, 9999) }); } });

  /* ===== xj – Wie ändert sich der Funktionswert?: p = { v: 'f' (Faktor) | 'p' (x um d größer, linear), e: Exponent 1, 2, 3, −1, k, n: Faktor für x (n > 0) oder −n = Teiler } ===== */
  var WX = { 2: 'verdoppelt', 3: 'verdreifacht', 4: 'vervierfacht', '-2': 'halbiert', '-3': 'gedrittelt' };
  function xj(p) {
    if (p.v === 'p') return A1({ frage: 'Um wie viel ändert sich der Funktionswert, wenn ' + X + ' um ' + p.d + ' größer wird?', term: FX + ' = ' + term(['l', p.a, p.b]), vor: 'Änderung:', soll: p.a * p.d, tipp: 'Zwei Beispiele berechnen, etwa ' + F + '(0) und ' + F + '(' + p.d + '), und vergleichen. Wird der Wert kleiner, ist die Änderung negativ.', fall: [[p.a, 'Das ist die Änderung, wenn ' + X + ' um 1 größer wird. Hier wird ' + X + ' um ' + p.d + ' größer.'], [p.a * p.d + p.b, 'Das ist der Funktionswert ' + F + '(' + p.d + '). Gefragt ist der Unterschied zu ' + F + '(0).'], [-p.a * p.d, 'Wird der Funktionswert größer oder kleiner?'], [p.d, 'So viel ändert sich ' + X + ', nicht der Funktionswert.']], weg: [F + '(0) = ' + z(p.b) + ', ' + F + '(' + p.d + ') = ' + z(p.a * p.d + p.b), 'Änderung: ' + z(p.a) + ' · ' + p.d + ' = ' + z(p.a * p.d)], sig: sig('xj', p), daten: p });
    var q = p.n > 0 ? Q(p.n) : Q(1, -p.n), S = p.e === -1 ? q.inv() : q.pow(p.e), T = p.e === -1 ? GW.frac(p.k, X) : mal(p.k, X + (p.e > 1 ? '<sup>' + p.e + '</sup>' : '')), v = q.val();
    var a = A1({ frage: X + ' wird ' + WX[p.n] + '. Mit welchem Faktor ändert sich der Funktionswert?', term: FX + ' = ' + T, vor: 'Faktor:', soll: S, tipp: 'Zwei Beispiele berechnen, etwa ' + F + '(' + (p.n > 0 ? 1 : -p.n) + ') und ' + F + '(' + (p.n > 0 ? p.n : 1) + '), und vergleichen.', fall: [[v, p.e === -1 ? X + ' steht im Nenner: Wird ' + X + ' größer, wird der Bruch kleiner.' : 'Das gilt für ' + X + ' selbst. Hier wird ' + X + ' noch ' + (p.e === 2 ? 'quadriert.' : 'hoch 3 genommen.')], [p.k * S.val(), 'Der Faktor ' + p.k + ' steht vorher und nachher im Term, er ändert nichts.'], [p.e * v, 'Nicht mit der Hochzahl multiplizieren: ' + (p.e === 2 ? 'Der Faktor wird quadriert.' : 'Der Faktor wird hoch 3 genommen.')], [1 / S.val(), 'Umgekehrt: Wird der Funktionswert größer oder kleiner?']],
      weg: [(p.n > 0 ? 'zum Beispiel ' + F + '(1) = ' + p.k + ' und ' + F + '(' + p.n + ') = ' : 'zum Beispiel ' + F + '(' + -p.n + ') = ' + z(p.e === -1 ? Q(p.k, -p.n) : p.k * Math.pow(-p.n, p.e)) + ' und ' + F + '(1) = ') + (p.n > 0 ? (p.e === -1 ? GW.q(Q(p.k, p.n)) : z(p.k * Math.pow(p.n, p.e))) : z(p.k)), 'Faktor ' + GW.q(S)], sig: sig('xj', p), daten: p });
    a.felder[0].art = 'bruch'; a.muster.a = S.toString(); a.loesung = 'Faktor ' + GW.q(S); return a;
  }
  typ({ id: 'xj', nr: 464, titel: 'Wie ändert sich der Funktionswert?', op: 'untersuchen', afb: 'II', k: ['K2', 'K4'], make: xj,
    fehler: ['Bei x² den Faktor nicht quadriert', 'Bei k/x die Richtung vertauscht', 'Vorfaktor mit eingerechnet'],
    gen: function (r) { if (r.chance(0.35)) { var a = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]); return xj({ v: 'p', a: a, b: r.intNZ(-9, 9), d: r.int(2, 5) }); } var e = r.pick([1, 2, 2, 3, -1, -1]), n = r.pick([2, 3, 4, -2, -3]); return xj({ v: 'f', e: e, k: r.int(2, 6) * (e === -1 && n === -3 ? 3 : e === -1 && n === -2 ? 2 : 1), n: n }); } });

  /* ===== xk – Entscheiden ===== */
  var XK = [
    function (p) { return ['Zwei verschiedene x-Werte dürfen nicht denselben Funktionswert haben.', false, 'Gegenbeispiel: Bei ' + FX + ' = ' + X + '² ist ' + F + '(' + p.a + ') = ' + F + '(' + M + p.a + ') = ' + p.a * p.a + '.', 'Eine Funktion ist eine eindeutige Zuordnung, also gehört zu jedem y-Wert genau ein x-Wert.', 'Zu einem x-Wert dürfen zwei Funktionswerte gehören.', 'Falsch: Zu jedem x-Wert gehört genau ein Funktionswert.']; },
    function () { return ['Der Graph einer Funktion schneidet die y-Achse höchstens einmal.', true, 'Zu ' + X + ' = 0 gehört höchstens ein Funktionswert.', 'Der Graph kann die y-Achse beliebig oft schneiden, zum Beispiel bei einer Welle.', 'Der Graph kann die x-Achse mehrmals schneiden.', 'Das stimmt, sagt aber nichts über die y-Achse.']; },
    function () { return ['Der Graph einer Funktion schneidet die x-Achse höchstens einmal.', false, 'Gegenbeispiel: ' + FX + ' = ' + X + '² ' + M + ' 4 hat die Nullstellen 2 und ' + M + '2.', 'Zu jedem x-Wert gehört nur ein Funktionswert, also gibt es nur eine Nullstelle.', 'Jede Funktion hat mindestens eine Nullstelle.', 'Falsch: ' + X + '² + 1 wird nie 0.']; },
    function (p) { return ['Ein Kreis kann der Graph einer Funktion sein.', false, 'Durch das Innere gibt es Parallelen zur y-Achse, die den Kreis zweimal treffen.', 'Ein Kreis lässt sich im Koordinatensystem zeichnen, also ist er ein Funktionsgraph.', 'Ein Kreis hat keine Ecken.', 'Das stimmt, hat aber mit der Eindeutigkeit nichts zu tun.']; },
    function (p) { return ['Der Punkt ' + GW.ptxt('P', [p.b, p.a * p.b]) + ' liegt auf dem Graphen von ' + FX + ' = ' + p.a + X + '.', true, 'Einsetzen: ' + F + '(' + p.b + ') = ' + p.a + ' · ' + p.b + ' = ' + p.a * p.b + '. Das ist die y-Koordinate von P.', 'Einsetzen: ' + F + '(' + p.a * p.b + ') = ' + p.a * p.a * p.b + '. Das ist nicht ' + p.b + '.', 'Der Graph geht durch den Ursprung.', 'Das stimmt, sagt aber nichts über P.']; },
    function () { return ['Die Funktion ' + FX + ' = ' + GW.frac('1', X) + ' darf man für jede Zahl ausrechnen.', false, 'Für ' + X + ' = 0 müsste man durch 0 teilen. Die 0 gehört nicht zur Definitionsmenge.', 'In einen Term darf man immer jede Zahl einsetzen.', 'Für negative Zahlen ist der Term nicht definiert.', 'Falsch: Durch negative Zahlen darf man teilen.']; },
    function (p) { return ['Bei ' + FX + ' = ' + X + '² vervierfacht sich der Funktionswert, wenn sich ' + X + ' verdoppelt.', true, 'Aus ' + X + '² wird (2' + X + ')² = 4' + X + '².', 'Verdoppelt sich ' + X + ', verdoppelt sich immer auch der Funktionswert.', X + '² ist nie negativ.', 'Das stimmt, sagt aber nichts über das Verdoppeln.']; }
  ];
  var xk = GW.entscheidListe('xk', XK, 'Ein Beispiel ausrechnen oder skizzieren.');
  typ({ id: 'xk', nr: 465, titel: 'Entscheiden: Funktionen', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], make: xk,
    fehler: ['Eindeutigkeit in die falsche Richtung verstanden', 'x-Achse und y-Achse verwechselt', 'Definitionslücke nicht beachtet'],
    gen: function (r) { return xk({ i: r.int(0, XK.length - 1), a: r.int(2, 9), b: r.int(2, 9), m: r.int(1, 999) }); } });

  /* ===== xl – Umkehraufgabe: p = { v: 'ein' | 'zwei' | 'null', a, b, c, d }: f(a) = b (und f(c) = d) ===== */
  function xl(p) {
    var B = [[p.a, p.b]].concat(p.v === 'zwei' ? [[0, p.d]] : []), m, ti, W = function (q) { return '<span class="nw">' + F + '(' + z(q[0]) + ') = ' + z(q[1]) + '</span>'; };
    if (p.v === 'zwei') { var k = (p.b - p.d) / p.a; m = (k === 1 ? '' : k === -1 ? '-' : k) + 'x' + (p.d > 0 ? '+' : '') + (p.d || ''); ti = F + '(0) ist der Summand ohne ' + X + '. Danach den Faktor vor ' + X + ' passend wählen.'; } else { m = 'x' + (p.b - p.a > 0 ? '+' : '') + (p.b - p.a || ''); ti = 'Einen einfachen Anfang wählen, zum Beispiel 2' + X + '. ' + z(p.a) + ' einsetzen und den Rest ausgleichen.'; }
    return { frage: 'Einen Funktionsterm mit ' + X + ' angeben, für den gilt: ' + B.map(W).join(' und '), term: '', satz: true, felder: [{ id: 'a', art: 'term', vor: FX + ' =', vars: ['x'] }], tipp: ti,
      pruefe: function (w) {
        if (!GW.norm(w.a)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' }; var r = GW.versuchParse(w.a, ['x']); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' }; var g = function (x) { return GW.wert(r.ast, { x: Q(x) }).val(); }, v;
        try { v = [1, 2, 3, 5].map(g); } catch (e) { v = [1, 2]; } if (v.every(function (x) { return x === v[0]; })) return { ok: false, tipp: 'Der Term soll wirklich von ' + X + ' abhängen.' };
        for (var i = 0; i < B.length; i++) { try { v = g(B[i][0]); } catch (e) { return { ok: false, tipp: 'Für ' + X + ' = ' + z(B[i][0]) + ' ist der Term nicht definiert (Nenner 0).' }; } if (Math.abs(v - B[i][1]) > 1e-9) return { ok: false, tipp: 'Probe: ' + F + '(' + z(B[i][0]) + ') = ' + z(v) + ', gesucht ist ' + z(B[i][1]) + '.' + (i ? ' Die andere Bedingung passt schon.' : '') }; } return { ok: true };
      },
      loesung: 'zum Beispiel ' + FX + ' = ' + (p.v === 'zwei' ? term(['l', (p.b - p.d) / p.a, p.d]) : term(['l', 1, p.b - p.a])), weg: ['Probe durch Einsetzen: ' + B.map(W).join(', ')], muster: { a: m }, stoer: { a: 'x+' + (Math.abs(p.a) + Math.abs(p.b) + 50) }, sig: sig('xl', p), daten: p };
  }
  typ({ id: 'xl', nr: 466, titel: 'Umkehraufgabe: Funktionsterm gesucht', op: 'angeben', afb: 'III', k: ['K2', 'K5'], make: xl,
    fehler: ['Term ohne x angegeben', 'Nur eine Bedingung geprüft', 'x- und y-Wert vertauscht'],
    gen: function (r) { for (;;) { if (r.chance(0.5)) { var a = r.intNZ(-5, 6), b = r.int(-9, 15); if (a === b) continue; return xl({ v: 'ein', a: a, b: b }); } var x = r.pick([1, 2, 3, 4, -1, -2]), k = r.intNZ(-5, 5), d = r.int(-8, 9); return xl({ v: 'zwei', a: x, b: k * x + d, d: d }); } } });
})(typeof window !== 'undefined' ? window : globalThis);
