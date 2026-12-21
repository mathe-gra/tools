/* Grundwissen-Trainer – Jgst. 12 LB 1.2 Natürliche Exponentialfunktion und LB 1.3 Sinus/Kosinus ableiten (Paket 17, 12/2026)
   ea Kettenregel, eb Produktregel, ec Exponentialgleichung mit ln, ed Grenzwerte, eg Extremstelle, eh Wachstum/Abklingen,
   ez Zuordnen Term → Graph, ek Fehler finden, ej Entscheiden + Begründen, eu Umkehraufgabe;
   c7 sin/cos ableiten, c8 Steigung und Extremstellen, c9 Graph f → Graph f′, cg Fehler finden, ch Umkehraufgabe.
   Eingabe: Funktionsterme (gw/fterm.js), geprüft wird gleichwertig an vielen Stellen. Anrede „Sie“ (Jgst. 12, Wunsch Luca 20.12.2026).
   Ohne Taschenrechner: Ergebnisse exakt mit e, ln, π, √.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', FS = '<i>f</i> ′(<i>x</i>)';

  /* ---------- Texte bauen (Eingabe-Schreibweise; Anzeige über GW.fHTML) ---------- */
  function kz(a, body) {   // Koeffizient vor einem Körper: 1 → '', −1 → '-'
    var q = GW.istQ(a) ? a : Q(a);
    if (!body) return q.toString();
    if (q.eq(Q(1))) return body; if (q.eq(Q(-1))) return '-' + body;
    return q.toString() + body;
  }
  function S(t) {   // [[a, body], …] → „3x^2-2x+1“
    var s = '';
    t.forEach(function (e) {
      var q = GW.istQ(e[0]) ? e[0] : Q(e[0]); if (q.isZero()) return;
      var k = kz(q.abs(), e[1]);
      s += q.n < 0 ? '-' + k : (s ? '+' : '') + k;
    });
    return s || '0';
  }
  function lin(b, c) { return S([[b, 'x'], [c, '']]); }
  function ex(arg) { return 'e^(' + arg + ')'; }
  function exE(b) { return b === 1 ? 'e^x' : b === -1 ? 'e^(-x)' : 'e^(' + kz(b, 'x') + ')'; }   // e^(bx)
  function mal(a, body) { return kz(a, body); }
  function H(txt) { return GW.fHTML(GW.parseF(txt)); }
  function fn(txt) { return GW.fFn(txt); }
  function z(n) { return GW.q(GW.istQ(n) ? n : Q(n)); }
  function poly(c) { var t = []; for (var k = c.length - 1; k >= 0; k--) t.push([c[k], k === 0 ? '' : k === 1 ? 'x' : 'x^' + k]); return S(t); }
  function polyAbl(c) { var o = []; for (var k = 1; k < c.length; k++) o.push(c[k] * k); return o.length ? o : [0]; }
  function grad(c) { for (var k = c.length - 1; k >= 0; k--) if (c[k]) return k; return -1; }
  function par(t) { return /[+-]/.test(t.replace(/^-/, '')) ? '(' + t + ')' : t; }

  var FT = function (vor, vars) { return { id: 'a', art: 'fterm', vor: vor, vars: vars || ['x'] }; };
  function ung(t) { return { ungueltig: true, tipp: t + '.' }; }
  /* Funktionsterm prüfen: soll (Text), fallen [{ t: Text, tipp }] */
  function pruefF(w, soll, fallen, tipp, vars) {
    var r = GW.leseF(w.a, vars || ['x']);
    if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
    var sf = fn(soll);
    if (GW.fGleich(r.ast, sf)) return { ok: true };
    for (var i = 0; i < (fallen || []).length; i++) if (GW.fGleich(r.ast, fn(fallen[i].t))) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  /* Zahl mit e, ln, π, √ prüfen (ohne x) */
  var KONST = [0.5];
  function pruefK(w, soll, fallen, tipp, id) {
    var r = GW.leseF(w[id || 'a'], []);
    if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
    var v = GW.fWert(r.ast, 0), sv = soll;
    var gl = function (a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); };
    if (gl(v, sv)) return { ok: true };
    for (var i = 0; i < (fallen || []).length; i++) if (gl(v, fallen[i].v)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function verschieden(soll, fallen) {   // Fallen unterscheiden sich wirklich von der Lösung
    var sf = fn(soll);
    return fallen.every(function (f) { return !GW.fGleich(GW.parseF(f.t), sf); });
  }

  /* Graph-Auswahl wie in ableitung.js: oben Graph oder Term, darunter vier Kärtchen */
  function grafWahl(o) {
    var r = GW.rng(o.mix), ks = o.ks, ord = r.shuffle([0, 1, 2, 3]);
    var oben = o.f ? '<div class="gwf"><div class="gwl">' + o.haupt + '</div>' + GW.svgKS({ fs: [o.f], x0: ks[0], x1: ks[1], y0: ks[2], y1: ks[3], S: 24, schritt: 1, label: 'Graph von ' + o.haupt.replace(/<[^>]+>/g, '') }) + '</div>' : '';
    var karten = ord.map(function (j, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + GW.svgKS({ fs: [o.karten[j]], x0: ks[0], x1: ks[1], y0: ks[2], y1: ks[3], S: 16, schritt: 2, label: 'Graph ' + GW.buchst(i) }) + '</div>'; }).join('');
    var richtig = GW.buchst(ord.indexOf(0));
    var felder = [GW.wahl('a', 'Passender Graph:', ord.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), { klein: true, beamer: false })];
    return {
      frage: o.frage, term: o.term || '', bild: oben + '<div class="zuord"><div class="zr bk">' + karten + '</div></div>', felder: felder, tipp: o.tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function () { return o.tipp; }); },
      loesung: 'Graph ' + richtig, weg: o.weg, muster: { a: richtig }, sig: o.sig, daten: o.daten
    };
  }
  function unterscheidbar(fs, ks) {
    var sig = fs.map(function (f) { var s = []; for (var x = ks[0] + 0.5; x < ks[1]; x += 0.5) s.push(Math.round(Math.max(ks[2] - 1, Math.min(ks[3] + 1, f(x))) * 2)); return s.join(','); });
    return sig.every(function (s, i) { return sig.indexOf(s) === i; });
  }
  function sichtbar(f, ks, anteil) { var n = 0, m = 0; for (var x = ks[0]; x <= ks[1]; x += 0.1) { m++; var y = f(x); if (y > ks[2] + 0.2 && y < ks[3] - 0.2) n++; } return n / m >= (anteil || 0.4); }
  var GTR = [['Funktionenplotter (GeoGebra)', 'https://www.geogebra.org/graphing']];
  GW.mehr = GW.mehr || {};

  /* ======================= LB 1.2: Natürliche Exponentialfunktion ======================= */

  /* ===== ea – Ableiten mit der Kettenregel =====  p = { v: 'lin'|'quad'|'summe', a, b, c, m } */
  function ea(p) {
    var f, s, fallen, weg;
    if (p.v === 'lin') {
      var u = lin(p.b, p.c);
      f = mal(p.a, ex(u)); s = mal(p.a * p.b, ex(u));
      fallen = [{ t: f, tipp: 'Die innere Ableitung fehlt: (' + H(u) + ')′ = ' + p.b + ' noch als Faktor dazunehmen.' },
        { t: S([[p.a, '']]) + '*(' + u + ')*e^(' + lin(p.b, p.c - 1) + ')', tipp: '<i>e</i><sup><i>x</i></sup> ist keine Potenz von <i>x</i>: Der Exponent wird nicht heruntergeholt. Es gilt (<i>e</i><sup><i>u</i></sup>)′ = <i>e</i><sup><i>u</i></sup> · <i>u</i>′.' }];
      weg = ['Kettenregel: (<i>e</i><sup><i>u</i>(<i>x</i>)</sup>)′ = <i>e</i><sup><i>u</i>(<i>x</i>)</sup> · <i>u</i>′(<i>x</i>) mit <i>u</i>(<i>x</i>) = ' + H(u) + ', <i>u</i>′(<i>x</i>) = ' + z(p.b),
        FS + ' = ' + H(mal(p.a, ex(u))) + ' · ' + (p.b < 0 ? '(' + M + Math.abs(p.b) + ')' : p.b) + ' = ' + H(s)];
    } else if (p.v === 'quad') {
      var u2 = kz(p.b, 'x^2');
      f = mal(p.a, ex(u2)); s = mal(2 * p.a * p.b, 'x' + ex(u2));
      fallen = [{ t: f, tipp: 'Die innere Ableitung fehlt: (' + H(u2) + ')′ = ' + H(kz(2 * p.b, 'x')) + ' noch als Faktor dazunehmen.' },
        { t: mal(p.a * 2 * p.b, ex(u2)), tipp: 'Die innere Ableitung von ' + H(u2) + ' ist ' + H(kz(2 * p.b, 'x')) + ' – das <i>x</i> nicht vergessen.' }];
      weg = ['<i>u</i>(<i>x</i>) = ' + H(u2) + ', <i>u</i>′(<i>x</i>) = ' + H(kz(2 * p.b, 'x')), FS + ' = ' + H(mal(p.a, ex(u2))) + ' · ' + H(kz(2 * p.b, 'x')) + ' = ' + H(s)];
    } else {
      f = S([[p.a, exE(p.b)], [p.m, 'x^2']]); s = S([[p.a * p.b, exE(p.b)], [2 * p.m, 'x']]);
      fallen = [{ t: S([[p.a, exE(p.b)], [2 * p.m, 'x']]), tipp: 'Beim ersten Summanden fehlt die innere Ableitung ' + p.b + '.' }];
      weg = ['Summandenweise ableiten: (' + H(mal(p.a, exE(p.b))) + ')′ = ' + H(mal(p.a * p.b, exE(p.b))) + ' (Kettenregel), (' + H(kz(p.m, 'x^2')) + ')′ = ' + H(kz(2 * p.m, 'x')), FS + ' = ' + H(s)];
    }
    return {
      frage: 'Bilden Sie die Ableitung.', term: FX + ' = ' + H(f), felder: [FT(FS + ' =')],
      tipp: 'Kettenregel: äußere Ableitung (<i>e</i><sup><i>u</i></sup> bleibt <i>e</i><sup><i>u</i></sup>) mal innere Ableitung <i>u</i>′.',
      pruefe: function (w) { return pruefF(w, s, fallen, 'Noch nicht richtig. Äußere Ableitung mal innere Ableitung bilden.'); },
      loesung: FS + ' = ' + H(s), weg: weg, muster: { a: s }, sig: 'ea|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ea', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['Innere Ableitung vergessen', 'Exponent wie bei einer Potenz heruntergeholt', 'Bei x² im Exponenten das x der inneren Ableitung vergessen'],
    nr: 198, titel: 'Ableiten mit der Kettenregel', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ea,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['lin', 'lin', 'quad', 'summe']), p = { v: v, a: r.pick([1, -1, 2, 3, -2, 4, 5]), b: r.pick([2, 3, -1, -2, 4, -3]) };
        if (v === 'lin') p.c = r.int(-4, 4);
        if (v === 'quad') p.b = r.pick([1, -1, 2, -2, 3]);
        if (v === 'summe') p.m = r.intNZ(-3, 3);
        return ea(p);
      }
    } });

  /* ===== eb – Ableiten mit der Produktregel =====  p = { c: Polynom (Koeffizienten), b } → f = u · e^(bx) */
  function eb(p) {
    var u = poly(p.c), us = poly(polyAbl(p.c)), v = exE(p.b);
    var d = []; for (var k = 0; k < p.c.length; k++) d.push((polyAbl(p.c)[k] || 0) + p.b * p.c[k]);   // f′ = (u′ + b u) e^(bx)
    var f = par(u) + v, s = par(poly(d)) + v;
    var fallen = [{ t: par(us) + '*' + kz(p.b, v), tipp: 'Nicht <i>u</i>′ · <i>v</i>′: Produktregel (<i>u</i> · <i>v</i>)′ = <i>u</i>′ · <i>v</i> + <i>u</i> · <i>v</i>′.' },
      { t: par(us) + v, tipp: 'Das ist nur <i>u</i>′ · <i>v</i>. Es fehlt noch der Summand <i>u</i> · <i>v</i>′.' },
      { t: par(u) + '*' + kz(p.b, v), tipp: 'Das ist nur <i>u</i> · <i>v</i>′. Es fehlt noch der Summand <i>u</i>′ · <i>v</i>.' }];
    if (p.b !== 1) fallen.push({ t: par(poly(p.c.map(function (q, k) { return (polyAbl(p.c)[k] || 0) + q; }))) + v, tipp: 'Bei <i>v</i>′ fehlt die innere Ableitung: (' + H(v) + ')′ = ' + H(kz(p.b, v)) + '.' });
    var ok = verschieden(s, fallen);
    return {
      frage: 'Bilden Sie die Ableitung.', term: FX + ' = ' + H(f), felder: [FT(FS + ' =')],
      tipp: 'Produktregel: (<i>u</i> · <i>v</i>)′ = <i>u</i>′ · <i>v</i> + <i>u</i> · <i>v</i>′, dann ' + H(v) + ' ausklammern.',
      pruefe: function (w) { return pruefF(w, s, fallen, 'Noch nicht richtig. Mit der Produktregel ableiten und ' + H(v) + ' ausklammern.'); },
      loesung: FS + ' = ' + H(s),
      weg: ['<i>u</i>(<i>x</i>) = ' + H(u) + ', <i>u</i>′(<i>x</i>) = ' + H(us) + ', <i>v</i>(<i>x</i>) = ' + H(v) + ', <i>v</i>′(<i>x</i>) = ' + H(kz(p.b, v)),
        FS + ' = ' + H(/^-?\d+$/.test(us) ? kz(+us, v) : par(us) + v) + ' + ' + H(par(u) + (p.b === 1 ? '' : '*' + (p.b < 0 ? '(' + p.b + ')' : p.b)) + v) + ' = ' + H(s)],
      muster: { a: s }, sig: 'eb|' + JSON.stringify(p), daten: p, _ok: ok
    };
  }
  GW.typ({ id: 'eb', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['u′ · v′ statt Produktregel', 'Einen Summanden der Produktregel vergessen', 'Innere Ableitung bei e^(bx) vergessen'],
    nr: 199, titel: 'Ableiten mit der Produktregel', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: eb,
    gen: function (r) {
      for (;;) {
        var g = r.pick([1, 1, 2]), c = [r.int(-4, 4), r.intNZ(-3, 3)]; if (g === 2) { c[2] = r.pick([1, -1, 2]); c[1] = r.int(-3, 3); }
        var p = { c: c, b: r.pick([1, 1, -1, 2, -2, 3]) };
        if (grad(p.c) < 1) continue;
        var a = eb(p); if (!a._ok) continue; delete a._ok; return a;
      }
    } });

  /* ===== ec – Exponentialgleichungen mit ln =====  p = { v: 'ln'|'null'|'eins', a, b, k, r } */
  function ec(p) {
    var gl, soll, sollH, weg, fallen = [];
    if (p.v === 'ln') {   // a · e^(bx) = a·k → x = ln(k) / b
      gl = H(mal(p.a, exE(p.b))) + ' = ' + z(p.a * p.k);
      soll = Math.log(p.k) / p.b;
      sollH = p.b === 1 ? 'ln ' + p.k : p.b === -1 ? M + 'ln ' + p.k : (p.b < 0 ? M : '') + GW.frac('1', Math.abs(p.b)) + ' ln ' + p.k;
      weg = [(p.a !== 1 ? 'Durch ' + z(p.a) + ' teilen: ' + H(exE(p.b)) + ' = ' + p.k + '; ' : '') + 'logarithmieren: ' + H(kz(p.b, 'x')) + ' = ln ' + p.k, X + ' = ' + sollH];
      fallen = [{ v: Math.log(p.k * p.a) / p.b, tipp: 'Erst durch ' + z(p.a) + ' teilen, dann logarithmieren.' }, { v: Math.log(p.k) * p.b, tipp: 'Am Ende durch ' + p.b + ' teilen, nicht multiplizieren.' }];
    } else if (p.v === 'null') {   // (x − r) · e^(bx) = 0
      gl = H(par(lin(1, -p.r)) + exE(p.b)) + ' = 0'; soll = p.r; sollH = z(p.r);
      weg = [H(exE(p.b)) + ' ist nie 0 (immer positiv). Nach dem Satz vom Nullprodukt bleibt ' + H(lin(1, -p.r)) + ' = 0.', X + ' = ' + z(p.r)];
      fallen = [{ v: -p.r, tipp: 'Vorzeichen: ' + H(lin(1, -p.r)) + ' = 0 ergibt ' + X + ' = ' + z(p.r) + '.' }];
    } else {   // a · e^(bx + c) = a → bx + c = 0
      gl = H(mal(p.a, ex(lin(p.b, p.c)))) + ' = ' + z(p.a); soll = -p.c / p.b; sollH = z(Q(-p.c, p.b));
      weg = ['Durch ' + z(p.a) + ' teilen: ' + H(ex(lin(p.b, p.c))) + ' = 1 = <i>e</i><sup>0</sup>', 'Also ' + H(lin(p.b, p.c)) + ' = 0, ' + X + ' = ' + sollH];
      fallen = [{ v: p.c / p.b, tipp: 'Vorzeichen beim Auflösen von ' + H(lin(p.b, p.c)) + ' = 0 prüfen.' }];
    }
    return {
      frage: 'Lösen Sie die Gleichung exakt.', term: gl, felder: [FT(X + ' =', [])],
      tipp: p.v === 'null' ? 'Ein Produkt ist 0, wenn ein Faktor 0 ist. Kann <i>e</i><sup>…</sup> null werden?' : 'Nach <i>e</i><sup>…</sup> auflösen und mit ln logarithmieren: ln(<i>e</i><sup><i>u</i></sup>) = <i>u</i>.',
      pruefe: function (w) { return pruefK(w, soll, fallen, 'Noch nicht richtig. Exakt angeben, z. B. „ln(5)/2“.'); },
      loesung: X + ' = ' + sollH, weg: weg, muster: { a: ecMuster(p) },
      sig: 'ec|' + JSON.stringify(p), daten: p
    };
  }
  function ecMuster(p) { return p.v === 'ln' ? 'ln(' + p.k + ')/' + (p.b < 0 ? '(' + p.b + ')' : p.b) : p.v === 'null' ? String(p.r) : Q(-p.c, p.b).toString(); }
  GW.typ({ id: 'ec', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Vor dem Logarithmieren nicht durch den Faktor geteilt', 'Mit dem Faktor im Exponenten multipliziert statt geteilt', 'e^(…) = 0 gesetzt (hat keine Lösung)'],
    nr: 200, titel: 'Exponentialgleichungen mit ln', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ec,
    gen: function (r) {
      var v = r.pick(['ln', 'ln', 'null', 'eins']), p = { v: v };
      if (v === 'ln') { p.a = r.pick([1, 1, 2, 3, 4]); p.b = r.pick([1, 2, 3, -1, -2]); p.k = r.pick([2, 3, 5, 6, 7, 10]); }
      else if (v === 'null') { p.r = r.intNZ(-5, 5); p.b = r.pick([1, -1, 2, -2]); }
      else { p.a = r.pick([2, 3, 5, -2]); p.b = r.pick([1, 2, 3, -1, -2, 4]); p.c = r.intNZ(-6, 6); }
      return ec(p);
    } });

  /* ===== ed – Grenzwerte =====  p = { c: Polynom, b: ±1 oder ±2, r: +1 (x → +∞) | −1 (x → −∞) } */
  function edWert(p) {   // Grenzwert von poly · e^(bx)
    var d = grad(p.c);
    if (p.b * p.r < 0) return '0';
    var sg = Math.sign(p.c[d]) * (d % 2 === 1 && p.r < 0 ? -1 : 1);
    return sg > 0 ? '+' : '-';
  }
  function ed(p) {
    var f = (p.c.length > 1 ? par(poly(p.c)) : poly(p.c)) + exE(p.b), w = edWert(p), lim = 'lim<sub>' + X + ' → ' + (p.r > 0 ? '+∞' : M + '∞') + '</sub>';
    var opt = [{ w: '0', h: '0' }, { w: '+', h: '+∞' }, { w: '-', h: M + '∞' }];
    var felder = [GW.wahl('a', 'Grenzwert:', opt, { klein: true })];
    var eTeil = p.b * p.r > 0 ? H(exE(p.b)) + ' → +∞' : H(exE(p.b)) + ' → 0';
    var weg = p.b * p.r < 0 ? [eTeil + '. Die Exponentialfunktion geht schneller gegen 0, als jede Potenz von ' + X + ' wächst.', 'Grenzwert 0']
      : [eTeil + ', ' + H(poly(p.c)) + ' → ' + (Math.sign(p.c[grad(p.c)]) * (grad(p.c) % 2 && p.r < 0 ? -1 : 1) > 0 ? '+∞' : M + '∞') + '.', 'Produkt: ' + (w === '+' ? '+∞' : M + '∞')];
    return {
      frage: 'Bestimmen Sie den Grenzwert.', term: lim + ' ' + H(f), felder: felder,
      tipp: 'Für ' + X + ' → ±∞ „gewinnt“ immer die Exponentialfunktion gegen jede Potenz von ' + X + '. Geht der <i>e</i>-Teil gegen 0, ist der Grenzwert 0.',
      pruefe: function (ww) { return GW.pruefWahl(ww, felder, { a: w }, function () { return 'Noch nicht richtig. Zuerst überlegen, wohin ' + H(exE(p.b)) + ' für ' + X + ' → ' + (p.r > 0 ? '+∞' : M + '∞') + ' geht.'; }); },
      loesung: w === '0' ? '0' : w === '+' ? '+∞' : M + '∞', weg: weg, muster: { a: w }, sig: 'ed|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ed', op: 'bestimmen', afb: 'I', k: ['K5', 'K1'], fehler: ['Potenz gewinnt gegen e^(−x) (Grenzwert ∞ statt 0)', 'Vorzeichen des Polynoms für x → −∞ nicht beachtet', 'e^x → 0 für x → +∞ angenommen'],
    nr: 201, titel: 'Grenzwerte mit e-Funktion', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ed,
    gen: function (r) {
      var d = r.pick([1, 1, 2]), c = [r.int(-3, 3), r.intNZ(-2, 2)]; if (d === 2) c.push(r.pick([1, -1, 2]));
      if (d === 1 && r.chance(0.4)) c[0] = 0;
      return ed({ c: c, b: r.pick([1, -1, 1, -1, 2, -2]), r: r.pick([1, -1]) });
    } });

  /* ===== eg – Extremstelle von (ax + b) · e^(sx) =====  p = { x0, a, s } mit b = −a(s·x0 + 1)·s */
  function eg(p) {
    var b = -p.a * (p.s * p.x0 + 1) * p.s, f = par(lin(p.a, b)) + exE(p.s), d = p.a + p.s * b;   // f′ = (s·a·x + a + s·b) e^(sx)
    var fs = par(lin(p.s * p.a, d)) + exE(p.s), tief = p.s * p.a > 0;
    var felder = [{ id: 'x', art: 'zahl', vor: 'Extremstelle ' + X + ' =' }, GW.wahl('t', 'Art:', [{ w: 'hoch', h: 'Hochpunkt' }, { w: 'tief', h: 'Tiefpunkt' }], { klein: true })];
    var soll = { x: String(p.x0), t: tief ? 'tief' : 'hoch' };
    return {
      frage: 'Bestimmen Sie die Extremstelle von <i>f</i> und ihre Art.', term: FX + ' = ' + H(f), felder: felder,
      tipp: 'Produktregel, dann ' + H(exE(p.s)) + ' ausklammern: ' + H(exE(p.s)) + ' ist nie 0, also muss die Klammer 0 sein. Die Art über den Vorzeichenwechsel von ' + FS + ' bestimmen.',
      pruefe: function (w) {
        var rx = GW.pruefZahl(w.x, Q(p.x0)); if (rx.ungueltig) return rx;
        if (!w.t) return { ungueltig: true, tipp: 'Noch die Art auswählen.' };
        if (!rx.ok) return { ok: false, falsch: ['x'], tipp: 'Die Stelle stimmt noch nicht. ' + FS + ' = ' + H(fs) + ' gleich 0 setzen.' };
        if (w.t !== soll.t) return { ok: false, falsch: ['t'], tipp: 'Die Stelle stimmt. Vorzeichen von ' + FS + ' links und rechts davon prüfen: von − nach + ist ein Tiefpunkt.' };
        return { ok: true };
      },
      loesung: X + ' = ' + z(p.x0) + ', ' + (tief ? 'Tiefpunkt' : 'Hochpunkt'),
      weg: [FS + ' = ' + H(fs), H(exE(p.s)) + ' > 0, also ' + H(lin(p.s * p.a, d)) + ' = 0 ⇒ ' + X + ' = ' + z(p.x0),
        FS + ' wechselt bei ' + z(p.x0) + ' das Vorzeichen von ' + (tief ? M + ' nach +: Tiefpunkt' : '+ nach ' + M + ': Hochpunkt')],
      muster: soll, sig: 'eg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'eg', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Produktregel unvollständig', 'e^x = 0 gesetzt', 'Hoch- und Tiefpunkt über das Vorzeichen verwechselt'],
    nr: 202, titel: 'Extremstelle einer e-Funktion', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: eg,
    gen: function (r) { return eg({ x0: r.int(-3, 3), a: r.pick([1, -1, 2, -2, 3]), s: r.pick([1, -1]) }); } });

  /* ===== eh – Wachstum und Abklingen =====  p = { v: 'halb'|'verd'|'basis', k (Zehntel), a } */
  function eh(p) {
    var k = Q(p.k || 0, 10), kT = GW.zahl(p.k / 10), soll, sollH, frage, term, vor, weg, muster, fallen;
    if (p.v === 'halb') {
      term = '<i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub> · ' + '<i>e</i><sup>' + M + kT + '<i>t</i></sup> (<i>t</i> in Tagen)';
      frage = 'Eine radioaktive Substanz zerfällt nach diesem Gesetz. Bestimmen Sie die Halbwertszeit exakt.';
      soll = Math.log(2) / k.val(); vor = '<i>T</i><sub>½</sub> ='; muster = 'ln(2)/' + String(p.k / 10);
      sollH = GW.frac('ln 2', kT) + ' Tage';
      weg = ['<i>N</i><sub>0</sub> · <i>e</i><sup>' + M + kT + '<i>T</i></sup> = ½ <i>N</i><sub>0</sub> ⇒ ' + M + kT + '<i>T</i> = ln ½ = ' + M + 'ln 2', '<i>T</i><sub>½</sub> = ' + sollH];
      fallen = [{ v: Math.log(0.5) / k.val(), tipp: 'Vorzeichen: ln ½ = ' + M + 'ln 2, die Halbwertszeit ist positiv.' }, { v: 0.5 / k.val(), tipp: 'Zum Auflösen logarithmieren: aus <i>e</i><sup><i>u</i></sup> = ½ folgt <i>u</i> = ln ½.' }];
    } else if (p.v === 'verd') {
      term = '<i>B</i>(<i>t</i>) = <i>B</i><sub>0</sub> · <i>e</i><sup>' + kT + '<i>t</i></sup> (<i>t</i> in Stunden)';
      frage = 'Eine Bakterienkultur wächst nach diesem Gesetz. Bestimmen Sie die Verdopplungszeit exakt.';
      soll = Math.log(2) / k.val(); vor = '<i>T</i><sub>2</sub> ='; muster = 'ln(2)/' + String(p.k / 10);
      sollH = GW.frac('ln 2', kT) + ' Stunden';
      weg = ['<i>e</i><sup>' + kT + '<i>T</i></sup> = 2 ⇒ ' + kT + '<i>T</i> = ln 2', '<i>T</i><sub>2</sub> = ' + sollH];
      fallen = [{ v: 2 / k.val(), tipp: 'Zum Auflösen logarithmieren: aus <i>e</i><sup><i>u</i></sup> = 2 folgt <i>u</i> = ln 2.' }, { v: Math.log(2) * k.val(), tipp: 'Durch ' + kT + ' teilen, nicht multiplizieren.' }];
    } else {
      term = '<i>N</i>(<i>t</i>) = ' + p.n0 + ' · ' + p.a + '<sup><i>t</i></sup> = ' + p.n0 + ' · <i>e</i><sup><i>c</i> · <i>t</i></sup>';
      frage = 'Schreiben Sie die Funktion mit der Basis <i>e</i>: Bestimmen Sie <i>c</i> exakt.';
      soll = Math.log(p.a); vor = '<i>c</i> ='; muster = 'ln(' + p.a + ')'; sollH = 'ln ' + p.a;
      weg = [p.a + ' = <i>e</i><sup>ln ' + p.a + '</sup>, also ' + p.a + '<sup><i>t</i></sup> = <i>e</i><sup>(ln ' + p.a + ') · <i>t</i></sup>', '<i>c</i> = ln ' + p.a];
      fallen = [{ v: p.a, tipp: 'Gesucht ist der Exponent: ' + p.a + ' = <i>e</i><sup><i>c</i></sup>, also <i>c</i> = ln ' + p.a + '.' }, { v: Math.exp(p.a), tipp: 'Umgekehrt: ' + p.a + ' = <i>e</i><sup><i>c</i></sup>, also <i>c</i> = ln ' + p.a + '.' }];
    }
    return {
      frage: frage, term: term, felder: [{ id: 'a', art: 'fterm', vor: vor, vars: [], nach: p.v === 'halb' ? 'Tage' : p.v === 'verd' ? 'Stunden' : '' }],
      tipp: 'Gleichung aufstellen, nach <i>e</i><sup>…</sup> auflösen und mit ln logarithmieren. Exakt angeben, z. B. „ln(2)/0,3“.',
      pruefe: function (w) {
        var a = { a: String(w.a || '').replace(/\s*(Tage|Stunden)\s*$/, '') };
        return pruefK(a, soll, fallen, 'Noch nicht richtig. ' + (p.v === 'basis' ? p.a + ' als Potenz von <i>e</i> schreiben.' : 'Gleichung aufstellen und logarithmieren.'));
      },
      loesung: vor + ' ' + sollH, weg: weg, muster: { a: muster }, sig: 'eh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'eh', op: 'bestimmen', afb: 'II', k: ['K3', 'K5'], fehler: ['Vorzeichen bei ln ½ verloren', 'Ohne Logarithmus „aufgelöst“', 'Basis a statt ln a als Faktor im Exponenten'],
    nr: 203, titel: 'Wachstum und Abklingen', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: eh,
    gen: function (r) {
      var v = r.pick(['halb', 'verd', 'basis']), p = { v: v };
      if (v === 'basis') { p.a = r.pick([2, 3, 5, 10]); p.n0 = r.pick([50, 100, 200, 500]); }
      else p.k = r.pick([1, 2, 3, 4, 5, 6, 7, 20]);
      return eh(p);
    } });

  /* ===== ez – Term → Graph =====  p = { j (welcher Term), mix } */
  var EZ = [['e^x', function (x) { return Math.exp(x); }], ['e^(-x)', function (x) { return Math.exp(-x); }], ['-e^x', function (x) { return -Math.exp(x); }],
    ['e^x+1', function (x) { return Math.exp(x) + 1; }], ['e^x-2', function (x) { return Math.exp(x) - 2; }], ['xe^x', function (x) { return x * Math.exp(x); }],
    ['e^(x-1)', function (x) { return Math.exp(x - 1); }], ['-e^(-x)', function (x) { return -Math.exp(-x); }], ['2-e^x', function (x) { return 2 - Math.exp(x); }],
    ['xe^(-x)', function (x) { return x * Math.exp(-x); }]];
  var KS_E = [-4, 4, -4, 4];
  function ezK(p) { var r = GW.rng(p.mix), rest = r.shuffle(EZ.map(function (_, i) { return i; }).filter(function (i) { return i !== p.j; })); return [p.j].concat(rest.slice(0, 3)); }
  function ez(p) {
    var idx = ezK(p), t = EZ[p.j][0];
    var tipps = { 'e^x': 'Geht durch (0 | 1), steigt, nähert sich links der <i>x</i>-Achse.', 'e^(-x)': 'An der <i>y</i>-Achse gespiegelt: fällt, nähert sich rechts der <i>x</i>-Achse.',
      '-e^x': 'An der <i>x</i>-Achse gespiegelt: verläuft unterhalb der <i>x</i>-Achse, durch (0 | ' + M + '1).', 'e^x+1': 'Um 1 nach oben verschoben: Asymptote <i>y</i> = 1, durch (0 | 2).',
      'e^x-2': 'Um 2 nach unten verschoben: Asymptote <i>y</i> = ' + M + '2, durch (0 | ' + M + '1).', 'xe^x': 'Nullstelle bei 0, Tiefpunkt bei ' + X + ' = ' + M + '1, links nähert sich der Graph von unten der <i>x</i>-Achse.',
      'e^(x-1)': 'Um 1 nach rechts verschoben: durch (1 | 1).', '-e^(-x)': 'An beiden Achsen gespiegelt: steigt, unterhalb der <i>x</i>-Achse, durch (0 | ' + M + '1).',
      '2-e^x': 'Fällt, Asymptote <i>y</i> = 2 nach links, durch (0 | 1).', 'xe^(-x)': 'Nullstelle bei 0, Hochpunkt bei ' + X + ' = 1, rechts nähert sich der Graph der <i>x</i>-Achse.' };
    return grafWahl({ karten: idx.map(function (i) { return EZ[i][1]; }), ks: KS_E, mix: p.mix + 1,
      frage: 'Wählen Sie den Graphen der Funktion aus.', term: FX + ' = ' + H(t),
      tipp: 'Besondere Punkte prüfen: Wert bei ' + X + ' = 0, Verhalten für große und kleine ' + X + ', Asymptote.',
      weg: [tipps[t]], sig: 'ez|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'ez', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Spiegelung an der x- und y-Achse verwechselt', 'Verschiebung nach oben/unten mit links/rechts verwechselt', 'Asymptote nicht beachtet'],
    nr: 204, titel: 'Term und Graph der e-Funktion', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ez,
    gen: function (r) {
      for (;;) {
        var p = { j: r.int(0, EZ.length - 1), mix: r.int(0, 1e9) };
        var fs = ezK(p).map(function (i) { return EZ[i][1]; });
        if (!unterscheidbar(fs, KS_E) || !fs.every(function (f) { return sichtbar(f, KS_E, 0.3); })) continue;
        return ez(p);
      }
    } });

  /* ===== ek – Fehler finden: (x² + q) · e^(bx) ableiten =====  p = { q, b, v: 'innen'|'prod'|'klammer' } */
  var ARTEN_E = [{ w: 'innen', h: 'Innere Ableitung von <i>e</i><sup><i>bx</i></sup> vergessen' }, { w: 'prod', h: 'Produktregel falsch: <i>u</i>′ · <i>v</i>′ gerechnet' },
    { w: 'klammer', h: 'Beim Ausklammern einen Faktor nicht berücksichtigt' }, { w: 'potenz', h: '<i>e</i><sup><i>x</i></sup> wie eine Potenz abgeleitet' }];
  function ekZ(p, v) {
    var b = p.b, bi = v === 'innen' ? 1 : b, eb_ = exE(b), u = S([[1, 'x^2'], [p.q, '']]);
    var z1 = '<i>u</i>(<i>x</i>) = ' + H(u) + ', <i>v</i>(<i>x</i>) = ' + H(eb_);
    var z2 = '<i>u</i>′(<i>x</i>) = 2' + X + ', <i>v</i>′(<i>x</i>) = ' + H(kz(bi, eb_));
    var z3 = v === 'prod' ? FS + ' = ' + H('2x*' + kz(bi, eb_).replace(/^-/, '(-1)*')).replace('(−1) · ', M) : FS + ' = ' + H('2x' + eb_) + ' + ' + H(par(u) + (bi === 1 ? '' : '*' + (bi < 0 ? '(' + bi + ')' : bi)) + eb_);
    var c = v === 'prod' ? [0, 2 * bi] : [bi * p.q, 2, bi];
    if (v === 'klammer') c = [p.q, 2, bi];
    var z4 = FS + ' = ' + H(par(poly(c)) + eb_);
    return [z1, z2, z3, z4];
  }
  function ek(p) {
    var k = { innen: 2, prod: 3, klammer: 4 }[p.v];
    return GW.fehlerAufgabe({ term: 'Ableitung von ' + FX + ' = ' + H(par(S([[1, 'x^2'], [p.q, '']])) + exE(p.b)), schritte: ekZ(p, p.v), k: k, art: p.v, arten: ARTEN_E, richtig: ekZ(p, ''), sig: 'ek|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'ek', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Innere Ableitung vergessen', 'u′ · v′ statt Produktregel', 'Beim Ausklammern einen Faktor vergessen'],
    nr: 205, titel: 'Fehler finden: Ableitung mit e-Funktion', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ek,
    gen: function (r) { return ek({ q: r.intNZ(-4, 4), b: r.pick([2, 3, -1, -2, -3]), v: r.pick(['innen', 'prod', 'klammer']) }); } });

  /* ===== ej – Entscheiden und begründen =====  p = { t, mix } */
  function ej(p) {
    var o = { sig: 'ej|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'null') {
      o.aussage = 'Die Funktion ' + FX + ' = ' + H('3e^x') + ' hat keine Nullstelle.'; o.wahr = true;
      o.R = '<i>e</i><sup><i>x</i></sup> > 0 für alle ' + X + ', also auch 3<i>e</i><sup><i>x</i></sup> > 0.';
      o.G = 'Für ' + X + ' → ' + M + '∞ geht der Graph gegen 0, also wird er irgendwo 0.';
      o.S = 'Der Graph schneidet die <i>y</i>-Achse bei <i>y</i> = 3.';
      o.warumS = 'Das stimmt, sagt aber nichts über Nullstellen.';
    } else if (p.t === 'x2') {
      o.aussage = 'Die Funktion ' + FX + ' = ' + H('x^2e^x') + ' hat genau eine Extremstelle.'; o.wahr = false;
      o.R = FS + ' = ' + H('(x^2+2x)e^x') + ' = ' + H('x(x+2)e^x') + ' wechselt bei 0 und bei ' + M + '2 das Vorzeichen: zwei Extremstellen.';
      o.G = 'Nur bei ' + X + ' = 0 ist ' + FX + ' = 0, dort liegt der einzige Tiefpunkt.';
      o.S = FX + ' ≥ 0 für alle ' + X + ', also ist (0 | 0) ein Tiefpunkt.';
      o.warumS = 'Das stimmt, schließt aber eine weitere Extremstelle nicht aus.';
    } else if (p.t === 'mono') {
      o.aussage = 'Die Funktion ' + FX + ' = ' + H('e^(-2x)') + ' ist streng monoton fallend.'; o.wahr = true;
      o.R = FS + ' = ' + H('-2e^(-2x)') + ' < 0 für alle ' + X + '.';
      o.G = 'Die Ableitung von ' + H('e^(-2x)') + ' ist wieder ' + H('e^(-2x)') + ' > 0, also steigt <i>f</i>.';
      o.S = 'Es gilt <i>f</i>(0) = 1 und <i>f</i>(1) = ' + H('e^(-2)') + ' < 1.';
      o.warumS = 'Zwei Funktionswerte zeigen kein Monotonieverhalten auf ganz ℝ.';
    } else {
      o.aussage = 'Die Ableitung von ' + FX + ' = ' + H('e^(x^2)') + ' ist ' + FS + ' = ' + H('e^(x^2)') + '.'; o.wahr = false;
      o.R = 'Kettenregel: Die innere Ableitung 2' + X + ' fehlt, richtig ist ' + FS + ' = ' + H('2xe^(x^2)') + '.';
      o.G = '<i>e</i><sup><i>x</i></sup> ist gleich ihrer Ableitung, also gilt das für jeden Exponenten.';
      o.S = 'Bei ' + X + ' = 0 haben ' + FX + ' und der angegebene Term denselben Wert.';
      o.warumS = 'Gleiche Werte an einer Stelle sagen nichts über die Ableitung.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ej', op: 'Entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['e^x kann null werden', 'Nur eine Nullstelle von f′ gesehen', '(e^u)′ = e^u ohne innere Ableitung'],
    nr: 206, titel: 'Entscheiden: e-Funktion', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: ej,
    gen: function (r) { return ej({ t: r.pick(['null', 'x2', 'mono', 'kette']), mix: r.int(0, 1e9) }); } });

  /* ===== eu – Umkehraufgabe: Funktion (ax + b)e^x mit Extremstelle bei x = p angeben =====  p = { x0, art } */
  function abl(f, x) { var h = 1e-5; return (f(x + h) - f(x - h)) / (2 * h); }
  function eu(p) {
    var tief = p.art === 'tief', b = -(p.x0 + 1), mu = par(lin(tief ? 1 : -1, tief ? b : -b)) + 'e^x';
    return {
      frage: 'Geben Sie eine Funktion der Form ' + FX + ' = (<i>a</i>' + X + ' + <i>b</i>) · <i>e</i><sup><i>x</i></sup> an, deren Graph bei ' + X + ' = ' + z(p.x0) + ' einen ' + (tief ? 'Tiefpunkt' : 'Hochpunkt') + ' hat.',
      term: '', felder: [FT(FX + ' =')],
      tipp: FS + ' = (<i>a</i>' + X + ' + <i>a</i> + <i>b</i>) · <i>e</i><sup><i>x</i></sup>. Die Klammer muss bei ' + X + ' = ' + z(p.x0) + ' null sein; das Vorzeichen von <i>a</i> entscheidet über Hoch- oder Tiefpunkt.',
      pruefe: function (w) {
        var r = GW.leseF(w.a); if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
        var f = function (x) { return GW.fWert(r.ast, x); };
        var g = function (x) { return f(x) * Math.exp(-x); };   // muss linear sein: g(x) = ax + b
        var a = (g(1) - g(0)), lin_ = [-2, -0.5, 0.7, 2.3].every(function (x) { return Math.abs(g(x) - (g(0) + a * x)) < 1e-7 * (1 + Math.abs(g(x))); });
        if (!lin_ || !isFinite(a)) return { ok: false, tipp: 'Die Funktion soll die Form (<i>a</i>' + X + ' + <i>b</i>) · <i>e</i><sup><i>x</i></sup> haben.' };
        if (Math.abs(a) < 1e-9) return { ok: false, tipp: 'Mit <i>a</i> = 0 hat die Funktion keine Extremstelle.' };
        var s0 = abl(f, p.x0), sl = abl(f, p.x0 - 0.3), sr = abl(f, p.x0 + 0.3);
        if (Math.abs(s0) > 1e-5 * (1 + Math.abs(sl))) return { ok: false, tipp: 'Probe: ' + FS + ' ist bei ' + X + ' = ' + z(p.x0) + ' nicht 0. ' + 'Bedingung <i>a</i> · ' + z(p.x0) + ' + <i>a</i> + <i>b</i> = 0.' };
        if ((sl < 0 && sr > 0) !== tief) return { ok: false, tipp: 'Die Stelle stimmt, aber dort liegt ein ' + (tief ? 'Hochpunkt' : 'Tiefpunkt') + '. Das Vorzeichen von <i>a</i> ändern.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(mu), weg: ['Bedingung: <i>a</i> · ' + z(p.x0) + ' + <i>a</i> + <i>b</i> = 0, also <i>b</i> = ' + M + '<i>a</i> · ' + z(p.x0 + 1) + '.', (tief ? '<i>a</i> > 0' : '<i>a</i> < 0') + ' ergibt einen ' + (tief ? 'Tiefpunkt' : 'Hochpunkt') + ', z. B. <i>a</i> = ' + (tief ? '1' : M + '1') + '.'],
      muster: { a: mu }, stoer: { a: par(lin(tief ? -1 : 1, tief ? -b : b)) + 'e^x' }, sig: 'eu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'eu', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Bedingung f(x₀) = 0 statt f′(x₀) = 0', 'Hoch- und Tiefpunkt über das Vorzeichen von a verwechselt', 'Produktregel unvollständig'],
    nr: 207, titel: 'Umkehraufgabe: e-Funktion mit Extremstelle', jg: 12, lb: '1.2', thema: 'Exponentialfunktion', make: eu,
    gen: function (r) { return eu({ x0: r.int(-3, 3), art: r.pick(['hoch', 'tief']) }); } });

  /* ======================= LB 1.3: Sinus- und Kosinusfunktion ableiten ======================= */

  function sx(f, b, c) { return f + '(' + S([[b, 'x'], [c || 0, '']]) + ')'; }   // sin(bx + c)
  /* ===== c7 – sin und cos ableiten =====  p = { v: 'sin'|'cos'|'quad'|'summe', a, b, c, m } */
  function c7(p) {
    var f, s, fallen, weg;
    if (p.v === 'sin') {
      f = mal(p.a, sx('sin', p.b)); s = mal(p.a * p.b, sx('cos', p.b));
      fallen = [{ t: mal(p.a, sx('cos', p.b)), tipp: 'Die innere Ableitung ' + p.b + ' fehlt noch als Faktor.' }, { t: mal(-p.a * p.b, sx('cos', p.b)), tipp: 'Vorzeichen: (sin <i>x</i>)′ = cos <i>x</i> ohne Minus.' }];
      weg = ['(sin <i>u</i>)′ = cos <i>u</i> · <i>u</i>′ mit <i>u</i> = ' + H(kz(p.b, 'x')) + ', <i>u</i>′ = ' + z(p.b), FS + ' = ' + H(s)];
    } else if (p.v === 'cos') {
      f = mal(p.a, sx('cos', p.b, p.c)); s = mal(-p.a * p.b, sx('sin', p.b, p.c));
      fallen = [{ t: mal(p.a * p.b, sx('sin', p.b, p.c)), tipp: 'Vorzeichen: (cos <i>x</i>)′ = ' + M + 'sin <i>x</i>.' }, { t: mal(-p.a, sx('sin', p.b, p.c)), tipp: 'Die innere Ableitung ' + p.b + ' fehlt noch als Faktor.' }];
      weg = ['(cos <i>u</i>)′ = ' + M + 'sin <i>u</i> · <i>u</i>′ mit <i>u</i> = ' + H(lin(p.b, p.c)) + ', <i>u</i>′ = ' + z(p.b), FS + ' = ' + H(s)];
    } else if (p.v === 'quad') {
      f = mal(p.a, '(sin(x))^2'); s = mal(2 * p.a, 'sin(x)cos(x)');
      fallen = [{ t: mal(2 * p.a, 'sin(x)'), tipp: 'Kettenregel: äußere Ableitung 2 sin <i>x</i> mal innere Ableitung cos <i>x</i>.' }, { t: mal(p.a, '(cos(x))^2'), tipp: '(sin <i>x</i>)<sup>2</sup> ist eine Verkettung: Kettenregel verwenden.' }];
      weg = ['(sin <i>x</i>)<sup>2</sup>: äußere Funktion <i>u</i><sup>2</sup>, innere sin <i>x</i>', FS + ' = ' + z(p.a) + ' · 2 sin <i>x</i> · cos <i>x</i> = ' + H(s)];
    } else {
      f = S([[p.a, sx('sin', p.b)], [p.m, 'x']]); s = S([[p.a * p.b, sx('cos', p.b)], [p.m, '']]);
      fallen = [{ t: S([[p.a, sx('cos', p.b)], [p.m, '']]), tipp: 'Beim Sinus fehlt die innere Ableitung ' + p.b + '.' }, { t: S([[p.a * p.b, sx('cos', p.b)], [p.m, 'x']]), tipp: 'Auch ' + H(kz(p.m, 'x')) + ' ableiten.' }];
      weg = ['Summandenweise: (' + H(mal(p.a, sx('sin', p.b))) + ')′ = ' + H(mal(p.a * p.b, sx('cos', p.b))) + ', (' + H(kz(p.m, 'x')) + ')′ = ' + z(p.m), FS + ' = ' + H(s)];
    }
    return {
      frage: 'Bilden Sie die Ableitung.', term: FX + ' = ' + H(f), felder: [FT(FS + ' =')],
      tipp: '(sin <i>x</i>)′ = cos <i>x</i>, (cos <i>x</i>)′ = ' + M + 'sin <i>x</i>; bei verketteten Termen die innere Ableitung als Faktor.',
      pruefe: function (w) { return pruefF(w, s, fallen, 'Noch nicht richtig. Ableitungen von sin und cos und die Kettenregel prüfen.'); },
      loesung: FS + ' = ' + H(s), weg: weg, muster: { a: s }, sig: 'c7|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'c7', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['(cos x)′ = sin x (Vorzeichen)', 'Innere Ableitung vergessen', 'sin²x wie (cos x)² abgeleitet'],
    nr: 208, titel: 'Sinus und Kosinus ableiten', jg: 12, lb: '1.3', thema: 'Sinus und Kosinus', make: c7,
    gen: function (r) {
      var v = r.pick(['sin', 'cos', 'cos', 'quad', 'summe']), p = { v: v, a: r.pick([1, 2, 3, -1, -2, 4]), b: r.pick([2, 3, 4, -2, 5]) };
      if (v === 'cos') p.c = r.pick([0, 0, 1, -1, 2]);
      if (v === 'summe') p.m = r.intNZ(-4, 4);
      return c7(p);
    } });

  /* ===== c8 – Steigung und Extremstellen =====  p = { v: 'steig', a, f: 'sin'|'cos', w (Grad) } | { v: 'extr', j } */
  var EXTR = [   // f(x) = m·x + k·trig(x) im Intervall [0; 2π]: [Term, Hochstelle (Vielfache von π als [z, n]), Tiefstelle]
    ['x+2cos(x)', [1, 6], [5, 6], '1 − 2 sin <i>x</i> = 0 ⇒ sin <i>x</i> = ½'], ['x-2sin(x)', [5, 3], [1, 3], '1 − 2 cos <i>x</i> = 0 ⇒ cos <i>x</i> = ½'],
    ['x+2sin(x)', [2, 3], [4, 3], '1 + 2 cos <i>x</i> = 0 ⇒ cos <i>x</i> = ' + M + '½'], ['√(3)x+2cos(x)', [1, 3], [2, 3], '√3 − 2 sin <i>x</i> = 0 ⇒ sin <i>x</i> = ½√3'],
    ['√(2)x+2cos(x)', [1, 4], [3, 4], '√2 − 2 sin <i>x</i> = 0 ⇒ sin <i>x</i> = ½√2'], ['x-2cos(x)', [7, 6], [11, 6], '1 + 2 sin <i>x</i> = 0 ⇒ sin <i>x</i> = ' + M + '½']];
  function piH(t) { var q = Q(t[0], t[1]); return q.d === 1 ? (q.n === 1 ? 'π' : q.n + 'π') : GW.frac(q.n === 1 ? 'π' : q.n + 'π', q.d); }
  function piT(t) { var q = Q(t[0], t[1]); return (q.n === 1 ? '' : q.n) + 'π' + (q.d === 1 ? '' : '/' + q.d); }
  var WERT = { 0: [0, 1], 30: [0.5, Math.sqrt(3) / 2], 45: [Math.SQRT1_2, Math.SQRT1_2], 60: [Math.sqrt(3) / 2, 0.5], 90: [1, 0], 120: [Math.sqrt(3) / 2, -0.5], 135: [Math.SQRT1_2, -Math.SQRT1_2], 150: [0.5, -Math.sqrt(3) / 2], 180: [0, -1] };
  var WTXT = { '0.5': '1/2', '-0.5': '-1/2', '1': '1', '-1': '-1', '0': '0' };
  function c8(p) {
    if (p.v === 'extr') {
      var e = EXTR[p.j], fh = Q(e[1][0], e[1][1]).val() * Math.PI, ft = Q(e[2][0], e[2][1]).val() * Math.PI;
      var felder = [{ id: 'h', art: 'fterm', vor: 'Hochstelle ' + X + ' =', vars: [] }, { id: 't', art: 'fterm', vor: 'Tiefstelle ' + X + ' =', vars: [] }];
      return {
        frage: 'Bestimmen Sie die Extremstellen von <i>f</i> im Intervall [0; 2π] exakt.', term: FX + ' = ' + H(e[0]) + ', ' + X + ' ∈ [0; 2π]', felder: felder,
        tipp: FS + ' = 0 setzen und die Lösungen im Intervall am Einheitskreis ablesen; die Art über den Vorzeichenwechsel von ' + FS + ' oder über ' + '<i>f</i> ″ bestimmen.',
        pruefe: function (w) {
          var rh = pruefK(w, fh, [{ v: ft, tipp: 'Hoch- und Tiefstelle sind vertauscht.' }], 'Die Hochstelle stimmt noch nicht.', 'h');
          var rt = pruefK(w, ft, [{ v: fh, tipp: 'Hoch- und Tiefstelle sind vertauscht.' }], 'Die Tiefstelle stimmt noch nicht.', 't');
          if (rh.ungueltig) return rh; if (rt.ungueltig) return rt;
          if (rh.ok && rt.ok) return { ok: true };
          var f = []; if (!rh.ok) f.push('h'); if (!rt.ok) f.push('t');
          return { ok: false, falsch: f, tipp: (!rh.ok ? rh.tipp + ' ' : '') + (!rt.ok && rt.tipp !== rh.tipp ? rt.tipp : '') + ' ' + e[3] + '.' };
        },
        loesung: 'Hochstelle ' + X + ' = ' + piH(e[1]) + ', Tiefstelle ' + X + ' = ' + piH(e[2]),
        weg: [FS + ' = 0: ' + e[3], 'Lösungen in [0; 2π]: ' + piH(e[1]) + ' und ' + piH(e[2]), 'Vorzeichenwechsel von ' + FS + ': bei ' + piH(e[1]) + ' von + nach ' + M + ' (Hochstelle), bei ' + piH(e[2]) + ' von ' + M + ' nach + (Tiefstelle)'],
        muster: { h: piT(e[1]), t: piT(e[2]) }, sig: 'c8|' + JSON.stringify(p), daten: p
      };
    }
    var wv = WERT[p.w], d = p.f === 'sin' ? p.a * wv[1] : -p.a * wv[0];   // f′(x₀)
    var x0 = Q(p.w, 180), x0T = p.w === 0 ? '0' : piT([x0.n, x0.d]), x0H = p.w === 0 ? '0' : piH([x0.n, x0.d]);
    var wurzel = Math.abs(Math.abs(d / p.a) - Math.sqrt(3) / 2) < 1e-12 ? '√(3)/2' : Math.abs(Math.abs(d / p.a) - Math.SQRT1_2) < 1e-12 ? '√(2)/2' : null;
    var mu = wurzel ? (d < 0 ? '-' : '') + (Math.abs(p.a) === 1 ? '' : Math.abs(p.a) + '*') + wurzel : Q(Math.round(d * 2), 2).toString();
    var sollH = H(mu);
    return {
      frage: 'Bestimmen Sie die Steigung des Graphen von <i>f</i> an der Stelle ' + X + ' = ' + x0H + ' exakt.', term: FX + ' = ' + H(mal(p.a, p.f + '(x)')), felder: [{ id: 'a', art: 'fterm', vor: '<i>m</i> =', vars: [] }],
      tipp: 'Steigung = ' + FS + ' an der Stelle. (sin <i>x</i>)′ = cos <i>x</i>, (cos <i>x</i>)′ = ' + M + 'sin <i>x</i>.',
      pruefe: function (w) { return pruefK(w, d, [{ v: p.f === 'sin' ? p.a * wv[0] : p.a * wv[1], tipp: 'Das ist der Funktionswert. Gesucht ist die Steigung, also ' + FS + '.' }, { v: -d, tipp: 'Vorzeichen prüfen: (cos <i>x</i>)′ = ' + M + 'sin <i>x</i>, (sin <i>x</i>)′ = cos <i>x</i>.' }], 'Noch nicht richtig. Erst ableiten, dann ' + x0H + ' einsetzen.'); },
      loesung: '<i>m</i> = ' + FS.replace('<i>x</i>', x0H) + ' = ' + sollH,
      weg: [FS + ' = ' + H(mal(p.f === 'sin' ? p.a : -p.a, (p.f === 'sin' ? 'cos' : 'sin') + '(x)')), '<i>m</i> = ' + FS.replace('<i>x</i>', x0H) + ' = ' + sollH],
      muster: { a: mu }, sig: 'c8|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'c8', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Funktionswert statt Ableitung als Steigung', 'Vorzeichen bei (cos x)′', 'Nur eine Lösung von sin x = c im Intervall gefunden'],
    nr: 209, titel: 'Steigung und Extremstellen mit sin und cos', jg: 12, lb: '1.3', thema: 'Sinus und Kosinus', make: c8,
    gen: function (r) {
      if (r.chance(0.5)) return c8({ v: 'extr', j: r.int(0, EXTR.length - 1) });
      for (;;) {
        var p = { v: 'steig', a: r.pick([1, 2, 3, -2, 4]), f: r.pick(['sin', 'cos']), w: r.pick([0, 30, 45, 60, 90, 120, 135, 150, 180]) };
        var wv = WERT[p.w], d = p.f === 'sin' ? p.a * wv[1] : -p.a * wv[0];
        if (Math.abs(d) < 1e-12) continue;   // Steigung 0 ist zu leicht zu raten
        return c8(p);
      }
    } });

  /* ===== c9 – vom Graphen von f auf den Graphen von f′ (Sinus) =====  p = { a, b, f: 'sin'|'cos', mix } */
  var KS_S = [-4, 4, -4, 4];
  function c9F(p) {
    var a = p.a, b = p.b, s = p.f === 'sin';
    var f = function (x) { return s ? a * Math.sin(b * x) : a * Math.cos(b * x); };
    var d = function (x) { return s ? a * b * Math.cos(b * x) : -a * b * Math.sin(b * x); };
    var dritte = b === 1 ? function (x) { return d(x) + 1; } : function (x) { return s ? a * Math.cos(b * x) : -a * Math.sin(b * x); };   // innere Ableitung vergessen (bei b = 1: um 1 verschoben)
    return { f: f, karten: [d, function (x) { return -d(x); }, dritte, f] };
  }
  function c9(p) {
    var bx = p.b === 0.5 ? 'x/2' : kz(p.b, 'x'), ab = Q(Math.round(2 * p.a * p.b), 2);
    var k = c9F(p), t = mal(p.a, p.f + '(' + bx + ')'), s = p.f === 'sin' ? mal(ab, 'cos(' + bx + ')') : mal(ab.neg(), 'sin(' + bx + ')');
    return grafWahl({ haupt: 'Graph von <i>f</i>', f: k.f, karten: k.karten, ks: KS_S, mix: p.mix,
      frage: 'Gezeichnet ist der Graph von ' + FX + ' = ' + H(t) + '. Wählen Sie den Graphen der Ableitungsfunktion <i>f</i> ′ aus.',
      tipp: 'Wo <i>f</i> einen Hoch- oder Tiefpunkt hat, ist <i>f</i> ′ = 0. Wo <i>f</i> steigt, ist <i>f</i> ′ positiv. Auch die Amplitude von <i>f</i> ′ prüfen (innere Ableitung).',
      weg: [FS + ' = ' + H(s) + ': Amplitude ' + z(ab.abs()) + ', Nullstellen dort, wo <i>f</i> Hoch- und Tiefpunkte hat.', 'Wo <i>f</i> steigt, liegt der Graph von <i>f</i> ′ über der <i>x</i>-Achse.'],
      sig: 'c9|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'c9', op: 'zuordnen', afb: 'II', k: ['K4', 'K1'], fehler: ['Vorzeichen der Ableitung verwechselt', 'Innere Ableitung (Amplitude) vergessen', 'Graph von f nur verschoben statt abgeleitet'],
    nr: 210, titel: 'Vom Graphen von f auf f′ (Sinus)', jg: 12, lb: '1.3', thema: 'Sinus und Kosinus', make: c9,
    gen: function (r) {
      for (;;) {
        var p = { a: r.pick([1, 2, -1, 3]), b: r.pick([1, 2, 0.5]), f: r.pick(['sin', 'cos']), mix: r.int(0, 1e9) };
        if (Math.abs(p.a * p.b) > 3.5 || Math.abs(p.a * p.b) < 0.9) continue;
        var k = c9F(p);
        if (!unterscheidbar(k.karten, KS_S)) continue;
        return c9(p);
      }
    } });

  /* ===== cg – Fehler finden: a · cos(bx + c) + d·x ableiten =====  p = { a, b, c, d, v: 'vz'|'innen'|'summand' } */
  var ARTEN_C = [{ w: 'vz', h: 'Vorzeichenfehler: (cos <i>u</i>)′ = sin <i>u</i> gerechnet' }, { w: 'innen', h: 'Innere Ableitung vergessen' },
    { w: 'summand', h: 'Den linearen Summanden falsch abgeleitet' }, { w: 'tausch', h: 'sin und cos vertauscht, Ableitung aber richtig' }];
  function cgZ(p, v) {
    var u = lin(p.b, p.c), a = p.a, sgn = v === 'vz' ? 1 : -1, inn = v === 'innen' ? 1 : p.b, kf = sgn * a * inn;
    var z1 = FX + ' = ' + H(S([[a, 'cos(' + u + ')'], [p.d, 'x']])) + ' mit <i>u</i> = ' + H(u);
    var z2 = '<i>u</i>′ = ' + z(p.b);
    var z3 = '(' + H(mal(a, 'cos(' + u + ')')) + ')′ = ' + (v === 'innen' ? H(mal(-a, 'sin(' + u + ')')) : (v === 'vz' ? z(a) : z(-a)) + ' · sin(' + H(u) + ') · ' + (p.b < 0 ? '(' + M + Math.abs(p.b) + ')' : p.b) + ' = ' + H(mal(kf, 'sin(' + u + ')')));
    var z4 = FS + ' = ' + H(S([[kf, 'sin(' + u + ')'], [p.d, v === 'summand' ? 'x' : '']]));
    return [z1, z2, z3, z4];
  }
  function cg(p) {
    var k = { vz: 3, innen: 3, summand: 4 }[p.v];
    return GW.fehlerAufgabe({ term: 'Ableitung von ' + FX + ' = ' + H(S([[p.a, 'cos(' + lin(p.b, p.c) + ')'], [p.d, 'x']])), schritte: cgZ(p, p.v), k: k, art: p.v, arten: ARTEN_C, richtig: cgZ(p, ''), sig: 'cg|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'cg', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['(cos x)′ = sin x', 'Innere Ableitung vergessen', 'd·x abgeleitet zu d·x'],
    nr: 211, titel: 'Fehler finden: sin und cos ableiten', jg: 12, lb: '1.3', thema: 'Sinus und Kosinus', make: cg,
    gen: function (r) { return cg({ a: r.pick([2, 3, -2, 4, 5]), b: r.pick([2, 3, -2, 4]), c: r.int(-3, 3), d: r.intNZ(-5, 5), v: r.pick(['vz', 'innen', 'summand']) }); } });

  /* ===== ch – Umkehraufgabe: a · sin(bx) mit Amplitude A und Steigung m bei 0 =====  p = { A, b } */
  function ch(p) {
    var m = p.A * p.b, mu = mal(p.A * Math.sign(p.b), sx('sin', Math.abs(p.b)));
    return {
      frage: 'Geben Sie eine Funktion der Form ' + FX + ' = <i>a</i> · sin(<i>b</i>' + X + ') an, deren Graph die Amplitude ' + p.A + ' hat und im Ursprung die Steigung ' + z(m) + '.',
      term: '', felder: [FT(FX + ' =')],
      tipp: 'Amplitude = |<i>a</i>|, ' + FS + ' = <i>ab</i> cos(<i>bx</i>), also <i>f</i> ′(0) = <i>ab</i>.',
      pruefe: function (w) {
        var r = GW.leseF(w.a); if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
        var f = function (x) { return GW.fWert(r.ast, x); }, h = 1e-4;
        var f2 = function (x) { return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); };
        var xs = [0.37, 0.91, 1.53, 2.27], k2 = -f2(0.37) / f(0.37);
        var sinus = Math.abs(f(0)) < 1e-9 && isFinite(k2) && k2 > 0 && xs.every(function (x) { return Math.abs(f2(x) + k2 * f(x)) < 1e-3 * (1 + Math.abs(f(x)) * k2); });
        if (!sinus) return { ok: false, tipp: 'Die Funktion soll die Form <i>a</i> · sin(<i>b</i>' + X + ') haben.' };
        var amp = 0; for (var x = 0; x < 2 * Math.PI / Math.sqrt(k2); x += 0.01) amp = Math.max(amp, Math.abs(f(x)));
        var sl = (f(h) - f(-h)) / (2 * h);
        if (Math.abs(amp - p.A) > 0.01) return { ok: false, tipp: 'Die Amplitude ist |<i>a</i>| – sie soll ' + p.A + ' sein.' };
        if (Math.abs(sl - m) > 1e-4) return { ok: false, tipp: 'Probe: <i>f</i> ′(0) = <i>ab</i> soll ' + z(m) + ' ergeben.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(mu), weg: ['Amplitude: |<i>a</i>| = ' + p.A + ', also <i>a</i> = ' + p.A + ' oder <i>a</i> = ' + M + p.A, '<i>f</i> ′(0) = <i>ab</i> = ' + z(m) + ', z. B. <i>a</i> = ' + z(p.A * Math.sign(p.b)) + ', <i>b</i> = ' + Math.abs(p.b)],
      muster: { a: mu }, stoer: { a: mal(p.A, sx('sin', 2 * p.b)) }, sig: 'ch|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ch', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Steigung im Ursprung mit a statt a·b gleichgesetzt', 'Amplitude mit b verwechselt', 'innere Ableitung vergessen'],
    nr: 212, titel: 'Umkehraufgabe: Sinusfunktion angeben', jg: 12, lb: '1.3', thema: 'Sinus und Kosinus', make: ch,
    gen: function (r) { return ch({ A: r.pick([2, 3, 4, 5]), b: r.pick([2, 3, -1, -2, -3]) }); } });

  ['ea', 'eb', 'eg', 'ez', 'eu', 'c7', 'c8', 'c9', 'ch'].forEach(function (id) { GW.mehr[id] = GTR; });
})(typeof window !== 'undefined' ? window : globalThis);
