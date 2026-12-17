/* Grundwissen-Trainer – Jgst. 9 LB 5: Potenzfunktionen, n-te Wurzel, rationale Exponenten (Paket 9, 12/2026)
   n1 Zuordnen Graph ↔ a·xⁿ, n2 Gleichung xⁿ = c, n3 Potenz ↔ Wurzel (Wert), n4 Potenzgesetze mit rationalen Exponenten,
   nf Fehler finden. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, W = GW.W, M = '−';
  var X = '<i>x</i>', A = '<i>a</i>';

  function z(n) { return GW.q(Q(n)); }
  function pw(b, e) { return b + '<sup>' + String(e).replace('-', M) + '</sup>'; }
  function ex(p, q) { return q === 1 ? String(p).replace('-', M) : String(p).replace('-', M) + '/' + q; }     // Exponent als Text „2/3“
  function wn(n, inner) { return n === 2 ? GW.wurzel(inner) : '<span class="wn"><sup>' + n + '</sup>' + GW.wurzel(inner) + '</span>'; }   // n-te Wurzel
  function L(arr) { return arr.map(function (v) { return W(GW.istQ(v) ? v : Q(v)); }); }
  function sortL(l) { return l.slice().sort(function (a, b) { return a.val() - b.val(); }); }
  var MENGE = { id: 'a', art: 'menge', mehr: true, reell: true, ohneAlle: true };

  /* ===== n1 – Zuordnen: Graph ↔ y = a·xⁿ (M9 LB 5) =====
     p = { g: [[a2, n], …] (a2 = 2a, ganzzahlig; die letzte Karte bleibt übrig), mix } */
  function fT(g) { return '<i>y</i> = ' + GW.summe([[Q(g[0], 2), X + '<sup>' + g[1] + '</sup>']]); }
  function fF(g) { return function (x) { return g[0] / 2 * Math.pow(x, g[1]); }; }
  function n1(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Funktionsterm den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: p.g.slice(0, 3).map(fT),
      rechts: p.g.map(function (g, i) { return { h: GW.svgKS({ fs: [fF(g)], x0: -3, x1: 3, y0: -4, y1: 4, S: 22, schritt: 1 }), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Gerade Hochzahl: symmetrisch zur <i>y</i>-Achse. Ungerade Hochzahl: punktsymmetrisch zum Ursprung. <i>a</i> < 0 spiegelt an der <i>x</i>-Achse. Zur Kontrolle <i>x</i> = 1 einsetzen: <i>y</i> = <i>a</i>.',
      weg: p.g.slice(0, 3).map(function (g, i) {
        return '(' + (i + 1) + ') ' + fT(g) + ': ' + (g[1] % 2 ? 'punktsymmetrisch zum Ursprung' : 'symmetrisch zur y-Achse') + ', ' + (g[0] > 0 ? (g[1] % 2 ? 'steigt' : 'nach oben geöffnet') : (g[1] % 2 ? 'fällt' : 'nach unten geöffnet')) + ', Punkt (1 | ' + GW.q(Q(g[0], 2)) + ')';
      }),
      sig: 'n1|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'n1', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Gerade und ungerade Hochzahl (Symmetrie) verwechselt', 'Vorzeichen von a nicht beachtet', 'Steilheit (Faktor a, Punkt (1 | a)) nicht geprüft'],
    nr: 104, titel: 'Zuordnen: Potenzfunktion und Graph', jg: 9, lb: '5', thema: 'Potenzfunktionen', make: n1,
    gen: function (r) {
      for (;;) {
        var combos = r.shuffle([[1, 0], [-1, 0], [1, 1], [-1, 1]]), gs;   // [Vorzeichen, ungerade?]
        var mk = function (c, n) { return [c[0] * r.pick([1, 2, 2, 4]), n || (c[1] ? r.pick([3, 5]) : r.pick([2, 4]))]; };
        if (r.chance(0.7)) gs = combos.map(function (c) { return mk(c); });
        else { gs = combos.slice(0, 3).map(function (c) { return mk(c); }); var j = r.int(0, 2), b = gs[j]; gs.push([b[0], b[1] % 2 ? 8 - b[1] : 6 - b[1]]); }
        var sig = gs.map(function (g) { return [-1.5, 0.7, 1, 1.6].map(function (x) { return Math.round(fF(g)(x) * 4); }).join(','); });
        if (sig.some(function (s, i) { return sig.indexOf(s) !== i; })) continue;
        return n1({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== n2 – Gleichung a·xⁿ = c (M9 LB 5) =====
     p = { n, a, c } */
  function n2(p) {
    var n = p.n, rad = Q(p.c, p.a), gerade = n % 2 === 0, k = Math.round(Math.pow(Math.abs(rad.val()), 1 / n)), soll, fallen = [], weg;
    var term = GW.summe([[p.a, X + '<sup>' + n + '</sup>']]) + ' = ' + z(p.c), hS = X + '<sup>' + n + '</sup> = ' + GW.q(rad);
    if (rad.isZero()) soll = L([0]);
    else if (gerade) soll = rad.n > 0 ? L([-k, k]) : [];
    else soll = L([rad.n > 0 ? k : -k]);
    if (gerade && rad.n > 0) fallen = [[L([k]), 'Gerade Hochzahl: Auch (' + M + k + ')<sup>' + n + '</sup> = ' + GW.q(rad) + ' – es gibt zwei Lösungen.'], [L([-k]), 'Auch die positive Zahl ist eine Lösung.']];
    if (gerade && rad.n < 0) fallen = [[L([k]), 'Probe: Eine Potenz mit gerader Hochzahl ist nie negativ.'], [L([-k]), 'Probe: (' + M + k + ')<sup>' + n + '</sup> = ' + Math.pow(k, n) + ' – mit gerader Hochzahl wird das Ergebnis nie negativ.'], [L([-k, k]), 'Probe: Mit gerader Hochzahl wird nichts negativ.']];
    if (!gerade && !rad.isZero()) fallen = [[L([-soll[0].val()]), 'Ungerade Hochzahl: Das Vorzeichen bleibt erhalten – (' + M + k + ')<sup>' + n + '</sup> = ' + M + Math.pow(k, n) + '.'], [L([-k, k]), 'Ungerade Hochzahl: Es gibt nur <b>eine</b> Lösung, ' + (rad.n > 0 ? '(' + M + k + ')<sup>' + n + '</sup> ist negativ.' : k + '<sup>' + n + '</sup> ist positiv.')]];
    weg = [(p.a !== 1 ? term + ' ⇔ ' : '') + hS,
      rad.isZero() ? 'Nur 0<sup>' + n + '</sup> = 0.' : gerade ? (rad.n > 0 ? 'Gerade Hochzahl, rechts positiv: ' + X + ' = ' + wn(n, GW.q(rad)) + ' = ' + k + ' oder ' + X + ' = ' + M + k : 'Gerade Hochzahl: ' + X + '<sup>' + n + '</sup> ist nie negativ – keine Lösung.') : 'Ungerade Hochzahl: genau eine Lösung, ' + X + ' = ' + z(soll[0].val()) + ' (Probe: ' + (soll[0].val() < 0 ? '(' + M + k + ')' : k) + '<sup>' + n + '</sup> = ' + GW.q(rad) + ')',
      GW.mengeH(sortL(soll))];
    var tipp = gerade ? 'Gerade Hochzahl: Gibt es eine positive Lösung, dann auch ihre Gegenzahl.' : 'Ungerade Hochzahl: genau eine Lösung, mit demselben Vorzeichen wie die rechte Seite.';
    return {
      frage: 'Die Gleichung lösen und die Lösungsmenge angeben:', term: term, felder: [MENGE], tipp: tipp,
      pruefe: function (w) { return GW.pruefMenge(w.a, soll, fallen, tipp); },
      loesung: GW.mengeH(sortL(soll)), weg: weg, muster: { a: soll.length ? sortL(soll).map(GW.wText).join('; ') : 'LEER' }, sig: 'n2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'n2', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Bei gerader Hochzahl die negative Lösung vergessen', 'Bei ungerader Hochzahl ± angegeben', 'x⁴ = −16 trotzdem gelöst'],
    nr: 105, titel: 'Gleichungen xⁿ = c', jg: 9, lb: '5', thema: 'Potenzfunktionen', make: n2,
    gen: function (r) {
      var n = r.pick([3, 3, 4, 4, 5, 6]), a = r.pick([1, 1, 1, 2]), k = n === 3 ? r.int(1, 5) : n === 4 ? r.int(1, 3) : 2, art = r.pick(['pos', 'pos', 'neg', 'neg', 'null']);
      if (n === 6 || n === 5) k = r.int(1, 2);
      var c = art === 'null' ? 0 : (art === 'neg' ? -1 : 1) * Math.pow(k, n) * a;
      return n2({ n: n, a: a, c: c });
    } });

  /* ===== n3 – Potenzen mit rationalen Exponenten berechnen (M9 LB 5) =====
     p = { r, q, p, form: 'pot' | 'wurzel' } – Basis b = r^q, Wert r^p */
  function n3(p) {
    var b = Math.pow(p.r, p.q), wert = p.p >= 0 ? Q(Math.pow(p.r, p.p)) : Q(1, Math.pow(p.r, -p.p)), ap = Math.abs(p.p);
    var term = p.form === 'pot' ? pw(b, ex(p.p, p.q)) : (p.p < 0 ? GW.frac('1', (ap === 1 ? wn(p.q, b) : '(' + wn(p.q, b) + ')<sup>' + ap + '</sup>')) : (ap === 1 ? wn(p.q, b) : '(' + wn(p.q, b) + ')<sup>' + ap + '</sup>'));
    var fallen = [];
    if (p.form === 'pot') {
      var mal = Q(b * p.p, p.q); fallen.push([mal, 'Nicht die Basis mit dem Exponenten multiplizieren: ' + pw(b, ex(p.p, p.q)) + ' = (' + wn(p.q, b) + ')<sup>' + ap + '</sup>' + (p.p < 0 ? ' im Nenner' : '') + '.']);
      var sw = Math.pow(b, p.q / ap), swR = Math.round(sw);
      if (ap !== p.q && Math.abs(sw - swR) < 1e-9 && swR <= 100000) fallen.push([p.p < 0 ? Q(1, swR) : Q(swR), 'Der Nenner des Exponenten gibt die Wurzel an, der Zähler die Potenz: ' + pw(b, ex(ap, p.q)) + ' = (' + wn(p.q, b) + ')<sup>' + ap + '</sup>.']);
    }
    if (p.p < 0) fallen.push([Q(Math.pow(p.r, ap)), 'Negativer Exponent: davon den <b>Kehrwert</b> nehmen.'], [Q(-Math.pow(p.r, ap)), 'Negativer Exponent heißt Kehrwert, nicht negatives Ergebnis.'], [Q(-1, Math.pow(p.r, ap)), 'Negativer Exponent heißt Kehrwert, nicht negatives Ergebnis.']);
    var tipp = p.form === 'pot' ? pw('<i>b</i>', '<i>m</i>/<i>n</i>') + ' = (' + wn('<i>n</i>', '<i>b</i>') + ')<sup><i>m</i></sup>: erst die Wurzel ziehen, dann potenzieren.' : 'Erst die Wurzel ziehen: Welche Zahl hoch ' + p.q + ' ergibt ' + b + '?';
    return {
      frage: 'Ohne Taschenrechner berechnen:', term: term, felder: [{ id: 'a', art: 'zahl', vor: '=' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, wert); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + GW.q(wert),
      weg: [(p.form === 'pot' ? term + ' = ' : '') + (function () { var w1 = ap === 1 ? wn(p.q, b) : '(' + wn(p.q, b) + ')<sup>' + ap + '</sup>', w2 = ap === 1 ? String(p.r) : p.r + '<sup>' + ap + '</sup>'; return (p.p < 0 ? GW.frac('1', w1) : w1) + ' = ' + (p.p < 0 ? GW.frac('1', w2) : w2) + (ap === 1 && p.p > 0 ? '' : ' = ' + GW.q(wert)); })(), p.r + '<sup>' + p.q + '</sup> = ' + b + ', also ' + wn(p.q, b) + ' = ' + p.r],
      muster: { a: GW.qText(wert).replace(M, '-') }, sig: 'n3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'n3', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Basis mit dem Exponenten multipliziert (8^(2/3) = 16/3)', 'Zähler und Nenner des Exponenten vertauscht', 'Negativen Exponenten als negatives Ergebnis gedeutet'],
    nr: 106, titel: 'Potenzen mit rationalen Exponenten', jg: 9, lb: '5', thema: 'Potenzfunktionen', make: n3,
    gen: function (r) {
      for (;;) {
        var p = { r: r.pick([2, 2, 3, 3, 4, 5]), q: r.pick([2, 2, 3, 3, 4, 5]), p: r.pick([1, 1, 2, 2, 3, -1, -2]), form: r.chance(0.65) ? 'pot' : 'wurzel' };
        if (GW.ggt(Math.abs(p.p), p.q) !== 1 || Math.pow(p.r, p.q) > 1000 || Math.pow(p.r, Math.abs(p.p)) > 250) continue;
        return n3(p);
      }
    } });

  /* ===== n4 – Potenzgesetze mit rationalen Exponenten (M9 LB 5): Exponent angeben =====
     p = { f: 'mul'|'div'|'pot'|'wurzel'|'wprod', e1: [z, n], e2: [z, n] } */
  function n4(p) {
    var e1 = Q(p.e1[0], p.e1[1]), e2 = Q(p.e2[0], p.e2[1]), term, soll, fallen = [], weg, tipp;
    function E(e) { return ex(e.n, e.d); }
    if (p.f === 'mul') { term = pw(A, E(e1)) + ' · ' + pw(A, E(e2)); soll = e1.add(e2); fallen = [[e1.mul(e2), 'Beim Multiplizieren gleicher Basen werden die Exponenten <b>addiert</b>.'], [Q(e1.n + e2.n, e1.d + e2.d), 'Brüche addieren: erst auf einen gemeinsamen Nenner bringen.']]; tipp = pw(A, '<i>r</i>') + ' · ' + pw(A, '<i>s</i>') + ' = ' + pw(A, '<i>r</i> + <i>s</i>'); weg = [term + ' = ' + pw(A, E(e1) + ' + ' + E(e2)) + ' = ' + pw(A, E(soll))]; }
    else if (p.f === 'div') { term = pw(A, E(e1)) + ' : ' + pw(A, E(e2)); soll = e1.sub(e2); fallen = [[e1.add(e2), 'Beim Dividieren werden die Exponenten <b>subtrahiert</b>.'], [e2.sub(e1), 'Reihenfolge: Exponent des Dividenden minus Exponent des Divisors.'], [e1.div(e2), 'Exponenten subtrahieren, nicht dividieren.']]; tipp = pw(A, '<i>r</i>') + ' : ' + pw(A, '<i>s</i>') + ' = ' + pw(A, '<i>r</i> − <i>s</i>'); weg = [term + ' = ' + pw(A, E(e1) + ' − ' + E(e2)) + ' = ' + pw(A, E(soll))]; }
    else if (p.f === 'pot') { term = '(' + pw(A, E(e1)) + ')<sup>' + E(e2) + '</sup>'; soll = e1.mul(e2); fallen = [[e1.add(e2), 'Potenz einer Potenz: Exponenten <b>multiplizieren</b>.']]; tipp = '(' + pw(A, '<i>r</i>') + ')<sup><i>s</i></sup> = ' + pw(A, '<i>r</i> · <i>s</i>'); weg = [term + ' = ' + pw(A, E(e1) + ' · ' + E(e2)) + ' = ' + pw(A, E(soll))]; }
    else if (p.f === 'wurzel') { term = wn(p.e1[1], pw(A, p.e1[0])); soll = e1; fallen = [[Q(p.e1[1], p.e1[0]), 'Der Wurzelexponent kommt in den <b>Nenner</b>: ' + wn('<i>n</i>', pw(A, '<i>m</i>')) + ' = ' + pw(A, '<i>m</i>/<i>n</i>') + '.']]; tipp = wn('<i>n</i>', pw(A, '<i>m</i>')) + ' = ' + pw(A, '<i>m</i>/<i>n</i>'); weg = [term + ' = ' + pw(A, E(e1))]; }
    else { term = wn(p.e1[1], A) + ' · ' + wn(p.e2[1], A); soll = Q(1, p.e1[1]).add(Q(1, p.e2[1])); fallen = [[Q(1, p.e1[1] * p.e2[1]), 'Erst als Potenzen schreiben, dann die Exponenten <b>addieren</b> (nicht multiplizieren).'], [Q(2, p.e1[1] + p.e2[1]), 'Brüche addieren: auf einen gemeinsamen Nenner bringen.']]; tipp = 'Wurzeln als Potenzen schreiben: ' + wn('<i>n</i>', A) + ' = ' + pw(A, '1/<i>n</i>') + ', dann Exponenten addieren.'; weg = [term + ' = ' + pw(A, '1/' + p.e1[1]) + ' · ' + pw(A, '1/' + p.e2[1]) + ' = ' + pw(A, E(soll))]; }
    return {
      frage: 'Als <b>eine</b> Potenz schreiben und den Exponenten angeben (' + A + ' > 0):', term: term,
      felder: [{ id: 'a', art: 'zahl', vor: '= ' + A + ' hoch' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + pw(A, E(soll)), weg: weg, muster: { a: GW.qText(soll).replace(M, '-') }, sig: 'n4|' + JSON.stringify(p), daten: p
    };
  }
  var BR = [[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [3, 2], [5, 6], [2, 5], [1, 6], [4, 3]];
  GW.typ({ id: 'n4', op: 'zusammenfassen', afb: 'I', k: ['K5'], fehler: ['Beim Multiplizieren die Exponenten multipliziert statt addiert', 'Brüche im Exponenten falsch addiert (Zähler plus Zähler, Nenner plus Nenner)', 'Wurzelexponent in den Zähler statt in den Nenner'],
    nr: 107, titel: 'Potenzgesetze mit rationalen Exponenten', jg: 9, lb: '5', thema: 'Potenzfunktionen', make: n4,
    gen: function (r) {
      for (;;) {
        var f = r.pick(['mul', 'mul', 'div', 'pot', 'wurzel', 'wprod']), p = { f: f, e1: r.pick(BR), e2: r.pick(BR) };
        if (f === 'pot' && r.chance(0.4)) p.e2 = [r.int(2, 4), 1];
        if (f === 'wurzel') p.e1 = r.pick([[2, 3], [3, 4], [3, 2], [2, 5], [5, 3], [3, 5], [4, 3]]);
        if (f === 'wprod') { p.e1 = [1, r.pick([2, 3, 4])]; p.e2 = [1, r.pick([3, 4, 5, 6])]; if (p.e1[1] === p.e2[1]) continue; }
        var a = n4(p); if (Q(p.e1[0], p.e1[1]).eq(Q(p.e2[0], p.e2[1])) && f !== 'pot') continue;
        if (a.pruefe({ a: GW.qText(Q(0)) }).ok) continue;
        return a;
      }
    } });

  /* ===== nf – Fehler finden: Potenzen mit rationalen Exponenten (M9 LB 5) =====
     p = { r, q, p (> 0), neg (negativer Exponent), err: 'wurzel'|'pm'|'rechnen'|'kehrwert' } */
  var ARTEN_N = [{ w: 'wurzel', h: 'Wurzel falsch gezogen' }, { w: 'pm', h: 'Wurzel mit ± angegeben (eine Wurzel ist nie negativ)' }, { w: 'rechnen', h: 'Rechenfehler beim Potenzieren' }, { w: 'kehrwert', h: 'Negativen Exponenten als Minuszeichen gedeutet' }];
  function nfZ(p, err) {
    var b = Math.pow(p.r, p.q), rr = err === 'wurzel' ? (b % p.q === 0 && b / p.q !== p.r ? b / p.q : p.r + 1) : p.r, kl = function (s) { return p.p === 1 ? s : '(' + s + ')<sup>' + p.p + '</sup>'; };
    var v = err === 'rechnen' ? rr * p.p : Math.pow(rr, p.p);
    var Z1 = kl(wn(p.q, b)), Z2 = err === 'pm' ? kl('±' + rr) : p.p === 1 ? String(rr) : rr + '<sup>' + p.p + '</sup>', Z3 = (err === 'pm' ? '±' : '') + v;
    var zs = p.p === 1 ? [Z1, Z2] : [Z1, Z2, Z3];   // bei Exponent 1/q nur zwei Schritte
    return zs.map(function (t) { return '= ' + (!p.neg ? t : err === 'kehrwert' ? M + t : GW.frac('1', t)); });
  }
  function nfn(p) {
    var b = Math.pow(p.r, p.q), term = 'Berechnen: ' + pw(b, ex(p.neg ? -p.p : p.p, p.q)), k = { wurzel: 2, pm: 2, rechnen: 3, kehrwert: 1 }[p.err];
    return GW.fehlerAufgabe({ term: term, schritte: nfZ(p, p.err), k: k, art: p.err, arten: ARTEN_N, richtig: nfZ(p, ''), sig: 'nf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'nf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['⁴√16 = ±2 geschrieben', 'Wurzel falsch gezogen (³√27 = 9)', 'Negativer Exponent als negatives Vorzeichen'],
    nr: 108, titel: 'Fehler finden: rationale Exponenten', jg: 9, lb: '5', thema: 'Potenzfunktionen', make: nfn,
    gen: function (r) {
      for (;;) {
        var p = { r: r.pick([2, 2, 3, 3, 4, 5]), q: r.pick([2, 3, 4]), p: r.pick([1, 2, 3]), err: r.pick(['wurzel', 'pm', 'rechnen', 'kehrwert']) };
        p.neg = p.err === 'kehrwert' || r.chance(0.25);
        if (GW.ggt(p.p, p.q) !== 1 || Math.pow(p.r, p.q) > 700 || Math.pow(p.r + 1, p.p) > 300) continue;
        if (p.err === 'pm' && (p.q % 2 || p.p % 2 === 0)) continue;           // ± nur bei gerader Wurzel; bei gerader Potenz fiele das ± weg
        if (p.err === 'rechnen' && (p.p === 1 || p.r * p.p === Math.pow(p.r, p.p))) continue;
        return nfn(p);
      }
    } });

  GW.mehr = GW.mehr || {};
})(typeof window !== 'undefined' ? window : globalThis);
