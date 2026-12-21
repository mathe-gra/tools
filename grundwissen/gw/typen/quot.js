/* Grundwissen-Trainer – Jgst. 12 LB 4: Quotientenregel (4.1), Wurzelfunktion und Umkehrfunktion (4.2), natürliche Logarithmusfunktion (4.3) (Paket 19, 12/2026)
   ra Quotientenregel, rb Extremstellen gebrochen-rational, rc Quotient mit eˣ/sin, rd Fehler finden, rg Entscheiden;
   wa Umkehrfunktion bestimmen, wb rationale Exponenten ableiten, wc Kettenregel mit Wurzel, wd Umkehrbar?, wy Graph der Umkehrfunktion, wg Fehler finden, wh Umkehraufgabe;
   na Logarithmus-Regeln, nb ln ableiten, nc Gleichungen mit ln, nd Definitionsmenge und Grenzwerte, ng Fehler finden, nh Entscheiden, ni Umkehraufgabe.
   Eingabe: Funktionsterme (gw/fterm.js), geprüft wird gleichwertig an vielen Stellen. Anrede „Sie“ (Jgst. 12). Ohne Taschenrechner.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', FS = '<i>f</i> ′(<i>x</i>)', FI = '<i>f</i><sup> −1</sup>(<i>x</i>)';

  /* ---------- Hilfen (wie efkt.js) ---------- */
  function kz(a, body) { var q = GW.istQ(a) ? a : Q(a); if (!body) return q.toString(); if (q.eq(Q(1))) return body; if (q.eq(Q(-1))) return '-' + body; return q.toString() + body; }
  function S(t) {
    var s = '';
    t.forEach(function (e) { var q = GW.istQ(e[0]) ? e[0] : Q(e[0]); if (q.isZero()) return; var k = kz(q.abs(), e[1]); s += q.n < 0 ? '-' + k : (s ? '+' : '') + k; });
    return s || '0';
  }
  function lin(b, c) { return S([[b, 'x'], [c, '']]); }
  function H(txt) { return GW.fHTML(GW.parseF(txt, /y/.test(txt) ? ['x', 'y'] : ['x'])); }
  function fn(txt) { return GW.fFn(txt); }
  function z(n) { return GW.q(GW.istQ(n) ? n : Q(n)); }
  function dw(k, u) { var q = Q(k, 2); return (q.d === 1 ? q.n + '/sqrt(' : q.n + '/(2sqrt(') + u + (q.d === 1 ? ')' : '))'); }   // k/(2√u) gekürzt
  function ggT4(p) { var g = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }; return g(g(p.a, p.b), g(p.c, p.d)); }   // (ax+b)/(cx+d) ohne gemeinsamen Faktor
  function mm(n) { return String(n).replace(/^-/, M); }
  function pm(t) { return /[+-]/.test(t) ? '(' + t + ')' : t; }
  function par(t) { return /[+-]/.test(t.replace(/^-/, '')) ? '(' + t + ')' : t; }
  function FT(vor, id) { return { id: id || 'a', art: 'fterm', vor: vor, vars: ['x'] }; }
  function FK(vor, id) { return { id: id || 'a', art: 'fterm', vor: vor, vars: [] }; }
  function ung(t) { return { ungueltig: true, tipp: t + '.' }; }
  function pruefF(w, soll, fallen, tipp, id, xs) {
    var r = GW.leseF(w[id || 'a'], ['x']);
    if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
    if (GW.fGleich(r.ast, fn(soll), xs)) return { ok: true };
    for (var i = 0; i < (fallen || []).length; i++) if (GW.fGleich(r.ast, fn(fallen[i].t), xs)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function pruefK(w, soll, fallen, tipp, id) {
    var r = GW.leseF(w[id || 'a'], []);
    if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
    var v = GW.fWert(r.ast, 0), gl = function (a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); };
    if (gl(v, soll)) return { ok: true };
    for (var i = 0; i < (fallen || []).length; i++) if (gl(v, fallen[i].v)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function fAufg(o) {   // Funktionsterm-Aufgabe: o = { frage, term, vor, soll, fallen, tipp, weg, sig, daten, loesung }
    var felder = [FT(o.vor || FS + ' =')];
    return { frage: o.frage, term: o.term, felder: felder, tipp: o.tipp, pruefe: function (w) { return pruefF(w, o.soll, o.fallen, o.tipp, 'a', o.stellen); },
      loesung: o.loesung || (o.vor || FS + ' =') + ' ' + H(o.soll), weg: o.weg, muster: { a: o.soll }, sig: o.sig, daten: o.daten };
  }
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
  var GTR = [['Funktionenplotter (GeoGebra)', 'https://www.geogebra.org/graphing']];
  GW.mehr = GW.mehr || {};
  var QR = '(<i>u</i>/<i>v</i>)′ = ' + GW.frac('<i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′', '<i>v</i><sup>2</sup>');

  /* ======================= LB 4.1: Quotientenregel ======================= */

  /* ===== ra – Quotientenregel =====  p = { v: 'lin'|'quad', a, b, c, d } */
  function ra(p) {
    var f, s, u, v, du, dv, fallen;
    if (p.v === 'lin') {   // (ax + b)/(cx + d)
      u = lin(p.a, p.b); v = lin(p.c, p.d); du = String(p.a); dv = String(p.c);
      f = '(' + u + ')/(' + v + ')'; s = (p.a * p.d - p.b * p.c) + '/(' + v + ')^2';
      fallen = [{ t: (p.b * p.c - p.a * p.d) + '/(' + v + ')^2', tipp: 'Im Zähler steht <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ – nicht umgekehrt.' },
        { t: (p.a * p.d - p.b * p.c) + '/(' + v + ')', tipp: 'Im Nenner steht <i>v</i>², also (' + H(v) + ')².' }];
      if (p.c !== 0) fallen.push({ t: p.a + '/' + p.c, tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' });
    } else {   // a x² / (x + d)
      u = kz(p.a, 'x^2'); v = lin(1, p.d); du = kz(2 * p.a, 'x'); dv = '1';
      f = u + '/(' + v + ')'; s = '(' + S([[p.a, 'x^2'], [2 * p.a * p.d, 'x']]) + ')/(' + v + ')^2';
      fallen = [{ t: du, tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' },
        { t: '(' + S([[-p.a, 'x^2'], [-2 * p.a * p.d, 'x']]) + ')/(' + v + ')^2', tipp: 'Im Zähler steht <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ – nicht umgekehrt.' }];
    }
    return fAufg({ frage: 'Bestimmen Sie die Ableitung mit der Quotientenregel (Ergebnis vereinfacht oder unvereinfacht).', term: FX + ' = ' + H(f), soll: s, fallen: fallen,
      tipp: QR + ' mit <i>u</i> = ' + H(u) + ' und <i>v</i> = ' + H(v) + '.',
      weg: ['<i>u</i> = ' + H(u) + ', <i>u</i>′ = ' + H(du) + ', <i>v</i> = ' + H(v) + ', <i>v</i>′ = ' + H(dv),
        FS + ' = ' + GW.frac(H(du) + ' · ' + H(par(v)) + ' ' + M + ' ' + H(pm(u)) + ' · ' + H(pm(dv)), H('(' + v + ')^2')) + ' = ' + H(s)],
      sig: 'ra|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'ra', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['u′/v′ statt Quotientenregel', 'Reihenfolge im Zähler vertauscht', 'Nenner nicht quadriert'],
    nr: 232, titel: 'Quotientenregel', jg: 12, lb: '4.1', thema: 'Gebrochen-rationale Funktionen', make: ra,
    gen: function (r) {
      if (r.chance(0.6)) { for (;;) { var p = { v: 'lin', a: r.intNZ(-4, 4), b: r.int(-5, 5), c: r.pick([1, 1, 2, -1]), d: r.intNZ(-5, 5) }; if (p.a * p.d - p.b * p.c !== 0 && ggT4(p) === 1) return ra(p); } }
      return ra({ v: 'quad', a: r.pick([1, 1, 2, -1, 3]), d: r.intNZ(-4, 4) });
    } });
  GW.mehr.ra = GTR;

  /* ===== rb – Extremstellen gebrochen-rationaler Funktionen =====  p = { v: 'hyp'|'quot', k | d } */
  function rb(p) {
    var f, s, hoch, tief, weg;
    if (p.v === 'hyp') { f = 'x+' + (p.k * p.k) + '/x'; s = '1-' + (p.k * p.k) + '/x^2'; hoch = -p.k; tief = p.k;
      weg = [FS + ' = ' + H(s) + ' = 0 ⇔ ' + X + '² = ' + (p.k * p.k) + ' ⇔ ' + X + ' = ±' + p.k, '<i>f</i> ′ wechselt bei ' + X + ' = ' + M + p.k + ' von + nach ' + M + ' (Hochstelle), bei ' + X + ' = ' + p.k + ' von ' + M + ' nach + (Tiefstelle).'];
    } else { var d = p.d; f = 'x^2/(' + lin(1, -d) + ')'; s = '(' + S([[1, 'x^2'], [-2 * d, 'x']]) + ')/(' + lin(1, -d) + ')^2';
      hoch = d > 0 ? 0 : 2 * d; tief = d > 0 ? 2 * d : 0;
      weg = [FS + ' = ' + H(s) + ' (Quotientenregel)', 'Zähler = 0: ' + X + '(' + H(lin(1, -2 * d)) + ') = 0 ⇔ ' + X + ' = 0 oder ' + X + ' = ' + z(2 * d), 'Vorzeichenwechsel des Zählers (Nenner > 0): Hochstelle ' + X + ' = ' + z(hoch) + ', Tiefstelle ' + X + ' = ' + z(tief) + '.'];
    }
    var felder = [{ id: 'h', art: 'zahl', vor: 'Hochstelle ' + X + ' =' }, { id: 't', art: 'zahl', vor: 'Tiefstelle ' + X + ' =' }];
    var tipp = FS + ' = 0 setzen (bei einem Bruch: Zähler = 0) und das Vorzeichen von ' + FS + ' links und rechts prüfen.';
    return {
      frage: 'Bestimmen Sie die Hoch- und die Tiefstelle von <i>f</i>.', term: FX + ' = ' + H(f), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var rh = GW.pruefZahl(w.h, Q(hoch)), rt = GW.pruefZahl(w.t, Q(tief));
        if (rh.ungueltig) return rh; if (rt.ungueltig) return rt;
        if (rh.ok && rt.ok) return { ok: true };
        if (rh.z.q.eq(Q(tief)) && rt.z.q.eq(Q(hoch))) return { ok: false, falsch: ['h', 't'], tipp: 'Die Stellen stimmen, aber Hoch- und Tiefstelle sind vertauscht: Vorzeichenwechsel von ' + FS + ' prüfen.' };
        return { ok: false, falsch: [rh.ok ? null : 'h', rt.ok ? null : 't'].filter(Boolean), tipp: tipp };
      },
      loesung: 'Hochstelle ' + X + ' = ' + z(hoch) + ', Tiefstelle ' + X + ' = ' + z(tief), weg: weg,
      muster: { h: String(hoch), t: String(tief) }, sig: 'rb|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'rb', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Hoch- und Tiefstelle vertauscht', 'Nennernullstelle als Extremstelle', 'Nur eine Lösung von x² = a'],
    nr: 233, titel: 'Extremstellen gebrochen-rationaler Funktionen', jg: 12, lb: '4.1', thema: 'Gebrochen-rationale Funktionen', make: rb,
    gen: function (r) { return r.chance(0.5) ? rb({ v: 'hyp', k: r.int(1, 5) }) : rb({ v: 'quot', d: r.intNZ(-4, 4) }); } });
  GW.mehr.rb = GTR;

  /* ===== rc – Quotient mit eˣ oder sin =====  p = { v: 'ex'|'exc'|'sin'|'xe', b, c } */
  function rc(p) {
    var f, s, fallen, weg;
    if (p.v === 'ex') { var e = p.b === 1 ? 'e^x' : 'e^(' + kz(p.b, 'x') + ')'; f = e + '/x'; s = '(' + lin(p.b, -1) + ')' + e + '/x^2';
      fallen = [{ t: kz(p.b, e), tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' }, { t: '(' + lin(-p.b, 1) + ')' + e + '/x^2', tipp: 'Im Zähler steht <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ – nicht umgekehrt.' }];
      weg = ['<i>u</i> = ' + H(e) + ', <i>u</i>′ = ' + H(kz(p.b, e)) + ', <i>v</i> = ' + X + ', <i>v</i>′ = 1', FS + ' = ' + GW.frac(H(kz(p.b, e)) + ' · ' + X + ' ' + M + ' ' + H(e) + ' · 1', X + '<sup>2</sup>') + ' = ' + H(s)];
    } else if (p.v === 'exc') { f = 'e^x/(' + lin(1, p.c) + ')'; s = '(' + lin(1, p.c - 1) + ')e^x/(' + lin(1, p.c) + ')^2';
      fallen = [{ t: 'e^x', tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' }, { t: 'e^x/(' + lin(1, p.c) + ')^2', tipp: 'Im Zähler fehlt etwas: <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ = <i>e</i><sup><i>x</i></sup>(' + H(lin(1, p.c)) + ') ' + M + ' <i>e</i><sup><i>x</i></sup>.' }];
      weg = ['<i>u</i> = <i>e</i><sup><i>x</i></sup> = <i>u</i>′, <i>v</i> = ' + H(lin(1, p.c)) + ', <i>v</i>′ = 1', FS + ' = ' + GW.frac('<i>e</i><sup><i>x</i></sup> · ' + H(par(lin(1, p.c))) + ' ' + M + ' <i>e</i><sup><i>x</i></sup>', H('(' + lin(1, p.c) + ')^2')) + ' = ' + H(s)];
    } else if (p.v === 'sin') { f = 'sin(x)/x'; s = '(xcos(x)-sin(x))/x^2';
      fallen = [{ t: 'cos(x)', tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' }, { t: '(sin(x)-xcos(x))/x^2', tipp: 'Im Zähler steht <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ – nicht umgekehrt.' }];
      weg = ['<i>u</i> = sin ' + X + ', <i>u</i>′ = cos ' + X + ', <i>v</i> = ' + X + ', <i>v</i>′ = 1', FS + ' = ' + H(s)];
    } else { f = 'x/e^x'; s = '(1-x)/e^x';
      fallen = [{ t: '1/e^x', tipp: '(<i>u</i>/<i>v</i>)′ ist nicht <i>u</i>′/<i>v</i>′. ' + QR + '.' }, { t: '(x-1)/e^x', tipp: 'Im Zähler steht <i>u</i>′ · <i>v</i> ' + M + ' <i>u</i> · <i>v</i>′ – nicht umgekehrt.' }];
      weg = ['<i>u</i> = ' + X + ', <i>u</i>′ = 1, <i>v</i> = <i>e</i><sup><i>x</i></sup> = <i>v</i>′', FS + ' = ' + GW.frac('1 · <i>e</i><sup><i>x</i></sup> ' + M + ' ' + X + ' · <i>e</i><sup><i>x</i></sup>', '(<i>e</i><sup><i>x</i></sup>)<sup>2</sup>') + ' = ' + H(s)];
    }
    return fAufg({ frage: 'Bestimmen Sie die Ableitung.', term: FX + ' = ' + H(f), soll: s, fallen: fallen, tipp: QR + '.', weg: weg, sig: 'rc|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'rc', op: 'ableiten', afb: 'II', k: ['K5'], fehler: ['u′/v′ statt Quotientenregel', 'Reihenfolge im Zähler vertauscht', 'Innere Ableitung von e^(bx) vergessen'],
    nr: 234, titel: 'Quotientenregel mit e-Funktion und Sinus', jg: 12, lb: '4.1', thema: 'Gebrochen-rationale Funktionen', make: rc,
    gen: function (r) { var v = r.pick(['ex', 'ex', 'exc', 'sin', 'xe']); return rc({ v: v, b: v === 'ex' ? r.pick([1, 2, 3, -1]) : 0, c: v === 'exc' ? r.intNZ(-3, 3) : 0 }); } });

  /* ===== rd – Fehler finden: Quotientenregel =====  p = { a, b, c, d, v: 'quot'|'tausch'|'quad' } */
  var ARTEN_R = [{ w: 'quot', h: '(<i>u</i>/<i>v</i>)′ = <i>u</i>′/<i>v</i>′ gerechnet' }, { w: 'tausch', h: 'Reihenfolge im Zähler vertauscht' }, { w: 'quad', h: 'Nenner nicht quadriert' }, { w: 'kette', h: 'Innere Ableitung vergessen' }];
  function rdZ(p, err) {
    var u = lin(p.a, p.b), v = lin(p.c, p.d), z_ = p.a * p.d - p.b * p.c;
    var s1 = '<i>u</i> = ' + H(u) + ', <i>v</i> = ' + H(v), s2 = '<i>u</i>′ = ' + z(p.a) + ', <i>v</i>′ = ' + z(p.c), zk = function (n) { return n < 0 ? '(' + z(n) + ')' : z(n); };
    if (err === 'quot') return [s1, s2, FS + ' = ' + GW.frac(z(p.a), z(p.c)), FS + ' = ' + z(Q(p.a, p.c))];
    var zae = err === 'tausch' ? H(par(u)) + ' · ' + zk(p.c) + ' ' + M + ' ' + zk(p.a) + ' · ' + H(par(v)) : z(p.a) + ' · ' + H(par(v)) + ' ' + M + ' ' + H(par(u)) + ' · ' + zk(p.c);
    var nen = err === 'quad' ? H(v) : H('(' + v + ')^2');
    return [s1, s2, FS + ' = ' + GW.frac(zae, nen), FS + ' = ' + H((err === 'tausch' ? -z_ : z_) + '/' + (err === 'quad' ? '(' + v + ')' : '(' + v + ')^2'))];
  }
  function rd(p) {
    return GW.fehlerAufgabe({ term: 'Ableitung von ' + FX + ' = ' + H('(' + lin(p.a, p.b) + ')/(' + lin(p.c, p.d) + ')'), schritte: rdZ(p, p.v), k: 3, art: p.v, arten: ARTEN_R, richtig: rdZ(p, ''), sig: 'rd|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'rd', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['u′/v′', 'Zähler vertauscht', 'v statt v²'],
    nr: 235, titel: 'Fehler finden: Quotientenregel', jg: 12, lb: '4.1', thema: 'Gebrochen-rationale Funktionen', make: rd,
    gen: function (r) { for (;;) { var p = { a: r.intNZ(-4, 4), b: r.intNZ(-5, 5), c: r.pick([1, 2, 3]), d: r.intNZ(-5, 5), v: r.pick(['quot', 'tausch', 'quad']) }; if (p.a * p.d - p.b * p.c !== 0 && p.a !== p.c && ggT4(p) === 1) return rd(p); } } });

  /* ===== rg – Entscheiden und begründen (LB 4.1) ===== */
  function rg(p) {
    var o = { sig: 'rg|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'terr') {
      o.aussage = 'Ist <i>f</i> ′(<i>x</i><sub>0</sub>) = 0, so hat <i>f</i> an der Stelle <i>x</i><sub>0</sub> eine Extremstelle.'; o.wahr = false;
      o.R = 'Gegenbeispiel <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup>: <i>f</i> ′(0) = 0, aber <i>f</i> ′ wechselt bei 0 das Vorzeichen nicht (Terrassenpunkt).';
      o.G = 'Wo die Tangente waagrecht ist, hat der Graph immer einen Hoch- oder Tiefpunkt.';
      o.S = 'An einer Extremstelle einer differenzierbaren Funktion ist <i>f</i> ′(<i>x</i><sub>0</sub>) = 0.';
      o.warumS = 'Das stimmt, ist aber die Umkehrung: Die Bedingung ist notwendig, nicht hinreichend.';
    } else if (p.t === 'nenner') {
      o.aussage = 'Der Graph von <i>f</i>(<i>x</i>) = ' + H(kz(p.a, 'x') + '/(x^2+' + p.b + ')') + ' hat eine senkrechte Asymptote (Polstelle).'; o.wahr = false;
      o.R = 'Der Nenner ' + H('x^2+' + p.b) + ' ist für alle <i>x</i> mindestens ' + p.b + ', also nie 0: <i>f</i> ist auf ganz ℝ definiert und hat keine Polstelle.';
      o.G = 'Jede gebrochen-rationale Funktion hat mindestens eine Polstelle.';
      o.S = 'Für <i>x</i> → ±∞ strebt <i>f</i>(<i>x</i>) gegen 0.';
      o.warumS = 'Das stimmt (Zählergrad kleiner als Nennergrad), sagt aber nichts über Polstellen.';
    } else if (p.t === 'asym') {
      o.aussage = 'Der Graph von <i>f</i>(<i>x</i>) = ' + H('(' + lin(p.a, 1) + ')/(x-' + p.b + ')') + ' hat die waagrechte Asymptote <i>y</i> = ' + p.a + '.'; o.wahr = true;
      o.R = 'Zähler und Nenner haben denselben Grad 1; für <i>x</i> → ±∞ strebt der Quotient gegen das Verhältnis der Leitkoeffizienten ' + p.a + ' : 1 = ' + p.a + '.';
      o.G = 'Die waagrechte Asymptote ist <i>y</i> = 0, weil der Nenner für große <i>x</i> sehr groß wird.';
      o.S = 'Der Nenner wird bei <i>x</i> = ' + p.b + ' null.';
      o.warumS = 'Das stimmt, gibt aber die senkrechte Asymptote an, nicht die waagrechte.';
    } else {
      o.aussage = 'Wechselt <i>f</i> ′ an der Stelle <i>x</i><sub>0</sub> das Vorzeichen von + nach ' + M + ', so hat <i>f</i> dort einen Hochpunkt.'; o.wahr = true;
      o.R = 'Links von <i>x</i><sub>0</sub> steigt <i>f</i>, rechts davon fällt <i>f</i>: <i>f</i>(<i>x</i><sub>0</sub>) ist ein lokales Maximum.';
      o.G = 'Bei einem Vorzeichenwechsel von + nach ' + M + ' hat <i>f</i> einen Tiefpunkt, weil <i>f</i> ′ fällt.';
      o.S = 'An der Stelle <i>x</i><sub>0</sub> gilt <i>f</i> ′(<i>x</i><sub>0</sub>) = 0.';
      o.warumS = 'Das stimmt, reicht aber allein nicht für einen Hochpunkt.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'rg', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['f′(x₀) = 0 als hinreichend angesehen', 'Polstelle ohne Nennernullstelle angenommen', 'Waagrechte und senkrechte Asymptote verwechselt'],
    nr: 236, titel: 'Entscheiden und begründen: Funktionsuntersuchung', jg: 12, lb: '4.1', thema: 'Gebrochen-rationale Funktionen', make: rg,
    gen: function (r) { var t = r.pick(['terr', 'terr', 'nenner', 'asym', 'vzw']); return rg({ t: t, a: r.int(2, 4), b: r.int(1, 5), mix: r.int(0, 1e9) }); } });

  /* ======================= LB 4.2: Wurzelfunktion, Umkehrfunktion ======================= */

  /* ===== wa – Umkehrfunktion bestimmen =====  p = { v: 'lin'|'quad'|'wurz'|'versch', a, b } */
  var XS0 = [0.17, 0.39, 0.77, 1.21, 1.63, 2.08, 2.57, 3.11, 3.62, 4.43];   // Prüfstellen ≥ 0 (Definitionsbereich der Umkehrfunktion)
  function wa(p) {
    var f, s, fallen, weg, zus = '';
    if (p.v === 'lin') { f = lin(p.a, p.b); s = '(' + lin(1, -p.b) + ')/' + par(String(p.a));
      fallen = [{ t: '1/(' + f + ')', tipp: 'Die Umkehrfunktion ist nicht der Kehrwert. Nach <i>x</i> auflösen und <i>x</i>, <i>y</i> tauschen.' }, { t: '(' + lin(1, p.b) + ')/' + par(String(p.a)), tipp: 'Beim Auflösen nach <i>x</i> wird ' + p.b + ' abgezogen (bzw. addiert) – Vorzeichen prüfen.' }];
      weg = ['<i>y</i> = ' + H(f) + ' ⇔ <i>x</i> = ' + H(s.replace(/x/g, 'y').replace('y', 'y')), FI + ' = ' + H(s)];
    } else if (p.v === 'quad') { f = 'x^2' + (p.b < 0 ? '' : '+') + p.b; s = 'sqrt(' + lin(1, -p.b) + ')'; zus = ', ' + X + ' ≥ 0';
      fallen = [{ t: 'sqrt(x)' + (p.b < 0 ? '+' + (-p.b) : '-' + p.b), tipp: 'Erst ' + p.b + ' auf die andere Seite bringen, dann die Wurzel ziehen: √(<i>x</i> ' + (p.b < 0 ? '+ ' + (-p.b) : M + ' ' + p.b) + ').' }, { t: '1/(' + f + ')', tipp: 'Die Umkehrfunktion ist nicht der Kehrwert.' }];
      weg = ['<i>y</i> = ' + H(f) + ' ⇔ ' + X + '² = ' + H(lin(1, -p.b).replace('x', 'y')) + ' ⇔ ' + X + ' = ' + H('sqrt(' + lin(1, -p.b).replace('x', 'y') + ')') + ' (da ' + X + ' ≥ 0)', FI + ' = ' + H(s)];
    } else if (p.v === 'wurz') { f = 'sqrt(' + lin(1, -p.b) + ')'; s = 'x^2' + (p.b < 0 ? '' : '+') + p.b; zus = '';
      fallen = [{ t: 'x^2', tipp: 'Nach dem Quadrieren noch ' + (p.b < 0 ? M + ' ' + (-p.b) : '+ ' + p.b) + ' berücksichtigen.' }, { t: 'x^2' + (p.b < 0 ? '+' + (-p.b) : '-' + p.b), tipp: 'Aus <i>y</i>² = <i>x</i> ' + (p.b < 0 ? '+ ' + (-p.b) : M + ' ' + p.b) + ' folgt <i>x</i> = <i>y</i>² ' + (p.b < 0 ? M + ' ' + (-p.b) : '+ ' + p.b) + '.' }];
      weg = ['<i>y</i> = ' + H(f) + ' ⇔ <i>y</i>² = ' + H(lin(1, -p.b)) + ' ⇔ ' + X + ' = ' + H('y^2' + (p.b < 0 ? '' : '+') + p.b), FI + ' = ' + H(s) + ' für ' + X + ' ≥ 0 (Wertemenge von <i>f</i>)'];
    } else { f = '(' + lin(1, -p.b) + ')^2'; s = 'sqrt(x)+' + p.b; zus = ', ' + X + ' ≥ ' + p.b;
      fallen = [{ t: 'sqrt(x)-' + p.b, tipp: 'Aus √<i>y</i> = <i>x</i> ' + M + ' ' + p.b + ' folgt <i>x</i> = √<i>y</i> + ' + p.b + '.' }, { t: 'sqrt(' + lin(1, p.b) + ')', tipp: 'Erst die Wurzel ziehen, dann ' + p.b + ' addieren.' }];
      weg = ['<i>y</i> = ' + H(f) + ' ⇔ √<i>y</i> = ' + H(lin(1, -p.b)) + ' (da ' + X + ' ≥ ' + p.b + ') ⇔ ' + X + ' = √<i>y</i> + ' + p.b, FI + ' = ' + H(s)];
    }
    return fAufg({ frage: 'Bestimmen Sie den Term der Umkehrfunktion.', term: FX + ' = ' + H(f) + zus, vor: FI + ' =', soll: s, fallen: fallen, stellen: p.v === 'quad' ? XS0.map(function (t) { return t + Math.max(p.b, 0); }) : p.v === 'versch' || p.v === 'wurz' ? XS0 : null,
      tipp: '<i>y</i> = ' + FX + ' nach ' + X + ' auflösen, dann ' + X + ' und <i>y</i> vertauschen.', weg: weg, sig: 'wa|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'wa', op: 'bestimmen', afb: 'I', k: ['K5'], fehler: ['Kehrwert statt Umkehrfunktion', 'Vorzeichen beim Auflösen', 'Wurzel und Verschiebung in falscher Reihenfolge'],
    nr: 237, titel: 'Umkehrfunktion bestimmen', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wa,
    gen: function (r) { var v = r.pick(['lin', 'lin', 'quad', 'wurz', 'versch']); return wa({ v: v, a: v === 'lin' ? r.pick([2, 3, 4, 5, -2, -3]) : 1, b: v === 'versch' ? r.int(1, 4) : r.intNZ(-5, 5) }); } });

  /* ===== wb – Ableiten mit rationalen Exponenten =====  p = { v: 'wurz'|'kehr'|'pot'|'dritt', a, z, n } */
  function wb(p) {
    var f, s, fallen, weg;
    if (p.v === 'wurz') { f = kz(p.a, 'sqrt(x)'); s = dw(p.a, 'x');
      fallen = [{ t: '(' + kz(p.a, 'sqrt(x)') + ')/2', tipp: '(√<i>x</i>)′ = ' + GW.frac(1, '2√<i>x</i>') + ', nicht √<i>x</i>/2: Mit <i>x</i><sup>1/2</sup> wird der Exponent um 1 kleiner.' }];
      weg = [FX + ' = ' + H(kz(p.a, 'x^(1/2)')), FS + ' = ' + H(kz(Q(p.a, 2), 'x^(-1/2)')) + ' = ' + H(s)];
    } else if (p.v === 'kehr') { f = p.a + '/sqrt(x)'; var qk = Q(-p.a, 2); s = qk.d === 1 ? qk.n + '/(xsqrt(x))' : qk.n + '/(2xsqrt(x))';
      fallen = [{ t: p.a + '/(2sqrt(x))', tipp: 'Bei ' + GW.frac(1, '√<i>x</i>') + ' = <i>x</i><sup>' + M + '1/2</sup> ist der Exponent negativ: Faktor ' + M + '½, neuer Exponent ' + M + '3/2.' }];
      weg = [FX + ' = ' + H(kz(p.a, 'x^(-1/2)')), FS + ' = ' + H(kz(Q(-p.a, 2), 'x^(-3/2)')) + ' = ' + H(s)];
    } else if (p.v === 'pot') { var e = Q(p.z, p.n), e1 = e.sub(Q(1)); f = kz(p.a, 'x^(' + e + ')'); s = kz(e.mul(Q(p.a)), 'x^(' + e1 + ')');
      fallen = [{ t: kz(e.mul(Q(p.a)), 'x^(' + e + ')'), tipp: 'Potenzregel: Der Exponent wird beim Ableiten um 1 kleiner.' }];
      weg = [FS + ' = ' + H(kz(p.a, '')) + ' · ' + z(e) + ' · ' + X + '<sup>' + z(e) + ' ' + M + ' 1</sup> = ' + H(s)];
    } else { f = 'x^(1/3)'; s = '1/3x^(-2/3)';
      fallen = [{ t: '1/3x^(1/3)', tipp: 'Potenzregel: Der Exponent wird um 1 kleiner: 1/3 ' + M + ' 1 = ' + M + '2/3.' }];
      weg = ['∛' + X + ' = ' + X + '<sup>1/3</sup>', FS + ' = ' + H(s)];
    }
    return fAufg({ frage: 'Bestimmen Sie die Ableitung (z. B. mit Potenzen mit rationalen Exponenten).', term: FX + ' = ' + H(f) + (p.v === 'dritt' ? ' = ∛' + X : ''), soll: s, fallen: fallen,
      tipp: 'Wurzeln als Potenzen schreiben: √<i>x</i> = <i>x</i><sup>1/2</sup>. Dann (<i>x</i><sup><i>r</i></sup>)′ = <i>r</i> · <i>x</i><sup><i>r</i> ' + M + ' 1</sup>.', weg: weg, sig: 'wb|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'wb', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['(√x)′ = √x/2', 'Exponent nicht um 1 verkleinert', 'Vorzeichen bei negativem Exponenten'],
    nr: 238, titel: 'Ableiten mit rationalen Exponenten', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wb,
    gen: function (r) {
      var v = r.pick(['wurz', 'wurz', 'kehr', 'pot', 'pot', 'dritt']);
      if (v === 'pot') { var e = r.pick([[3, 2], [5, 2], [2, 3], [4, 3], [3, 4], [5, 3]]); return wb({ v: v, a: r.pick([1, 2, 3, 4, 6]), z: e[0], n: e[1] }); }
      return wb({ v: v, a: r.pick([1, 2, 3, 4, 6, -2]) });
    } });

  /* ===== wc – Kettenregel mit Wurzel =====  p = { v: 'quad'|'lin', a, b, c } */
  function wc(p) {
    var u, du, f, s, fallen;
    if (p.v === 'quad') { u = S([[p.a, 'x^2'], [p.b, '']]); du = kz(2 * p.a, 'x'); f = 'sqrt(' + u + ')'; s = kz(p.a, 'x') + '/sqrt(' + u + ')'; }
    else { u = lin(-p.a, p.b); du = String(-p.a); f = kz(p.c, 'sqrt(' + u + ')'); var qs = Q(-p.a * p.c, 2); s = qs.d === 1 ? qs.n + '/sqrt(' + u + ')' : qs.n + '/(2sqrt(' + u + '))'; }
    fallen = [{ t: (p.v === 'quad' ? '1' : String(p.c)) + '/(2sqrt(' + u + '))', tipp: 'Die innere Ableitung fehlt: mit (' + H(u) + ')′ = ' + H(du) + ' multiplizieren.' }];
    return fAufg({ frage: 'Bestimmen Sie die Ableitung mit der Kettenregel.', term: FX + ' = ' + H(f), soll: s, fallen: fallen,
      tipp: '(√<i>u</i>)′ = ' + GW.frac('<i>u</i>′', '2√<i>u</i>') + ' mit <i>u</i>(<i>x</i>) = ' + H(u) + '.',
      weg: ['<i>u</i> = ' + H(u) + ', <i>u</i>′ = ' + H(du), FS + ' = ' + (p.v === 'quad' ? '' : H(kz(p.c, '')) + ' · ') + GW.frac(H(du), '2' + H('sqrt(' + u + ')')) + ' = ' + H(s)],
      sig: 'wc|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'wc', op: 'ableiten', afb: 'II', k: ['K5'], fehler: ['Innere Ableitung vergessen', 'Faktor ½ vergessen', 'Wurzel im Nenner vergessen'],
    nr: 239, titel: 'Kettenregel mit Wurzel', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wc,
    gen: function (r) { return r.chance(0.5) ? wc({ v: 'quad', a: r.pick([1, 2, 3, 4]), b: r.int(1, 9) }) : wc({ v: 'lin', a: r.pick([1, 2, 3, 4]), b: r.int(1, 9), c: r.pick([1, 2, 3, 4]) }); } });
  GW.mehr.wc = GTR;

  /* ===== wd – Umkehrbar? Intervall strenger Monotonie =====  p = { v: 'quad'|'kub'|'sin', a, b, j (richtige Option), mix } */
  function wdOpt(p) {
    if (p.v === 'quad') { var a = p.a; return [['[' + mm(a) + '; +∞[', [a, a + 50]], [']−∞; ' + mm(a) + ']', [a - 50, a]], ['[' + mm(a - 1) + '; +∞[', [a - 1, a + 50]], ['[' + mm(a - 2) + '; ' + mm(a + 2) + ']', [a - 2, a + 2]], [']−∞; ' + mm(a + 1) + ']', [a - 50, a + 1]]]; }
    if (p.v === 'kub') return [['[1; +∞[', [1, 50]], ['[−1; 1]', [-1, 1]], [']−∞; −1]', [-50, -1]], ['[0; +∞[', [0, 50]], ['[−2; 2]', [-2, 2]], [']−∞; 0]', [-50, 0]]];
    return [['[−π/2; π/2]', [-Math.PI / 2, Math.PI / 2]], ['[π/2; 3π/2]', [Math.PI / 2, 1.5 * Math.PI]], ['[0; π]', [0, Math.PI]], ['[−π; 0]', [-Math.PI, 0]], ['[0; 2π]', [0, 2 * Math.PI]]];
  }
  function wdF(p) { return p.v === 'quad' ? '(' + lin(1, -p.a) + ')^2' + (p.b ? (p.b > 0 ? '+' : '') + p.b : '') : p.v === 'kub' ? 'x^3-3x' : 'sin(x)'; }
  function streng(f, iv) { var a = iv[0], b = iv[1], n = 400, alt = f(a), r = 0; for (var i = 1; i <= n; i++) { var y = f(a + (b - a) * i / n), d = y - alt; if (Math.abs(d) < 1e-12) return false; var s = d > 0 ? 1 : -1; if (r && s !== r) return false; r = s; alt = y; } return true; }
  function wd(p) {
    var f = wdF(p), ff = fn(f), alle = wdOpt(p), rr = GW.rng(p.mix);
    var gut = alle.filter(function (o) { return streng(ff, o[1]); }), schlecht = alle.filter(function (o) { return !streng(ff, o[1]); });
    var opts = rr.shuffle([gut[p.j % gut.length]].concat(rr.shuffle(schlecht).slice(0, 3)));
    var richtig = GW.buchst(opts.indexOf(gut[p.j % gut.length]));
    var felder = [GW.wahl('a', 'Intervall:', opts.map(function (o, i) { return { w: GW.buchst(i), h: o[0] }; }))];
    var tipp = 'Umkehrbar ist <i>f</i> auf einem Intervall, auf dem <i>f</i> streng monoton ist: Es darf dort keine Extremstelle von <i>f</i> im Inneren liegen.';
    var ext = p.v === 'quad' ? 'Scheitel bei ' + X + ' = ' + mm(p.a) : p.v === 'kub' ? FS + ' = 3' + X + '² ' + M + ' 3 = 0 bei ' + X + ' = ±1' : 'Extremstellen von sin bei ±π/2, 3π/2, …';
    return {
      frage: 'Auf welchem Intervall ist <i>f</i> umkehrbar? Wählen Sie aus.', term: FX + ' = ' + H(f), felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function () { return tipp + ' (' + ext + '.)'; }); },
      loesung: gut[p.j % gut.length][0], weg: [ext + '.', 'Auf ' + gut[p.j % gut.length][0] + ' ist <i>f</i> streng monoton, also umkehrbar. Die anderen Intervalle enthalten eine Extremstelle im Inneren.'],
      muster: { a: richtig }, sig: 'wd|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'wd', op: 'entscheiden', afb: 'II', k: ['K1', 'K4'], fehler: ['Intervall über eine Extremstelle hinweg', 'Umkehrbarkeit mit Stetigkeit verwechselt', 'Nur die Randpunkte betrachtet'],
    nr: 240, titel: 'Umkehrbar auf welchem Intervall?', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wd,
    gen: function (r) { var v = r.pick(['quad', 'quad', 'kub', 'sin']); return wd({ v: v, a: v === 'quad' ? r.intNZ(-3, 3) : 0, b: v === 'quad' ? r.int(-3, 3) : 0, j: r.int(0, 2), mix: r.int(0, 1e9) }); } });

  /* ===== wy – Graph der Umkehrfunktion zuordnen =====  p = { j, mix } */
  var WY = [
    ['2x+1', function (x) { return 2 * x + 1; }, function (x) { return (x - 1) / 2; }],
    ['e^x', Math.exp, function (x) { return x > 0 ? Math.log(x) : NaN; }],
    ['sqrt(x)', function (x) { return x >= 0 ? Math.sqrt(x) : NaN; }, function (x) { return x >= 0 ? x * x : NaN; }],
    ['x^3+1', function (x) { return x * x * x + 1; }, function (x) { return Math.cbrt(x - 1); }],
    ['x/2-2', function (x) { return x / 2 - 2; }, function (x) { return 2 * x + 4; }],
    ['sqrt(x+2)', function (x) { return x >= -2 ? Math.sqrt(x + 2) : NaN; }, function (x) { return x >= 0 ? x * x - 2 : NaN; }],
    ['e^x-1', function (x) { return Math.exp(x) - 1; }, function (x) { return x > -1 ? Math.log(x + 1) : NaN; }]
  ];
  var KS_W = [-4, 4, -4, 4];
  function wy(p) {
    var w = WY[p.j], f = w[1];
    var karten = [w[2], function (x) { return -f(x); }, function (x) { return f(-x); }, function (x) { var y = f(x); return Math.abs(y) < 0.05 ? NaN : 1 / y; }];
    return grafWahl({ haupt: 'Graph von <i>f</i>', f: f, karten: karten, ks: KS_W, mix: p.mix,
      frage: 'Gezeichnet ist der Graph von ' + FX + ' = ' + H(w[0]) + '. Wählen Sie den Graphen der Umkehrfunktion <i>f</i><sup> −1</sup> aus.',
      tipp: 'Der Graph der Umkehrfunktion entsteht durch Spiegelung an der Winkelhalbierenden <i>y</i> = <i>x</i>: Aus dem Punkt (<i>a</i> | <i>b</i>) wird (<i>b</i> | <i>a</i>).',
      weg: ['Spiegelung an <i>y</i> = <i>x</i>: (<i>a</i> | <i>b</i>) wird zu (<i>b</i> | <i>a</i>).', 'Die anderen: an einer Achse gespiegelt oder 1/<i>f</i>.'],
      sig: 'wy|' + p.j + '|' + p.mix % 24, daten: p });
  }
  GW.typ({ id: 'wy', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['An der x- oder y-Achse statt an y = x gespiegelt', 'Kehrwert 1/f statt Umkehrfunktion', 'Definitions- und Wertemenge nicht getauscht'],
    nr: 241, titel: 'Graph der Umkehrfunktion', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wy,
    gen: function (r) { return wy({ j: r.int(0, WY.length - 1), mix: r.int(0, 1e9) }); } });

  /* ===== wg – Fehler finden: Wurzel und Umkehrfunktion =====  p = { v: 'halb'|'innen'|'kehr'|'expo', a, b } */
  var ARTEN_W = [{ w: 'halb', h: '(√<i>x</i>)′ als √<i>x</i>/2 gerechnet' }, { w: 'innen', h: 'Innere Ableitung vergessen' }, { w: 'kehr', h: 'Umkehrfunktion mit dem Kehrwert 1/<i>f</i> verwechselt' }, { w: 'expo', h: 'Exponent beim Ableiten nicht verkleinert' }];
  function wgZ(p, err) {
    if (p.v === 'kehr') {
      var f = lin(p.a, p.b);
      return ['<i>y</i> = ' + H(f), err ? FI + ' = ' + H('1/(' + f + ')') : X + ' = ' + H('(' + lin(1, -p.b).replace('x', 'y') + ')/' + par(String(p.a))), err ? 'Probe: ' + FI + ' ist für ' + X + ' = ' + z(Q(-p.b, p.a)) + ' nicht definiert' : FI + ' = ' + H('(' + lin(1, -p.b) + ')/' + par(String(p.a)))];
    }
    if (p.v === 'innen') {
      var u = lin(p.a, p.b);
      return [FX + ' = ' + H('sqrt(' + u + ')') + ' = (' + H(u) + ')<sup>1/2</sup>', FS + ' = ' + GW.frac(1, 2) + '(' + H(u) + ')<sup>' + M + '1/2</sup>' + (err ? '' : ' · ' + p.a), FS + ' = ' + H(err ? '1/(2sqrt(' + u + '))' : dw(p.a, u))];
    }
    if (p.v === 'halb') {
      return [FX + ' = ' + H(kz(p.a, 'sqrt(x)')), err ? FS + ' = ' + H(kz(p.a, 'sqrt(x)') + '/2') : FS + ' = ' + H(kz(p.a, '')) + ' · ' + GW.frac(1, 2) + X + '<sup>' + M + '1/2</sup>', err ? 'Probe bei ' + X + ' = 4: ' + FS + ' = ' + p.a : FS + ' = ' + H(dw(p.a, 'x'))];
    }
    return [FX + ' = ' + H(kz(p.a, 'x^(3/2)')), err ? FS + ' = ' + H(kz(Q(3 * p.a, 2), 'x^(3/2)')) : FS + ' = ' + H(kz(Q(3 * p.a, 2), 'x^(1/2)')), err ? FS + ' = ' + H(kz(Q(3 * p.a, 2), 'xsqrt(x)')) : FS + ' = ' + H(kz(Q(3 * p.a, 2), 'sqrt(x)'))];
  }
  function wg(p) {
    var term = p.v === 'kehr' ? 'Umkehrfunktion von ' + FX + ' = ' + H(lin(p.a, p.b)) : p.v === 'innen' ? 'Ableitung von ' + FX + ' = ' + H('sqrt(' + lin(p.a, p.b) + ')') : 'Ableitung von ' + FX + ' = ' + H(kz(p.a, p.v === 'halb' ? 'sqrt(x)' : 'x^(3/2)'));
    return GW.fehlerAufgabe({ term: term, schritte: wgZ(p, true), k: 2, art: p.v, arten: ARTEN_W, richtig: wgZ(p, false), sig: 'wg|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'wg', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['(√x)′ = √x/2', 'Umkehrfunktion = 1/f', 'Innere Ableitung vergessen'],
    nr: 242, titel: 'Fehler finden: Wurzel und Umkehrfunktion', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wg,
    gen: function (r) { var v = r.pick(['halb', 'innen', 'kehr', 'expo']); return wg({ v: v, a: v === 'kehr' ? r.pick([2, 3, 4, -2]) : r.pick([2, 3, 4, 5]), b: r.intNZ(-5, 5) }); } });

  /* ===== wh – Umkehraufgabe: Funktion, die ihre eigene Umkehrfunktion ist =====  p = { b } – jede passende gilt */
  var PROBE = [-2.3, -1.6, -0.7, 0.45, 1.3, 2.2, 3.1, 4.7, 5.9];
  function wh(p) {
    var fs = S([[-1, 'x'], [p.b, '']]), felder = [FT(FX + ' =')];
    var tipp = 'Gesucht ist <i>f</i> mit <i>f</i>(<i>f</i>(<i>x</i>)) = <i>x</i>: Der Graph ist symmetrisch zur Geraden <i>y</i> = <i>x</i>. Zum Beispiel Geraden mit Steigung ' + M + '1 oder <i>f</i>(<i>x</i>) = <i>c</i>/<i>x</i> …';
    return {
      frage: 'Geben Sie eine Funktion <i>f</i> an, die mit ihrer eigenen Umkehrfunktion übereinstimmt und für die <i>f</i>(0) = ' + mm(p.b) + ' gilt.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
        var f0 = GW.fWert(r.ast, 0);
        if (!isFinite(f0) || Math.abs(f0 - p.b) > 1e-9) return { ok: false, tipp: 'Es muss <i>f</i>(0) = ' + p.b + ' gelten; Ihre Funktion hat <i>f</i>(0) = ' + (isFinite(f0) ? GW.zahl(Q(Math.round(f0 * 1000), 1000)) : 'keinen Wert') + '.' };
        var n = 0;
        for (var i = 0; i < PROBE.length; i++) { var y = GW.fWert(r.ast, PROBE[i]); if (!isFinite(y)) continue; var yy = GW.fWert(r.ast, y); if (!isFinite(yy) || Math.abs(yy - PROBE[i]) > 1e-7) return { ok: false, tipp: 'Probe: <i>f</i>(<i>f</i>(' + GW.zahl(Q(Math.round(PROBE[i] * 100), 100)) + ')) ist nicht ' + GW.zahl(Q(Math.round(PROBE[i] * 100), 100)) + '. ' + tipp }; n++; }
        return n >= 5 ? { ok: true } : { ok: false, tipp: tipp };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(fs) + ' (jede passende Funktion gilt)',
      weg: ['<i>f</i>(<i>x</i>) = ' + H(fs) + ': <i>f</i>(<i>f</i>(<i>x</i>)) = ' + M + '(' + H(fs) + ') ' + (p.b < 0 ? M + ' ' + (-p.b) : '+ ' + p.b) + ' = ' + X, 'Der Graph ist eine Gerade senkrecht zu <i>y</i> = <i>x</i>, also beim Spiegeln an <i>y</i> = <i>x</i> unverändert; <i>f</i>(0) = ' + mm(p.b) + '.'],
      muster: { a: fs }, stoer: { a: S([[1, 'x'], [p.b, '']]) }, sig: 'wh|' + p.b, daten: p
    };
  }
  GW.typ({ id: 'wh', op: 'angeben', afb: 'III', k: ['K2', 'K4'], fehler: ['Eine Verschiebung statt einer Spiegelung', 'Kehrwert statt Umkehrfunktion', 'Bedingung f(0) nicht erfüllt'],
    nr: 243, titel: 'Umkehraufgabe: selbstinverse Funktion', jg: 12, lb: '4.2', thema: 'Wurzelfunktion und Umkehrfunktion', make: wh,
    gen: function (r) { return wh({ b: r.intNZ(-6, 6) }); } });

  /* ======================= LB 4.3: Natürliche Logarithmusfunktion ======================= */

  /* ===== na – Logarithmus-Regeln =====  p = { v, a, b } */
  function naW(p) {
    switch (p.v) {
      case 'ek': return { t: 'ln(e^' + p.a + ')', h: 'ln(<i>e</i><sup>' + p.a + '</sup>)', w: Q(p.a), g: 'ln und <i>e</i><sup>…</sup> heben sich auf: ln(<i>e</i><sup><i>a</i></sup>) = <i>a</i>.' };
      case 'kehr': return { t: 'ln(1/e^' + p.a + ')', h: 'ln' + '(' + GW.frac(1, '<i>e</i><sup>' + p.a + '</sup>') + ')', w: Q(-p.a), g: GW.frac(1, '<i>e</i><sup>' + p.a + '</sup>') + ' = <i>e</i><sup>' + M + p.a + '</sup>, also ' + M + p.a + '.' };
      case 'eln': return { t: 'e^(ln(' + p.a + '))', h: '<i>e</i><sup>ln ' + p.a + '</sup>', w: Q(p.a), g: '<i>e</i><sup>ln <i>a</i></sup> = <i>a</i>.' };
      case 'wurz': return { t: 'ln(e^' + p.a + '*sqrt(e))', h: 'ln(<i>e</i><sup>' + p.a + '</sup> · √<i>e</i>)', w: Q(2 * p.a + 1, 2), g: 'ln(<i>e</i><sup>' + p.a + '</sup>) + ln(<i>e</i><sup>1/2</sup>) = ' + p.a + ' + ½.' };
      case 'zwei': return { t: 'e^(2ln(' + p.a + '))', h: '<i>e</i><sup>2 ln ' + p.a + '</sup>', w: Q(p.a * p.a), g: '2 ln ' + p.a + ' = ln ' + p.a + '², also <i>e</i><sup>ln ' + (p.a * p.a) + '</sup> = ' + (p.a * p.a) + '.' };
      default: return { t: 'ln(e^' + p.a + ')-ln(e^' + p.b + ')', h: 'ln(<i>e</i><sup>' + p.a + '</sup>) ' + M + ' ln(<i>e</i><sup>' + p.b + '</sup>)', w: Q(p.a - p.b), g: p.a + ' ' + M + ' ' + p.b + ' = ' + mm(p.a - p.b) + '.' };
    }
  }
  function na(p) {
    var w = naW(p), felder = [{ id: 'a', art: 'zahl', vor: '=' }];
    var tipp = 'Regeln: ln(<i>e</i><sup><i>a</i></sup>) = <i>a</i>, <i>e</i><sup>ln <i>a</i></sup> = <i>a</i>, ln(<i>a</i> · <i>b</i>) = ln <i>a</i> + ln <i>b</i>, ln(<i>a</i><sup><i>r</i></sup>) = <i>r</i> · ln <i>a</i>.';
    return {
      frage: 'Berechnen Sie ohne Taschenrechner.', term: w.h, felder: felder, tipp: tipp,
      pruefe: function (x) { var r = GW.pruefZahl(x.a, w.w); if (r.ok || r.ungueltig) return r; if (r.z.q.eq(w.w.neg()) && !w.w.isZero()) return { ok: false, tipp: 'Vorzeichen prüfen. ' + w.g }; return { ok: false, tipp: tipp }; },
      loesung: w.h + ' = ' + z(w.w), weg: [w.g], muster: { a: GW.qText(w.w).replace(M, '-') }, sig: 'na|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'na', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['ln(1/e^a) = 1/a', 'ln(√e) = √1', 'Vorzeichen bei negativem Exponenten'],
    nr: 244, titel: 'Logarithmus-Regeln', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: na,
    gen: function (r) { var v = r.pick(['ek', 'kehr', 'eln', 'wurz', 'zwei', 'diff']); return na({ v: v, a: v === 'zwei' ? r.int(2, 5) : v === 'eln' ? r.int(2, 9) : r.int(2, 6), b: r.int(1, 7) }); } });

  /* ===== nb – ln ableiten =====  p = { v: 'lin'|'prod'|'quad'|'summe', a, b } */
  function nb(p) {
    var f, s, fallen, weg;
    if (p.v === 'lin') { var u = lin(p.a, p.b); f = 'ln(' + u + ')'; s = p.b % p.a === 0 && Math.abs(p.a) !== 1 ? '1/(' + lin(1, p.b / p.a) + ')' : p.a + '/(' + u + ')';
      fallen = [{ t: '1/(' + u + ')', tipp: 'Die innere Ableitung fehlt: mit (' + H(u) + ')′ = ' + p.a + ' multiplizieren.' }];
      weg = ['(ln <i>u</i>)′ = ' + GW.frac('<i>u</i>′', '<i>u</i>') + ' mit <i>u</i> = ' + H(u), FS + ' = ' + H(p.a + '/(' + u + ')') + (s.charAt(0) === '1' && p.a !== 1 ? ' = ' + H(s) : '')];
    } else if (p.v === 'prod') { f = kz(p.a, 'xln(x)'); s = S([[p.a, 'ln(x)'], [p.a, '']]);
      fallen = [{ t: p.a + '/x', tipp: 'Produktregel: (' + X + ' · ln ' + X + ')′ = 1 · ln ' + X + ' + ' + X + ' · ' + GW.frac(1, X) + '.' }, { t: kz(p.a, 'ln(x)'), tipp: 'Bei der Produktregel fehlt der zweite Summand ' + X + ' · ' + GW.frac(1, X) + ' = 1.' }];
      weg = ['Produktregel: (' + X + ' · ln ' + X + ')′ = 1 · ln ' + X + ' + ' + X + ' · ' + GW.frac(1, X) + ' = ln ' + X + ' + 1', FS + ' = ' + H(s)];
    } else if (p.v === 'quad') { var u2 = S([[1, 'x^2'], [p.b, '']]); f = 'ln(' + u2 + ')'; s = '2x/(' + u2 + ')';
      fallen = [{ t: '1/(' + u2 + ')', tipp: 'Die innere Ableitung 2' + X + ' fehlt.' }, { t: '2/x', tipp: 'ln(' + H(u2) + ') ist nicht ln(' + X + '²): Die Summe im Logarithmus lässt sich nicht aufteilen.' }];
      weg = ['<i>u</i> = ' + H(u2) + ', <i>u</i>′ = 2' + X, FS + ' = ' + H(s)];
    } else { f = S([[p.a, 'ln(x)'], [p.b, 'x']]); s = S([[p.a, '1/x'], [p.b, '']]).replace(/(\d+)1\/x/, '$1/x');
      fallen = [{ t: S([[p.a, 'x'], [p.b, '']]), tipp: '(ln ' + X + ')′ = ' + GW.frac(1, X) + ', nicht ' + X + '.' }];
      weg = ['(ln ' + X + ')′ = ' + GW.frac(1, X), FS + ' = ' + H(s)];
    }
    return fAufg({ frage: 'Bestimmen Sie die Ableitung.', term: FX + ' = ' + H(f), soll: s, fallen: fallen, tipp: '(ln ' + X + ')′ = ' + GW.frac(1, X) + ', Kettenregel: (ln <i>u</i>)′ = ' + GW.frac('<i>u</i>′', '<i>u</i>') + '.', weg: weg, sig: 'nb|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'nb', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['Innere Ableitung vergessen', '(x ln x)′ = 1/x', 'ln einer Summe aufgeteilt'],
    nr: 245, titel: 'Logarithmusfunktion ableiten', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: nb,
    gen: function (r) { var v = r.pick(['lin', 'lin', 'prod', 'quad', 'summe']); return nb({ v: v, a: v === 'lin' ? r.pick([2, 3, 4, 5, -1, -2]) : r.pick([1, 2, 3, 4]), b: v === 'quad' ? r.int(1, 9) : v === 'lin' ? r.intNZ(-5, 5) : r.intNZ(-4, 4) }); } });

  /* ===== nc – Gleichungen mit ln =====  p = { v: 'e'|'null'|'kx'|'zwei', a } */
  function nc(p) {
    var gl, soll, mu, weg, fallen;
    if (p.v === 'e') { var aa = mm(p.a); gl = 'ln ' + X + ' = ' + aa; soll = Math.exp(p.a); mu = p.a < 0 ? 'e^(' + p.a + ')' : 'e^' + p.a; weg = ['ln ' + X + ' = ' + aa + ' ⇔ ' + X + ' = <i>e</i><sup>' + aa + '</sup>']; fallen = [{ v: Math.log(p.a), tipp: 'Umkehren mit der e-Funktion: ' + X + ' = <i>e</i><sup>' + aa + '</sup>, nicht ln ' + aa + '.' }, { v: p.a * Math.E, tipp: X + ' = <i>e</i><sup>' + aa + '</sup>, nicht ' + aa + ' · <i>e</i>.' }]; }
    else if (p.v === 'null') { gl = 'ln(' + H(lin(1, -p.a)) + ') = 0'; soll = p.a + 1; mu = String(p.a + 1); weg = ['ln <i>u</i> = 0 ⇔ <i>u</i> = 1', H(lin(1, -p.a)) + ' = 1 ⇔ ' + X + ' = ' + mm(p.a + 1)]; fallen = [{ v: p.a, tipp: 'ln <i>u</i> = 0 gilt für <i>u</i> = 1, nicht für <i>u</i> = 0.' }]; }
    else if (p.v === 'kx') { gl = 'ln(' + p.a + X + ') = 0'; soll = 1 / p.a; mu = '1/' + p.a; weg = ['ln <i>u</i> = 0 ⇔ <i>u</i> = 1', p.a + X + ' = 1 ⇔ ' + X + ' = ' + GW.frac(1, p.a)]; fallen = [{ v: 0, tipp: 'ln <i>u</i> = 0 gilt für <i>u</i> = 1, nicht für <i>u</i> = 0.' }]; }
    else { gl = '2 ln ' + X + ' = ' + p.a; soll = Math.exp(p.a / 2); mu = 'e^(' + p.a + '/2)'; weg = ['ln ' + X + ' = ' + GW.frac(p.a, 2) + ' ⇔ ' + X + ' = <i>e</i><sup>' + p.a + '/2</sup>' + (p.a % 2 === 0 ? ' = <i>e</i><sup>' + p.a / 2 + '</sup>' : ' = √(<i>e</i><sup>' + p.a + '</sup>)')]; fallen = [{ v: 2 * Math.exp(p.a), tipp: 'Erst durch 2 teilen: ln ' + X + ' = ' + GW.frac(p.a, 2) + '.' }, { v: Math.exp(p.a) / 2, tipp: 'Erst durch 2 teilen, dann umkehren: ' + X + ' = <i>e</i><sup>' + p.a + '/2</sup>.' }]; }
    var tipp = 'ln und <i>e</i><sup>…</sup> sind Umkehrfunktionen: ln <i>u</i> = <i>a</i> ⇔ <i>u</i> = <i>e</i><sup><i>a</i></sup>.';
    return {
      frage: 'Lösen Sie die Gleichung exakt.', term: gl, felder: [FK(X + ' =')], tipp: tipp,
      pruefe: function (w) { return pruefK(w, soll, fallen, tipp); },
      loesung: X + ' = ' + H(mu), weg: weg, muster: { a: mu }, sig: 'nc|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'nc', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['ln u = 0 als u = 0 gelesen', 'x = ln a statt e^a', 'Faktor vor ln nicht zuerst geteilt'],
    nr: 246, titel: 'Gleichungen mit ln', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: nc,
    gen: function (r) { var v = r.pick(['e', 'null', 'kx', 'zwei']); return nc({ v: v, a: v === 'null' ? r.intNZ(-5, 5) : v === 'kx' ? r.int(2, 9) : v === 'zwei' ? r.int(1, 6) : r.intNZ(-3, 4) }); } });

  /* ===== nd – Definitionsmenge und Grenzwerte =====  p = { v: 'def'|'lim', j, a, mix } */
  var ND_D = [
    function (a) { return ['ln(' + lin(1, -a) + ')', '] ' + a + '; +∞ [']; },
    function (a) { return ['ln(' + lin(-1, a) + ')', '] −∞; ' + a + ' [']; },
    function (a) { return ['ln(x^2-' + a * a + ')', '] −∞; ' + M + a + ' [ ∪ ] ' + a + '; +∞ [']; },
    function (a) { return ['ln(' + a * a + '-x^2)', '] ' + M + a + '; ' + a + ' [']; }
  ];
  var ND_L = [['xln(x)', X + ' → 0 (' + X + ' > 0)', '0'], ['ln(x)/x', X + ' → +∞', '0'], ['ln(x)', X + ' → 0 (' + X + ' > 0)', '-'], ['x/ln(x)', X + ' → +∞', '+'], ['x^2ln(x)', X + ' → 0 (' + X + ' > 0)', '0'], ['ln(x)-x', X + ' → +∞', '-']];
  function nd(p) {
    var r = GW.rng(p.mix), felder, soll, frage, term, weg, tipp;
    if (p.v === 'def') {
      var d = ND_D[p.j](p.a), alle = ND_D.map(function (g) { return g(p.a)[1]; }).concat(['ℝ \\ {' + p.a + '}']);
      var opts = r.shuffle(alle.slice()).slice(0, 4); if (opts.indexOf(d[1]) < 0) opts[0] = d[1]; opts = r.shuffle(opts);
      felder = [GW.wahl('a', '<i>D</i> =', opts.map(function (o, i) { return { w: GW.buchst(i), h: o }; }))]; soll = GW.buchst(opts.indexOf(d[1]));
      frage = 'Bestimmen Sie die maximale Definitionsmenge von <i>f</i>.'; term = FX + ' = ' + H(d[0]);
      tipp = 'ln <i>u</i> ist nur für <i>u</i> > 0 definiert: Ungleichung für das Argument lösen.';
      weg = ['Bedingung: ' + H(d[0].slice(3, -1)) + ' > 0', '<i>D</i> = ' + d[1]];
    } else {
      var l = ND_L[p.j], W = { '0': '0', '+': '+∞', '-': M + '∞', '1': '1' };
      felder = [GW.wahl('a', 'Grenzwert:', ['0', '+', '-', '1'].map(function (k) { return { w: k, h: W[k] }; }), { klein: true })]; soll = l[2];
      frage = 'Bestimmen Sie den Grenzwert für ' + l[1] + '.'; term = FX + ' = ' + H(l[0]);
      tipp = 'Potenzen von ' + X + ' setzen sich gegen ln ' + X + ' durch: ' + X + ' · ln ' + X + ' → 0 für ' + X + ' → 0, ' + GW.frac('ln ' + X, X) + ' → 0 für ' + X + ' → ∞; ln ' + X + ' → ' + M + '∞ für ' + X + ' → 0.';
      weg = [tipp, 'Grenzwert: ' + W[l[2]]];
    }
    return {
      frage: frage, term: term, felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function () { return tipp; }); },
      loesung: p.v === 'def' ? '<i>D</i> = ' + ND_D[p.j](p.a)[1] : 'Grenzwert ' + ({ '0': '0', '+': '+∞', '-': M + '∞' })[soll], weg: weg, muster: { a: soll }, sig: 'nd|' + JSON.stringify([p.v, p.j, p.a, p.mix % 24]), daten: p
    };
  }
  GW.typ({ id: 'nd', op: 'bestimmen', afb: 'II', k: ['K5', 'K1'], fehler: ['Argument ≥ 0 statt > 0', 'Ungleichung mit x² falsch gelöst', 'Grenzwert von x · ln x als −∞'],
    nr: 247, titel: 'Definitionsmenge und Grenzwerte mit ln', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: nd,
    gen: function (r) { return r.chance(0.5) ? nd({ v: 'def', j: r.int(0, 3), a: r.int(1, 4), mix: r.int(0, 1e9) }) : nd({ v: 'lim', j: r.int(0, ND_L.length - 1), a: 0, mix: r.int(0, 1e9) }); } });

  /* ===== ng – Fehler finden: ln =====  p = { v: 'summe'|'innen'|'umk', a, b } */
  var ARTEN_N = [{ w: 'summe', h: 'ln <i>a</i> + ln <i>b</i> = ln(<i>a</i> + <i>b</i>) gerechnet' }, { w: 'innen', h: 'Innere Ableitung vergessen' }, { w: 'umk', h: 'ln falsch umgekehrt (statt <i>e</i><sup>…</sup>)' }, { w: 'vz', h: 'Vorzeichenfehler' }];
  function ngZ(p, err) {
    if (p.v === 'summe') { var c = p.a * p.b;
      return ['ln ' + X + ' + ln ' + p.a + ' = ln ' + c, err ? 'ln(' + X + ' + ' + p.a + ') = ln ' + c : 'ln(' + p.a + X + ') = ln ' + c, err ? X + ' = ' + (c - p.a) : X + ' = ' + p.b]; }
    if (p.v === 'innen') { var u = S([[p.a, 'x^2'], [p.b, '']]);
      return [FX + ' = ln(' + H(u) + '), <i>u</i> = ' + H(u), err ? FS + ' = ' + H('1/(' + u + ')') : FS + ' = ' + GW.frac('<i>u</i>′', '<i>u</i>') + ' = ' + H(kz(2 * p.a, 'x') + '/(' + u + ')'), err ? FS + '(1) = ' + z(Q(1, p.a + p.b)) : FS + '(1) = ' + z(Q(2 * p.a, p.a + p.b))]; }
    return ['ln ' + X + ' = ' + p.a, err ? X + ' = ' + p.a + ' · <i>e</i>' : X + ' = <i>e</i><sup>' + p.a + '</sup>', err ? 'Probe: ln(' + p.a + '<i>e</i>) = ' + p.a : 'Probe: ln(<i>e</i><sup>' + p.a + '</sup>) = ' + p.a + ' ✓'];
  }
  function ng(p) {
    var term = p.v === 'summe' ? 'Gleichung lösen: ln ' + X + ' + ln ' + p.a + ' = ln ' + p.a * p.b : p.v === 'innen' ? 'Steigung von ' + FX + ' = ' + H('ln(' + S([[p.a, 'x^2'], [p.b, '']]) + ')') + ' bei ' + X + ' = 1' : 'Gleichung lösen: ln ' + X + ' = ' + p.a;
    return GW.fehlerAufgabe({ term: term, schritte: ngZ(p, true), k: 2, art: p.v, arten: ARTEN_N, richtig: ngZ(p, false), sig: 'ng|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'ng', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['ln a + ln b = ln(a + b)', 'Innere Ableitung vergessen', 'ln x = a ⇒ x = a · e'],
    nr: 248, titel: 'Fehler finden: Logarithmus', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: ng,
    gen: function (r) { var v = r.pick(['summe', 'innen', 'umk']); var a = r.int(2, 5), b = v === 'summe' ? r.int(2, 6) : r.int(1, 6); if (v === 'summe' && a * b - a === b) b = 3; return ng({ v: v, a: a, b: b }); } });

  /* ===== nh – Entscheiden und begründen: ln (LB 4.3) ===== */
  function nh(p) {
    var o = { sig: 'nh|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'kx') {
      o.aussage = 'Die Ableitung von <i>f</i>(<i>x</i>) = ln(' + p.k + X + ') hängt nicht von ' + p.k + ' ab.'; o.wahr = true;
      o.R = 'ln(' + p.k + X + ') = ln ' + p.k + ' + ln ' + X + ': Der Summand ln ' + p.k + ' ist konstant und fällt beim Ableiten weg, ' + FS + ' = ' + GW.frac(1, X) + '.';
      o.G = 'Mit der Kettenregel kommt die innere Ableitung ' + p.k + ' als Faktor dazu: ' + FS + ' = ' + GW.frac(p.k, X) + '.';
      o.S = 'Die Funktion ln ist für alle ' + X + ' > 0 differenzierbar.';
      o.warumS = 'Das stimmt, sagt aber nichts darüber, ob ' + p.k + ' in der Ableitung vorkommt.';
    } else if (p.t === 'def') {
      o.aussage = 'Die Funktion ln ist für alle reellen Zahlen definiert.'; o.wahr = false;
      o.R = 'ln ist die Umkehrfunktion von <i>e</i><sup><i>x</i></sup>. Da <i>e</i><sup><i>x</i></sup> nur positive Werte annimmt, ist ln nur für ' + X + ' > 0 definiert.';
      o.G = 'Zu jeder reellen Zahl ' + X + ' gibt es eine Hochzahl, mit der man aus <i>e</i> die Zahl ' + X + ' erhält.';
      o.S = 'ln 1 = 0.';
      o.warumS = 'Das stimmt, sagt aber nichts über negative Zahlen.';
    } else if (p.t === 'mono') {
      o.aussage = 'Die natürliche Logarithmusfunktion ist streng monoton steigend.'; o.wahr = true;
      o.R = '(ln ' + X + ')′ = ' + GW.frac(1, X) + ' > 0 für alle ' + X + ' > 0.';
      o.G = 'Der Graph von ln wird immer flacher, also nimmt ln irgendwann ab.';
      o.S = 'ln ' + X + ' → +∞ für ' + X + ' → +∞.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass ln überall steigt.';
    } else {
      o.aussage = 'ln(' + p.a + ' + ' + p.b + ') = ln ' + p.a + ' + ln ' + p.b; o.wahr = false;
      o.R = 'Die Regel heißt ln(<i>a</i> · <i>b</i>) = ln <i>a</i> + ln <i>b</i>. Hier wäre ln ' + p.a + ' + ln ' + p.b + ' = ln ' + p.a * p.b + ', und ln ' + (p.a + p.b) + ' ≠ ln ' + p.a * p.b + '.';
      o.G = 'Der Logarithmus verwandelt Summen in Summen.';
      o.S = 'ln ist streng monoton steigend.';
      o.warumS = 'Das stimmt, hat aber mit der Rechenregel nichts zu tun.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'nh', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['(ln kx)′ = k/x', 'ln für negative Zahlen', 'ln(a + b) = ln a + ln b'],
    nr: 249, titel: 'Entscheiden und begründen: Logarithmus', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: nh,
    gen: function (r) { var t = r.pick(['kx', 'kx', 'def', 'mono', 'summe']), a = r.int(2, 5), b = r.int(2, 5); if (a * b === a + b) b = 3; return nh({ t: t, k: r.int(2, 9), a: a, b: b, mix: r.int(0, 1e9) }); } });

  /* ===== ni – Umkehraufgabe: f′(x) = a/x und Nullstelle c =====  p = { a, c } – jede passende gilt */
  var PX_ = [0.31, 0.62, 0.97, 1.43, 1.88, 2.36, 2.91, 3.47, 4.12, 5.3];
  function ni(p) {
    var felder = [FT(FX + ' =')], fa = GW.frac(mm(p.a), X);
    var tipp = 'Eine Stammfunktion von ' + fa + ' ist ' + (p.a === 1 ? '' : p.a === -1 ? M : mm(p.a) + ' ') + 'ln ' + X + '. Dann eine Konstante so wählen, dass <i>f</i>(' + p.c + ') = 0.';
    return {
      frage: 'Geben Sie eine Funktion <i>f</i> an mit ' + FS + ' = ' + fa + ' für ' + X + ' > 0, deren Graph die ' + X + '-Achse bei ' + X + ' = ' + p.c + ' schneidet.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(r.fehler);
        var fc = GW.fWert(r.ast, p.c);
        var abl = PX_.every(function (x) { var h = 1e-5, d = (GW.fWert(r.ast, x + h) - GW.fWert(r.ast, x - h)) / (2 * h); return isFinite(d) && Math.abs(d - p.a / x) < 1e-4 * Math.max(1, Math.abs(p.a / x)); });
        if (!abl) return { ok: false, tipp: 'Die Ableitung Ihrer Funktion ist nicht ' + fa + '. ' + tipp };
        if (!isFinite(fc) || Math.abs(fc) > 1e-9) return { ok: false, tipp: 'Die Ableitung stimmt, aber <i>f</i>(' + p.c + ') ≠ 0: Konstante anpassen.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + FX + ' = ' + H(S([[p.a, 'ln(x)'], [-p.a, 'ln(' + p.c + ')']])) + ' = ' + H(kz(p.a, 'ln(x/' + p.c + ')')),
      weg: ['Stammfunktion: ' + H(kz(p.a, 'ln(x)')) + ' + <i>C</i>', '<i>f</i>(' + p.c + ') = ' + H(kz(p.a, 'ln(' + p.c + ')')) + ' + <i>C</i> = 0 ⇒ <i>C</i> = ' + H(kz(-p.a, 'ln(' + p.c + ')'))],
      muster: { a: S([[p.a, 'ln(x)'], [-p.a, 'ln(' + p.c + ')']]) }, stoer: { a: kz(p.a, 'ln(x)') }, sig: 'ni|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ni', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Konstante vergessen', 'ln(x − c) statt ln x − ln c', 'Ableitung mit Faktor a falsch'],
    nr: 250, titel: 'Umkehraufgabe: Funktion zur Ableitung angeben', jg: 12, lb: '4.3', thema: 'Natürliche Logarithmusfunktion', make: ni,
    gen: function (r) { return ni({ a: r.pick([1, 1, 2, 3, -1, 4]), c: r.int(2, 6) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
