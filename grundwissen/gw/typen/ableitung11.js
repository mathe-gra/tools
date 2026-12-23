/* Grundwissen-Trainer – Jgst. 11 LB 4 Differentialrechnung, Ergänzungen (Paket 29, 12/2026)
   dl Differentialquotient als Grenzwert, dm lokale Änderungsrate im Sachzusammenhang, dn Steigungswinkel der Tangente,
   dp nicht differenzierbar am Graphen, dq Stellen mit vorgegebener Steigung, dr Monotonie-Intervalle, ds größtes Wachstum,
   dt Funktion untersuchen, dw Newton-Verfahren (ein Schritt), dx Bedingungen zuordnen, dy Fehler finden (Extrem-/Wendestellen).
   Texte neutral (Jgst. 11 „du“), ohne Taschenrechner, alles exakt mit Brüchen. Polynome wie in ableitung.js (GW.poly).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', PO = GW.poly, pl = PO.pl, pAbl = PO.pAbl, pW = PO.pW, pH = PO.pH, TH = 'Differentialrechnung';
  var X = '<i>x</i>', T = '<i>t</i>', X0 = '<i>x</i><sub>0</sub>', FX = '<i>f</i>(<i>x</i>)', FS = '<i>f</i> ′(<i>x</i>)', FSS = '<i>f</i> ″(<i>x</i>)';
  function f_(a) { return '<i>f</i>(' + a + ')'; }
  function fs_(a) { return '<i>f</i> ′(' + a + ')'; }
  function fss_(a) { return '<i>f</i> ″(' + a + ')'; }
  function q_(a) { return GW.istQ(a) ? a : Q(a); }
  function z(n) { return GW.q(q_(n)); }
  function zk(n) { return GW.zk(q_(n)); }
  function nw(t) { return '<span class="nw">' + t + '</span>'; }
  function xMinus(a) { a = q_(a); return a.isZero() ? X : '(' + X + (a.n < 0 ? ' + ' : ' ' + M + ' ') + z(a.abs()) + ')'; }   // (x − a) mit richtigem Vorzeichen
  function mitT(html) { return html.replace(/<i>x<\/i>/g, T); }
  function pruefMix(w, felder, soll, tipps) {   // Zahl- und Auswahlfelder gemeinsam
    var falsch = [], zn = {}, leer = 0;
    for (var i = 0; i < felder.length; i++) {
      var f = felder[i], r, o = {}; o[f.id] = soll[f.id];
      if (f.art === 'wahl') r = GW.pruefWahl(w, [f], o); else { r = GW.pruefZahl(w[f.id], soll[f.id]); if (r.z) zn[f.id] = r.z.q; }
      if (r.ungueltig) { if (r.leer) leer++; return { ungueltig: true, leer: leer === felder.length, tipp: r.tipp }; }
      if (!r.ok) falsch.push(f.id);
    }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipps(falsch, w, zn) } : { ok: true };
  }
  function gleichung(rs) { return rs.map(function (r) { return X + ' = ' + z(r); }).join(' oder '); }

  /* ======================= LB 4.1 ======================= */

  /* ===== dl – Differentialquotient als Grenzwert =====  p = { c: [c0, c1, c2], x0 } */
  function dl(p) {
    var c = pl(p.c), a = q_(p.c[2]), dq = pl([a.mul(Q(p.x0)).add(Q(p.c[1])), a]), soll = pW(dq, p.x0), y0 = pW(c, p.x0);
    var zaehler = PO.pAdd(c, [y0], -1), br = GW.frac(FX + ' − ' + f_(z(p.x0)), X + ' − ' + zk(p.x0));
    var felder = [{ id: 'd', art: 'term', vars: ['x'], vor: 'Gekürzt:' }, { id: 'a', art: 'zahl', vor: fs_(z(p.x0)) + ' =' }];
    return {
      frage: 'Den Differenzenquotienten ' + br + ' kürzen und damit ' + fs_(z(p.x0)) + ' als Grenzwert für ' + nw(X + ' → ' + z(p.x0)) + ' angeben:', term: FX + ' = ' + pH(c), felder: felder,
      tipp: 'Den Zähler berechnen und ' + xMinus(p.x0) + ' ausklammern. Nach dem Kürzen ' + X + ' = ' + z(p.x0) + ' einsetzen.',
      pruefe: function (w) {
        var l = PO.lies(w.d), r = GW.pruefZahl(w.a, soll);
        if (l.leer) return { ungueltig: true, leer: !!r.leer, tipp: 'Noch nichts eingegeben.' };
        if (l.fehler) return { ungueltig: true, tipp: 'Gesucht ist der gekürzte Term ohne Bruch mit ' + X + ' im Nenner.' };
        if (r.ungueltig) return { ungueltig: true, tipp: r.tipp };
        var ok = PO.pGleich(l.c, dq);
        if (ok && r.ok) return { ok: true };
        if (PO.pGleich(l.c, zaehler)) return { ok: false, falsch: r.ok ? ['d'] : ['d', 'a'], tipp: 'Das ist erst der Zähler. Noch ' + xMinus(p.x0) + ' ausklammern und kürzen.' };
        if (PO.pGleich(l.c, pAbl(c)) && !ok) return { ok: false, falsch: r.ok ? ['d'] : ['d', 'a'], tipp: 'Das ist die Ableitung ' + FS + '. Gesucht ist der gekürzte Differenzenquotient.' };
        if (!ok) return { ok: false, falsch: r.ok ? ['d'] : ['d', 'a'], tipp: 'Zähler: ' + pH(zaehler) + '. Darin ' + xMinus(p.x0) + ' ausklammern.' };
        return { ok: false, falsch: ['a'], tipp: r.z.q.eq(y0) && !y0.eq(soll) ? 'Das ist der Funktionswert ' + f_(z(p.x0)) + '. ' + X + ' = ' + z(p.x0) + ' in den gekürzten Term einsetzen.' : 'Der gekürzte Term stimmt. Jetzt ' + X + ' = ' + z(p.x0) + ' einsetzen.' };
      },
      loesung: 'Gekürzt: ' + pH(dq) + ', ' + nw(fs_(z(p.x0)) + ' = ' + z(soll)),
      weg: ['Zähler: ' + FX + ' − ' + f_(z(p.x0)) + ' = ' + pH(zaehler) + ' = ' + xMinus(p.x0) + ' · ' + (p.x0 === 0 && !p.c[1] ? pH(dq) : '(' + pH(dq) + ')'), 'Kürzen: ' + pH(dq), X + ' → ' + z(p.x0) + ': ' + fs_(z(p.x0)) + ' = ' + z(soll)],
      muster: { d: PO.pTxt(dq), a: soll.toString() }, sig: 'dl|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dl', op: 'berechnen', afb: 'II', k: ['K5', 'K2'], fehler: ['x₀ schon vor dem Kürzen eingesetzt (0 durch 0)', '(x − x₀) nicht vollständig ausgeklammert', 'Differenzenquotient mit der Ableitungsfunktion verwechselt'],
    nr: 369, titel: 'Differentialquotient als Grenzwert', jg: 11, lb: '4.1', thema: TH, make: dl,
    gen: function (r) {
      var a = r.pick([1, 1, 1, 2, -1, 3]), b = r.chance(0.55) ? r.intNZ(-5, 5) : 0, c = b && !r.chance(0.4) ? 0 : r.int(-4, 4);
      return dl({ c: [c, b, a], x0: r.intNZ(-4, 4) });
    } });

  /* ===== dm – lokale Änderungsrate im Sachzusammenhang =====  p = { k: Sachzusammenhang, a, b, c, t } */
  var DM = [
    { f: 's', satz: 'Ein Zug fährt an. Nach <i>t</i> Sekunden hat er den Weg <i>s</i>(<i>t</i>) (in Metern) zurückgelegt.', frage: 'Seine Geschwindigkeit', e: 'm/s', w: 'Weg', einh: 'm' },
    { f: 'V', satz: 'In ein Becken läuft Wasser. Nach <i>t</i> Minuten sind <i>V</i>(<i>t</i>) Liter darin.', frage: 'Die Zuflussrate', e: 'l/min', w: 'Volumen', einh: 'l' },
    { f: 'h', satz: 'Ein Ball wird senkrecht nach oben geworfen. Nach <i>t</i> Sekunden ist er <i>h</i>(<i>t</i>) Meter hoch.', frage: 'Seine Geschwindigkeit (nach unten negativ)', e: 'm/s', w: 'Höhe', einh: 'm' },
    { f: 'T', satz: 'Tee kühlt ab. Nach <i>t</i> Minuten hat er die Temperatur <i>T</i>(<i>t</i>) (in °C).', frage: 'Die momentane Änderungsrate der Temperatur', e: '°C/min', w: 'Temperatur', einh: '°C' }
  ];
  function dm(p) {
    var K = DM[p.k], c = pl([p.c, p.b, [p.a]].map(function (v, i) { return i === 2 ? Q(p.a[0], p.a[1]) : Q(v); })), s = pAbl(c), soll = pW(s, p.t), y0 = pW(c, p.t), mitt = y0.sub(pW(c, 0)).div(Q(p.t));
    var g = function (a) { return '<i>' + K.f + '</i>(' + a + ')'; }, gs = function (a) { return '<i>' + K.f + '</i> ′(' + a + ')'; }, eh = K.e.split('/')[1];
    return {
      frage: K.satz + ' ' + K.frage + ' zum Zeitpunkt ' + nw(T + ' = ' + z(p.t)) + ' berechnen:', term: g(T) + ' = ' + mitT(pH(c)), felder: [{ id: 'a', art: 'zahl', vor: gs(z(p.t)) + ' =', nach: K.e }],
      tipp: 'Momentane Änderungsrate = Ableitung an dieser Stelle.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        var e = r.z.q;
        if (e.eq(y0)) return { ok: false, tipp: 'Das ist der Bestand ' + g(z(p.t)) + ' (' + K.w + '), nicht seine Änderungsrate. Zuerst ableiten.' };
        if (e.eq(mitt)) return { ok: false, tipp: 'Das ist die mittlere Änderungsrate zwischen 0 und ' + z(p.t) + '. Gesucht ist die momentane: ableiten und ' + T + ' = ' + z(p.t) + ' einsetzen.' };
        if (e.eq(soll.neg())) return { ok: false, tipp: 'Vorzeichen prüfen: Nimmt der Wert zu oder ab?' };
        return { ok: false, tipp: 'Zuerst ' + gs(T) + ' bilden, dann ' + T + ' = ' + z(p.t) + ' einsetzen.' };
      },
      loesung: z(soll) + ' ' + K.e, weg: [gs(T) + ' = ' + mitT(pH(s)), gs(z(p.t)) + ' = ' + z(soll), 'Der Wert ' + (soll.n > 0 ? 'nimmt in diesem Moment zu' : soll.n < 0 ? 'nimmt in diesem Moment ab' : 'ändert sich in diesem Moment nicht') + (soll.isZero() ? '.' : ': um ' + z(soll.abs()) + ' ' + K.einh + ' pro ' + (eh === 's' ? 'Sekunde' : 'Minute') + '.')],
      muster: { a: soll.toString() }, sig: 'dm|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dm', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Bestand statt Änderungsrate berechnet', 'Mittlere statt momentane Änderungsrate', 'Vorzeichen: Abnahme nicht als negativ erkannt'],
    nr: 370, titel: 'Momentane Änderungsrate im Sachzusammenhang', jg: 11, lb: '4.1', thema: TH, make: dm,
    gen: function (r) {
      for (;;) {
        var k = r.int(0, 3), t = r.int(1, 6), p;
        if (k === 0) p = { k: 0, a: r.pick([[1, 2], [1, 4], [1, 5], [2, 5], [3, 10]]), b: 0, c: 0, t: r.int(2, 10) };
        if (k === 1) p = { k: 1, a: r.pick([[-1, 1], [-2, 1], [-1, 2]]), b: 10 * r.int(2, 6), c: 10 * r.int(0, 5), t: t };
        if (k === 2) p = { k: 2, a: [-5, 1], b: 5 * r.int(3, 6), c: r.int(1, 2), t: r.int(1, 5) };
        if (k === 3) p = { k: 3, a: r.pick([[1, 10], [1, 5]]), b: -r.int(4, 6), c: 10 * r.int(7, 9), t: r.int(1, 9) };
        var c = [Q(p.c), Q(p.b), Q(p.a[0], p.a[1])], s = pW(pAbl(c), p.t), y = pW(c, p.t);
        if (y.val() <= 0 || s.isZero() || s.eq(y) || 10 % s.d || (k === 1 && s.n < 0) || (k === 3 && (s.n > 0 || y.val() < 20))) continue;
        return dm(p);
      }
    } });

  /* ===== dn – Steigungswinkel der Tangente =====
     p = { g: [g0, g1, g2] (ganzzahlig), x0, w: 1 | 3 | 13 }: f = Faktor · g mit Faktor 1, √3 oder √3/3 und g′(x0) = ±1 */
  var W3 = { 1: ['', 45, '1'], 3: ['√3', 60, '√3'], 13: [GW.frac('√3', '3'), 30, GW.frac('√3', '3')] };
  function dn(p) {
    var g = pl(p.g), s = pAbl(g), v = pW(s, p.x0).n, F = W3[p.w], soll = Q(v * F[1]), kl = g.filter(function (q) { return !q.isZero(); }).length > 1;
    function mal(c) { var n = c.filter(function (q) { return !q.isZero(); }).length > 1; return F[0] ? F[0] + ' · ' + (n ? '(' + pH(c) + ')' : pH(c)) : pH(c); }
    var ms = (v < 0 ? M : '') + F[2];
    return {
      frage: 'Den Steigungswinkel α der Tangente an den Graphen von <i>f</i> bei ' + nw(X + ' = ' + z(p.x0)) + ' angeben (zwischen −90° und 90°, bei fallender Tangente negativ):', term: FX + ' = ' + mal(g), felder: [{ id: 'a', art: 'zahl', vor: 'α =', nach: '°' }],
      tipp: 'tan α = <i>m</i> = ' + fs_(z(p.x0)) + '. Merken: tan 30° = ' + GW.frac('√3', '3') + ', tan 45° = 1, tan 60° = √3.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        var e = r.z.q;
        if (e.eq(soll.neg())) return { ok: false, tipp: 'Vorzeichen: Die Steigung ist ' + ms + ', also ' + (v < 0 ? 'fällt' : 'steigt') + ' die Tangente.' };
        if (p.w !== 1 && e.abs().eq(Q(90 - F[1]))) return { ok: false, tipp: '30° und 60° verwechselt: Je steiler, desto größer der Winkel. ' + GW.frac('√3', '3') + ' ist kleiner als 1, √3 ist größer als 1.' };
        if (p.w === 1 && e.eq(Q(v))) return { ok: false, tipp: 'Das ist die Steigung. Gesucht ist der Winkel mit tan α = ' + ms + '.' };
        return { ok: false, tipp: 'Zuerst ' + fs_(z(p.x0)) + ' berechnen, dann den Winkel mit tan α = ' + fs_(z(p.x0)) + ' suchen.' };
      },
      loesung: 'α = ' + z(soll) + '°', weg: [FS + ' = ' + mal(s), '<i>m</i> = ' + fs_(z(p.x0)) + ' = ' + ms, 'tan α = ' + ms + ' ⇒ α = ' + z(soll) + '°'],
      muster: { a: soll.toString() }, sig: 'dn|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dn', op: 'angeben', afb: 'I', k: ['K5'], fehler: ['Steigung und Winkel verwechselt', 'tan 30° und tan 60° vertauscht', 'Vorzeichen bei fallender Tangente vergessen'],
    nr: 371, titel: 'Steigungswinkel der Tangente', jg: 11, lb: '4.1', thema: TH, make: dn,
    gen: function (r) {
      for (;;) {
        var w = r.pick([1, 3, 13]), x0 = r.int(-3, 3), a = r.pick([1, -1, 2, -2, 1, -1]), v = r.sign(), b = v - 2 * a * x0;
        if (Math.abs(b) > 9) continue;
        return dn({ g: [w === 1 ? r.int(-4, 4) : 0, b, a], x0: x0, w: w });
      }
    } });

  /* ===== dp – nicht differenzierbare Stelle am Graphen =====
     links von x0 Parabel mit Scheitel bei h (glatt), rechts Gerade mit Steigung m; j = Sprunghöhe (0: Knick).
     p = { x0, h, s (±1), v, m, j, mix } */
  var KS_P = [-5, 5, -4, 5];
  var GRUND = [{ w: 'knick', h: 'Knick: links und rechts verschiedene Steigung' }, { w: 'sprung', h: 'Sprung: dort nicht stetig' }, { w: 'waag', h: 'Waagrechte Tangente: Steigung 0' }];
  function dpF(p) {
    var L = function (x) { return p.v + p.s * (x - p.h) * (x - p.h) / 2; }, y0 = L(p.x0);
    return { L: L, R: function (x) { return y0 + p.j + p.m * (x - p.x0); }, y0: y0 };
  }
  function dp(p) {
    var f = dpF(p), soll = p.j ? 'sprung' : 'knick', e = 1e-9;
    var bild = '<div class="gwf">' + GW.svgKS({ fs: [function (x) { return x <= p.x0 + e ? f.L(x) : NaN; }, function (x) { return x >= p.x0 - e ? f.R(x) : NaN; }], x0: KS_P[0], x1: KS_P[1], y0: KS_P[2], y1: KS_P[3], S: 26, schritt: 1, pkt: p.j ? [[p.x0, f.y0]] : [], label: 'Graph der Funktion f' }) + '</div>';
    var felder = [{ id: 'a', art: 'zahl', vor: 'Stelle ' + X + ' =' }, GW.wahl('g', 'Grund', GW.rng(p.mix).shuffle(GRUND), { beamer: false })];
    return {
      frage: 'An genau einer Stelle zwischen −5 und 5 ist <i>f</i> nicht differenzierbar. Stelle und Grund angeben' + (p.j ? ' (der Punkt gehört zum Graphen)' : '') + ':', term: '', bild: bild, felder: felder,
      tipp: 'Differenzierbar heißt: genau eine Tangente, keine Ecke und keine Lücke im Graphen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { a: Q(p.x0), g: soll }, function (fa, w, zn) {
          if (fa[0] === 'a') return zn.a.eq(Q(p.h)) ? 'Dort ist der Graph glatt und hat eine waagrechte Tangente, <i>f</i> ist dort differenzierbar.' : zn.a.eq(Q(f.y0)) ? 'Gesucht ist die Stelle, also der <i>x</i>-Wert.' : 'Wo lässt sich keine eindeutige Tangente anlegen?';
          return w.g === 'waag' ? 'Mit waagrechter Tangente wäre <i>f</i> dort differenzierbar.' : 'Die Stelle stimmt. Hängt der Graph dort zusammen oder nicht?';
        });
      },
      loesung: X + ' = ' + z(p.x0) + ', ' + (p.j ? 'Sprung' : 'Knick'),
      weg: [p.j ? 'Bei ' + X + ' = ' + z(p.x0) + ' springt der Graph: <i>f</i> ist nicht stetig, also auch nicht differenzierbar.' : 'Bei ' + X + ' = ' + z(p.x0) + ' hat der Graph einen Knick: links ist die Steigung ' + z(p.s * (p.x0 - p.h)) + ', rechts ' + z(p.m) + '.', 'Bei ' + X + ' = ' + z(p.h) + ' ist der Graph glatt (Steigung 0), dort ist <i>f</i> differenzierbar.'],
      muster: { a: String(p.x0), g: soll }, sig: 'dp|' + JSON.stringify([p.x0, p.h, p.s, p.v, p.m, p.j]), daten: p
    };
  }
  GW.typ({ id: 'dp', op: 'erkennen', afb: 'II', k: ['K4', 'K1'], fehler: ['Waagrechte Tangente für „nicht differenzierbar“ gehalten', 'Knick und Sprung verwechselt', 'y-Wert statt Stelle angegeben'],
    nr: 372, titel: 'Nicht differenzierbar?', jg: 11, lb: '4.1', thema: TH, make: dp,
    gen: function (r) {
      for (;;) {
        var x0 = r.int(-1, 3), h = x0 - 2, s = r.sign(), p = { x0: x0, h: h, s: s, v: r.int(-3, 3), m: r.pick([-2, -1, 0, 1, 2]), j: r.chance(0.35) ? r.pick([2, 3, -2, -3]) : 0, mix: r.int(0, 1e9) }, f = dpF(p);
        if (p.m * s > 0 || (p.m === 0 && !p.j && r.chance(0.5))) continue;   // Knick deutlich: rechts nicht in dieselbe Richtung weiter
        var ye = f.R(Math.min(5, x0 + 2)), ya = f.L(-5);
        if ([f.y0, f.R(x0), ye].some(function (y) { return y > 4.5 || y < -3.5; }) || f.y0 === p.x0 && r.chance(0.5)) continue;
        if (Math.abs(f.L(x0 - 4)) > 5) continue;
        return dp(p);
      }
    } });

  /* ===== dq – Stellen mit vorgegebener Steigung =====  p = { c, m, l: [Stellen] } */
  var MENGE = { id: 'a', art: 'menge', mehr: true, reell: true, ohneAlle: true };
  function wm(l) { return l.map(function (q) { return GW.W(q_(q)); }); }
  function dq(p) {
    var c = pl(p.c), s = pAbl(c), g = PO.pAdd(s, [Q(p.m)], -1), l = p.l, neg = l.map(function (v) { return -v; });
    return {
      frage: 'Alle Stellen angeben, an denen der Graph von <i>f</i> die Steigung ' + z(p.m) + ' hat (Lösungsmenge <i>L</i>):', term: FX + ' = ' + pH(c), felder: [MENGE],
      tipp: 'Steigung heißt Ableitung: ' + FS + ' = ' + z(p.m) + ' lösen.',
      pruefe: function (w) { return GW.pruefMenge(w.a, wm(l), [[wm(neg), 'Vorzeichen prüfen: die Stelle in ' + FS + ' = ' + pH(s) + ' einsetzen.'], [[GW.W(pW(s, p.m))], 'Hier wurde ' + z(p.m) + ' in ' + FS + ' eingesetzt. Gesucht ist umgekehrt ' + X + ' mit ' + FS + ' = ' + z(p.m) + '.']], FS + ' = ' + pH(s) + ' muss ' + z(p.m) + ' ergeben.'); },
      loesung: '<i>L</i> = {' + l.map(z).join('; ') + '}',
      weg: [FS + ' = ' + pH(s), pH(s) + ' = ' + z(p.m) + ' ⇒ ' + pH(g) + ' = 0', gleichung(l)],
      muster: { a: l.join('; ') }, sig: 'dq|' + JSON.stringify([p.c, p.m]), daten: p
    };
  }
  GW.typ({ id: 'dq', op: 'bestimmen', afb: 'II', k: ['K5', 'K2'], fehler: ['Funktionswert statt Ableitung gleich der Steigung gesetzt', 'm in f′ eingesetzt statt f′(x) = m gelöst', 'Zweite Lösung vergessen'],
    nr: 373, titel: 'Stellen mit vorgegebener Steigung', jg: 11, lb: '4.1', thema: TH, make: dq,
    gen: function (r) {
      for (;;) {
        var c, m = r.intNZ(-9, 9), l;
        if (r.chance(0.4)) { var a = r.pick([1, -1, 2, -2]), u = r.int(-4, 4); c = [r.int(-5, 5), m - 2 * a * u, a]; l = [u]; }
        else {   // f′ − m = 3a (x − u)(x − v)
          var b = r.pick([1, -1]), u1 = r.int(-4, 2), v1 = u1 + r.pick([2, 4, 2, 6]); if (v1 > 4) continue;
          c = [r.int(-5, 5), 3 * b * u1 * v1 + m, -3 * b * (u1 + v1) / 2, b]; l = [u1, v1];
        }
        if (c.some(function (k) { return Math.abs(k) > 24; }) || !c[1] && c.length === 3 && r.chance(0.5)) continue;
        return dq({ c: c, m: m, l: l });
      }
    } });

  /* ======================= LB 4.2 ======================= */

  function ex(p) { var a = Q(p.a[0], p.a[1]); return pl([Q(p.d), a.mul(Q(3 * p.r1 * p.r2)), a.mul(Q(-3 * (p.r1 + p.r2), 2)), a]); }   // f′ = 3a (x − r1)(x − r2)
  function faktS(p) { var a = Q(p.a[0], p.a[1]).mul(Q(3)); return GW.koef(a, true) + xMinus(p.r1) + ' · ' + xMinus(p.r2); }

  /* ===== dr – Monotonie-Intervalle =====  p = { a: [z, n], r1, r2, d } */
  function dr(p) {
    var c = ex(p), s = pAbl(c), st = p.a[0] < 0;
    var felder = [{ id: 'u', art: 'zahl', vor: '<i>u</i> =' }, { id: 'v', art: 'zahl', vor: '<i>v</i> =' }, GW.wahl('k', 'In [<i>u</i>; <i>v</i>] ist <i>f</i> streng monoton', [{ w: 's', h: 'steigend' }, { w: 'f', h: 'fallend' }], { klein: true, beamer: false })];
    var tipp = FS + ' = 0 lösen, dann eine Zahl dazwischen in ' + FS + ' einsetzen: negativ heißt fallend, positiv steigend.';
    return {
      frage: '<i>f</i> wechselt nur an den Stellen <i>u</i> und <i>v</i> (' + nw('<i>u</i> &lt; <i>v</i>') + ') das Monotonieverhalten. Beide Stellen und das Verhalten im Intervall [<i>u</i>; <i>v</i>] angeben:', term: FX + ' = ' + pH(c), felder: felder, tipp: tipp,
      pruefe: function (w) {
        return pruefMix(w, felder, { u: Q(p.r1), v: Q(p.r2), k: st ? 's' : 'f' }, function (f, w, zn) {
          if (f[0] === 'k') return 'Die Stellen stimmen. Vorzeichen von ' + FS + ' zwischen ' + z(p.r1) + ' und ' + z(p.r2) + ' prüfen.';
          return zn.u.eq(Q(p.r2)) && zn.v.eq(Q(p.r1)) ? '<i>u</i> ist die kleinere der beiden Stellen.' : zn.u.eq(Q(-p.r2)) && zn.v.eq(Q(-p.r1)) ? 'Vorzeichen prüfen: beide Stellen in ' + FS + ' einsetzen.' : tipp;
        });
      },
      loesung: 'Streng monoton ' + (st ? 'steigend' : 'fallend') + ' in ' + nw('[' + z(p.r1) + '; ' + z(p.r2) + ']'),
      weg: [FS + ' = ' + pH(s) + ' = ' + faktS(p), FS + ' = 0 ⇒ ' + gleichung([p.r1, p.r2]), 'Dazwischen ist ' + FS + (st ? ' &gt; 0' : ' &lt; 0') + ': <i>f</i> ' + (st ? 'steigt' : 'fällt') + ' in [' + z(p.r1) + '; ' + z(p.r2) + '], links und rechts davon ' + (st ? 'fällt' : 'steigt') + ' <i>f</i>.'],
      muster: { u: String(p.r1), v: String(p.r2), k: st ? 's' : 'f' }, sig: 'dr|' + JSON.stringify(p), daten: p
    };
  }
  function genEx(r, ok) {
    for (;;) {
      var p = { a: r.pick([[1, 1], [-1, 1], [1, 3], [-1, 3], [2, 3], [-2, 3], [1, 2], [-1, 2]]), r1: r.int(-4, 3) }; p.r2 = p.r1 + r.int(1, 6); p.d = r.int(-5, 5);
      if (p.r2 > 5) continue;
      if (ex(p).some(function (q) { return q.d > 2 || Math.abs(q.val()) > 36; }) || ok && !ok(p)) continue;
      return p;
    }
  }
  GW.typ({ id: 'dr', op: 'angeben', afb: 'II', k: ['K5', 'K2'], fehler: ['Vorzeichen von f′ falsch gedeutet', 'Nullstellen von f statt von f′ genommen', 'Vorzeichenfehler beim Lösen der quadratischen Gleichung'],
    nr: 374, titel: 'Monotonie-Intervalle', jg: 11, lb: '4.2', thema: TH, make: dr, gen: function (r) { return dr(genEx(r)); } });

  /* ===== ds – Zeitpunkt des größten Wachstums =====  p = { k, a: [z, n], w, b }  h(t) = −a t³ + 3a w t² + b t (größte Änderungsrate bei t = w) */
  var DS = [
    { f: 'h', satz: 'Eine Pflanze ist nach <i>t</i> Wochen <i>h</i>(<i>t</i>) Millimeter hoch', frage: 'Wann wächst sie am schnellsten und wie schnell?', t: 'Wochen', e: 'mm/Woche' },
    { f: 'N', satz: 'Ein Video wurde nach <i>t</i> Tagen <i>N</i>(<i>t</i>)-mal angesehen', frage: 'Wann nimmt die Zahl am schnellsten zu und wie schnell?', t: 'Tage', e: 'Aufrufe/Tag' },
    { f: 'V', satz: 'Bei Regen sind nach <i>t</i> Stunden <i>V</i>(<i>t</i>) Liter in einer Tonne', frage: 'Wann ist der Zufluss am größten und wie groß?', t: 'Stunden', e: 'l/h' }
  ];
  function ds(p) {
    var K = DS[p.k], a = Q(p.a[0], p.a[1]), c = pl([Q(0), Q(p.b), a.mul(Q(3 * p.w)), a.neg()]), s = pAbl(c), s2 = pAbl(s), rate = pW(s, p.w);
    var g = function (v, st) { return '<i>' + K.f + '</i>' + (st || '') + '(' + v + ')'; };
    var felder = [{ id: 't', art: 'zahl', vor: T + ' =', nach: K.t }, { id: 'r', art: 'zahl', vor: 'Größte Rate =', nach: K.e }];
    return {
      frage: K.satz + ' (0 ≤ ' + T + ' ≤ ' + z(2 * p.w) + '). ' + K.frage, term: g(T) + ' = ' + mitT(pH(c)), felder: felder,
      tipp: 'Gesucht ist das Maximum der Änderungsrate ' + g(T, ' ′') + ', also die Wendestelle: ' + g(T, ' ″') + ' = 0.',
      pruefe: function (w) {
        return pruefMix(w, felder, { t: Q(p.w), r: rate }, function (f, w, zn) {
          if (f[0] === 't') return zn.t.eq(Q(2 * p.w)) ? 'Dort ist der Bestand am größten. Gesucht ist, wann die Änderungsrate am größten ist.' : 'Die Änderungsrate ist ' + g(T, ' ′') + ' = ' + mitT(pH(s)) + '. Wo ist sie am größten? ' + g(T, ' ″') + ' = 0 lösen.';
          return zn.r.eq(pW(c, p.w)) ? 'Das ist der Bestand ' + g(z(p.w)) + '. Die Rate ist ' + g(z(p.w), ' ′') + '.' : 'Der Zeitpunkt stimmt. Jetzt ' + T + ' = ' + z(p.w) + ' in ' + g(T, ' ′') + ' einsetzen.';
        });
      },
      loesung: T + ' = ' + z(p.w) + ' (' + K.t + '), Rate ' + z(rate) + ' ' + K.e,
      weg: [g(T, ' ′') + ' = ' + mitT(pH(s)), g(T, ' ″') + ' = ' + mitT(pH(s2)) + ' = 0 ⇒ ' + T + ' = ' + z(p.w), g(T, ' ″') + ' wechselt dort von + nach −, also ist die Rate am größten: ' + g(z(p.w), ' ′') + ' = ' + z(rate)],
      muster: { t: String(p.w), r: rate.toString() }, sig: 'ds|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ds', op: 'bestimmen', afb: 'II', k: ['K3', 'K5'], fehler: ['Größten Bestand statt größte Änderungsrate gesucht', 'Bestand statt Rate an der Wendestelle berechnet', 'f′ = 0 statt f″ = 0 gelöst'],
    nr: 375, titel: 'Zeitpunkt des größten Wachstums', jg: 11, lb: '4.2', thema: TH, make: ds,
    gen: function (r) {
      for (;;) {
        var p = { k: r.int(0, 2), a: r.pick([[1, 1], [2, 1], [1, 3], [1, 2], [3, 1]]), w: r.int(1, 6), b: r.chance(0.6) ? 0 : r.int(1, 9) };
        if ((p.a[1] > 1 && p.w % 2) || p.a[0] * p.w > 12) continue;
        return ds(p);
      }
    } });

  /* ===== dt – ganzrationale Funktion untersuchen =====
     v 'dop': f = a x²(x − 3k), Extrema bei 0 und 2k, Wendestelle k; v 'sym': f = a (x³ − 3k² x), Extrema ±k, Wendestelle 0, Nullstellen 0, ±√3 k
     p = { v, a: [z, n], k } */
  function dtC(p) { var a = Q(p.a[0], p.a[1]); return p.v === 'dop' ? pl([Q(0), Q(0), a.mul(Q(-3 * p.k)), a]) : pl([Q(0), a.mul(Q(-3 * p.k * p.k)), Q(0), a]); }
  function dt(p) {
    var c = dtC(p), s = pAbl(c), s2 = pAbl(s), a = Q(p.a[0], p.a[1]), k = Math.abs(p.k), dop = p.v === 'dop';
    var e = (dop ? [0, 2 * p.k] : [-k, k]).sort(function (u, v) { return u - v; }), hx = p.a[0] > 0 ? e[0] : e[1], tx = p.a[0] > 0 ? e[1] : e[0], wx = dop ? p.k : 0, hy = pW(c, hx), ty = pW(c, tx);
    var ws = dop ? [0, 3 * p.k].sort(function (u, v) { return u - v; }).join('; ') : '0; ±' + (k === 1 ? '' : k) + '√3', soll = GW.leseMenge(ws).werte, nur0 = [GW.W(Q(0))];
    var felder = [MENGE, { id: 'hx', art: 'zahl', vor: 'Hochpunkt: ' + X + ' =' }, { id: 'hy', art: 'zahl', vor: '<i>y</i> =' }, { id: 'tx', art: 'zahl', vor: 'Tiefpunkt: ' + X + ' =' }, { id: 'ty', art: 'zahl', vor: '<i>y</i> =' }, { id: 'wx', art: 'zahl', vor: 'Wendestelle: ' + X + ' =' }];
    var rest = felder.slice(1), zs = { hx: Q(hx), hy: hy, tx: Q(tx), ty: ty, wx: Q(wx) };
    var kl = dop ? GW.koef(a, true) + X + '<sup>2</sup> · ' + xMinus(3 * p.k) : GW.koef(a, true) + X + ' · (' + X + '<sup>2</sup> ' + M + ' ' + z(3 * k * k) + ')';
    return {
      frage: '<i>f</i> untersuchen: Nullstellen (Lösungsmenge <i>L</i> von ' + nw(FX + ' = 0') + '), Hochpunkt, Tiefpunkt und Wendestelle angeben:', term: FX + ' = ' + pH(c), felder: felder,
      tipp: 'Nullstellen: ' + X + ' ausklammern. Hoch- und Tiefpunkt: ' + FS + ' = 0 und Vorzeichenwechsel. Wendestelle: ' + FSS + ' = 0.',
      pruefe: function (w) {
        var m = GW.pruefMenge(w.a, soll, [[nur0, 'Nach dem Ausklammern auch die Klammer gleich 0 setzen.'], [wm(e), 'Das sind die Nullstellen von ' + FS + '. Gesucht sind die Nullstellen von ' + FX + '.']], X + ' ausklammern: ' + FX + ' = ' + kl + '.');
        var r = pruefMix(w, rest, zs, function (f, w, zn) {
          if (zn.hx.eq(Q(tx)) && zn.tx.eq(Q(hx))) return 'Hoch- und Tiefpunkt sind vertauscht: Vorzeichenwechsel von ' + FS + ' prüfen.';
          if (f[0] === 'hx' || f[0] === 'tx') return 'Für Hoch- und Tiefpunkt ' + FS + ' = ' + pH(s) + ' = 0 lösen.';
          if (f[0] === 'hy' || f[0] === 'ty') return 'Den <i>y</i>-Wert mit ' + FX + ' berechnen: ' + (f[0] === 'hy' ? f_(z(hx)) : f_(z(tx))) + '.';
          return 'Für die Wendestelle ' + FSS + ' = ' + pH(s2) + ' = 0 lösen.';
        });
        if (m.ungueltig) return { ungueltig: true, leer: m.leer && r.leer, tipp: m.tipp }; if (r.ungueltig) return { ungueltig: true, tipp: r.tipp };
        if (m.ok && r.ok) return { ok: true };
        return { ok: false, falsch: (m.ok ? [] : ['a']).concat(r.falsch || []), tipp: m.ok ? r.tipp : m.tipp };
      },
      loesung: nw(GW.mengeH(soll)) + ', ' + nw('Hochpunkt (' + z(hx) + ' | ' + z(hy) + ')') + ', ' + nw('Tiefpunkt (' + z(tx) + ' | ' + z(ty) + ')') + ', ' + nw('Wendestelle ' + z(wx)),
      weg: [FX + ' = ' + kl, FS + ' = ' + pH(s) + ' = 0 ⇒ ' + gleichung(e), FSS + ' = ' + pH(s2) + ': ' + fss_(z(hx)) + ' &lt; 0 (Hochpunkt), ' + fss_(z(tx)) + ' &gt; 0 (Tiefpunkt)', FSS + ' = 0 ⇒ ' + X + ' = ' + z(wx) + ' (mit Vorzeichenwechsel)'],
      muster: { a: ws, hx: String(hx), hy: hy.toString(), tx: String(tx), ty: ty.toString(), wx: String(wx) }, sig: 'dt|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'dt', op: 'untersuchen', afb: 'II', k: ['K5', 'K2'], fehler: ['Beim Ausklammern eine Nullstelle verloren', 'y-Wert mit f′ statt mit f berechnet', 'Hoch- und Tiefpunkt vertauscht'],
    nr: 376, titel: 'Ganzrationale Funktion untersuchen', jg: 11, lb: '4.2', thema: TH, make: dt,
    gen: function (r) {
      for (;;) {
        var dop = r.chance(0.6), p = { v: dop ? 'dop' : 'sym', a: r.pick([[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [1, 4], [-1, 4], [1, 3], [-1, 3]]), k: dop ? r.intNZ(-3, 3) : r.int(1, 4) }, c = dtC(p);
        if (c.some(function (q) { return q.d > 4 || Math.abs(q.val()) > 27; }) || !pW(c, dop ? 2 * p.k : p.k).isInt()) continue;
        return dt(p);
      }
    } });

  /* ===== dw – Newton-Verfahren, ein Schritt =====  p = { c, x0 } */
  function dw(p) {
    var c = pl(p.c), s = pAbl(c), y = pW(c, p.x0), m = pW(s, p.x0), qu = y.div(m), soll = Q(p.x0).sub(qu), x1 = X.replace('</i>', '</i><sub>1</sub>');
    return {
      frage: 'Eine Nullstelle von <i>f</i> soll mit dem Newton-Verfahren angenähert werden. Mit dem Startwert ' + nw(X0 + ' = ' + z(p.x0)) + ' den nächsten Näherungswert ' + x1 + ' berechnen:', term: FX + ' = ' + pH(c), felder: [{ id: 'a', art: 'zahl', vor: x1 + ' =' }],
      tipp: 'Die Tangente bei ' + X0 + ' schneidet die <i>x</i>-Achse in ' + nw(x1 + ' = ' + X0 + ' − ' + GW.frac(f_(X0), fs_(X0))) + '.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        var e = r.z.q;
        if (e.eq(Q(p.x0).add(qu))) return { ok: false, tipp: 'Der Bruch wird abgezogen, nicht addiert. Bei ' + X0 + ' ist ' + f_(X0) + ' = ' + z(y) + ' und ' + fs_(X0) + ' = ' + z(m) + '.' };
        if (e.eq(qu) || e.eq(qu.neg())) return { ok: false, tipp: 'Das ist nur der Bruch. Er wird noch vom Startwert ' + z(p.x0) + ' abgezogen.' };
        if (e.eq(Q(p.x0).sub(m.div(y)))) return { ok: false, tipp: 'Zähler und Nenner vertauscht: oben steht der Funktionswert, unten die Ableitung.' };
        return { ok: false, tipp: 'Zuerst ' + f_(z(p.x0)) + ' und ' + fs_(z(p.x0)) + ' berechnen, dann einsetzen.' };
      },
      loesung: x1 + ' = ' + z(soll),
      weg: [f_(z(p.x0)) + ' = ' + z(y), FS + ' = ' + pH(s) + ', ' + fs_(z(p.x0)) + ' = ' + z(m), x1 + ' = ' + z(p.x0) + ' − ' + zk(y) + ' : ' + zk(m) + ' = ' + z(soll)],
      muster: { a: soll.toString() }, sig: 'dw|' + JSON.stringify(p), daten: p
    };
  }
  function abstand(f, xs) {   // Abstand jeder Stelle zur nächsten Nullstelle (Vorzeichenwechsel, Raster 0,01); ohne Nullstelle ∞
    var nst = []; for (var i = -1200; i < 1200; i++) if (f(i / 100) * f((i + 1) / 100) <= 0) nst.push((i + 0.5) / 100);
    return xs.map(function (x) { return nst.reduce(function (m, n) { return Math.min(m, Math.abs(n - x)); }, Infinity); });
  }
  GW.typ({ id: 'dw', op: 'berechnen', afb: 'II', k: ['K5'], fehler: ['Bruch addiert statt abgezogen', 'Ableitung durch Funktionswert geteilt', 'Startwert vergessen'],
    nr: 377, titel: 'Newton-Verfahren: ein Schritt', jg: 11, lb: '4.2', thema: TH, make: dw,
    gen: function (r) {
      for (;;) {
        var x0 = r.pick([1, 1, 2, 2, 3, -1, -2]), c = r.chance(0.5) ? [r.intNZ(-9, 9), r.int(-4, 4), 1] : [r.intNZ(-9, 9), r.int(-5, 5), r.chance(0.3) ? r.intNZ(-2, 2) : 0, 1], P1 = pl(c), y = pW(P1, x0), m = pW(pAbl(P1), x0);
        if (y.isZero() || m.isZero() || y.eq(m) || Math.abs(y.val()) > 12) continue;
        var x1 = Q(x0).sub(y.div(m)), y1 = Math.abs(pW(P1, x1).val()), ab = abstand(PO.pFn(P1), [x0, x1.val()]);
        if (x1.d > 10 || Math.abs(x1.val() - x0) > 2 || y1 >= Math.abs(y.val()) / 2 || !(ab[1] < 0.8 * ab[0])) continue;   // sinnvoller Schritt: deutlich näher an einer Nullstelle
        return dw({ c: c, x0: x0 });
      }
    } });

  /* ===== dx – notwendige und hinreichende Bedingungen zuordnen =====  p = { l: [Aussagen], v: Fassung (0 = mit f″/f‴, 1 = Vorzeichenwechsel), d: Störkarte, mix } */
  var V1 = 'Vorzeichenwechsel', FSSS = '<i>f</i> ‴(' + X0 + ')';
  var DX = [
    { t: 'Hochpunkt', b: [fs_(X0) + ' = 0 und ' + fss_(X0) + ' &lt; 0', fs_(X0) + ' = 0, <i>f</i> ′ mit ' + V1 + ' von + nach −'], w: '<i>f</i> steigt erst und fällt dann' },
    { t: 'Tiefpunkt', b: [fs_(X0) + ' = 0 und ' + fss_(X0) + ' &gt; 0', fs_(X0) + ' = 0, <i>f</i> ′ mit ' + V1 + ' von − nach +'], w: '<i>f</i> fällt erst und steigt dann' },
    { t: 'Wendestelle', b: [fss_(X0) + ' = 0 und ' + FSSS + ' ≠ 0', fss_(X0) + ' = 0, <i>f</i> ″ mit ' + V1], w: 'die Krümmung wechselt' },
    { t: 'Terrassenpunkt', b: [fs_(X0) + ' = 0, ' + fss_(X0) + ' = 0 und ' + FSSS + ' ≠ 0', fs_(X0) + ' = 0, <i>f</i> ′ ohne ' + V1], w: 'waagrechte Tangente, aber kein Extrempunkt' }
  ];
  var DXD = [
    { h: 'nur ' + fs_(X0) + ' = 0', w: 'Nur ' + fs_(X0) + ' = 0 ist notwendig für Hoch- und Tiefpunkt, reicht aber nicht aus.' },
    { h: 'nur ' + fss_(X0) + ' = 0', w: 'Nur ' + fss_(X0) + ' = 0 ist notwendig für eine Wendestelle, reicht aber nicht aus.' }
  ];
  function dx(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), {
      frage: 'Welche Bedingung reicht sicher aus (hinreichend)? Jeder Aussage über die Stelle ' + X0 + ' eine zuordnen (eine bleibt übrig):',
      links: p.l.map(function (i) { return DX[i].t; }), rechts: p.l.map(function (i, j) { return { h: DX[i].b[p.v], zu: j }; }).concat([{ h: DXD[p.d].h, zu: -1 }]),
      tipp: 'Waagrechte Tangente allein reicht nicht. Es kommt auf das Vorzeichen links und rechts an.',
      weg: p.l.map(function (i, j) { return '(' + (j + 1) + ') ' + DX[i].t + ': ' + DX[i].w; }).concat([DXD[p.d].w]), sig: 'dx|' + JSON.stringify([p.l, p.v, p.d]), daten: p
    });
  }
  GW.typ({ id: 'dx', op: 'zuordnen', afb: 'II', k: ['K1', 'K6'], fehler: ['f′(x₀) = 0 für hinreichend gehalten', 'Vorzeichen von f″ bei Hoch- und Tiefpunkt vertauscht', 'f″(x₀) = 0 für hinreichend gehalten'],
    nr: 378, titel: 'Zuordnen: hinreichende Bedingungen', jg: 11, lb: '4.2', thema: TH, make: dx,
    gen: function (r) { return dx({ l: r.shuffle([0, 1, 2, 3]).slice(0, 3), v: r.int(0, 1), d: r.int(0, 1), mix: r.int(0, 1e9) }); } });

  /* ===== dy – Fehler finden: Extrem- und Wendestellen =====
     p = { v: 'hinr', a, w, d } mit f = a (x − w)³ + d, sonst p = { v: 'art' | 'gl' | 'wert', a: [z, n], r1, r2, d } */
  var ARTEN_Y = [{ w: 'hinr', h: 'Nur ' + fs_(X0) + ' = 0 geprüft, das reicht nicht' }, { w: 'art', h: 'Hoch- und Tiefpunkt verwechselt' }, { w: 'gl', h: '<i>f</i> ′ statt <i>f</i> ″ gleich 0 gesetzt' }, { w: 'wert', h: '<i>y</i>-Wert mit <i>f</i> ′ statt mit <i>f</i> berechnet' }];
  function dy(p) {
    var o = { art: p.v, arten: ARTEN_Y, sig: 'dy|' + JSON.stringify(p), daten: p, k: 4 }, c, s, s2, ri, fa;
    if (p.v === 'hinr') {
      c = pl([-p.a * p.w * p.w * p.w + p.d, 3 * p.a * p.w * p.w, -3 * p.a * p.w, p.a]); s = pAbl(c);
      ri = [FS + ' = ' + pH(s), FS + ' = 0 ⇒ ' + gleichung([p.w]), f_(z(p.w)) + ' = ' + z(p.d), FS + ' ohne Vorzeichenwechsel: Terrassenpunkt (' + z(p.w) + ' | ' + z(p.d) + '), kein Extrempunkt'];
      fa = ri.slice(0, 3).concat(['Wegen ' + fs_(z(p.w)) + ' = 0 ist (' + z(p.w) + ' | ' + z(p.d) + ') ein Extrempunkt.']);
      o.term = 'Extrempunkte von ' + FX + ' = ' + pH(c);
    } else {
      c = ex(p); s = pAbl(c); s2 = pAbl(s);
      var x1 = p.r1, max = p.a[0] > 0, art = max ? 'Hochpunkt' : 'Tiefpunkt', and = max ? 'Tiefpunkt' : 'Hochpunkt', y1 = pW(c, x1), w = Q(p.r1 + p.r2, 2), kl = fss_(z(x1)) + ' = ' + z(pW(s2, x1)) + (max ? ' &lt; 0' : ' &gt; 0');
      if (p.v === 'gl') {
        ri = [FS + ' = ' + pH(s), FSS + ' = ' + pH(s2), FSS + ' = 0 ⇒ ' + gleichung([w]), 'Wendestelle bei ' + X + ' = ' + z(w)];
        fa = [ri[0], ri[1], FS + ' = 0 ⇒ ' + gleichung([p.r1, p.r2]), 'Wendestellen bei ' + gleichung([p.r1, p.r2]).replace(' oder ', ' und ')]; o.k = 3;
        o.term = 'Wendestelle von ' + FX + ' = ' + pH(c);
      } else {
        ri = [FS + ' = ' + pH(s), FS + ' = 0 ⇒ ' + gleichung([p.r1, p.r2]), kl, art + ' bei ' + X + ' = ' + z(x1), '<i>y</i> = ' + f_(z(x1)) + ' = ' + z(y1)];
        fa = ri.slice(); if (p.v === 'art') fa[3] = and + ' bei ' + X + ' = ' + z(x1); else { fa[4] = '<i>y</i> = ' + fs_(z(x1)) + ' = 0'; o.k = 5; }
        o.term = 'Extrempunkt von ' + FX + ' = ' + pH(c) + ' an der Stelle ' + nw(X + ' = ' + z(x1));
      }
    }
    o.schritte = fa; o.richtig = ri; return GW.fehlerAufgabe(o);
  }
  GW.typ({ id: 'dy', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['f′(x₀) = 0 für hinreichend gehalten', 'Hoch- und Tiefpunkt verwechselt', 'f′ statt f″ für die Wendestelle benutzt', 'y-Wert mit f′ berechnet'],
    nr: 379, titel: 'Fehler finden: Extrem- und Wendestellen', jg: 11, lb: '4.2', thema: TH, make: dy,
    gen: function (r) {
      var v = r.pick(['hinr', 'art', 'gl', 'wert']);
      if (v === 'hinr') return dy({ v: v, a: r.pick([1, -1, 1, 2]), w: r.intNZ(-2, 2), d: r.intNZ(-5, 5) });
      var p = genEx(r, function (p) { return !pW(ex(p), p.r1).isZero(); }); p.v = v; return dy(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
