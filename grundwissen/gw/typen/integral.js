/* Grundwissen-Trainer – Jgst. 13 LB 1 Flächeninhalt und bestimmtes Integral (Paket 21, 12/2026)
   ia bestimmtes Integral (ganzrational), ib mit eˣ/sin/cos/(1/x), ic Stammfunktion mit Integrationsregeln, id Flächenbilanz am Graphen,
   ig obere Grenze gesucht, ih Integralfunktion, ij Graph f → Graph der Integralfunktion, ik Fläche mit der x-Achse, il Fläche zwischen
   zwei Graphen, im uneigentliches Integral, io Gesamtänderung, ip Rotationsvolumen, iq Fehler finden, ir Entscheiden, it Umkehraufgabe.
   Integrationsregeln nach LehrplanPLUS M13 1: f′/f, f′ · e^f, f(ax + b). Anrede „Sie“ (Jgst. 13). Ohne Taschenrechner, Ergebnisse exakt.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', T = '<i>t</i>', FX = '<i>f</i>(<i>x</i>)', FF = '<i>F</i>(<i>x</i>)', GX = '<i>g</i>(<i>x</i>)', JX = '<i>J</i>(<i>x</i>)';

  /* ---------- Hilfen (wie efkt.js/quot.js) ---------- */
  function q_(a) { return GW.istQ(a) ? a : Q(a); }
  function kz(a, body) { var q = q_(a); if (!body) return q.toString(); if (q.eq(Q(1))) return body; if (q.eq(Q(-1))) return '-' + body; return q.toString() + body; }
  function S(t) {
    var s = '';
    t.forEach(function (e) { var q = q_(e[0]); if (q.isZero()) return; var k = kz(q.abs(), e[1]); s += q.n < 0 ? '-' + k : (s ? '+' : '') + k; });
    return s || '0';
  }
  function H(txt) { return GW.fHTML(GW.parseF(txt, /t(?!\()/.test(txt.replace(/sqrt/g, '')) ? ['t'] : ['x'])); }
  function z(n) { return GW.q(q_(n)); }
  function zk(n) { return GW.zk(q_(n)); }
  function par(t) { return /[+-]/.test(t.replace(/\([^()]*\)/g, '').replace(/^-/, '')) || /^-/.test(t) ? '(' + t + ')' : t; }
  /* Polynome: c[k] = Koeffizient von x^k (Q oder ganze Zahl) */
  function pT(c, v) { v = v || 'x'; var t = []; for (var k = c.length - 1; k >= 0; k--) t.push([c[k], k === 0 ? '' : k === 1 ? v : v + '^' + k]); return S(t); }
  function pInt(c) { return [Q(0)].concat(c.map(function (a, k) { return q_(a).div(Q(k + 1)); })); }
  function pW(c, x) { var v = Q(0), p = Q(1); x = q_(x); c.forEach(function (a) { v = v.add(q_(a).mul(p)); p = p.mul(x); }); return v; }
  function pFn(c) { var f = c.map(function (a) { return q_(a).val(); }); return function (x) { var v = 0; for (var k = f.length - 1; k >= 0; k--) v = v * x + f[k]; return v; }; }
  function I(u, o, txt, v) { return GW.integral(u, o, H(par(txt)), v); }   // Integral mit Funktionsterm als Text
  function Kl(F, u, o) { return GW.stammGrenzen(H(F), u, o); }
  function mm(n) { return String(n).replace(/^-/, M); }
  function FK(vor, id) { return { id: id || 'a', art: 'fterm', vor: vor, vars: [] }; }
  function FT(vor, id) { return { id: id || 'a', art: 'fterm', vor: vor, vars: ['x'] }; }
  function leerOder(r) { return r.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : { ungueltig: true, tipp: r.fehler + '.' }; }
  function nah(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); }
  function pruefK(w, soll, fallen, tipp, id) {   // Zahl mit e, ln, π, √
    var r = GW.leseF(w[id || 'a'], []); if (r.fehler) return leerOder(r);
    var v = GW.fWert(r.ast, 0); if (nah(v, soll)) return { ok: true };
    for (var i = 0; i < fallen.length; i++) if (nah(v, fallen[i].v) && !nah(fallen[i].v, soll)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function pruefQ(e, soll, fallen, tipp) {   // Bruch oder Dezimalzahl, exakt
    var r = GW.pruefZahl(e, soll); if (r.ok || r.ungueltig) return r;
    for (var i = 0; i < fallen.length; i++) if (r.z.q.eq(fallen[i].v) && !fallen[i].v.eq(soll)) return { ok: false, tipp: fallen[i].tipp };
    return { ok: false, tipp: tipp };
  }
  function wertK(txt) { return GW.fWert(GW.parseF(txt, []), 0); }
  /* gleich bis auf eine Konstante? (Stammfunktionen) */
  var XS = [-2.03, -1.61, -1.27, -0.83, -0.41, -0.13, 0.17, 0.39, 0.77, 1.21, 1.63, 2.08];
  function gleichBisC(ast, soll) {
    var d = null, n = 0;
    for (var i = 0; i < XS.length; i++) {
      var s = soll(XS[i]); if (!isFinite(s)) continue;
      var w = GW.fWert(ast, XS[i]); if (!isFinite(w)) return false;
      if (d === null) d = w - s; else if (Math.abs(w - s - d) > 1e-8 * Math.max(1, Math.abs(s), Math.abs(w))) return false;
      n++;
    }
    return n >= 6;
  }
  var HS = 'Hauptsatz: ' + GW.integral('<i>a</i>', '<i>b</i>', FX) + ' = <i>F</i>(<i>b</i>) ' + M + ' <i>F</i>(<i>a</i>) mit einer Stammfunktion <i>F</i> von <i>f</i>.';
  var GTR = [['Funktionenplotter (GeoGebra)', 'https://www.geogebra.org/graphing']];
  GW.mehr = GW.mehr || {};

  /* ===== ia – bestimmtes Integral einer ganzrationalen Funktion =====  p = { c, u, v } */
  function ia(p) {
    var F = pInt(p.c), Fu = pW(F, p.u), Fv = pW(F, p.v), soll = Fv.sub(Fu), f = pT(p.c);
    var fallen = [{ v: soll.neg(), tipp: 'Reihenfolge: obere Grenze minus untere Grenze, also <i>F</i>(' + z(p.v) + ') ' + M + ' <i>F</i>(' + z(p.u) + ').' },
      { v: pW(p.c, p.v).sub(pW(p.c, p.u)), tipp: 'Die Grenzen werden in die Stammfunktion <i>F</i> eingesetzt, nicht in <i>f</i>.' },
      { v: Fv, tipp: 'Es fehlt noch der Wert an der unteren Grenze: ' + M + ' <i>F</i>(' + z(p.u) + ').' },
      { v: Fv.add(Fu), tipp: 'Die Werte der Stammfunktion werden voneinander abgezogen, nicht addiert.' }];
    var tipp = HS + ' Beim Einsetzen negativer Zahlen Klammern setzen.';
    return {
      frage: 'Berechnen Sie den Wert des Integrals.', term: I(mm(p.u), mm(p.v), f), felder: [{ id: 'a', art: 'zahl', vor: '=' }], tipp: tipp,
      pruefe: function (w) { return pruefQ(w.a, soll, fallen, tipp); },
      loesung: I(mm(p.u), mm(p.v), f) + ' = ' + z(soll),
      weg: ['Stammfunktion: ' + FF + ' = ' + H(pT(F)), Kl(pT(F), mm(p.u), mm(p.v)) + ' = <i>F</i>(' + z(p.v) + ') ' + M + ' <i>F</i>(' + z(p.u) + ') = ' + z(Fv) + ' ' + M + ' ' + zk(Fu) + ' = ' + z(soll)],
      muster: { a: soll.toString() }, sig: 'ia|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ia', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Untere minus obere Grenze gerechnet', 'Grenzen in f statt in F eingesetzt', 'Untere Grenze vergessen', 'Vorzeichen bei negativen Grenzen'],
    nr: 263, titel: 'Bestimmtes Integral berechnen', jg: 13, lb: '1', thema: 'Integralrechnung', make: ia,
    gen: function (r) {
      for (;;) {
        var g = r.pick([1, 2, 2, 3]), c = [], n = 0;
        for (var k = 0; k <= g; k++) { var a = k < g && !r.chance(0.7) ? 0 : r.chance(0.7) ? (k + 1) * r.intNZ(-2, 2) : r.intNZ(-4, 4); if (a) n++; c.push(a); }
        var u = r.int(-2, 2), v = r.int(u + 1, 3); if (n < 2) continue;
        var F = pInt(c), w = pW(F, v).sub(pW(F, u)); if (Math.abs(w.val()) > 40 || w.d > 3 || pW(F, v).d > 6 || w.isZero()) continue;
        return ia({ c: c, u: u, v: v });
      }
    } });

  /* ===== ib – Integral mit eˣ, sin, cos, 1/x =====  p = { v: 'ex'|'exln'|'e2'|'kehr'|'ln'|'trig', a, b, j } */
  var TRIG = [['sin', 'π', 'pi', 2, 1], ['sin', 'π/2', 'pi/2', 1, 1], ['sin', 'π/3', 'pi/3', 1, 2], ['cos', 'π/2', 'pi/2', 1, 1], ['cos', 'π/6', 'pi/6', 1, 2]];
  function ib(p) {
    var f, u = '0', o, ou, F, soll, fallen, weg, a = p.a;
    var e0 = 'An der unteren Grenze gilt <i>e</i><sup>0</sup> = 1, nicht 0.';
    if (p.v === 'ex') { f = kz(a, 'e^x'); o = mm(p.b); ou = String(p.b); F = f; soll = S([[a, p.b === 1 ? 'e' : 'e^' + p.b], [-a, '']]);
      fallen = [{ t: kz(a, 'e^' + p.b), tipp: e0 }];
      weg = kz(a, 'e^' + p.b).replace(/e\^1$/, 'e') + '-' + (a < 0 ? '(' + a + ')' : a);
    } else if (p.v === 'exln') { f = kz(a, 'e^x'); o = 'ln\u202F' + p.b; ou = 'ln(' + p.b + ')'; F = f; soll = String(a * (p.b - 1));
      fallen = [{ t: String(a * p.b), tipp: e0 }, { t: S([[a, 'ln(' + p.b + ')'], [-a, '']]), tipp: '<i>e</i><sup>ln ' + p.b + '</sup> = ' + p.b + ', denn ln ist die Umkehrfunktion.' }];
      weg = a * p.b + '-' + (a < 0 ? '(' + a + ')' : a);
    } else if (p.v === 'e2') { f = 'e^(' + p.b + 'x)'; o = '1'; ou = '1'; F = '1/' + p.b + 'e^(' + p.b + 'x)'; soll = '(e^' + p.b + '-1)/' + p.b;
      fallen = [{ t: 'e^' + p.b + '-1', tipp: 'Die Stammfunktion von ' + H(f) + ' ist ' + H(F) + ': durch die innere Ableitung ' + p.b + ' teilen.' }, { t: p.b + '(e^' + p.b + '-1)', tipp: 'Beim Integrieren durch ' + p.b + ' teilen, nicht mit ' + p.b + ' multiplizieren (das wäre Ableiten).' }, { t: 'e^' + p.b + '/' + p.b, tipp: e0 }];
      weg = '1/' + p.b + 'e^' + p.b + '-1/' + p.b;
    } else if (p.v === 'kehr') { f = a + '/x'; u = '1'; o = p.b === 1 ? '<i>e</i>' : '<i>e</i><sup>' + p.b + '</sup>'; ou = p.b === 1 ? 'e' : 'e^' + p.b; F = kz(a, 'ln(x)'); soll = String(a * p.b);
      fallen = [{ t: a + '/' + ou + '-' + a, tipp: 'Zuerst eine Stammfunktion bilden: Zu 1/<i>x</i> gehört ln <i>x</i> (für <i>x</i> > 0).' }];
      weg = a + '*' + p.b + '-' + a + '*0';
    } else if (p.v === 'ln') { f = '1/x'; u = String(a); o = String(a * p.b); ou = o; F = 'ln(x)'; soll = 'ln(' + p.b + ')';
      fallen = [{ t: 'ln(' + o + ')', tipp: 'Es fehlt noch der Wert an der unteren Grenze: ' + M + ' ln ' + u + '.' }, { t: 'ln(' + (a * p.b - a) + ')', tipp: 'ln ' + o + ' ' + M + ' ln ' + u + ' = ln(' + o + ' : ' + u + '), nicht ln(' + o + ' ' + M + ' ' + u + ').' }, { t: '1/' + o + '-1/' + u, tipp: 'Zuerst eine Stammfunktion bilden: Zu 1/<i>x</i> gehört ln <i>x</i> (für <i>x</i> > 0).' }];
      weg = 'ln(' + o + ')-ln(' + u + ')';
    } else { var t = TRIG[p.j], wert = Q(a * t[3], t[4]); f = kz(a, t[0] + '(x)'); o = t[1]; ou = t[2]; F = t[0] === 'sin' ? kz(-a, 'cos(x)') : kz(a, 'sin(x)'); soll = wert.toString();
      fallen = [{ t: wert.neg().toString(), tipp: 'Vorzeichen: Eine Stammfunktion von sin ist ' + M + 'cos, eine Stammfunktion von cos ist sin.' }];
      if (t[0] === 'sin') fallen.push({ t: S([[-a, 'cos(' + ou + ')']]), tipp: 'An der unteren Grenze gilt cos 0 = 1, nicht 0.' });
      weg = null;
    }
    var sv = wertK(soll), fv = fallen.map(function (x) { return { v: wertK(x.t), tipp: x.tipp }; });
    var tipp = 'Eine Stammfunktion ist ' + H(F) + '. Beide Grenzen einsetzen und abziehen (oben minus unten).';
    var ein = function (g) { return H(F.replace('(x)', '(' + g + ')')); };
    return {
      frage: 'Berechnen Sie den Wert des Integrals exakt.', term: I(u, o, f), felder: [FK('=')], tipp: tipp,
      pruefe: function (w) { return pruefK(w, sv, fv, tipp); },
      loesung: I(u, o, f) + ' = ' + H(soll),
      weg: ['Stammfunktion: ' + FF + ' = ' + H(F), Kl(F, u, o) + ' = ' + (weg ? H(weg) : ein(ou) + ' ' + M + ' ' + (/^-/.test(F) ? '(' + ein(u) + ')' : ein(u))) + ' = ' + H(soll)],
      muster: { a: soll }, sig: 'ib|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ib', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['e⁰ = 0 gerechnet', 'Vorzeichen bei der Stammfunktion von sin', 'Bei e^(bx) nicht durch b geteilt', 'Zu 1/x keine Stammfunktion gebildet'],
    nr: 264, titel: 'Integral mit eˣ, sin, cos und 1/x', jg: 13, lb: '1', thema: 'Integralrechnung', make: ib,
    gen: function (r) {
      var v = r.pick(['ex', 'exln', 'e2', 'kehr', 'ln', 'trig', 'trig']);
      return ib({ v: v, a: v === 'ln' ? r.int(2, 5) : v === 'e2' ? 1 : v === 'kehr' ? r.int(1, 5) : r.pick([1, 2, 3, 4, 5, -1, -2]), b: v === 'ex' ? r.int(1, 3) : v === 'exln' ? r.int(2, 6) : v === 'e2' ? r.int(2, 4) : v === 'kehr' ? r.int(1, 4) : r.int(2, 5), j: v === 'trig' ? r.int(0, TRIG.length - 1) : 0 });
    } });

  /* ===== ic – Stammfunktion mit den Integrationsregeln =====  p = { v, a, b, c, n } */
  function ic(p) {
    var f, F, fallen, regel, r1 = '∫ ' + GW.frac('<i>u</i>′(<i>x</i>)', '<i>u</i>(<i>x</i>)') + ' d<i>x</i> = ln|<i>u</i>(<i>x</i>)| + <i>C</i>',
      r2 = '∫ <i>u</i>′(<i>x</i>) · <i>e</i><sup><i>u</i>(<i>x</i>)</sup> d<i>x</i> = <i>e</i><sup><i>u</i>(<i>x</i>)</sup> + <i>C</i>', r3 = '∫ <i>g</i>(<i>ax</i> + <i>b</i>) d<i>x</i> = ' + GW.frac('1', '<i>a</i>') + ' <i>G</i>(<i>ax</i> + <i>b</i>) + <i>C</i>';
    var u, du;
    if (p.v === 'lnq') { u = 'x^2+' + p.c; du = '2x'; f = kz(2 * p.a, 'x') + '/(' + u + ')'; F = kz(p.a, 'ln(' + u + ')'); regel = r1;
      fallen = [{ t: kz(2 * p.a, 'x') + 'ln(' + u + ')', tipp: 'Der Zähler ist ' + (p.a === 1 ? 'genau die Ableitung' : 'ein Vielfaches der Ableitung') + ' des Nenners – er verschwindet beim Integrieren. Probe durch Ableiten.' }, { t: kz(2 * p.a, 'ln(' + u + ')'), tipp: 'Faktor prüfen: Die Ableitung des Nenners ist ' + H(du) + '. Probe durch Ableiten.' }];
    } else if (p.v === 'lnp') { u = S([[1, 'x^2'], [p.b, 'x'], [p.c, '']]); du = S([[2, 'x'], [p.b, '']]); f = '(' + du + ')/(' + u + ')'; F = 'ln(' + u + ')'; regel = r1;
      fallen = [{ t: '(' + du + ')ln(' + u + ')', tipp: 'Der Zähler ist genau die Ableitung des Nenners – er verschwindet beim Integrieren. Probe durch Ableiten.' }];
    } else if (p.v === 'lne') { u = 'e^x+' + p.c; du = 'e^x'; f = 'e^x/(' + u + ')'; F = 'ln(' + u + ')'; regel = r1; fallen = [{ t: 'e^xln(' + u + ')', tipp: 'Der Zähler ist genau die Ableitung des Nenners – er verschwindet beim Integrieren. Probe durch Ableiten.' }];
    } else if (p.v === 'eq') { u = S([[1, 'x^2'], [p.c, '']]); du = '2x'; f = kz(2 * p.a, 'x') + 'e^(' + u + ')'; F = kz(p.a, 'e^(' + u + ')'); regel = r2;
      fallen = [{ t: kz(2 * p.a, 'e^(' + u + ')'), tipp: 'Faktor prüfen: Die innere Ableitung ist ' + H(du) + '. Probe durch Ableiten.' }, { t: kz(p.a, 'x^2e^(' + u + ')'), tipp: 'Vor dem <i>e</i>-Term steht die innere Ableitung – sie wird nicht extra integriert. Probe durch Ableiten.' }];
    } else if (p.v === 'esin') { u = 'sin(x)'; du = 'cos(x)'; f = kz(p.a, 'cos(x)') + '*e^(sin(x))'; F = kz(p.a, 'e^(sin(x))'); regel = r2; fallen = [{ t: kz(p.a, 'sin(x)') + '*e^(sin(x))', tipp: 'cos <i>x</i> ist die innere Ableitung – sie wird nicht extra integriert. Probe durch Ableiten.' }];
    } else { u = S([[p.b, 'x'], [p.c, '']]); du = String(p.b); regel = r3;
      if (p.v === 'pot') { f = '(' + u + ')^' + p.n; F = '1/' + par(String(p.b * (p.n + 1))) + '(' + u + ')^' + (p.n + 1); if (p.b < 0) F = '-1/' + (-p.b * (p.n + 1)) + '(' + u + ')^' + (p.n + 1);
        fallen = [{ t: '1/' + (p.n + 1) + '(' + u + ')^' + (p.n + 1), tipp: 'Noch durch die innere Ableitung ' + z(p.b) + ' teilen. Probe durch Ableiten.' }, { t: '(' + u + ')^' + (p.n + 1), tipp: 'Noch durch den neuen Exponenten ' + (p.n + 1) + ' und die innere Ableitung ' + z(p.b) + ' teilen.' }, { t: p.n * p.b + '(' + u + ')^' + (p.n - 1), tipp: 'Das ist die Ableitung von <i>f</i>. Gesucht ist eine Stammfunktion.' }];
      } else if (p.v === 'exp') { f = 'e^(' + u + ')'; F = (p.b < 0 ? '-' : '') + (Math.abs(p.b) === 1 ? '' : '1/' + Math.abs(p.b)) + 'e^(' + u + ')';
        fallen = [{ t: 'e^(' + u + ')', tipp: 'Noch durch die innere Ableitung ' + z(p.b) + ' teilen. Probe durch Ableiten.' }, { t: kz(p.b, 'e^(' + u + ')'), tipp: 'Das ist die Ableitung von <i>f</i>. Beim Integrieren wird durch ' + z(p.b) + ' geteilt.' }];
      } else { f = p.v + '(' + u + ')'; var neg = (p.v === 'sin') !== (p.b < 0), g = p.v === 'sin' ? 'cos' : 'sin'; F = (neg ? '-' : '') + '1/' + Math.abs(p.b) + g + '(' + u + ')';
        fallen = [{ t: F.replace(/^-/, '').replace(/^1/, neg ? '1' : '-1'), tipp: 'Vorzeichen: Eine Stammfunktion von sin ist ' + M + 'cos, eine Stammfunktion von cos ist sin.' }, { t: (neg ? '-' : '') + g + '(' + u + ')', tipp: 'Noch durch die innere Ableitung ' + z(p.b) + ' teilen. Probe durch Ableiten.' }];
      }
    }
    var tipp = 'Regel: ' + regel + '. Probe: <i>F</i> ′ muss <i>f</i> ergeben.';
    var sf = GW.fFn(F);
    return {
      frage: 'Geben Sie eine Stammfunktion <i>F</i> von <i>f</i> an.', term: FX + ' = ' + H(f), felder: [FT(FF + ' =')], tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(String(w.a || '').replace(/\s*\+\s*[cC]\s*$/, '').replace(/ln\s*\|([^|]+)\|/g, 'ln($1)'), ['x']); if (r.fehler) return leerOder(r);
        if (gleichBisC(r.ast, sf)) return { ok: true };
        for (var i = 0; i < fallen.length; i++) if (gleichBisC(r.ast, GW.fFn(fallen[i].t))) return { ok: false, tipp: fallen[i].tipp };
        return { ok: false, tipp: tipp };
      },
      loesung: FF + ' = ' + H(F) + ' (+ <i>C</i>, jede Konstante ist richtig)',
      weg: [regel, regel === r3 ? 'Innere Funktion ' + H(u) + ' mit Ableitung ' + z(p.b) : '<i>u</i>(<i>x</i>) = ' + H(u) + ', <i>u</i>′(<i>x</i>) = ' + H(du), FF + ' = ' + H(F)],
      muster: { a: F }, stoer: { a: f }, sig: 'ic|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ic', op: 'angeben', afb: 'II', k: ['K5'], fehler: ['Nicht durch die innere Ableitung geteilt', 'Zähler beim Logarithmus stehen gelassen', 'Vorzeichen bei sin und cos'],
    nr: 265, titel: 'Stammfunktion mit Integrationsregeln', jg: 13, lb: '1', thema: 'Integralrechnung', make: ic,
    gen: function (r) {
      var v = r.pick(['lnq', 'lnp', 'lne', 'eq', 'eq', 'esin', 'pot', 'pot', 'exp', 'exp', 'sin', 'cos']), p = { v: v };
      if (v === 'lnq') { p.a = r.int(1, 4); p.c = r.int(1, 9); }
      else if (v === 'lnp') { p.b = r.intNZ(-4, 4); p.c = Math.floor(p.b * p.b / 4) + r.int(1, 5); }
      else if (v === 'lne') p.c = r.int(1, 9);
      else if (v === 'eq') { p.a = r.pick([1, 2, 3, 4, -1]); p.c = r.int(-4, 4); }
      else if (v === 'esin') p.a = r.int(1, 5);
      else { p.b = r.pick(v === 'exp' ? [2, 3, 4, 5, -1, -2, -3] : [2, 3, 4, 5, -2]); p.c = v === 'pot' ? r.intNZ(-5, 5) : r.int(-4, 4); if (v === 'pot') p.n = r.int(2, 4); }
      return ic(p);
    } });
  GW.mehr.ic = GTR;

  /* ===== id – Flächenbilanz am Graphen =====
     p = { x0, w: [Breiten], vz: Vorzeichen des ersten Stücks, h: 1 | 2 (Inhalt w²/h), i, j (Stücke i … j), ges: 'int' | 'fl' }
     Der Graph besteht aus Parabelbögen über [Nullstelle; nächste Nullstelle] mit genau diesen Inhalten und gleicher Steigung an den Nullstellen. */
  function idKurve(p) {
    var g = [p.x0]; p.w.forEach(function (b) { g.push(g[g.length - 1] + b); });
    var f = function (x) {
      var i = 0; while (i < p.w.length - 1 && x > g[i + 1]) i++;
      return p.vz * (i % 2 ? -1 : 1) * 6 / (p.w[i] * p.h) * (x - g[i]) * (g[i + 1] - x);
    };
    return { g: g, f: f };
  }
  function idFigur(p) {
    var K = idKurve(p), n = p.w.length;
    return GW.svgKS({ x0: Math.min(K.g[0], 0) - 1, x1: Math.max(K.g[n], 0) + 1, y0: -5, y1: 5, S: 30, schritt: 1, label: 'Graph von f mit gefärbten Flächenstücken', fs: [K.f],
      fl: p.w.map(function (b, i) { var s = p.vz * (i % 2 ? -1 : 1); return { f: K.f, a: K.g[i], b: K.g[i + 1], t: GW.zahl(Q(b * b, p.h)), tx: K.g[i] + b / 2, ty: s * 0.75 * b / p.h }; }) });
  }
  function id(p) {
    var K = idKurve(p), A = p.w.map(function (b) { return Q(b * b, p.h); }), sg = A.map(function (_, i) { return p.vz * (i % 2 ? -1 : 1); });
    var bil = Q(0), fl = Q(0), teile = [];
    for (var i = p.i; i <= p.j; i++) { bil = sg[i] > 0 ? bil.add(A[i]) : bil.sub(A[i]); fl = fl.add(A[i]); teile.push([sg[i], A[i]]); }
    var u = K.g[p.i], o = K.g[p.j + 1], soll = p.ges === 'int' ? bil : fl;
    var tipp = p.ges === 'int' ? 'Das Integral ist eine Flächenbilanz: Stücke über der <i>x</i>-Achse zählen positiv, Stücke darunter negativ.' : 'Beim Flächeninhalt zählt jedes Stück positiv, auch unter der <i>x</i>-Achse.';
    var fallen = p.ges === 'int' ? [{ v: fl, tipp: 'Das ist der gesamte Flächeninhalt. ' + tipp }, { v: bil.neg(), tipp: 'Vorzeichen vertauscht. ' + tipp }] : [{ v: bil, tipp: 'Das ist die Flächenbilanz (der Wert des Integrals). ' + tipp }, { v: bil.neg(), tipp: tipp }];
    var in_ = GW.integral(mm(u), mm(o), FX), de = function (q) { return GW.zahl(q); };
    var re = teile.map(function (t, i) { return p.ges === 'int' ? (t[0] < 0 ? (i ? ' ' + M + ' ' : M) : i ? ' + ' : '') + de(t[1]) : (i ? ' + ' : '') + de(t[1]); }).join('');
    return {
      frage: 'Die Zahlen in den gefärbten Flächenstücken geben deren Inhalt an. ' + (p.ges === 'int' ? 'Geben Sie den Wert des Integrals an.' : 'Geben Sie den Inhalt der Fläche an, die der Graph von <i>f</i> über [' + mm(u) + ';\u00A0' + mm(o) + '] insgesamt mit der <i>x</i>-Achse einschließt.'),
      term: p.ges === 'int' ? in_ : '', bild: idFigur(p), felder: [{ id: 'a', art: 'zahl', vor: p.ges === 'int' ? '=' : '<i>A</i> =' }], tipp: tipp,
      pruefe: function (w) { return pruefQ(w.a, soll, fallen, tipp); },
      loesung: (p.ges === 'int' ? in_ : '<i>A</i>') + ' = ' + de(soll), weg: [tipp, (p.ges === 'int' ? in_ : '<i>A</i>') + ' = ' + re + ' = ' + de(soll)],
      muster: { a: GW.zahl(soll).replace(M, '-') }, sig: 'id|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'id', op: 'angeben', afb: 'I', k: ['K4'], fehler: ['Integral mit Flächeninhalt verwechselt', 'Stücke unter der x-Achse positiv gezählt', 'Vorzeichen vertauscht'],
    nr: 266, titel: 'Flächenbilanz am Graphen', jg: 13, lb: '1', thema: 'Integralrechnung', make: id,
    gen: function (r) {
      for (;;) {
        var p = { x0: 0, w: [r.int(1, 3), r.int(1, 3), r.int(1, 3)], vz: r.sign(), h: r.pick([1, 1, 2]) }, W = p.w[0] + p.w[1] + p.w[2];
        p.x0 = -r.int(0, W); var t = r.pick([[0, 1], [1, 2], [0, 2], [0, 2]]); p.i = t[0]; p.j = t[1]; p.ges = r.chance(0.7) ? 'int' : 'fl';
        return id(p);
      }
    } });

  /* ===== ig – Grenze gesucht =====  p = { v: 'lin'|'quad'|'ex'|'kehr', a, b, u } */
  function ig(p) {
    var f, u = p.u, W, F, soll, fallen, weg, a = p.a, B = '<i>b</i>';
    if (p.v === 'lin') { f = kz(2 * a, 'x'); F = kz(a, 'x^2'); W = a * (p.b * p.b - u * u); soll = String(p.b);
      fallen = [{ t: '-' + p.b, tipp: '<i>b</i> muss größer als die untere Grenze ' + z(u) + ' sein.' }, { t: String(p.b * p.b), tipp: 'Fast: Das ist ' + B + '². Noch die Wurzel ziehen.' }];
      if (u) fallen.push({ t: 'sqrt(' + (p.b * p.b - u * u) + ')', tipp: 'Die untere Grenze nicht vergessen: <i>F</i>(' + z(u) + ') = ' + z(a * u * u) + ' wird abgezogen.' });
      weg = [H(kz(a, 'b^2').replace('b', 'x')).replace(X, B) + (u ? ' ' + M + ' ' + z(a * u * u) : '') + ' = ' + W, B + '² = ' + (p.b * p.b) + ' und ' + B + ' > ' + z(u) + ' ⇒ ' + B + ' = ' + p.b];
    } else if (p.v === 'quad') { f = kz(3 * a, 'x^2'); F = kz(a, 'x^3'); W = a * (p.b * p.b * p.b - u * u * u); soll = String(p.b);
      fallen = [{ t: String(p.b * p.b * p.b), tipp: 'Fast: Das ist ' + B + '³. Noch die dritte Wurzel ziehen.' }];
      weg = [H(F).replace(X, B) + (u ? ' ' + M + ' ' + zk(a * u * u * u) : '') + ' = ' + W, B + '³ = ' + (p.b * p.b * p.b) + ' ⇒ ' + B + ' = ' + p.b];
    } else if (p.v === 'ex') { f = kz(a, 'e^x'); F = f; W = a * (p.b - 1); soll = 'ln(' + p.b + ')'; u = 0;
      fallen = p.b > 2 ? [{ t: 'ln(' + (p.b - 1) + ')', tipp: 'An der unteren Grenze gilt <i>e</i><sup>0</sup> = 1, nicht 0.' }] : [{ t: '0', tipp: 'An der unteren Grenze gilt <i>e</i><sup>0</sup> = 1, nicht 0.' }];
      fallen.push({ t: String(p.b), tipp: 'Fast: Das ist <i>e</i><sup><i>b</i></sup>. Noch logarithmieren.' });
      weg = [H(F).replace(X, B) + ' ' + M + ' ' + a + ' = ' + W, '<i>e</i><sup><i>b</i></sup> = ' + p.b + ' ⇒ ' + B + ' = ln\u202F' + p.b];
    } else { f = a + '/x'; F = kz(a, 'ln(x)'); W = a * p.b; soll = p.b === 1 ? 'e' : 'e^' + p.b; u = 1;
      fallen = [{ t: String(p.b), tipp: 'Fast: Das ist ln <i>b</i>. Aus ln <i>b</i> = ' + p.b + ' folgt <i>b</i> = ' + H(soll) + '.' }];
      weg = [H(F).replace(X, B) + ' ' + M + ' 0 = ' + W, 'ln\u202F<i>b</i> = ' + p.b + ' ⇒ ' + B + ' = ' + H(soll)];
    }
    var tipp = 'Integral mit der Stammfunktion ' + H(F) + ' ausrechnen, gleich ' + W + ' setzen und nach <i>b</i> auflösen.';
    var sv = wertK(soll), fv = fallen.map(function (x) { return { v: wertK(x.t), tipp: x.tipp }; });
    return {
      frage: 'Bestimmen Sie die obere Grenze <i>b</i> > ' + z(u) + ' so, dass die Gleichung stimmt.', term: I(mm(u), B, f) + ' = ' + W, felder: [FK(B + ' =')], tipp: tipp,
      pruefe: function (w) { return pruefK(w, sv, fv, tipp); },
      loesung: B + ' = ' + H(soll), weg: [Kl(F, mm(u), B) + ' = ' + W].concat(weg),
      muster: { a: soll }, sig: 'ig|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ig', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Untere Grenze nicht berücksichtigt', 'Wurzel oder Logarithmus vergessen', 'Negative Lösung nicht ausgeschlossen'],
    nr: 267, titel: 'Obere Grenze gesucht', jg: 13, lb: '1', thema: 'Integralrechnung', make: ig,
    gen: function (r) {
      var v = r.pick(['lin', 'lin', 'quad', 'ex', 'kehr']);
      if (v === 'lin') { var u = r.int(0, 3); return ig({ v: v, a: r.int(1, 4), u: u, b: r.int(u + 1, 6) }); }
      if (v === 'quad') { var u2 = r.pick([0, 0, 1, -1]); return ig({ v: v, a: r.int(1, 3), u: u2, b: r.int(u2 === 1 ? 2 : 1, 4) }); }
      return ig({ v: v, a: r.int(1, 5), b: v === 'ex' ? r.int(2, 9) : r.int(1, 4) });
    } });

  /* ===== ih – Integralfunktion: Term und Nullstellen =====  p = { k, u, v }   f(t) = k(2t − (u + v)), J(x) = k(x − u)(x − v) */
  function ih(p) {
    var k = p.k, u = p.u, v = p.v, f = S([[2 * k, 't'], [-k * (u + v), '']]), F0 = S([[k, 'x^2'], [-k * (u + v), 'x']]), J = S([[k, 'x^2'], [-k * (u + v), 'x'], [k * u * v, '']]);
    var felder = [FT(JX + ' ='), { id: 'n', art: 'zahl', vor: 'Zweite Nullstelle ' + X + ' =' }];
    var tipp = JX + ' = <i>F</i>(<i>x</i>) ' + M + ' <i>F</i>(' + z(u) + '). Die untere Grenze ' + z(u) + ' ist immer eine Nullstelle von <i>J</i>.';
    return {
      frage: 'Geben Sie den Term der Integralfunktion <i>J</i> ohne Integral an. Eine Nullstelle von <i>J</i> ist die untere Grenze ' + X + ' = ' + z(u) + '. Bestimmen Sie die zweite.',
      term: JX + ' = ' + I(mm(u), X, f, 't'), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return leerOder(r);
        var n = GW.pruefZahl(w.n, Q(v)); if (n.ungueltig) return n;
        var ok = GW.fGleich(r.ast, GW.fFn(J)), t = tipp;
        if (ok && n.ok) return { ok: true };
        if (!ok) {
          if (GW.fGleich(r.ast, GW.fFn(F0))) t = 'Das ist <i>F</i>(<i>x</i>). Es fehlt noch ' + M + ' <i>F</i>(' + z(u) + ').';
          else if (GW.fGleich(r.ast, GW.fFn(S([[k, 'x^2'], [-k * (u + v), 'x'], [-k * u * v, '']])))) t = 'Vorzeichen der Konstanten: ' + M + ' <i>F</i>(' + z(u) + ') = ' + M + ' ' + zk(-k * u * v) + '.';
          else if (GW.fGleich(r.ast, GW.fFn(f.replace(/t/g, 'x')))) t = 'Das ist der Integrand <i>f</i>(<i>x</i>). Gesucht ist die Integralfunktion: erst eine Stammfunktion bilden.';
        } else t = n.z.q.eq(Q(u)) ? 'Das ist die untere Grenze selbst. Gesucht ist die andere Lösung von ' + JX + ' = 0.' : JX + ' = 0 lösen: ' + H(J) + ' = 0.';
        return { ok: false, falsch: [ok ? null : 'a', n.ok ? null : 'n'].filter(Boolean), tipp: t };
      },
      loesung: JX + ' = ' + H(J) + '; zweite Nullstelle ' + X + ' = ' + z(v),
      weg: [JX + ' = ' + GW.stammGrenzen(H(F0.replace(/x/g, 't')), mm(u), X) + (k * u * v > 0 ? ' = ' + H(F0) + ' ' + M + ' ' + zk(-k * u * v) : '') + ' = ' + H(J), H(J) + ' = 0 ⇔ ' + X + ' = ' + z(u) + ' oder ' + X + ' = ' + z(v)],
      muster: { a: J, n: String(v) }, sig: 'ih|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ih', op: 'bestimmen', afb: 'II', k: ['K5', 'K4'], fehler: ['Wert an der unteren Grenze vergessen', 'Integrand statt Integralfunktion angegeben', 'Vorzeichen der Konstanten'],
    nr: 268, titel: 'Integralfunktion: Term und Nullstellen', jg: 13, lb: '1', thema: 'Integralfunktion', make: ih,
    gen: function (r) { for (;;) { var p = { k: r.pick([1, 1, 2, -1]), u: r.intNZ(-4, 4), v: r.int(-4, 4) }; if (p.u !== p.v) return ih(p); } } });
  GW.mehr.ih = GTR;

  /* ===== ij – vom Graphen von f auf den Graphen der Integralfunktion =====  p = { c (Halbe), u, d (Verschiebung), mix } */
  var KS = [-4, 4, -4, 4];
  function ijKarten(p) {
    var c = p.c.map(function (a) { return Q(a, 2); }), F = pInt(c), J = F.slice(); J[0] = pW(F, p.u).neg();
    var Jv = J.slice(); Jv[0] = Jv[0].add(Q(p.d));
    var ab = c.slice(1).map(function (a, k) { return a.mul(Q(k + 1)); }); if (!ab.length) ab = [Q(0)];
    var neg = J.map(function (a) { return a.neg(); });
    return { f: pFn(c), k: [pFn(J), pFn(Jv), pFn(neg), pFn(ab)] };
  }
  function ij(p) {
    var K = ijKarten(p), r = GW.rng(p.mix), ord = r.shuffle([0, 1, 2, 3]), gr = function (f, S_, st, lab) { return GW.svgKS({ fs: [f], x0: KS[0], x1: KS[1], y0: KS[2], y1: KS[3], S: S_, schritt: st, label: lab }); };
    var oben = '<div class="gwf"><div class="gwl">' + FX + '</div>' + gr(K.f, 24, 1, 'Graph von f') + '</div>';
    var karten = ord.map(function (j, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + gr(K.k[j], 16, 2, 'Graph ' + GW.buchst(i)) + '</div>'; }).join('');
    var richtig = GW.buchst(ord.indexOf(0)), vers = GW.buchst(ord.indexOf(1));
    var felder = [GW.wahl('a', 'Passender Graph:', ord.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), { klein: true, beamer: false })];
    var tipp = 'Zwei Bedingungen: <i>J</i> ′ = <i>f</i> (wo <i>f</i> positiv ist, steigt <i>J</i>) und <i>J</i>(' + z(p.u) + ') = 0 (untere Grenze).';
    return {
      frage: 'Oben ist der Graph von <i>f</i> abgebildet. Welcher Graph gehört zur Integralfunktion ' + JX + ' = ' + GW.integral(mm(p.u), X, '<i>f</i>(<i>t</i>)', 't') + '?',
      term: '', bild: oben + '<div class="zuord"><div class="zr bk">' + karten + '</div></div>', felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function (f, w) { return w.a === vers ? 'Die Steigung passt, aber dieser Graph hat bei ' + X + ' = ' + z(p.u) + ' keine Nullstelle. An der unteren Grenze ist <i>J</i> immer 0.' : tipp; }); },
      loesung: 'Graph ' + richtig, weg: ['<i>J</i> steigt, wo <i>f</i> > 0 ist, und fällt, wo <i>f</i> < 0 ist.'.replace(/ < /g, ' &lt; ').replace(/ > /g, ' &gt; '), '<i>J</i>(' + z(p.u) + ') = 0: Der Graph schneidet oder berührt die <i>x</i>-Achse bei ' + X + ' = ' + z(p.u) + '.', 'Beides erfüllt nur Graph ' + richtig + '.'],
      muster: { a: richtig }, sig: 'ij|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ij', op: 'zuordnen', afb: 'II', k: ['K4', 'K1'], fehler: ['Nullstelle an der unteren Grenze übersehen', 'Ableitung statt Integralfunktion gewählt', 'Steigen und Fallen vertauscht'],
    nr: 269, titel: 'Vom Graphen von f auf die Integralfunktion', jg: 13, lb: '1', thema: 'Integralfunktion', make: ij,
    gen: function (r) {
      for (;;) {
        var p = { c: r.chance(0.6) ? [r.int(-4, 4), r.pick([-2, -1, 1, 2])] : [r.int(-4, 4), r.int(-2, 2), r.pick([-1, 1])], u: r.int(-2, 2), d: r.pick([-3, -2, 2, 3]), mix: r.int(0, 1e9) }, K = ijKarten(p), alle = [K.f].concat(K.k), ok = true;
        alle.forEach(function (f) { var n = 0; for (var x = -4; x <= 4; x += 0.1) { var y = f(x); if (y > -3.8 && y < 3.8) n++; } if (n < 28) ok = false; });
        for (var i = 0; i < 4 && ok; i++) for (var j = i + 1; j < 4; j++) { var d = 0; for (var x2 = -3.5; x2 <= 3.5; x2 += 0.5) { var a = Math.max(-4.5, Math.min(4.5, K.k[i](x2))), b = Math.max(-4.5, Math.min(4.5, K.k[j](x2))); if (Math.abs(a - b) > 0.6) d++; } if (d < 5) ok = false; }
        if (ok) return ij(p);
      }
    } });
  GW.mehr.ij = GTR;

  /* ===== ik – Fläche zwischen Graph und x-Achse =====  p = { v: 'par', k, r, s } | { v: 'lin', k, q, u, o } | { v: 'kub', k, a, o } */
  function ik(p) {
    var c, u, o, soll, fallen, weg, F, k = p.k;
    if (p.v === 'par') { c = [k * p.r * p.s, -k * (p.r + p.s), k]; u = p.r; o = p.s; F = pInt(c); var w0 = pW(F, o).sub(pW(F, u)); soll = w0.abs();
      fallen = [{ v: w0, tipp: 'Der Wert des Integrals ist negativ, weil die Fläche unter der <i>x</i>-Achse liegt. Ein Flächeninhalt ist positiv: Betrag nehmen.' }];
      weg = ['Nullstellen: ' + H(pT(c)) + ' = 0 ⇔ ' + X + ' = ' + z(u) + ' oder ' + X + ' = ' + z(o), I(mm(u), mm(o), pT(c)) + ' = ' + Kl(pT(F), mm(u), mm(o)) + ' = ' + z(w0), '<i>A</i> = ' + z(soll)];
    } else {
      var n; if (p.v === 'lin') { c = [-2 * k * p.q, 2 * k]; n = p.q; u = p.u; } else { c = [-3 * k * p.a * p.a, 0, 3 * k]; n = p.a; u = 0; }
      o = p.o; F = pInt(c); var a1 = pW(F, n).sub(pW(F, u)), a2 = pW(F, o).sub(pW(F, n)), ges = a1.add(a2); soll = a1.abs().add(a2.abs());
      fallen = [{ v: ges, tipp: '<i>f</i> hat in [' + z(u) + ';\u00A0' + z(o) + '] eine Nullstelle. Dort aufteilen, sonst heben sich Flächenstücke gegenseitig auf.' }, { v: ges.neg(), tipp: '<i>f</i> hat in [' + z(u) + ';\u00A0' + z(o) + '] eine Nullstelle. Dort aufteilen und die Beträge addieren.' }, { v: ges.abs(), tipp: 'An der Nullstelle ' + X + ' = ' + z(n) + ' aufteilen und die Beträge addieren.' }];
      weg = ['Nullstelle von <i>f</i> in [' + z(u) + ';\u00A0' + z(o) + ']: ' + X + ' = ' + z(n) + ' (Vorzeichenwechsel) ⇒ aufteilen', I(mm(u), mm(n), pT(c)) + ' = ' + z(a1) + ' und ' + I(mm(n), mm(o), pT(c)) + ' = ' + z(a2), '<i>A</i> = ' + z(a1.abs()) + ' + ' + z(a2.abs()) + ' = ' + z(soll)];
    }
    var tipp = 'Nullstellen von <i>f</i> bestimmen, von Nullstelle zu Nullstelle integrieren und die Beträge addieren.';
    return {
      frage: p.v === 'par' ? 'Berechnen Sie den Inhalt der Fläche, die der Graph von <i>f</i> mit der <i>x</i>-Achse einschließt.' : 'Berechnen Sie den Inhalt der Fläche zwischen dem Graphen von <i>f</i> und der <i>x</i>-Achse über dem Intervall [' + z(u) + ';\u00A0' + z(o) + '].',
      term: FX + ' = ' + H(pT(c)), felder: [{ id: 'a', art: 'zahl', vor: '<i>A</i> =' }], tipp: tipp,
      pruefe: function (w) { return pruefQ(w.a, soll, fallen, tipp); },
      loesung: '<i>A</i> = ' + z(soll), weg: weg, muster: { a: soll.toString() }, sig: 'ik|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ik', op: 'berechnen', afb: 'II', k: ['K5', 'K2'], fehler: ['Über die Nullstelle hinweg integriert', 'Negativen Flächeninhalt angegeben', 'Nullstellen falsch bestimmt'],
    nr: 270, titel: 'Fläche zwischen Graph und x-Achse', jg: 13, lb: '1', thema: 'Flächenberechnung', make: ik,
    gen: function (r) {
      var v = r.pick(['par', 'lin', 'kub', 'kub']);
      if (v === 'par') { var a = r.int(-3, 2); return ik({ v: v, k: r.pick([1, 1, 2, -1, -2, 3]), r: a, s: a + r.int(1, 4) }); }
      if (v === 'lin') { var q = r.int(-1, 3); return ik({ v: v, k: r.pick([1, 2, -1]), q: q, u: q - r.int(1, 3), o: q + r.int(1, 4) }); }
      var b = r.int(1, 2); return ik({ v: v, k: r.pick([1, 1, 2, -1]), a: b, o: b + r.int(1, 2) });
    } });
  GW.mehr.ik = GTR;

  /* ===== il – Fläche zwischen zwei Graphen =====  p = { k, r, s, m, t }   f − g = k(x − r)(x − s), g(x) = mx + t */
  function il(p) {
    var cf = [p.t + p.k * p.r * p.s, p.m - p.k * (p.r + p.s), p.k], cg = [p.t, p.m], d = [p.k * p.r * p.s, -p.k * (p.r + p.s), p.k], D = pInt(d), w0 = pW(D, p.s).sub(pW(D, p.r)), soll = w0.abs();
    var Ff = pInt(cf), nurF = pW(Ff, p.s).sub(pW(Ff, p.r));
    var fallen = [{ v: w0, tipp: 'Ein Flächeninhalt ist positiv: Betrag nehmen (oder obere minus untere Funktion integrieren).' }, { v: nurF, tipp: 'Das ist nur ' + GW.integral(mm(p.r), mm(p.s), FX) + '. Integriert wird die Differenz ' + FX + ' ' + M + ' ' + GX + '.' }];
    var tipp = 'Schnittstellen aus ' + FX + ' = ' + GX + ' bestimmen, dann die Differenz ' + FX + ' ' + M + ' ' + GX + ' zwischen den Schnittstellen integrieren.';
    return {
      frage: 'Berechnen Sie den Inhalt der Fläche, die die Graphen von <i>f</i> und <i>g</i> einschließen.', term: '<span class="nw">' + FX + ' = ' + H(pT(cf)) + ',</span> <span class="nw">' + GX + ' = ' + H(pT(cg)) + '</span>', felder: [{ id: 'a', art: 'zahl', vor: '<i>A</i> =' }], tipp: tipp,
      pruefe: function (w) { return pruefQ(w.a, soll, fallen, tipp); },
      loesung: '<i>A</i> = ' + z(soll),
      weg: [FX + ' ' + M + ' ' + GX + ' = ' + H(pT(d)) + ' = 0 ⇔ ' + X + ' = ' + z(p.r) + ' oder ' + X + ' = ' + z(p.s), I(mm(p.r), mm(p.s), pT(d)) + ' = ' + Kl(pT(D), mm(p.r), mm(p.s)) + ' = ' + z(w0), '<i>A</i> = ' + z(soll)],
      muster: { a: soll.toString() }, sig: 'il|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'il', op: 'berechnen', afb: 'II', k: ['K5', 'K2'], fehler: ['Nur eine Funktion integriert', 'Negativen Flächeninhalt angegeben', 'Klammer bei f − g vergessen'],
    nr: 271, titel: 'Fläche zwischen zwei Graphen', jg: 13, lb: '1', thema: 'Flächenberechnung', make: il,
    gen: function (r) { var a = r.int(-2, 2); return il({ k: r.pick([1, 1, -1, 2, -2]), r: a, s: a + r.int(1, 4), m: r.int(-3, 3), t: r.int(-3, 4) }); } });
  GW.mehr.il = GTR;

  /* ===== im – uneigentliches Integral =====  p = { v, a, b, mix } */
  var OO = '+∞', KEIN = 'kein endlicher Wert';
  function im(p) {
    var a = p.a, b = p.b, u, o, f, wert, F, grund, opt, gr;
    if (p.v === 'pot') { u = String(b); o = OO; f = a + '/x^2'; wert = Q(a, b); F = '-' + a + '/x'; gr = 'Für <i>b</i> → +∞ strebt ' + GW.frac(String(a), '<i>b</i>') + ' gegen 0.'; opt = [wert, wert.neg(), Q(a), Q(2 * a, b * b * b), Q(0)]; }
    else if (p.v === 'pot3') { u = '1'; o = OO; f = 2 * a + '/x^3'; wert = Q(a); F = '-' + a + '/x^2'; gr = 'Für <i>b</i> → +∞ strebt ' + GW.frac(String(a), '<i>b</i><sup>2</sup>') + ' gegen 0.'; opt = [wert, Q(2 * a), Q(a).neg(), Q(6 * a), Q(0)]; }
    else if (p.v === 'exp') { u = '0'; o = OO; f = kz(a, 'e^(' + kz(-b, 'x') + ')'); wert = Q(a, b); F = kz(Q(-a, b), 'e^(' + kz(-b, 'x') + ')'); gr = 'Für große obere Grenzen strebt der <i>e</i>-Term gegen 0; übrig bleibt der Wert bei 0.'; opt = [wert, wert.neg(), Q(a), Q(a * b), Q(0)]; }
    else if (p.v === 'links') { u = M + '∞'; o = '0'; f = kz(a, b === 1 ? 'e^x' : 'e^(' + b + 'x)'); wert = Q(a, b); F = kz(Q(a, b), b === 1 ? 'e^x' : 'e^(' + b + 'x)'); gr = 'Für <i>x</i> → ' + M + '∞ strebt der <i>e</i>-Term gegen 0; übrig bleibt der Wert bei 0.'; opt = [wert, wert.neg(), Q(a * b), Q(0), Q(a)]; }
    else if (p.v === 'wurz') { u = '0'; o = String(b * b); f = a + '/sqrt(x)'; wert = Q(2 * a * b); F = 2 * a + 'sqrt(x)'; gr = '<i>f</i> ist bei 0 nicht definiert, aber 2√<i>x</i> strebt für <i>x</i> → 0 gegen 0.'; opt = [wert, Q(a * b), Q(a, b), Q(0)]; }
    else if (p.v === 'kehr') { u = '1'; o = OO; f = a + '/x'; wert = null; F = kz(a, 'ln(x)'); gr = 'ln <i>b</i> wächst für <i>b</i> → +∞ über jede Grenze.'; opt = [Q(a), Q(0), Q(-a)]; }
    else if (p.v === 'wurzoo') { u = '1'; o = OO; f = a + '/sqrt(x)'; wert = null; F = 2 * a + 'sqrt(x)'; gr = '√<i>b</i> wächst für <i>b</i> → +∞ über jede Grenze, obwohl <i>f</i>(<i>x</i>) gegen 0 strebt.'; opt = [Q(2 * a), Q(0), Q(-2 * a)]; }
    else { u = '0'; o = '1'; f = a + '/x^2'; wert = null; F = '-' + a + '/x'; gr = GW.frac('1', '<i>x</i>') + ' wächst für <i>x</i> → 0 (<i>x</i> > 0) über jede Grenze.'.replace(' > ', ' &gt; '); opt = [Q(-a), Q(a), Q(0)]; }
    var w = [], h = [];
    opt.forEach(function (q) { if (w.indexOf(q.toString()) < 0 && w.length < 3) { w.push(q.toString()); h.push(z(q)); } });
    var ord = GW.rng(p.mix).shuffle(w.map(function (_, i) { return i; }));
    var O = ord.map(function (i, k) { return { w: GW.buchst(k), h: h[i], q: w[i] }; }).concat([{ w: GW.buchst(w.length), h: KEIN, q: 'kein' }]);
    var soll = wert ? wert.toString() : 'kein', richtig = O.filter(function (x) { return x.q === soll; })[0].w;
    var felder = [GW.wahl('a', 'Wert des Integrals', O.map(function (x) { return { w: x.w, h: x.h }; }))];
    var tipp = 'Erst mit einer festen Grenze integrieren (Stammfunktion ' + H(F) + '), dann den Grenzwert bilden. Bleibt er endlich?';
    return {
      frage: 'Welchen Wert hat das uneigentliche Integral?', term: I(u, o, f), felder: felder, tipp: tipp,
      pruefe: function (e) { return GW.pruefWahl(e, felder, { a: richtig }, function () { return wert && O.filter(function (x) { return x.w === e.a; })[0].q === 'kein' ? 'Der Grenzwert existiert hier: ' + gr : tipp; }); },
      loesung: wert ? I(u, o, f) + ' = ' + z(wert) : 'Das Integral hat keinen endlichen Wert.', weg: ['Stammfunktion: ' + FF + ' = ' + H(F), gr, wert ? 'Wert: ' + z(wert) : 'Es gibt keinen endlichen Grenzwert.'],
      muster: { a: richtig }, sig: 'im|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'im', op: 'bestimmen', afb: 'II', k: ['K5', 'K1'], fehler: ['Aus f(x) → 0 auf einen endlichen Wert geschlossen', 'Vorzeichen der unteren Grenze', 'Grenzwert der Stammfunktion falsch'],
    nr: 272, titel: 'Uneigentliches Integral', jg: 13, lb: '1', thema: 'Integralrechnung', make: im,
    gen: function (r) { var v = r.pick(['pot', 'pot3', 'exp', 'exp', 'links', 'wurz', 'kehr', 'wurzoo', 'pol']); return im({ v: v, a: r.int(v === 'pot' ? 1 : 1, 6), b: v === 'wurz' ? r.int(1, 4) : v === 'pot' ? r.int(1, 4) : v === 'exp' || v === 'links' ? r.int(1, 4) : 1, mix: r.int(0, 1e9) }); } });

  /* ===== io – Gesamtänderung im Sachzusammenhang =====  p = { v: 'brems', v0, a } | { v: 'becken', B, a, b, T } */
  function io(p) {
    var frage, term, soll, fallen, weg, tipp, felder;
    if (p.v === 'brems') {
      var tE = p.v0 / p.a, f = S([[-p.a, 't'], [p.v0, '']]); f = p.v0 + '-' + kz(p.a, 't'); soll = Q(p.v0 * p.v0, 2 * p.a);
      frage = 'Ein Auto bremst bis zum Stillstand. Für seine Geschwindigkeit gilt <i>v</i>(<i>t</i>) (<i>t</i> in s, <i>v</i> in m/s). Berechnen Sie den Weg, den es dabei zurücklegt.'; term = '<i>v</i>(<i>t</i>) = ' + H(f);
      tipp = 'Der Weg ist das Integral über die Geschwindigkeit. Erst mit <i>v</i>(<i>t</i>) = 0 ausrechnen, wann das Auto steht.';
      fallen = [{ v: Q(p.v0 * tE), tipp: 'So weit käme das Auto ohne Bremsen. Die Geschwindigkeit nimmt ab: über <i>v</i>(<i>t</i>) integrieren.' }, { v: Q(tE), tipp: 'Das ist die Zeit bis zum Stillstand. Gesucht ist der Weg.' }];
      weg = ['Stillstand: ' + H(f) + ' = 0 ⇔ ' + T + ' = ' + tE, I('0', String(tE), f, 't') + ' = ' + GW.stammGrenzen(H(p.v0 + 't-' + kz(Q(p.a, 2), 't^2')), '0', String(tE)) + ' = ' + z(soll)];
      felder = [{ id: 'a', art: 'zahl', vor: '<i>s</i> =', nach: 'm' }];
    } else {
      var g = S([[2 * p.a, 't'], [p.b, '']]), aend = p.a * p.T * p.T + p.b * p.T, rT = 2 * p.a * p.T + p.b; soll = Q(p.B + aend);
      frage = 'In einem Becken sind zu Beginn ' + p.B + ' m³ Wasser. Die momentane Änderungsrate der Wassermenge ist <i>r</i>(<i>t</i>) (<i>t</i> in Stunden, <i>r</i> in m³ pro Stunde). Berechnen Sie die Wassermenge nach ' + p.T + ' Stunden.'; term = '<i>r</i>(<i>t</i>) = ' + H(g);
      tipp = 'Das Integral über die Änderungsrate ist die gesamte Änderung. Neuer Bestand = Anfangsbestand + Änderung.';
      fallen = [{ v: Q(aend), tipp: 'Das ist nur die Änderung. Der Anfangsbestand ' + p.B + ' m³ kommt noch dazu.' }, { v: Q(p.B + rT), tipp: '<i>r</i>(' + p.T + ') ist nur die momentane Änderungsrate am Ende. Die gesamte Änderung ist das Integral über <i>r</i>.' }, { v: Q(rT), tipp: '<i>r</i>(' + p.T + ') ist nur die momentane Änderungsrate am Ende. ' + tipp }, { v: Q(p.B + rT * p.T), tipp: 'Die Änderungsrate ist nicht konstant: integrieren statt multiplizieren.' }];
      weg = ['Änderung: ' + I('0', String(p.T), g, 't') + ' = ' + GW.stammGrenzen(H(S([[p.a, 't^2'], [p.b, 't']])), '0', String(p.T)) + ' = ' + z(aend), 'Wassermenge: ' + p.B + ' + ' + zk(aend) + ' = ' + z(soll) + ' (in m³)'];
      felder = [{ id: 'a', art: 'zahl', vor: 'Wassermenge:', nach: 'm³' }];
    }
    return { frage: frage, term: term, felder: felder, tipp: tipp, pruefe: function (w) { return pruefQ(w.a, soll, fallen, tipp); }, loesung: (p.v === 'brems' ? '<i>s</i> = ' + z(soll) + ' m' : z(soll) + ' m³'), weg: weg, muster: { a: soll.toString() }, sig: 'io|' + JSON.stringify(p), daten: p };
  }
  GW.typ({ id: 'io', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Anfangsbestand vergessen', 'Momentane Änderungsrate mit der Gesamtänderung verwechselt', 'Mit konstanter Rate gerechnet'],
    nr: 273, titel: 'Gesamtänderung aus der Änderungsrate', jg: 13, lb: '1', thema: 'Integral im Sachzusammenhang', make: io,
    gen: function (r) {
      if (r.chance(0.4)) { var a = r.pick([4, 5, 6, 8]); return io({ v: 'brems', a: a, v0: a * r.int(2, 6) }); }
      for (;;) { var p = { v: 'becken', B: 10 * r.int(4, 20), a: r.intNZ(-3, 3), b: r.intNZ(-12, 12), T: r.int(2, 6) }, ok = true; for (var t = 0; t <= p.T; t += 0.25) if (p.B + p.a * t * t + p.b * t < 5) ok = false; if (ok && p.a * p.T + p.b !== 0) return io(p); }
    } });

  /* ===== ip – Rotationsvolumen um die x-Achse =====  p = { v: 'wurz'|'lin'|'wverl'|'ex'|'kehr'|'quad', a, b } */
  function ip(p) {
    var a = p.a, b = p.b, u = '0', o = String(b), f, f2, F, V, IF;   // V = Vq · π; IF = ∫ f(x) dx (falls einfach), für die Falle π · ∫ f
    if (p.v === 'wurz') { f = kz(a, 'sqrt(x)'); f2 = kz(a * a, 'x'); F = kz(Q(a * a, 2), 'x^2'); V = Q(a * a * b * b, 2); }
    else if (p.v === 'lin') { f = kz(a, 'x'); f2 = kz(a * a, 'x^2'); F = kz(Q(a * a, 3), 'x^3'); V = Q(a * a * b * b * b, 3); IF = Q(a * b * b, 2); }
    else if (p.v === 'wverl') { f = 'sqrt(x+' + a + ')'; f2 = 'x+' + a; F = '1/2x^2+' + kz(a, 'x'); V = Q(b * b, 2).add(Q(a * b)); }
    else if (p.v === 'ex') { f = kz(a, 'e^x'); f2 = kz(a * a, 'e^(2x)'); F = kz(Q(a * a, 2), 'e^(2x)'); V = Q(a * a * (b * b - 1), 2); o = 'ln\u202F' + b; IF = Q(a * (b - 1)); }
    else if (p.v === 'kehr') { f = a + '/x'; f2 = a * a + '/x^2'; F = '-' + a * a + '/x'; V = Q(a * a * (b - 1), b); u = '1'; }
    else { f = kz(a, 'x^2'); f2 = kz(a * a, 'x^4'); F = kz(Q(a * a, 5), 'x^5'); V = Q(a * a * Math.pow(b, 5), 5); IF = Q(a * b * b * b, 3); }
    var pi = function (q) { return q.d === 1 ? kz(q, 'pi') : q.n === 1 ? 'pi/' + q.d : '(' + q.n + 'pi)/' + q.d; }, soll = pi(V);
    var fallen = [{ v: V.val(), tipp: 'Der Faktor π fehlt: ' + '<i>V</i> = π · ' + GW.integral('<i>a</i>', '<i>b</i>', '(' + FX + ')<sup>2</sup>') + '.' }, { v: 2 * Math.PI * V.val(), tipp: 'Vor dem Integral steht π, nicht 2π.' }];
    if (IF) { fallen.push({ v: IF.val() * Math.PI, tipp: 'Integriert wird das Quadrat (' + FX + ')², nicht ' + FX + '.' }); fallen.push({ v: IF.val() * IF.val() * Math.PI, tipp: 'Erst ' + FX + ' quadrieren, dann integrieren – nicht umgekehrt.' }); }
    if (a > 1 && p.v !== 'wverl') fallen.push({ v: Math.PI * V.val() / a, tipp: 'Beim Quadrieren auch den Faktor ' + a + ' quadrieren.' });
    var tipp = '<i>V</i> = π · ' + GW.integral('<i>a</i>', '<i>b</i>', '(' + FX + ')<sup>2</sup>') + ': erst quadrieren, dann integrieren.';
    return {
      frage: 'Der Graph von <i>f</i> rotiert über dem Intervall [' + u + ';\u00A0' + o + '] um die <i>x</i>-Achse. Berechnen Sie das Volumen des Rotationskörpers exakt.', term: FX + ' = ' + H(f), felder: [FK('<i>V</i> =')], tipp: tipp,
      pruefe: function (w) { return pruefK(w, V.val() * Math.PI, fallen, tipp); },
      loesung: '<i>V</i> = ' + H(soll), weg: ['(' + FX + ')<sup>2</sup> = ' + H(f2), '<i>V</i> = π · ' + I(u, o, f2) + ' = π · ' + Kl(F, u, o) + ' = π · ' + z(V) + ' = ' + H(soll)],
      muster: { a: soll }, sig: 'ip|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ip', op: 'berechnen', afb: 'II', k: ['K5', 'K4'], fehler: ['Faktor π vergessen', 'f nicht quadriert', 'Erst integriert, dann quadriert'],
    nr: 274, titel: 'Rotationsvolumen um die x-Achse', jg: 13, lb: '1', thema: 'Rotationskörper', make: ip,
    gen: function (r) {
      var v = r.pick(['wurz', 'wurz', 'lin', 'wverl', 'ex', 'kehr', 'quad']);
      return ip({ v: v, a: v === 'wurz' || v === 'lin' || v === 'kehr' ? r.int(1, 3) : v === 'wverl' ? r.int(1, 5) : r.int(1, 2), b: v === 'quad' ? r.int(1, 2) : v === 'wurz' || v === 'wverl' ? r.int(1, 6) : v === 'lin' ? r.int(1, 4) : r.int(2, 5) });
    } });

  /* ===== iq – Fehler finden =====  p = { v: 'nst'|'e0'|'quad'|'grenz', a, b } */
  var ARTEN = [{ w: 'nst', h: 'Über eine Nullstelle hinweg integriert' }, { w: 'e0', h: '<i>e</i><sup>0</sup> = 0 gerechnet' }, { w: 'quad', h: 'Quadrat beim Rotationsvolumen vergessen' }, { w: 'grenz', h: 'Obere und untere Grenze vertauscht' }];
  function iqZ(p, falsch) {
    var a = p.a, b = p.b, c, F, w;
    if (p.v === 'nst') { c = [-3 * a * a, 0, 3]; F = pT(pInt(c)); var g = b * b * b - 3 * a * a * b, n = -2 * a * a * a;
      return falsch ? [FF + ' = ' + H(F), '<i>A</i> = |' + I('0', String(b), pT(c)) + '|', '<i>A</i> = |<i>F</i>(' + b + ') ' + M + ' <i>F</i>(0)|', '<i>A</i> = ' + Math.abs(g)]
        : [FF + ' = ' + H(F), 'Nullstelle ' + X + ' = ' + a + ': <i>A</i> = |' + I('0', String(a), pT(c)) + '| + |' + I(String(a), String(b), pT(c)) + '|', '<i>A</i> = |<i>F</i>(' + a + ') ' + M + ' <i>F</i>(0)| + |<i>F</i>(' + b + ') ' + M + ' <i>F</i>(' + a + ')|', '<i>A</i> = ' + -n + ' + ' + (g - n) + ' = ' + (g - 2 * n)]; }
    if (p.v === 'e0') { F = kz(a, 'e^x'); return [FF + ' = ' + H(F), 'Wert = <i>F</i>(' + b + ') ' + M + ' <i>F</i>(0)', 'Wert = ' + H(kz(a, 'e^' + b)) + ' ' + M + ' ' + (falsch ? '0' : a), 'Wert = ' + H(kz(a, 'e^' + b) + (falsch ? '' : '-' + a))]; }
    if (p.v === 'quad') { var f = kz(a, 'x'), f2 = kz(a * a, 'x^2'), V = falsch ? Q(a * b * b, 2) : Q(a * a * b * b * b, 3), G_ = falsch ? kz(Q(a, 2), 'x^2') : kz(Q(a * a, 3), 'x^3');
      return ['<i>V</i> = π · ' + I('0', String(b), falsch ? f : f2), '<i>V</i> = π · ' + Kl(G_, '0', String(b)), '<i>V</i> = π · (' + z(V) + ' ' + M + ' 0)', '<i>V</i> = ' + H(V.d === 1 ? kz(V, 'pi') : V.n === 1 ? 'pi/' + V.d : '(' + V.n + 'pi)/' + V.d)]; }
    c = [a, 2]; w = b * b - 1 + a * (b - 1); F = pInt(c);
    var o = pW(F, b), u = pW(F, 1);
    return [FF + ' = ' + H(pT(F)), 'Wert = <i>F</i>(' + (falsch ? 1 : b) + ') ' + M + ' <i>F</i>(' + (falsch ? b : 1) + ')', 'Wert = ' + z(falsch ? u : o) + ' ' + M + ' ' + zk(falsch ? o : u), 'Wert = ' + z(falsch ? -w : w)];
  }
  function iq(p) {
    var a = p.a, b = p.b, term = p.v === 'nst' ? 'Flächeninhalt zwischen dem Graphen von ' + FX + ' = ' + H(pT([-3 * a * a, 0, 3])) + ' und der <i>x</i>-Achse über [0; ' + b + ']' : p.v === 'e0' ? 'Wert von ' + I('0', String(b), kz(a, 'e^x')) : p.v === 'quad' ? 'Volumen bei Rotation des Graphen von ' + FX + ' = ' + H(kz(a, 'x')) + ' über [0; ' + b + '] um die <i>x</i>-Achse' : 'Wert von ' + I('1', String(b), pT([a, 2]));
    return GW.fehlerAufgabe({ term: term, schritte: iqZ(p, true), k: { nst: 2, e0: 3, quad: 1, grenz: 2 }[p.v], art: p.v, arten: ARTEN, richtig: iqZ(p, false), sig: 'iq|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'iq', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Über die Nullstelle integriert', 'e⁰ = 0', 'f statt f² beim Volumen', 'Grenzen vertauscht'],
    nr: 275, titel: 'Fehler finden: Integral', jg: 13, lb: '1', thema: 'Integralrechnung', make: iq,
    gen: function (r) {
      var v = r.pick(['nst', 'e0', 'quad', 'grenz']);
      if (v === 'nst') { var a = r.int(1, 2); return iq({ v: v, a: a, b: a + r.int(1, 3) }); }
      if (v === 'quad') { for (;;) { var p = { v: v, a: r.int(1, 4), b: r.int(1, 4) }; if (2 * p.a * p.b !== 3) return iq(p); } }
      if (v === 'grenz') { for (;;) { var q = { v: v, a: r.intNZ(-4, 5), b: r.int(2, 5) }; if (q.b + 1 + q.a !== 0) return iq(q); } }
      return iq({ v: v, a: r.int(2, 6), b: r.int(2, 4) });
    } });

  /* ===== ir – Entscheiden und begründen ===== */
  function ir(p) {
    var o = { sig: 'ir|' + JSON.stringify(p), daten: p, sie: true, tippWf: 'Die Entscheidung stimmt noch nicht. An einem einfachen Beispiel überlegen.' }, n = p.n;
    if (p.t === 'stamm') { o.aussage = 'Jede Stammfunktion von <i>f</i>(<i>x</i>) = 2<i>x</i> ist auch eine Integralfunktion von <i>f</i>.'; o.wahr = false;
      o.R = 'Gegenbeispiel ' + FF + ' = <i>x</i><sup>2</sup> + ' + n + ': Diese Stammfunktion hat keine Nullstelle, eine Integralfunktion ist aber an der unteren Grenze immer 0.';
      o.G = 'Für beide gilt, dass ihre Ableitung <i>f</i> ist, also sind beide Begriffe gleichbedeutend.';
      o.S = 'Zu <i>f</i> gibt es unendlich viele Stammfunktionen, die sich um eine Konstante unterscheiden.'; o.warumS = 'Das stimmt, zeigt aber noch nicht, dass eine davon keine Integralfunktion ist.';
    } else if (p.t === 'intst') { o.aussage = 'Jede Integralfunktion einer stetigen Funktion <i>f</i> ist eine Stammfunktion von <i>f</i>.'; o.wahr = true;
      o.R = 'Nach dem Hauptsatz ist die Ableitung der Integralfunktion der Integrand: <i>J</i> ′(<i>x</i>) = <i>f</i>(<i>x</i>).';
      o.G = 'Eine Integralfunktion gibt Flächeninhalte an, eine Stammfunktion nicht.';
      o.S = 'Jede Integralfunktion hat an der unteren Grenze eine Nullstelle.'; o.warumS = 'Das stimmt, sagt aber nichts über die Ableitung.';
    } else if (p.t === 'null') { o.aussage = 'Ist ' + GW.integral(M + n, String(n), FX) + ' = 0, so ist <i>f</i>(<i>x</i>) = 0 für alle <i>x</i> aus [' + M + n + ';\u00A0' + n + '].'; o.wahr = false;
      o.R = 'Gegenbeispiel <i>f</i>(<i>x</i>) = <i>x</i>: Die Flächen links und rechts von 0 sind gleich groß, eine unter, eine über der <i>x</i>-Achse. Die Bilanz ist 0.';
      o.G = 'Hat die Fläche den Inhalt 0, muss der Graph auf der <i>x</i>-Achse liegen.';
      o.S = 'Für <i>f</i>(<i>x</i>) = 0 hat das Integral den Wert 0.'; o.warumS = 'Das stimmt, ist aber die Umkehrung der Aussage.';
    } else if (p.t === 'neg') { o.aussage = 'Verläuft der Graph von <i>f</i> über [0; ' + n + '] ganz unter der <i>x</i>-Achse, so ist ' + GW.integral('0', String(n), FX) + ' negativ.'; o.wahr = true;
      o.R = 'Das Integral ist eine Flächenbilanz: Flächen unter der <i>x</i>-Achse zählen negativ, und hier gibt es nur solche.';
      o.G = 'Ein Integral gibt einen Flächeninhalt an, und der ist nie negativ.';
      o.S = 'Der Inhalt der Fläche ist ' + '|' + GW.integral('0', String(n), FX) + '|.'; o.warumS = 'Das stimmt, sagt aber nichts über das Vorzeichen des Integrals.';
    } else if (p.t === 'nst') { o.aussage = 'Die Integralfunktion ' + JX + ' = ' + GW.integral(String(n), X, '<i>f</i>(<i>t</i>)', 't') + ' hat mindestens eine Nullstelle.'; o.wahr = true;
      o.R = 'An der unteren Grenze gilt <i>J</i>(' + n + ') = ' + GW.integral(String(n), String(n), '<i>f</i>(<i>t</i>)', 't') + ' = 0.';
      o.G = 'Das hängt von <i>f</i> ab: Hat <i>f</i> keine Nullstelle, hat auch <i>J</i> keine.';
      o.S = 'Die Ableitung von <i>J</i> ist <i>f</i>.'; o.warumS = 'Das stimmt, sagt aber nichts über Nullstellen von <i>J</i>.';
    } else { o.aussage = 'Eine Fläche, die sich ins Unendliche erstreckt, hat immer einen unendlich großen Inhalt.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + GW.integral('1', OO, GW.frac(String(n), '<i>x</i><sup>2</sup>')) + ' = ' + n + '. Die Fläche ist unbegrenzt, ihr Inhalt aber endlich.';
      o.G = 'Gegen unendlich kommt immer noch Fläche dazu, also wächst der Inhalt über jede Grenze.';
      o.S = 'Für <i>f</i>(<i>x</i>) = ' + GW.frac(String(n), '<i>x</i>') + ' strebt der Graph für <i>x</i> → +∞ gegen die <i>x</i>-Achse.'; o.warumS = 'Das stimmt, aber gerade bei dieser Funktion ist der Inhalt unendlich groß – kein Gegenbeispiel.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ir', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Integralfunktion und Stammfunktion gleichgesetzt', 'Integral mit Flächeninhalt verwechselt', 'Unbegrenzte Fläche = unendlicher Inhalt'],
    nr: 276, titel: 'Entscheiden und begründen: Integral', jg: 13, lb: '1', thema: 'Integralrechnung', make: ir,
    gen: function (r) { return ir({ t: r.pick(['stamm', 'stamm', 'intst', 'null', 'neg', 'nst', 'unend']), n: r.int(1, 6), mix: r.int(0, 1e9) }); } });

  /* ===== it – Umkehraufgabe: Funktion zu einem Integralwert =====  p = { v: 'null'|'wert', u, o, W } */
  function simpson(ast, u, o) {
    var n = 2400, h = (o - u) / n, s = 0;
    for (var i = 0; i <= n; i++) { var y = GW.fWert(ast, u + i * h); if (!isFinite(y) || Math.abs(y) > 1e7) return NaN; s += y * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); }
    return s * h / 3;
  }
  function it(p) {
    var u = p.u, o = p.o, W = p.W, c = p.v === 'null' ? [-(u + o), 2] : null;
    if (!c) { var d = o * o - u * u; c = d !== 0 ? [Q(0), Q(2 * W, d)] : [Q(W, o - u), Q(1)]; }
    var mus = pT(c), in_ = GW.integral(mm(u), mm(o), FX);
    var tipp = p.v === 'null' ? 'Die Flächen über und unter der <i>x</i>-Achse müssen sich ausgleichen, zum Beispiel bei einer Geraden mit Nullstelle in der Mitte des Intervalls.' : 'Mit einer einfachen Funktion wie <i>f</i>(<i>x</i>) = <i>ax</i> beginnen, integrieren und den Faktor <i>a</i> anpassen.';
    return {
      frage: 'Geben Sie den Term einer nicht konstanten Funktion <i>f</i> an, für die gilt:', term: in_ + ' = ' + mm(W), felder: [FT(FX + ' =')], tipp: tipp,
      pruefe: function (w) {
        var r = GW.leseF(w.a, ['x']); if (r.fehler) return leerOder(r);
        var y0 = GW.fWert(r.ast, u + 0.137 * (o - u)), konst = [0.291, 0.418, 0.667, 0.853].every(function (s) { return Math.abs(GW.fWert(r.ast, u + s * (o - u)) - y0) < 1e-9; });
        var v = simpson(r.ast, u, o);
        if (isNaN(v)) return { ok: false, tipp: 'Diese Funktion ist nicht auf dem ganzen Intervall [' + z(u) + ';\u00A0' + z(o) + '] definiert.' };
        if (konst) return { ok: false, tipp: 'Diese Funktion ist auf dem Intervall konstant. Gesucht ist eine nicht konstante Funktion.' };
        if (Math.abs(v - W) < 1e-6 * Math.max(1, Math.abs(W))) return { ok: true };
        return { ok: false, tipp: 'Bei dieser Funktion hat das Integral ungefähr den Wert ' + GW.zahl(Math.round(v * 100) / 100) + ', nicht ' + mm(W) + '. ' + tipp };
      },
      loesung: 'zum Beispiel ' + FX + ' = ' + H(mus) + ' (viele Lösungen sind möglich)',
      weg: [tipp, 'Probe: ' + I(mm(u), mm(o), mus) + ' = ' + Kl(pT(pInt(c)), mm(u), mm(o)) + ' = ' + mm(W)],
      muster: { a: mus }, stoer: { a: mus + '+1' }, sig: 'it|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'it', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Nur die Nullfunktion angegeben', 'Flächenbilanz nicht beachtet', 'Probe nicht gemacht'],
    nr: 277, titel: 'Umkehraufgabe: Funktion zu einem Integralwert', jg: 13, lb: '1', thema: 'Integralrechnung', make: it,
    gen: function (r) { var u = r.int(-3, 2), o = u + r.int(1, 5); return r.chance(0.5) ? it({ v: 'null', u: u, o: o, W: 0 }) : it({ v: 'wert', u: u, o: o, W: r.int(1, 12) }); } });
  GW.mehr.it = GTR;
  GW.A3 = { S: S, kz: kz, H: H, z: z, zk: zk, pT: pT, pW: pW, pFn: pFn, mm: mm, FK: FK, FT: FT, leerOder: leerOder, nah: nah, wertK: wertK, GTR: GTR };   // auch für anwendung.js
})(typeof window !== 'undefined' ? window : globalThis);
