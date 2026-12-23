/* Grundwissen-Trainer – Ableitung und Stammfunktion ganzrationaler Funktionen (Paket 16a/16, 12/2026)
   Jgst. 11 LB 4.1/4.2: da mittlere Änderungsrate, db Ableiten, dc Tangente, dd Graph f → Graph f′, dg Extremstellen,
   dh Wendestelle, dk Fehler finden (Tangente), dj Entscheiden + Begründen, dv Umkehraufgabe.
   Jgst. 12 LB 1.1: g6 Stammfunktion, g7 Stammfunktion durch einen Punkt, g8 Parameter bestimmen, g9 gemeinsamer Punkt einer Schar,
   gz Graph f → Graph einer Stammfunktion, gk Fehler finden, gj Entscheiden + Begründen, gw Umkehraufgabe.
   Alles exakt mit Brüchen, ohne Taschenrechner. Polynome als Liste c[k] = Koeffizient von x^k (GW.Q).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)', FS = '<i>f</i> ′(<i>x</i>)', FSS = '<i>f</i> ″(<i>x</i>)', FF = '<i>F</i>(<i>x</i>)';
  function f_(a) { return '<i>f</i>(' + a + ')'; }
  function fs_(a) { return '<i>f</i> ′(' + a + ')'; }
  function F_(a) { return '<i>F</i>(' + a + ')'; }
  function z(n) { return GW.q(GW.istQ(n) ? n : Q(n)); }
  function zk(n) { return GW.zk(GW.istQ(n) ? n : Q(n)); }
  function xp(k) { return k === 0 ? '' : k === 1 ? X : X + '<sup>' + k + '</sup>'; }

  /* ---------- Polynome ---------- */
  function pl(arr) { var c = arr.map(function (v) { return GW.istQ(v) ? v : Q(v); }); while (c.length > 1 && c[c.length - 1].isZero()) c.pop(); return c; }
  function grad(c) { for (var k = c.length - 1; k >= 0; k--) if (!c[k].isZero()) return k; return -1; }
  function koef(c, k) { return c[k] || Q(0); }
  function pAdd(a, b, fb) { var fq = fb === undefined ? Q(1) : GW.istQ(fb) ? fb : Q(fb), o = []; a = pl(a); b = pl(b); for (var k = 0; k < Math.max(a.length, b.length); k++) o.push(koef(a, k).add(koef(b, k).mul(fq))); return pl(o); }
  function pAbl(c) { var o = []; for (var k = 1; k < c.length; k++) o.push(c[k].mul(Q(k))); return pl(o.length ? o : [0]); }
  function pInt(c) { var o = [Q(0)]; for (var k = 0; k < c.length; k++) o.push(c[k].div(Q(k + 1))); return pl(o); }
  function pW(c, x) { x = GW.istQ(x) ? x : Q(x); var v = Q(0), p = Q(1); for (var k = 0; k < c.length; k++) { v = v.add(c[k].mul(p)); p = p.mul(x); } return v; }
  function pGleich(a, b) { var d = pAdd(a, b, -1); return grad(d) < 0; }
  function pFn(c) { var f = c.map(function (q) { return q.val(); }); return function (x) { var v = 0; for (var k = f.length - 1; k >= 0; k--) v = v * x + f[k]; return v; }; }
  function pH(c) { var t = []; for (var k = c.length - 1; k >= 0; k--) t.push([c[k], xp(k)]); return GW.summe(t); }
  function pTxt(c) {   // Musterlösung als Eingabe-Text: „1/2*x^4-3*x+2“
    var s = '';
    for (var k = c.length - 1; k >= 0; k--) {
      var q = c[k]; if (q.isZero()) continue;
      var a = q.abs(), body = k === 0 ? a.toString() : (a.eq(Q(1)) ? '' : a.toString() + '*') + 'x' + (k > 1 ? '^' + k : '');
      s += (q.n < 0 ? '-' : s ? '+' : '') + body;
    }
    return s || '0';
  }
  /* Eingabe lesen: Polynom in x (optional „+ C“, wenn mitC) → { c } oder { fehler } */
  function lies(s, mitC) {
    var t = GW.norm(s || '').replace(/^\s*(?:[fFy]\s*['′’]?\s*\(\s*x\s*\)|y)\s*=\s*/, '');
    if (!t.trim()) return { leer: true, fehler: 'Noch nichts eingegeben' };
    var r = GW.versuchParse(t, mitC ? ['x', 'C', 'c'] : ['x']); if (r.fehler) return { fehler: r.fehler };
    var p = GW.polyOder(r.ast); if (!p) return { fehler: 'Nicht durch einen Term mit ' + X + ' teilen' };
    var c = [];
    for (var k in p) {
      if (k === 'C1' || k === 'c1') continue;   // + C (Integrationskonstante) zählt nicht
      var m = GW.unkey(k), vs = Object.keys(m);
      if (vs.some(function (v) { return v !== 'x'; })) return { fehler: mitC ? 'Die Konstante C nur einzeln addieren (+ C)' : 'Nur die Variable x verwenden' };
      var e = m.x || 0; while (c.length <= e) c.push(Q(0)); c[e] = p[k];
    }
    return { c: pl(c.length ? c : [0]) };
  }
  function ung(t) { return { ungueltig: true, tipp: t + '.' }; }
  function leerOder(l) { return l.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ung(l.fehler); }

  GW.poly = { pl: pl, grad: grad, koef: koef, pAdd: pAdd, pAbl: pAbl, pW: pW, pGleich: pGleich, pFn: pFn, pH: pH, pTxt: pTxt, lies: lies };   // auch für ableitung11.js (Paket 29)
  var TERM = function (vor, mitC) { return { id: 'a', art: 'term', vars: mitC ? ['x', 'C'] : ['x'], vor: vor }; };
  var GTR = [['Funktionenplotter (GeoGebra)', 'https://www.geogebra.org/graphing']];
  GW.mehr = GW.mehr || {};

  /* Graph auswählen: oben ein Graph, darunter vier Kärtchen A–D, genau eines passt (dd, gz).
     o = { haupt (HTML-Beschriftung), f (Funktion des oberen Graphen), karten: [fn] (Index 0 = richtig), frage, tipp, weg, sig, daten, mix, ks } */
  function grafWahl(o) {
    var r = GW.rng(o.mix), ks = o.ks, ord = r.shuffle([0, 1, 2, 3]);
    var oben = '<div class="gwf"><div class="gwl">' + o.haupt + '</div>' + GW.svgKS({ fs: [o.f], x0: ks[0], x1: ks[1], y0: ks[2], y1: ks[3], S: 24, schritt: 1, label: 'Graph von ' + o.haupt.replace(/<[^>]+>/g, '') }) + '</div>';
    var karten = ord.map(function (j, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + GW.svgKS({ fs: [o.karten[j]], x0: ks[0], x1: ks[1], y0: ks[2], y1: ks[3], S: 16, schritt: 2, label: 'Graph ' + GW.buchst(i) }) + '</div>'; }).join('');
    var richtig = GW.buchst(ord.indexOf(0));
    var felder = [GW.wahl('a', 'Passender Graph:', ord.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), { klein: true, beamer: false })];
    return {
      frage: o.frage, term: '', bild: oben + '<div class="zuord"><div class="zr bk">' + karten + '</div></div>', felder: felder, tipp: o.tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function () { return o.tippFalsch || o.tipp; }); },
      loesung: 'Graph ' + richtig, weg: o.weg, muster: { a: richtig }, sig: o.sig, daten: o.daten
    };
  }
  /* zwei Kurven sichtbar verschieden (für die Kärtchen) */
  function verschieden(fs, ks) {
    var sig = fs.map(function (f) { var s = []; for (var x = ks[0] + 0.5; x < ks[1]; x += 0.5) s.push(Math.round(Math.max(ks[2] - 1, Math.min(ks[3] + 1, f(x))) * 2)); return s.join(','); });
    return sig.every(function (s, i) { return sig.indexOf(s) === i; });
  }
  function sichtbar(f, ks, anteil) {   // genug Punkte im Bild?
    var n = 0, m = 0; for (var x = ks[0]; x <= ks[1]; x += 0.1) { m++; var y = f(x); if (y > ks[2] + 0.2 && y < ks[3] - 0.2) n++; } return n / m >= (anteil || 0.45);
  }

  /* ======================= Jgst. 11 LB 4.1: Lokales und globales Differenzieren ======================= */

  /* ===== da – mittlere Änderungsrate (Differenzenquotient) =====
     p = { c, u, v, kontext: 0 | 1 } (kontext 1: Weg s(t) in m, Durchschnittsgeschwindigkeit) */
  function da(p) {
    var c = pl(p.c), fu = pW(c, p.u), fv = pW(c, p.v), d = Q(p.v - p.u), soll = fv.sub(fu).div(d);
    var kt = p.kontext, T = '<i>t</i>', st = function (a) { return '<i>s</i>(' + a + ')'; };
    var term = kt ? st(T) + ' = ' + pH(c).replace(/<i>x<\/i>/g, T) : FX + ' = ' + pH(c);
    var frage = kt ? 'Ein Körper legt in <i>t</i> Sekunden den Weg <i>s</i>(<i>t</i>) (in Metern) zurück. Die Durchschnittsgeschwindigkeit zwischen <i>t</i> = ' + z(p.u) + ' und <i>t</i> = ' + z(p.v) + ' berechnen:'
      : 'Die mittlere Änderungsrate von <i>f</i> im Intervall [' + z(p.u) + '; ' + z(p.v) + '] berechnen:';
    var tipp = 'Differenzenquotient: (Funktionswert rechts − Funktionswert links) geteilt durch (rechter Rand − linker Rand).';
    var g = kt ? st : f_;
    return {
      frage: frage, term: term, felder: [{ id: 'a', art: 'zahl', vor: kt ? '<i>v</i> =' : '=', nach: kt ? 'm/s' : '' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        var e = r.z.q;
        if (e.eq(fv.sub(fu)) && !d.eq(Q(1))) return { ok: false, tipp: 'Das ist nur die Änderung ' + g(z(p.v)) + ' − ' + g(z(p.u)) + '. Noch durch die Intervallbreite ' + z(d) + ' teilen.' };
        if (e.eq(soll.neg())) return { ok: false, tipp: 'Vorzeichen: Zähler und Nenner in derselben Reihenfolge bilden (rechts minus links).' };
        if (p.v !== 0 && e.eq(fv.div(Q(p.v))) || e.eq(fv.add(fu).div(d))) return { ok: false, tipp: tipp };
        return { ok: false, tipp: 'Die beiden Funktionswerte ' + g(z(p.u)) + ' und ' + g(z(p.v)) + ' noch einmal sorgfältig berechnen. ' + tipp };
      },
      loesung: (kt ? '<i>v</i> = ' : '') + z(soll) + (kt ? ' m/s' : ''),
      weg: [g(z(p.v)) + ' = ' + z(fv) + ', ' + g(z(p.u)) + ' = ' + z(fu),
        '(' + z(fv) + ' − ' + zk(fu) + ') : (' + z(p.v) + ' − ' + zk(Q(p.u)) + ') = ' + z(fv.sub(fu)) + ' : ' + z(d) + ' = ' + z(soll) + (kt ? ' m/s' : '')],
      muster: { a: soll.toString() }, sig: 'da|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'da', op: 'berechnen', afb: 'I', k: ['K5', 'K3'], fehler: ['Nur die Änderung der Funktionswerte, nicht durch die Intervallbreite geteilt', 'Zähler und Nenner in verschiedener Reihenfolge (Vorzeichen)', 'Funktionswert mit negativer Zahl falsch berechnet (Klammern)'],
    nr: 181, titel: 'Mittlere Änderungsrate', jg: 11, lb: '4.1', thema: 'Differentialrechnung', make: da,
    gen: function (r) {
      for (;;) {
        var kt = r.chance(0.3) ? 1 : 0, c;
        if (kt) c = [0, r.int(0, 4), r.pick([1, 2, 3, 5])];
        else if (r.chance(0.6)) c = [r.int(-6, 6), r.int(-6, 6), r.intNZ(-3, 3)];
        else c = [r.int(-5, 5), r.int(-4, 4), r.int(-3, 3), r.intNZ(-2, 2)];
        var u = kt ? r.int(0, 3) : r.int(-3, 2), v = u + r.pick([1, 2, 2, 3, 4]);
        if (v > 5) continue;
        return da({ c: c, u: u, v: v, kontext: kt });
      }
    } });

  /* ===== db – ganzrationale Funktionen ableiten (Potenz-, Faktor-, Summenregel) =====
     p = { c: [[z, n], …] Koeffizienten als Brüche } */
  function dbC(p) { return pl(p.c.map(function (q) { return Q(q[0], q[1]); })); }
  function db(p) {
    var c = dbC(p), s = pAbl(c), nichtRed = [], ohneFaktor = [], i;
    for (i = 0; i < c.length; i++) nichtRed.push(i ? c[i].mul(Q(i)) : Q(0));
    for (i = 1; i < c.length; i++) ohneFaktor.push(c[i]);
    var mitKonst = pAdd(s, [c[0]]);
    var tipp = 'Jeden Summanden einzeln ableiten: a · ' + X + '<sup><i>n</i></sup> wird zu a · <i>n</i> · ' + X + '<sup><i>n</i> − 1</sup>; eine Konstante fällt weg.';
    return {
      frage: 'Die Ableitung bilden:', term: FX + ' = ' + pH(c), felder: [TERM(FS + ' =')], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a); if (l.fehler) return leerOder(l);
        if (pGleich(l.c, s)) return { ok: true };
        if (!c[0].isZero() && pGleich(l.c, mitKonst)) return { ok: false, tipp: 'Fast – die Konstante ' + z(c[0]) + ' fällt beim Ableiten weg (ihre Steigung ist 0).' };
        if (pGleich(l.c, pl(nichtRed))) return { ok: false, tipp: 'Der Exponent wird beim Ableiten um 1 kleiner: (' + X + '<sup>3</sup>)′ = 3' + X + '<sup>2</sup>.' };
        if (pGleich(l.c, pl(ohneFaktor.length ? ohneFaktor : [0]))) return { ok: false, tipp: 'Der alte Exponent kommt als Faktor nach vorn: (' + X + '<sup>3</sup>)′ = 3' + X + '<sup>2</sup>.' };
        if (grad(l.c) === grad(s) && pGleich(pl(l.c.slice(0, grad(s))), pl(s.slice(0, grad(s))))) return { ok: false, tipp: 'Der Summand mit der höchsten Potenz stimmt noch nicht. ' + tipp };
        return { ok: false, tipp: tipp };
      },
      loesung: FS + ' = ' + pH(s),
      weg: c.map(function (q, k) { return { k: k, q: q }; }).filter(function (e) { return !e.q.isZero(); }).reverse().map(function (e) {
        return e.k === 0 ? 'Konstante ' + z(e.q) + ' → 0' : GW.summe([[e.q, xp(e.k)]]) + ' → ' + GW.summe([[e.q.mul(Q(e.k)), xp(e.k - 1)]]);
      }).concat([FS + ' = ' + pH(s)]),
      muster: { a: pTxt(s) }, sig: 'db|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'db', op: 'ableiten', afb: 'I', k: ['K5'], fehler: ['Konstante beim Ableiten stehen gelassen', 'Exponent nicht um 1 verringert', 'Alten Exponenten nicht als Faktor vorgezogen'],
    nr: 182, titel: 'Ganzrationale Funktionen ableiten', jg: 11, lb: '4.1', thema: 'Differentialrechnung', make: db,
    gen: function (r) {
      for (;;) {
        var g = r.int(2, 5), c = [], n = 0;
        for (var k = 0; k <= g; k++) {
          if (k < g && !r.chance(0.55)) { c.push([0, 1]); continue; }
          var d = k >= 2 && r.chance(0.3) ? r.pick(k === 2 ? [2] : k === 3 ? [3, 2] : k === 4 ? [2, 4] : [5]) : 1;   // Brüche so, dass die Ableitung ganzzahlig bleibt
          if (k === 4 && d === 4) { c.push([r.pick([1, -1, 3]), 4]); n++; continue; }
          c.push([r.intNZ(-7, 7) * (d === 1 ? 1 : 1), d]); n++;
        }
        if (n < 3) continue;
        c.forEach(function (q, k) { if (q[1] > 1 && GW.ggt(Math.abs(q[0]), q[1]) !== 1) q[1] = 1; if (q[1] > 1 && (k * q[0]) % q[1]) q[1] = 1; });
        if (!c[0][0] && r.chance(0.6)) c[0] = [r.intNZ(-9, 9), 1];
        return db({ c: c });
      }
    } });

  /* ===== dc – Gleichung der Tangente =====
     p = { c, x0 } */
  function dc(p) {
    var c = pl(p.c), s = pAbl(c), m = pW(s, p.x0), y0 = pW(c, p.x0), t = y0.sub(m.mul(Q(p.x0))), soll = pl([t, m]);
    var tipp = 'Steigung <i>m</i> = ' + fs_(z(p.x0)) + ', Berührpunkt (' + z(p.x0) + ' | ' + f_(z(p.x0)) + '); dann <i>t</i> aus <i>y</i> = <i>m</i>' + X + ' + <i>t</i> mit dem Punkt bestimmen.';
    return {
      frage: 'Die Gleichung der Tangente an den Graphen von <i>f</i> an der Stelle <span class="nw">' + X + ' = ' + z(p.x0) + '</span> angeben:', term: FX + ' = ' + pH(c), felder: [TERM('<i>y</i> =')], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a); if (l.fehler) return leerOder(l);
        if (grad(l.c) > 1) return { ok: false, tipp: 'Eine Tangente ist eine Gerade: <i>y</i> = <i>m</i>' + X + ' + <i>t</i>.' };
        if (pGleich(l.c, soll)) return { ok: true };
        var lm = koef(l.c, 1), lt = koef(l.c, 0);
        if (lm.eq(y0) && !m.eq(y0)) return { ok: false, tipp: 'Die Steigung ist ' + fs_(z(p.x0)) + ' (Ableitung), nicht der Funktionswert ' + f_(z(p.x0)) + '.' };
        if (lm.eq(m) && lt.eq(y0)) return { ok: false, tipp: 'Die Steigung stimmt. Der <i>y</i>-Achsenabschnitt ist aber nicht ' + f_(z(p.x0)) + ': Den Punkt (' + z(p.x0) + ' | ' + z(y0) + ') in <i>y</i> = ' + z(m) + X + ' + <i>t</i> einsetzen.' };
        if (lm.eq(m)) return { ok: false, tipp: 'Die Steigung stimmt. Für <i>t</i> den Berührpunkt (' + z(p.x0) + ' | ' + z(y0) + ') einsetzen.' };
        return { ok: false, tipp: tipp };
      },
      loesung: '<i>y</i> = ' + pH(soll),
      weg: [FS + ' = ' + pH(s) + ', <i>m</i> = ' + fs_(z(p.x0)) + ' = ' + z(m), f_(z(p.x0)) + ' = ' + z(y0),
        z(y0) + ' = ' + z(m) + ' · ' + zk(Q(p.x0)) + ' + <i>t</i> ⇒ <i>t</i> = ' + z(t), '<i>y</i> = ' + pH(soll)],
      muster: { a: pTxt(soll) }, sig: 'dc|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dc', op: 'angeben', afb: 'II', k: ['K5', 'K4'], fehler: ['Funktionswert statt Ableitung als Steigung', 'Funktionswert als y-Achsenabschnitt genommen', 'Beim Einsetzen des Punkts Vorzeichenfehler'],
    nr: 183, titel: 'Gleichung der Tangente', jg: 11, lb: '4.1', thema: 'Differentialrechnung', make: dc,
    gen: function (r) {
      for (;;) {
        var c = r.chance(0.55) ? [r.int(-5, 5), r.int(-5, 5), r.intNZ(-3, 3)] : [r.int(-4, 4), r.int(-4, 4), r.int(-2, 2), r.intNZ(-2, 2)];
        var x0 = r.intNZ(-3, 3), cc = pl(c), m = pW(pAbl(cc), x0), y0 = pW(cc, x0);
        if (m.isZero() || m.eq(y0) || Math.abs(y0.val()) > 40 || y0.sub(m.mul(Q(x0))).isZero()) continue;
        return dc({ c: c, x0: x0 });
      }
    } });

  /* ===== dd – vom Graphen von f auf den Graphen von f′ schließen =====
     p = { a: [z, n] (Faktor von f′), r1, r2 (Nullstellen von f′; r1 = r2 = null bei linearem f′), lin (Nullstelle von f′ bei Parabel), c0, mix } */
  var KS_D = [-4, 4, -4, 4];
  function ddS(p) { var a = Q(p.a[0], p.a[1]); return p.lin !== undefined ? pl([a.mul(Q(-p.lin)), a]) : pl([a.mul(Q(p.r1 * p.r2)), a.mul(Q(-(p.r1 + p.r2))), a]); }
  function dd(p) {
    var s = ddS(p), f = pAdd(pInt(s), [Q(p.c0)]), sF = pFn(s);
    var karten = [sF, pFn(pAdd([0], s, -1)), function (x) { return sF(x - 1); }, function (x) { return sF(x) + 2; }];
    var nst = p.lin !== undefined ? [p.lin] : [p.r1, p.r2];
    return grafWahl({ haupt: 'Graph von <i>f</i>', f: pFn(f), karten: karten, ks: KS_D, mix: p.mix,
      frage: 'Gezeichnet ist der Graph von <i>f</i>. Den Graphen der Ableitungsfunktion <i>f</i> ′ auswählen:',
      tipp: 'Wo <i>f</i> einen Hoch- oder Tiefpunkt hat, ist <i>f</i> ′ = 0. Wo <i>f</i> steigt, ist <i>f</i> ′ positiv (über der <i>x</i>-Achse), wo <i>f</i> fällt, negativ.',
      weg: ['Waagrechte Tangente bei ' + X + ' = ' + nst.map(z).join(' und ') + ': Dort ist <i>f</i> ′(' + X + ') = 0.',
        '<i>f</i> steigt: <i>f</i> ′ &gt; 0; <i>f</i> fällt: <i>f</i> ′ &lt; 0.', '(' + FS + ' = ' + pH(s) + ')'],
      sig: 'dd|' + JSON.stringify([p.a, p.r1, p.r2, p.lin, p.c0]), daten: p });
  }
  GW.typ({ id: 'dd', op: 'zuordnen', afb: 'II', k: ['K4', 'K1'], fehler: ['Nullstellen von f statt Extremstellen von f als Nullstellen von f′', 'Vorzeichen verwechselt: f steigt, f′ aber negativ gewählt', 'Graph von f′ wie f geformt („gleicher Verlauf“)'],
    nr: 184, titel: 'Vom Graphen von f auf den Graphen von f′', jg: 11, lb: '4.1', thema: 'Differentialrechnung', make: dd,
    gen: function (r) {
      for (;;) {
        var p = { mix: r.int(0, 1e9) };
        if (r.chance(0.3)) { p.lin = r.int(-2, 2); p.a = [r.pick([1, -1, 2, -2]), 2]; p.r1 = null; p.r2 = null; }
        else { p.r1 = r.int(-3, 1); p.r2 = p.r1 + r.pick([2, 3, 4]); if (p.r2 > 3) continue; p.a = [r.pick([1, -1]), r.pick([1, 2])]; }
        var s = ddS(p), F0 = pInt(s), mid = p.lin !== undefined ? p.lin : (p.r1 + p.r2) / 2;
        p.c0 = -Math.round(pW(F0, Q(Math.round(mid * 2), 2)).val());
        var f = pFn(pAdd(F0, [Q(p.c0)])), sF = pFn(s);
        var karten = [sF, function (x) { return -sF(x); }, function (x) { return sF(x - 1); }, function (x) { return sF(x) + 2; }];
        if (!sichtbar(f, KS_D, 0.5) || !karten.every(function (k) { return sichtbar(k, KS_D, 0.35); }) || !verschieden(karten.concat([f]), KS_D)) continue;
        return dd(p);
      }
    } });

  /* ======================= Jgst. 11 LB 4.2: Untersuchung ganzrationaler Funktionen ======================= */

  /* ===== dg – Extremstellen und ihre Art =====
     p = { a: [z, n], r1, r2, d }  f′(x) = 3a (x − r1)(x − r2) */
  function dgC(p) { var a = Q(p.a[0], p.a[1]); return pl([Q(p.d), a.mul(Q(3 * p.r1 * p.r2)), a.mul(Q(-3 * (p.r1 + p.r2), 2)), a]); }
  function dg(p) {
    var c = dgC(p), s = pAbl(c), a = Q(p.a[0], p.a[1]), hoch = a.n > 0 ? p.r1 : p.r2, tief = a.n > 0 ? p.r2 : p.r1;
    var felder = [{ id: 'h', art: 'zahl', vor: 'Hochpunkt bei ' + X + ' =' }, { id: 't', art: 'zahl', vor: 'Tiefpunkt bei ' + X + ' =' }];
    var tipp = 'Notwendig: ' + FS + ' = 0. Art: Vorzeichenwechsel von <i>f</i> ′ von + nach − ergibt einen Hochpunkt, von − nach + einen Tiefpunkt.';
    return {
      frage: 'Die Extremstellen von <i>f</i> bestimmen und angeben, wo der Hochpunkt und wo der Tiefpunkt liegt:', term: FX + ' = ' + pH(c), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var rh = GW.pruefZahl(w.h, Q(hoch)), rt = GW.pruefZahl(w.t, Q(tief));
        if (rh.ungueltig) return rh; if (rt.ungueltig) return rt;
        if (rh.ok && rt.ok) return { ok: true };
        var f = []; if (!rh.ok) f.push('h'); if (!rt.ok) f.push('t');
        if (rh.z.q.eq(Q(tief)) && rt.z.q.eq(Q(hoch))) return { ok: false, falsch: f, tipp: 'Die Stellen stimmen, aber Hoch- und Tiefpunkt sind vertauscht. ' + tipp };
        return { ok: false, falsch: f, tipp: tipp };
      },
      loesung: 'Hochpunkt bei ' + X + ' = ' + z(hoch) + ', Tiefpunkt bei ' + X + ' = ' + z(tief),
      weg: [FS + ' = ' + pH(s) + ' = ' + GW.koef(a.mul(Q(3)), true) + '(' + X + ' − ' + zk(Q(p.r1)) + ')(' + X + ' − ' + zk(Q(p.r2)) + ')',
        FS + ' = 0 ⇒ ' + X + ' = ' + z(p.r1) + ' oder ' + X + ' = ' + z(p.r2),
        'Leitkoeffizient von <i>f</i> ′ ' + (a.n > 0 ? 'positiv: <i>f</i> ′ ist erst +, dann −, dann +' : 'negativ: <i>f</i> ′ ist erst −, dann +, dann −') + ' ⇒ Hochpunkt bei ' + z(hoch) + ', Tiefpunkt bei ' + z(tief)],
      muster: { h: String(hoch), t: String(tief) }, sig: 'dg|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dg', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Hoch- und Tiefpunkt vertauscht', 'Nullstellen von f statt von f′ bestimmt', 'Art der Extremstelle nicht begründet (kein Vorzeichenwechsel geprüft)'],
    nr: 185, titel: 'Extremstellen bestimmen', jg: 11, lb: '4.2', thema: 'Differentialrechnung', make: dg,
    gen: function (r) {
      for (;;) {
        var a = r.pick([[1, 3], [-1, 3], [1, 1], [-1, 1], [2, 3], [-2, 3]]), r1 = r.int(-4, 2), r2 = r1 + r.int(1, 5);
        if (r2 > 5) continue;
        var p = { a: a, r1: r1, r2: r2, d: r.int(-5, 5) }, c = dgC(p);
        if (c.some(function (q) { return q.d > 2; }) || c.some(function (q) { return Math.abs(q.val()) > 40; })) continue;
        return dg(p);
      }
    } });

  /* ===== dh – Wendestelle und Krümmung =====
     p = { a, w, c1, d }  f(x) = a x³ − 3a w x² + c1 x + d */
  function dhC(p) { return pl([p.d, p.c1, -3 * p.a * p.w, p.a]); }
  function dh(p) {
    var c = dhC(p), s = pAbl(c), s2 = pAbl(s), links = p.a > 0 ? 'r' : 'l';
    var felder = [{ id: 'w', art: 'zahl', vor: 'Wendestelle ' + X + '<sub>W</sub> =' }, GW.wahl('k', 'Für ' + X + ' &lt; ' + X + '<sub>W</sub> ist der Graph', [{ w: 'r', h: 'rechtsgekrümmt' }, { w: 'l', h: 'linksgekrümmt' }], { klein: true, beamer: false })];
    var tipp = 'Wendestelle: ' + FSS + ' = 0 mit Vorzeichenwechsel. ' + FSS + ' &lt; 0 heißt rechtsgekrümmt, ' + FSS + ' &gt; 0 linksgekrümmt.';
    return {
      frage: 'Die Wendestelle von <i>f</i> bestimmen und das Krümmungsverhalten links davon angeben:', term: FX + ' = ' + pH(c), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r1 = GW.pruefZahl(w.w, Q(p.w)); if (r1.ungueltig) return r1;
        var r2 = GW.pruefWahl(w, [felder[1]], { k: links }); if (r2.ungueltig) return r2;
        if (r1.ok && r2.ok) return { ok: true };
        if (!r1.ok) return { ok: false, falsch: r2.ok ? ['w'] : ['w', 'k'], tipp: 'Für die Wendestelle die zweite Ableitung ' + FSS + ' = 0 setzen (nicht ' + FS + ').' };
        return { ok: false, falsch: ['k'], tipp: 'Eine Zahl kleiner als ' + z(p.w) + ' in ' + FSS + ' einsetzen: negatives Ergebnis heißt rechtsgekrümmt, positives linksgekrümmt.' };
      },
      loesung: X + '<sub>W</sub> = ' + z(p.w) + '; für ' + X + ' &lt; ' + z(p.w) + ' ' + (links === 'r' ? 'rechtsgekrümmt' : 'linksgekrümmt'),
      weg: [FS + ' = ' + pH(s), FSS + ' = ' + pH(s2), FSS + ' = 0 ⇒ ' + X + ' = ' + z(p.w) + ' (Vorzeichenwechsel, da ' + FSS + ' linear)',
        'z. B. ' + '<i>f</i> ″(' + z(p.w - 1) + ') = ' + z(pW(s2, p.w - 1)) + (links === 'r' ? ' &lt; 0 ⇒ rechtsgekrümmt' : ' &gt; 0 ⇒ linksgekrümmt')],
      muster: { w: String(p.w), k: links }, sig: 'dh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dh', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['f′ = 0 statt f″ = 0 gesetzt', 'Rechts- und Linkskrümmung verwechselt', 'Vorzeichen beim Lösen von f″ = 0'],
    nr: 186, titel: 'Wendestelle und Krümmung', jg: 11, lb: '4.2', thema: 'Differentialrechnung', make: dh,
    gen: function (r) {
      for (;;) {
        var p = { a: r.pick([1, -1, 1, -1, 2, -2]), w: r.int(-3, 3), c1: r.int(-6, 6), d: r.int(-5, 5) };
        if (p.w === 0 && r.chance(0.6)) continue;
        if (Math.abs(3 * p.a * p.w) > 18) continue;
        return dh(p);
      }
    } });

  /* ===== dk – Fehler finden: Tangente berechnen =====
     p = { v: 'konst' | 'exp' | 'steig' | 'abschn', c, x0 } */
  var ARTEN_D = [{ w: 'konst', h: 'Konstante beim Ableiten nicht weggelassen' }, { w: 'exp', h: 'Exponent beim Ableiten nicht verringert' }, { w: 'steig', h: 'Funktionswert statt Ableitung als Steigung' }, { w: 'abschn', h: 'Funktionswert als <i>y</i>-Achsenabschnitt genommen' }];
  function dkZ(p, v) {
    var c = pl(p.c), s = pAbl(c);
    if (v === 'konst') s = pAdd(s, [c[0]]);
    if (v === 'exp') { var o = c.map(function (q, k) { return k ? q.mul(Q(k)) : Q(0); }); s = pl(o); }
    var y0 = pW(c, p.x0), m = v === 'steig' ? y0 : pW(s, p.x0), t = v === 'abschn' ? y0 : y0.sub(m.mul(Q(p.x0)));
    return [FS + ' = ' + pH(s), '<i>m</i> = ' + (v === 'steig' ? f_(z(p.x0)) : fs_(z(p.x0))) + ' = ' + z(m), f_(z(p.x0)) + ' = ' + z(y0),
      v === 'abschn' ? '<i>t</i> = ' + f_(z(p.x0)) + ' = ' + z(t) : '<i>t</i> = ' + z(y0) + ' − ' + zk(m) + ' · ' + zk(Q(p.x0)) + ' = ' + z(t), 'Tangente: <i>y</i> = ' + pH(pl([t, m]))];
  }
  function dk(p) {
    var falsch = dkZ(p, p.v), richtig = dkZ(p, ''), k = { konst: 1, exp: 1, steig: 2, abschn: 4 }[p.v];
    if (p.v === 'steig') { falsch = [falsch[0], falsch[2], falsch[1], falsch[3], falsch[4]]; k = 3; }
    return GW.fehlerAufgabe({ term: 'Tangente an den Graphen von ' + FX + ' = ' + pH(pl(p.c)) + ' an der Stelle <span class="nw">' + X + ' = ' + z(p.x0) + '</span>', schritte: falsch, k: k, art: p.v, arten: ARTEN_D, richtig: richtig, sig: 'dk|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'dk', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Konstante beim Ableiten stehen gelassen', 'Exponent nicht verringert', 'f(x₀) statt f′(x₀) als Steigung', 'f(x₀) als y-Achsenabschnitt'],
    nr: 187, titel: 'Fehler finden: Tangente', jg: 11, lb: '4.1', thema: 'Differentialrechnung', make: dk,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['konst', 'exp', 'steig', 'abschn']), c = [r.intNZ(-5, 5), r.int(-4, 4), r.intNZ(-3, 3)];
        if (r.chance(0.4)) c.push(r.intNZ(-2, 2));
        var x0 = r.intNZ(-2, 3), p = { v: v, c: c, x0: x0 }, cc = pl(c), y0 = pW(cc, x0), m = pW(pAbl(cc), x0);
        if (y0.eq(m) || m.isZero() || Math.abs(y0.val()) > 30) continue;
        var t = y0.sub(m.mul(Q(x0))); if (t.eq(y0)) continue;   // sonst wäre „abschn“ kein Fehler
        if (dkZ(p, v)[4] === dkZ(p, '')[4]) continue;   // der Fehler muss die Tangente verändern
        return dk(p);
      }
    } });

  /* ===== dj – Entscheiden und begründen: Ableitung (LB 4.1/4.2) ===== */
  function dj(p) {
    var o = { sig: 'dj|' + JSON.stringify(p), daten: p };
    if (p.t === 'notw') {
      o.aussage = 'Ist ' + fs_('<i>x</i><sub>0</sub>') + ' = 0, dann hat <i>f</i> an der Stelle <i>x</i><sub>0</sub> eine Extremstelle.'; o.wahr = false;
      o.R = 'Gegenbeispiel: ' + FX + ' = ' + X + '<sup>3</sup> hat ' + fs_('0') + ' = 0, steigt aber links und rechts von 0 – ein Terrassenpunkt, keine Extremstelle.';
      o.G = FS + ' = 0 heißt waagrechte Tangente, und eine waagrechte Tangente gibt es nur an Hoch- und Tiefpunkten.';
      o.S = 'Nicht jede Funktion ist an jeder Stelle differenzierbar, zum Beispiel |' + X + '| bei 0.';
      o.warumS = 'Das stimmt, hat mit der Aussage über ' + fs_('<i>x</i><sub>0</sub>') + ' = 0 aber nichts zu tun.';
    } else if (p.t === 'mono') {
      o.aussage = 'Ist ' + FS + ' &gt; 0 für alle ' + X + ' eines Intervalls, dann ist <i>f</i> dort streng monoton steigend.'; o.wahr = true;
      o.R = 'Positive Ableitung heißt: An jeder Stelle des Intervalls hat der Graph eine positive Steigung – er steigt überall (Monotoniesatz).';
      o.G = 'Aus ' + FS + ' &gt; 0 folgt nur, dass die Funktionswerte ' + FX + ' positiv sind.';
      o.S = 'Zum Beispiel ist ' + FX + ' = ' + X + '<sup>2</sup> für ' + X + ' &gt; 0 steigend.';
      o.warumS = 'Ein Beispiel beweist keine allgemeine Aussage.';
    } else if (p.t === 'wende') {
      o.aussage = 'An einer Wendestelle von <i>f</i> hat <i>f</i> ′ eine Extremstelle.'; o.wahr = true;
      o.R = 'An der Wendestelle wechselt die Krümmung: <i>f</i> ′ wechselt dort von Steigen zu Fallen oder umgekehrt – also hat <i>f</i> ′ dort eine Extremstelle (stärkste Steigung oder stärkstes Gefälle).';
      o.G = 'An einer Wendestelle ist ' + FS + ' = 0, also hat <i>f</i> ′ dort eine Nullstelle, keine Extremstelle.';
      o.S = FX + ' = ' + X + '<sup>3</sup> hat bei 0 eine Wendestelle.';
      o.warumS = 'Das Beispiel stimmt, begründet die allgemeine Aussage aber nicht.';
    } else {   // parallel: f(x) = a x³ + b x (+ q x²), Stellen −u und u
      var c = pl([p.d, p.b, p.q, p.a]), s = pAbl(c), m1 = pW(s, -p.u), m2 = pW(s, p.u);
      o.aussage = 'Die Tangenten an den Graphen von ' + FX + ' = ' + pH(c) + ' an den Stellen ' + X + ' = ' + z(-p.u) + ' und ' + X + ' = ' + z(p.u) + ' sind parallel.'; o.wahr = m1.eq(m2);
      o.R = FS + ' = ' + pH(s) + ': ' + fs_(z(-p.u)) + ' = ' + z(m1) + ' und ' + fs_(z(p.u)) + ' = ' + z(m2) + (o.wahr ? ' – gleiche Steigung.' : ' – verschiedene Steigungen.');
      o.G = o.wahr ? 'Die Stellen liegen symmetrisch zu 0, also haben die Tangenten entgegengesetzte Steigungen.' : 'Die Stellen liegen symmetrisch zu 0, also haben die Tangenten dieselbe Steigung.';
      o.S = o.wahr ? 'Beide Tangenten berühren den Graphen von <i>f</i>.' : 'Die Funktionswerte ' + f_(z(-p.u)) + ' = ' + z(pW(c, -p.u)) + ' und ' + f_(z(p.u)) + ' = ' + z(pW(c, p.u)) + ' sind verschieden.';
      o.warumS = o.wahr ? 'Das gilt für jede Tangente und sagt nichts über die Steigungen.' : 'Für parallele Tangenten zählen die Steigungen, nicht die Funktionswerte.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'dj', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['f′(x₀) = 0 als hinreichend für eine Extremstelle gedeutet', 'Wendestelle mit Nullstelle von f′ verwechselt', 'Symmetrische Stellen gleich entgegengesetzte Steigung angenommen'],
    nr: 188, titel: 'Entscheiden und begründen: Ableitung', jg: 11, lb: '4.2', thema: 'Differentialrechnung', make: dj,
    gen: function (r) {
      var t = r.pick(['notw', 'mono', 'wende', 'par', 'par', 'par']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'par') { p.a = r.intNZ(-2, 2); p.b = r.int(-5, 5); p.q = r.chance(0.5) ? r.intNZ(-3, 3) : 0; p.d = r.int(-4, 4); p.u = r.int(1, 3); }
      return dj(p);
    } });

  /* ===== dv – Umkehraufgabe: ganzrationale Funktion mit vorgegebener Tangente/Extremstelle =====
     p = { v: 'waag' | 'steig' | 'hoch', p, q, m } */
  function dv(p) {
    var frage, mu, st, tipp;
    if (p.v === 'waag') { frage = 'Eine ganzrationale Funktion <i>f</i> angeben, deren Graph im Punkt (' + z(p.p) + ' | ' + z(p.q) + ') eine <b>waagrechte Tangente</b> hat.'; mu = pTxt(pl([p.p * p.p + p.q, -2 * p.p, 1])); st = pTxt(pl([p.q - p.p, 1])); tipp = 'Zwei Bedingungen: ' + f_(z(p.p)) + ' = ' + z(p.q) + ' und ' + fs_(z(p.p)) + ' = 0. Eine verschobene Normalparabel mit dem Scheitel in diesem Punkt passt.'; }
    else if (p.v === 'steig') { frage = 'Eine <b>quadratische</b> Funktion <i>f</i> angeben, deren Graph durch (' + z(p.p) + ' | ' + z(p.q) + ') geht und dort die Steigung ' + z(p.m) + ' hat.'; mu = pTxt(pl([p.p * p.p + p.q - p.m * p.p, p.m - 2 * p.p, 1])); st = pTxt(pl([p.q - p.m * p.p, p.m])); tipp = 'Ansatz ' + FX + ' = ' + X + '<sup>2</sup> + <i>b</i>' + X + ' + <i>c</i>: aus ' + fs_(z(p.p)) + ' = ' + z(p.m) + ' folgt <i>b</i>, aus ' + f_(z(p.p)) + ' = ' + z(p.q) + ' dann <i>c</i>.'; }
    else { frage = 'Eine ganzrationale Funktion <i>f</i> angeben, deren Graph bei ' + X + ' = ' + z(p.p) + ' einen <b>Hochpunkt</b> hat.'; mu = pTxt(pl([-p.p * p.p, 2 * p.p, -1])); st = pTxt(pl([p.p * p.p, -2 * p.p, 1])); tipp = 'Eine nach unten geöffnete Parabel mit dem Scheitel bei ' + X + ' = ' + z(p.p) + ' passt, z. B. ' + M + '(' + X + ' − ' + zk(Q(p.p)) + ')<sup>2</sup>.'; }
    function gilt(c) {
      var s = pAbl(c);
      if (p.v === 'waag') return pW(c, p.p).eq(Q(p.q)) && pW(s, p.p).isZero();
      if (p.v === 'steig') return grad(c) === 2 && pW(c, p.p).eq(Q(p.q)) && pW(s, p.p).eq(Q(p.m));
      var e = Q(1, 1000); return pW(s, p.p).isZero() && pW(s, Q(p.p).sub(e)).n > 0 && pW(s, Q(p.p).add(e)).n < 0;
    }
    return {
      frage: frage, term: '', felder: [TERM(FX + ' =')], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a); if (l.fehler) return leerOder(l);
        if (gilt(l.c)) return { ok: true };
        var s = pAbl(l.c);
        if (p.v === 'steig' && grad(l.c) !== 2) return { ok: false, tipp: 'Gesucht ist eine quadratische Funktion (höchste Potenz ' + X + '<sup>2</sup>).' };
        if (p.v !== 'hoch' && !pW(l.c, p.p).eq(Q(p.q))) return { ok: false, tipp: 'Probe: ' + f_(z(p.p)) + ' ergibt bei dieser Funktion ' + z(pW(l.c, p.p)) + ', nicht ' + z(p.q) + '. ' + tipp };
        if (p.v === 'hoch' && pW(s, p.p).isZero()) return { ok: false, tipp: 'Bei ' + X + ' = ' + z(p.p) + ' ist die Tangente waagrecht, aber dort liegt kein Hochpunkt. ' + tipp };
        return { ok: false, tipp: 'Probe: ' + fs_(z(p.p)) + ' ergibt ' + z(pW(s, p.p)) + '. ' + tipp };
      },
      loesung: 'z. B. ' + FX + ' = ' + pH(lies(mu).c), weg: [tipp, '(Es gibt viele richtige Lösungen; jede wird mit einer Probe geprüft.)'],
      muster: { a: mu }, stoer: { a: st }, sig: 'dv|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dv', op: 'angeben', afb: 'III', k: ['K5', 'K1'], fehler: ['Nur eine der beiden Bedingungen erfüllt', 'Waagrechte Tangente mit Hochpunkt gleichgesetzt (Terrassenpunkt)', 'Steigung und Funktionswert verwechselt'],
    nr: 189, titel: 'Umkehraufgabe: Funktion mit Tangente angeben', jg: 11, lb: '4.2', thema: 'Differentialrechnung', make: dv,
    gen: function (r) {
      var v = r.pick(['waag', 'steig', 'hoch']), p = { v: v, p: r.intNZ(-3, 3) };
      if (v !== 'hoch') p.q = r.int(-4, 4);
      if (v === 'steig') p.m = r.intNZ(-4, 4);
      return dv(p);
    } });

  /* ======================= Jgst. 12 LB 1.1: Ganzrationale Funktionen mit Parametern, Stammfunktion ======================= */

  /* ===== g6 – eine Stammfunktion bilden =====  p = { c } (ganzzahlige Koeffizienten, so gewählt, dass F schöne Brüche hat) */
  function g6(p) {
    var c = pl(p.c), F = pInt(c), abl = pAbl(c), ohneTeil = pl([Q(0)].concat(c)), malN = pl([Q(0)].concat(c.map(function (q, k) { return q.mul(Q(k + 1)); })));
    var tipp = 'Rückwärts denken: Welche Funktion hat ' + FX + ' als Ableitung? Aus a · ' + X + '<sup><i>n</i></sup> wird a/(<i>n</i> + 1) · ' + X + '<sup><i>n</i> + 1</sup>. Probe: <i>F</i> ′ = <i>f</i>.';
    return {
      frage: 'Geben Sie eine Stammfunktion <i>F</i> von <i>f</i> an.', term: FX + ' = ' + pH(c), felder: [TERM(FF + ' =', true)], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a, true); if (l.fehler) return leerOder(l);
        if (pGleich(pAbl(l.c), c)) return { ok: true };
        if (pGleich(l.c, abl)) return { ok: false, tipp: 'Das ist die Ableitung von <i>f</i>. Gesucht ist umgekehrt eine Funktion <i>F</i> mit <i>F</i> ′ = <i>f</i>.' };
        if (pGleich(pAbl(l.c), pAbl(ohneTeil)) && !pGleich(c, pAbl(ohneTeil))) return { ok: false, tipp: 'Der Exponent stimmt, aber es fehlt das Teilen durch den neuen Exponenten: ' + X + '<sup>2</sup> → ' + X + '<sup>3</sup>/3.' };
        if (pGleich(pAbl(l.c), pAbl(malN))) return { ok: false, tipp: 'Nicht mit dem neuen Exponenten multiplizieren, sondern durch ihn teilen: ' + X + '<sup>2</sup> → ⅓' + X + '<sup>3</sup>.' };
        return { ok: false, tipp: 'Probe: Die Ableitung der Eingabe ist ' + pH(pAbl(l.c)) + ', nicht ' + FX + '. ' + tipp };
      },
      loesung: FF + ' = ' + pH(F) + ' (+ <i>C</i>, jede Konstante ist richtig)',
      weg: c.map(function (q, k) { return { k: k, q: q }; }).filter(function (e) { return !e.q.isZero(); }).reverse().map(function (e) { return GW.summe([[e.q, xp(e.k)]]) + ' → ' + GW.summe([[e.q.div(Q(e.k + 1)), xp(e.k + 1)]]); })
        .concat(['Probe: <i>F</i> ′(<i>x</i>) = ' + pH(c)]),
      muster: { a: pTxt(F) }, stoer: { a: pTxt(abl) }, sig: 'g6|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'g6', op: 'angeben', afb: 'I', k: ['K5'], fehler: ['Abgeleitet statt eine Stammfunktion gebildet', 'Nicht durch den neuen Exponenten geteilt', 'Mit dem neuen Exponenten multipliziert statt geteilt'],
    nr: 190, titel: 'Stammfunktion bilden', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: g6,
    gen: function (r) {
      for (;;) {
        var g = r.int(1, 4), c = [], n = 0;
        for (var k = 0; k <= g; k++) { if (k < g && !r.chance(0.65)) { c.push(0); continue; } c.push(r.chance(0.6) ? (k + 1) * r.intNZ(-3, 3) : r.intNZ(-6, 6)); n++; }
        if (n < 2) continue;
        return g6({ c: c });
      }
    } });

  /* ===== g7 – Stammfunktion durch einen Punkt =====  p = { c, x0, y0 } */
  function g7(p) {
    var c = pl(p.c), F0 = pInt(c), C = Q(p.y0).sub(pW(F0, p.x0)), F = pAdd(F0, [C]);
    var tipp = 'Erst eine Stammfunktion mit + <i>C</i> bilden, dann ' + F_(z(p.x0)) + ' = ' + z(p.y0) + ' einsetzen und nach <i>C</i> auflösen.';
    return {
      frage: 'Geben Sie die Stammfunktion <i>F</i> von <i>f</i> an, deren Graph durch den Punkt (' + z(p.x0) + ' | ' + z(p.y0) + ') geht.', term: FX + ' = ' + pH(c), felder: [TERM(FF + ' =')], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a); if (l.fehler) return leerOder(l);
        if (pGleich(l.c, F)) return { ok: true };
        if (!pGleich(pAbl(l.c), c)) return { ok: false, tipp: 'Das ist keine Stammfunktion von <i>f</i>: Die Ableitung der Eingabe ist ' + pH(pAbl(l.c)) + '. ' + tipp };
        var lC = pW(l.c, 0).sub(pW(F0, 0));
        if (lC.isZero()) return { ok: false, tipp: 'Fast – die Konstante <i>C</i> fehlt noch: ' + F_(z(p.x0)) + ' muss ' + z(p.y0) + ' ergeben.' };
        if (lC.eq(C.neg())) return { ok: false, tipp: 'Vorzeichen von <i>C</i>: Aus ' + z(pW(F0, p.x0)) + ' + <i>C</i> = ' + z(p.y0) + ' folgt <i>C</i> = ' + z(p.y0) + ' − ' + zk(pW(F0, p.x0)) + '.' };
        return { ok: false, tipp: 'Probe: ' + F_(z(p.x0)) + ' ergibt ' + z(pW(l.c, p.x0)) + ', nicht ' + z(p.y0) + '. ' + tipp };
      },
      loesung: FF + ' = ' + pH(F),
      weg: [FF + ' = ' + pH(F0) + ' + <i>C</i>', F_(z(p.x0)) + ' = ' + z(pW(F0, p.x0)) + ' + <i>C</i> = ' + z(p.y0) + ' ⇒ <i>C</i> = ' + z(C), FF + ' = ' + pH(F)],
      muster: { a: pTxt(F) }, sig: 'g7|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'g7', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Konstante C vergessen', 'Beim Auflösen nach C das Vorzeichen falsch', 'f statt F an der Stelle x₀ ausgewertet'],
    nr: 191, titel: 'Stammfunktion durch einen Punkt', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: g7,
    gen: function (r) {
      for (;;) {
        var c = r.chance(0.5) ? [r.int(-6, 6), 2 * r.intNZ(-3, 3)] : [r.int(-5, 5), 2 * r.int(-3, 3), 3 * r.intNZ(-2, 2)];
        var x0 = r.int(-2, 3), y0 = r.int(-6, 8), C = Q(y0).sub(pW(pInt(pl(c)), x0));
        if (C.isZero() || !C.isInt() || x0 === 0 && r.chance(0.5)) continue;
        return g7({ c: c, x0: x0, y0: y0 });
      }
    } });

  /* ---------- Funktionenscharen f_a(x) = g(x) + a · h(x) ---------- */
  var FA = '<i>f</i><sub><i>a</i></sub>(<i>x</i>)';
  function scharH(g, h) {   // g, h: Polynome (Q-Listen); Summanden nach Grad, a-Summand hinter dem gleichgradigen von g
    var t = [];
    for (var k = Math.max(g.length, h.length) - 1; k >= 0; k--) {
      if (!koef(g, k).isZero()) t.push([koef(g, k), xp(k)]);
      if (!koef(h, k).isZero()) t.push([koef(h, k), '<i>a</i>' + xp(k)]);
    }
    return GW.summe(t);
  }
  function scharTxt(g, h) { return scharH(g, h); }

  /* ===== g8 – Parameter bestimmen =====
     p = { g, h, v: 'punkt' | 'waag' | 'steig', p, a: [z, n], m } */
  function g8(p) {
    var g = pl(p.g), h = pl(p.h), a = Q(p.a[0], p.a[1]), f = pAdd(g, h, a), s = pAbl(f), bed, tipp, wegB;
    if (p.v === 'punkt') { var q = pW(f, p.p); bed = 'Der Graph von <i>f</i><sub><i>a</i></sub> geht durch den Punkt (' + z(p.p) + ' | ' + z(q) + ').'; tipp = 'Den Punkt einsetzen: <i>f</i><sub><i>a</i></sub>(' + z(p.p) + ') = ' + z(q) + ', dann nach <i>a</i> auflösen.'; wegB = [GW.summe([[pW(g, p.p), ''], [pW(h, p.p), '<i>a</i>']]) + ' = ' + z(q)]; }
    else if (p.v === 'waag') { bed = 'Der Graph von <i>f</i><sub><i>a</i></sub> hat an der Stelle ' + X + ' = ' + z(p.p) + ' eine waagrechte Tangente.'; tipp = 'Ableiten (<i>a</i> wie eine Zahl behandeln), dann <i>f</i><sub><i>a</i></sub>′(' + z(p.p) + ') = 0 nach <i>a</i> auflösen.'; wegB = ['<i>f</i><sub><i>a</i></sub>′(<i>x</i>) = ' + scharH(pAbl(g), pAbl(h)), GW.summe([[pW(pAbl(g), p.p), ''], [pW(pAbl(h), p.p), '<i>a</i>']]) + ' = 0']; }
    else { var m = pW(s, p.p); bed = 'Der Graph von <i>f</i><sub><i>a</i></sub> hat an der Stelle ' + X + ' = ' + z(p.p) + ' die Steigung ' + z(m) + '.'; tipp = 'Ableiten (<i>a</i> wie eine Zahl behandeln), dann <i>f</i><sub><i>a</i></sub>′(' + z(p.p) + ') = ' + z(m) + ' nach <i>a</i> auflösen.'; wegB = ['<i>f</i><sub><i>a</i></sub>′(<i>x</i>) = ' + scharH(pAbl(g), pAbl(h)), GW.summe([[pW(pAbl(g), p.p), ''], [pW(pAbl(h), p.p), '<i>a</i>']]) + ' = ' + z(m)]; }
    return {
      frage: bed + ' Bestimmen Sie den Wert des Parameters <i>a</i>.', term: FA + ' = ' + scharH(g, h), felder: [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, a); if (r.ok || r.ungueltig) return r;
        if (r.z.q.eq(a.neg())) return { ok: false, tipp: 'Vorzeichenfehler beim Auflösen nach <i>a</i>. Probe machen.' };
        return { ok: false, tipp: tipp };
      },
      loesung: '<i>a</i> = ' + z(a), weg: wegB.concat(['<i>a</i> = ' + z(a)]),
      muster: { a: a.toString() }, sig: 'g8|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'g8', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Parameter a beim Ableiten wie eine Variable behandelt', 'Funktionswert statt Ableitung gleich 0 gesetzt', 'Vorzeichenfehler beim Auflösen nach a'],
    nr: 192, titel: 'Parameter einer Funktionenschar bestimmen', jg: 12, lb: '1.1', thema: 'Funktionenscharen', make: g8,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['punkt', 'waag', 'steig']), j = r.int(1, 3), hk = r.pick([1, -1, 2]), h = []; for (var k = 0; k < j; k++) h.push(0); h.push(hk);
        var g = [r.int(-5, 5), r.int(-4, 4), 0, 0]; g[r.pick([2, 3])] = r.intNZ(-2, 2); for (k = 0; k < g.length; k++) if (k === j) g[k] = 0;
        var pp = r.intNZ(-3, 3), a = r.chance(0.75) ? [r.intNZ(-5, 5), 1] : [r.pick([1, -1, 3, -3]), 2];
        var hW = v === 'punkt' ? pW(pl(h), pp) : pW(pAbl(pl(h)), pp);
        if (hW.isZero()) continue;
        if (v === 'waag') {   // g′(pp) + a · h′(pp) = 0 durch Anpassen des linearen Gliedes von g
          var rest = pW(pAbl(pl(g.map(function (q, k) { return k === 1 ? 0 : q; }))), pp), lin = Q(a[0], a[1]).mul(hW).neg().sub(rest);
          if (!lin.isInt() || j === 1 || Math.abs(lin.n) > 12) continue; g[1] = lin.n;
        }
        var f = pAdd(pl(g), pl(h), Q(a[0], a[1]));
        if (v === 'punkt' && Math.abs(pW(f, pp).val()) > 40 || v === 'steig' && (Math.abs(pW(pAbl(f), pp).val()) > 40 || !pW(pAbl(f), pp).isInt()) || !pW(f, pp).isInt()) continue;
        if (pl(g).length < 2) continue;
        return g8({ g: g, h: h, v: v, p: pp, a: a });
      }
    } });

  /* ===== g9 – gemeinsamer Punkt aller Graphen einer Schar =====  p = { g, h } mit h = k (x − r) oder k (x − r)², eine Nullstelle r */
  function g9(p) {
    var g = pl(p.g), h = pl(p.h), r0 = p.r, y = pW(g, r0);
    var felder = [{ id: 'x', art: 'zahl', vor: '(' }, { id: 'y', art: 'zahl', vor: '|', nach: ')' }];
    var tipp = 'Alle Summanden mit <i>a</i> zusammenfassen und <i>a</i> ausklammern. Wo die Klammer 0 ist, hängt <i>f</i><sub><i>a</i></sub> nicht von <i>a</i> ab.';
    return {
      frage: 'Alle Graphen der Schar gehen durch einen gemeinsamen Punkt. Geben Sie seine Koordinaten an.', term: FA + ' = ' + scharH(g, h), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var rx = GW.pruefZahl(w.x, Q(r0)), ry = GW.pruefZahl(w.y, y);
        if (rx.ungueltig) return rx; if (ry.ungueltig) return ry;
        if (rx.ok && ry.ok) return { ok: true };
        if (rx.ok) return { ok: false, falsch: ['y'], tipp: 'Die ' + X + '-Koordinate stimmt. Für <i>y</i> einen beliebigen Wert für <i>a</i> einsetzen, z. B. <i>a</i> = 0.' };
        return { ok: false, falsch: ry.ok ? ['x'] : ['x', 'y'], tipp: tipp };
      },
      loesung: '(' + z(r0) + ' | ' + z(y) + ')',
      weg: [FA + ' = ' + pH(g) + ' + <i>a</i> · (' + pH(h) + ')', pH(h) + ' = 0 ⇒ ' + X + ' = ' + z(r0) + ' (dort fällt <i>a</i> weg)', '<i>f</i><sub><i>a</i></sub>(' + z(r0) + ') = ' + z(y) + ' für jedes <i>a</i>'],
      muster: { x: String(r0), y: y.toString() }, sig: 'g9|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'g9', op: 'angeben', afb: 'II', k: ['K5', 'K2'], fehler: ['Punkt nur für ein a geprüft statt für alle', 'Bei a-Summanden das Ausklammern übersehen', 'y-Koordinate mit falschem a berechnet'],
    nr: 193, titel: 'Gemeinsamer Punkt einer Funktionenschar', jg: 12, lb: '1.1', thema: 'Funktionenscharen', make: g9,
    gen: function (r) {
      for (;;) {
        var r0 = r.intNZ(-3, 3), k = r.pick([1, -1, 2, -2, 3]), h = r.chance(0.6) ? [-k * r0, k] : [k * r0 * r0, -2 * k * r0, k];
        var g = [r.int(-5, 5), r.int(-4, 4), r.chance(0.7) ? r.intNZ(-2, 2) : 0]; if (h.length === 3 && !g[2]) g[2] = 1;
        if (pl(g).length < 2 || Math.abs(pW(pl(g), r0).val()) > 20) continue;
        return g9({ g: g, h: h, r: r0 });
      }
    } });

  /* ===== gz – vom Graphen von f auf den Graphen einer Stammfunktion =====
     p = { a: [z, n], r1, r2 (Nullstellen von f; lin: eine Nullstelle), c0, mix } */
  var KS_S = [-4, 4, -4, 4];
  function gzF(p) { var a = Q(p.a[0], p.a[1]); return p.lin !== undefined ? pl([a.mul(Q(-p.lin)), a]) : pl([a.mul(Q(p.r1 * p.r2)), a.mul(Q(-(p.r1 + p.r2))), a]); }
  function gzK(p) {
    var f = gzF(p), F = pAdd(pInt(f), [Q(p.c0)]), FF_ = pFn(F);
    return { f: f, F: F, karten: [FF_, function (x) { return -FF_(x); }, pFn(pAbl(f)), function (x) { return FF_(x - 1); }] };
  }
  function gz(p) {
    var k = gzK(p), nst = p.lin !== undefined ? [p.lin] : [p.r1, p.r2];
    return grafWahl({ haupt: 'Graph von <i>f</i>', f: pFn(k.f), karten: k.karten, ks: KS_S, mix: p.mix,
      frage: 'Gezeichnet ist der Graph von <i>f</i>. Wählen Sie den Graphen einer Stammfunktion <i>F</i> von <i>f</i> aus.',
      tipp: '<i>F</i> ′ = <i>f</i>: Wo <i>f</i> positiv ist, steigt <i>F</i>; wo <i>f</i> negativ ist, fällt <i>F</i>. Nullstellen von <i>f</i> mit Vorzeichenwechsel sind Extremstellen von <i>F</i>.',
      weg: ['<i>f</i> wechselt bei ' + X + ' = ' + nst.map(z).join(' und ') + ' das Vorzeichen: Dort hat <i>F</i> ' + (nst.length > 1 ? 'Extremstellen.' : 'eine Extremstelle.'),
        '<i>f</i> &gt; 0: <i>F</i> steigt; <i>f</i> &lt; 0: <i>F</i> fällt.', '(Auch <i>F</i> + 1, <i>F</i> − 2, … sind Stammfunktionen.)'],
      sig: 'gz|' + JSON.stringify([p.a, p.r1, p.r2, p.lin, p.c0]), daten: p });
  }
  GW.typ({ id: 'gz', op: 'zuordnen', afb: 'II', k: ['K4', 'K1'], fehler: ['Graph der Ableitung statt einer Stammfunktion gewählt', 'Steigen und Fallen von F mit Vorzeichen von f verwechselt', 'Extremstellen von F an den Extremstellen von f gesucht'],
    nr: 194, titel: 'Vom Graphen von f auf eine Stammfunktion', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: gz,
    gen: function (r) {
      for (;;) {
        var p = { mix: r.int(0, 1e9) };
        if (r.chance(0.3)) { p.lin = r.int(-2, 2); p.a = [r.pick([1, -1]), 1]; p.r1 = null; p.r2 = null; }
        else { p.r1 = r.int(-3, 1); p.r2 = p.r1 + r.pick([2, 3, 4]); if (p.r2 > 3) continue; p.a = [r.pick([1, -1]), r.pick([2, 3])]; }
        var f = gzF(p), F0 = pInt(f), mid = p.lin !== undefined ? p.lin : (p.r1 + p.r2) / 2;
        p.c0 = -Math.round(pW(F0, Q(Math.round(mid * 2), 2)).val());
        var k = gzK(p);
        if (!sichtbar(pFn(k.f), KS_S, 0.45) || !k.karten.every(function (g) { return sichtbar(g, KS_S, 0.35); }) || !verschieden(k.karten.concat([pFn(k.f)]), KS_S)) continue;
        return gz(p);
      }
    } });

  /* ===== gk – Fehler finden: Stammfunktion durch einen Punkt =====
     p = { v: 'abl' | 'teil' | 'umst' | 'ohneC', c, x0, y0 } */
  var ARTEN_G = [{ w: 'abl', h: 'Abgeleitet statt eine Stammfunktion gebildet' }, { w: 'teil', h: 'Nicht durch den neuen Exponenten geteilt' }, { w: 'umst', h: 'Beim Auflösen nach <i>C</i> Vorzeichen falsch' }, { w: 'ohneC', h: '<i>C</i> am Ende nicht eingesetzt' }];
  function gkZ(p, v) {
    var c = pl(p.c), F0 = v === 'abl' ? pAbl(c) : v === 'teil' ? pl([Q(0)].concat(c)) : pInt(c), w0 = pW(F0, p.x0);
    var C = v === 'umst' ? w0.sub(Q(p.y0)) : Q(p.y0).sub(w0), F = v === 'ohneC' ? F0 : pAdd(F0, [C]);
    return [FF + ' = ' + pH(F0) + ' + <i>C</i>', F_(z(p.x0)) + ' = ' + z(w0) + ' + <i>C</i> = ' + z(p.y0), '<i>C</i> = ' + z(C), FF + ' = ' + pH(F)];
  }
  function gk(p) {
    var k = { abl: 1, teil: 1, umst: 3, ohneC: 4 }[p.v];
    return GW.fehlerAufgabe({ term: 'Stammfunktion <i>F</i> von ' + FX + ' = ' + pH(pl(p.c)) + ' mit ' + F_(z(p.x0)) + ' = ' + z(p.y0), schritte: gkZ(p, p.v), k: k, art: p.v, arten: ARTEN_G, richtig: gkZ(p, ''), sig: 'gk|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'gk', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Abgeleitet statt „aufgeleitet“', 'Nicht durch den neuen Exponenten geteilt', 'Vorzeichenfehler beim Bestimmen von C'],
    nr: 195, titel: 'Fehler finden: Stammfunktion', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: gk,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['abl', 'teil', 'umst', 'ohneC']), c = [r.int(-5, 5), 2 * r.intNZ(-3, 3)]; if (r.chance(0.5)) c.push(3 * r.intNZ(-2, 2));
        var x0 = r.intNZ(-2, 2), y0 = r.int(-6, 8), p = { v: v, c: c, x0: x0, y0: y0 };
        var C = Q(y0).sub(pW(pInt(pl(c)), x0));
        if (C.isZero() || !C.isInt()) continue;
        if (v === 'teil' && grad(pl(c)) === 0) continue;
        if (v === 'umst' && pW(pInt(pl(c)), x0).eq(Q(y0))) continue;
        if (v === 'abl' && c.length < 3) continue;   /* sonst bliebe nach dem falschen Ableiten kein x übrig */
        if ((v === 'abl' || v === 'teil') && gkZ(p, v)[2] === '<i>C</i> = 0') continue;
        return gk(p);
      }
    } });

  /* ===== gj – Entscheiden und begründen: Stammfunktionen ===== */
  function gj(p) {
    var o = { sig: 'gj|' + JSON.stringify(p), daten: p, sie: true };
    if (p.t === 'eind') {
      o.aussage = 'Jede ganzrationale Funktion hat genau eine Stammfunktion.'; o.wahr = false;
      o.R = 'Ist <i>F</i> eine Stammfunktion, dann auch <i>F</i> + 1, <i>F</i> + 2, … – die Konstante fällt beim Ableiten weg.';
      o.G = 'Aus <i>F</i> ′ = <i>f</i> lässt sich <i>F</i> Summand für Summand eindeutig zurückrechnen.';
      o.S = 'Stammfunktionen ganzrationaler Funktionen sind wieder ganzrationale Funktionen.';
      o.warumS = 'Das stimmt, sagt aber nichts darüber, wie viele es gibt.';
    } else if (p.t === 'vzw') {
      o.aussage = 'Hat <i>f</i> bei <i>x</i><sub>0</sub> eine Nullstelle mit Vorzeichenwechsel, dann hat jede Stammfunktion <i>F</i> von <i>f</i> bei <i>x</i><sub>0</sub> eine Extremstelle.'; o.wahr = true;
      o.R = '<i>F</i> ′ = <i>f</i> wechselt bei <i>x</i><sub>0</sub> das Vorzeichen: <i>F</i> geht dort von Steigen in Fallen über oder umgekehrt.';
      o.G = 'Aus <i>F</i> ′(<i>x</i><sub>0</sub>) = 0 allein folgt noch keine Extremstelle.';
      o.S = 'Zu ' + FX + ' = ' + X + ' − 1 gehört ' + FF + ' = ½' + X + '<sup>2</sup> − ' + X + ' mit Tiefpunkt bei 1.';
      o.warumS = 'Das Beispiel stimmt, begründet die allgemeine Aussage aber nicht.';
    } else if (p.t === 'abst') {
      o.aussage = 'Zwei verschiedene Stammfunktionen derselben ganzrationalen Funktion haben keinen gemeinsamen Punkt.'; o.wahr = true;
      o.R = 'Sie unterscheiden sich nur um eine Konstante <i>C</i> ≠ 0: Ihre Graphen sind gegeneinander nach oben oder unten verschoben.';
      o.G = 'Zwei Graphen mit derselben Steigung an jeder Stelle müssen sich irgendwo schneiden.';
      o.S = 'Beide Stammfunktionen haben dieselbe Ableitung <i>f</i>.';
      o.warumS = 'Das stimmt, daraus allein folgt aber noch nicht, dass sie sich nicht schneiden – erst mit „Unterschied nur eine Konstante“.';
    } else {   // probe: F(x) = … ist eine Stammfunktion von f(x) = …
      var f = pl(p.c), F = pInt(f), Fz = p.falsch ? pl(F.map(function (q, k) { return k === p.k ? q.mul(Q(p.k)) : q; })) : F, Fd = pAdd(Fz, [Q(p.c0)]);
      o.aussage = FF + ' = ' + pH(Fd) + ' ist eine Stammfunktion von ' + FX + ' = ' + pH(f) + '.'; o.wahr = !p.falsch;
      o.R = 'Probe durch Ableiten: <i>F</i> ′(<i>x</i>) = ' + pH(pAbl(Fd)) + (o.wahr ? ' = ' + FX + '.' : ' ≠ ' + FX + '.');
      o.G = o.wahr ? 'Die Konstante ' + z(p.c0) + ' passt nicht zu ' + FX + ', deshalb ist <i>F</i> keine Stammfunktion.' : 'Der Grad von <i>F</i> ist um 1 größer als der von <i>f</i>, also passt es.';
      o.S = o.wahr ? 'Der Grad von <i>F</i> ist um 1 größer als der von <i>f</i>.' : 'Die Konstante ' + z(p.c0) + ' passt nicht zu ' + FX + '.';
      o.warumS = o.wahr ? 'Das ist nötig, reicht aber als Begründung nicht – erst die Probe <i>F</i> ′ = <i>f</i> entscheidet.' : 'Die Konstante ist egal: Sie fällt beim Ableiten weg.';
      if (!p.c0) { o.G = o.wahr ? 'Der Graph von <i>F</i> geht durch den Ursprung, deshalb kann <i>F</i> keine Stammfunktion sein.' : o.G; o.S = o.wahr ? o.S : 'Der Graph von <i>F</i> geht durch den Ursprung.'; o.warumS = o.wahr ? o.warumS : 'Das ist für eine Stammfunktion ohne Bedeutung.'; }
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'gj', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Stammfunktion für eindeutig gehalten', 'Probe F′ = f nicht gemacht', 'Konstante als Grund gegen eine Stammfunktion gedeutet'],
    nr: 196, titel: 'Entscheiden und begründen: Stammfunktionen', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: gj,
    gen: function (r) {
      for (;;) {
        var t = r.pick(['eind', 'vzw', 'abst', 'probe', 'probe', 'probe']), p = { t: t, mix: r.int(0, 1e9) };
        if (t === 'probe') {
          p.c = [r.int(-5, 5), 2 * r.intNZ(-3, 3)]; if (r.chance(0.6)) p.c.push(3 * r.intNZ(-2, 2));
          p.falsch = r.chance(0.5); p.k = r.int(2, p.c.length); p.c0 = r.chance(0.6) ? r.intNZ(-6, 6) : 0;
          if (p.falsch && koef(pInt(pl(p.c)), p.k).isZero()) continue;
          if (!p.falsch) delete p.k;
        }
        return gj(p);
      }
    } });

  /* ===== gw – Umkehraufgabe: f so angeben, dass die Stammfunktionen bei x = p einen Hoch-, Tief- oder Terrassenpunkt haben =====
     p = { v: 'hoch' | 'tief' | 'terr', p } */
  function gw(p) {
    var art = { hoch: 'einen <b>Hochpunkt</b>', tief: 'einen <b>Tiefpunkt</b>', terr: 'einen <b>Terrassenpunkt</b> (waagrechte Tangente ohne Extremstelle)' }[p.v];
    var mu = p.v === 'hoch' ? pTxt(pl([p.p, -1])) : p.v === 'tief' ? pTxt(pl([-p.p, 1])) : pTxt(pl([p.p * p.p, -2 * p.p, 1]));
    var st = p.v === 'hoch' ? pTxt(pl([-p.p, 1])) : p.v === 'tief' ? pTxt(pl([p.p, -1])) : pTxt(pl([-p.p, 1]));
    var tipp = '<i>F</i> ′ = <i>f</i>: <i>f</i> muss bei ' + X + ' = ' + z(p.p) + ' eine Nullstelle haben und ' + (p.v === 'hoch' ? 'dort von + nach − wechseln' : p.v === 'tief' ? 'dort von − nach + wechseln' : 'dort das Vorzeichen behalten (z. B. doppelte Nullstelle)') + '.';
    function gilt(c) {
      var e = Q(1, 1000), l = pW(c, Q(p.p).sub(e)), rr = pW(c, Q(p.p).add(e));
      if (!pW(c, p.p).isZero() || l.isZero() || rr.isZero()) return false;
      return p.v === 'hoch' ? l.n > 0 && rr.n < 0 : p.v === 'tief' ? l.n < 0 && rr.n > 0 : (l.n > 0) === (rr.n > 0);
    }
    return {
      frage: 'Geben Sie eine ganzrationale Funktion <i>f</i> an, deren Stammfunktionen bei ' + X + ' = ' + z(p.p) + ' ' + art + ' haben.', term: '', felder: [TERM(FX + ' =')], tipp: tipp,
      pruefe: function (w) {
        var l = lies(w.a); if (l.fehler) return leerOder(l);
        if (gilt(l.c)) return { ok: true };
        if (!pW(l.c, p.p).isZero()) return { ok: false, tipp: 'Probe: ' + f_(z(p.p)) + ' ergibt ' + z(pW(l.c, p.p)) + '. Bei einer waagrechten Tangente von <i>F</i> muss <i>f</i> = <i>F</i> ′ dort 0 sein.' };
        return { ok: false, tipp: 'Die Nullstelle stimmt, aber das Vorzeichenverhalten passt nicht. ' + tipp };
      },
      loesung: 'z. B. ' + FX + ' = ' + pH(lies(mu).c), weg: [tipp, '(Jeder positive Faktor davor ist auch richtig.)'],
      muster: { a: mu }, stoer: { a: st }, sig: 'gw|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'gw', op: 'angeben', afb: 'III', k: ['K5', 'K1'], fehler: ['Extremstelle von f statt Nullstelle von f gesucht', 'Vorzeichenwechsel in der falschen Richtung (Hoch/Tief vertauscht)', 'Terrassenpunkt mit Vorzeichenwechsel verwechselt'],
    nr: 197, titel: 'Umkehraufgabe: Funktion zu einer Stammfunktion angeben', jg: 12, lb: '1.1', thema: 'Stammfunktion', make: gw,
    gen: function (r) { return gw({ v: r.pick(['hoch', 'tief', 'terr']), p: r.int(-4, 4) }); } });

  ['da', 'db', 'dc', 'dd', 'dg', 'dh', 'g8', 'g9', 'gz'].forEach(function (t) { GW.mehr[t] = GW.mehr[t] || GTR; });
})(typeof window !== 'undefined' ? window : globalThis);
