/* Grundwissen-Trainer – Jgst. 10 LB 3: Sinus- und Kosinusfunktion (Paket 14, 12/2026)
   c1 Grad ↔ Bogenmaß, c2 Werte am Einheitskreis, c3 Zurückführen (Periode, Symmetrie), c4 Winkel zu gegebenem Wert,
   c5 Parameter aus dem Term (auch Riesenrad), c6 Term aus dem Graphen, cz Zuordnen Graph ↔ Term, cf Fehler finden,
   ce Entscheiden + Begründen, cu Umkehraufgabe. Ohne Taschenrechner: Winkel als Vielfache von π, Werte exakt (½, ½√2, ½√3).
   Eingabe mit π (GW.leseWurzel, Taste π); Graphen mit x-Achse in Vielfachen von π (GW.svgKS, piTeil).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', W = GW.W, Ws = GW.Wsqrt, Wp = GW.Wpi, wH = GW.wH, wT = GW.wText;
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)';

  function z(q) { return GW.q(GW.istQ(q) ? q : Q(q)); }
  function bog(d) { return Wp(Q(d, 180)); }                                // Grad → Bogenmaß (exakt)
  function bH(d) { return d === 0 ? '0' : wH(bog(d)); }
  function bT(d) { return d === 0 ? '0' : wT(bog(d)); }
  function arg(h) { return '(' + h + ')'; }
  var BASIS = { 0: [W(0), W(1)], 30: [W(Q(1, 2)), Ws(3, Q(1, 2))], 45: [Ws(2, Q(1, 2)), Ws(2, Q(1, 2))], 60: [Ws(3, Q(1, 2)), W(Q(1, 2))], 90: [W(1), W(0)] };
  function norm(d) { return ((d % 360) + 360) % 360; }
  function bezug(d) { d = norm(d); return d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d; }
  function quad(d) { d = norm(d); return d < 90 ? 1 : d < 180 ? 2 : d < 270 ? 3 : 4; }
  function aufAchse(d) { return norm(d) % 90 === 0; }
  function exakt(f, d) {   // sin bzw. cos eines Vielfachen von 30° oder 45° (exakt)
    d = norm(d);
    var b = BASIS[bezug(d)], v = f === 'sin' ? b[0] : b[1], q = d <= 90 ? 1 : d <= 180 ? 2 : d <= 270 ? 3 : 4;
    var neg = f === 'sin' ? q >= 3 && d !== 360 : (q === 2 || q === 3);
    if (d === 180 && f === 'sin') neg = false; if (d === 90 && f === 'cos') neg = false; if (d === 270 && f === 'cos') neg = false;
    return neg ? v.neg() : v;
  }
  GW.trigExakt = exakt;
  /* mehrere Felder auf einmal prüfen: spec = [{ id, soll (Q oder Wz), art: 'zahl'|'wurzel', tipp(eingabe) }] */
  function felderPruef(w, spec) {
    var falsch = [], tipp = '';
    for (var i = 0; i < spec.length; i++) {
      var s = spec[i], r = s.art === 'wurzel' ? GW.pruefWurzel(w[s.id], s.soll, { einfach: s.einfach }) : GW.pruefZahl(w[s.id], s.soll);
      if (r.ungueltig) return { ungueltig: true, leer: r.leer, tipp: r.tipp };
      if (!r.ok) { falsch.push(s.id); if (!tipp) tipp = (r.form ? r.tipp : s.tipp(s.art === 'wurzel' ? r.w : r.z.q)) || ''; }
    }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipp } : { ok: true };
  }
  /* Term a · f(b(x + c)) + d als HTML; a, b, d: Q, c: Grad (0 = ohne Verschiebung) */
  function koef(b) { return b.eq(Q(1)) ? '' : b.isInt() ? String(b.n) : z(b); }
  function fTerm(f, a, b, c, d, v) {
    v = v || X;
    var inner = c ? (b.eq(Q(1)) ? v + (c > 0 ? ' + ' : ' ' + M + ' ') + bH(Math.abs(c)) : koef(b) + '(' + v + (c > 0 ? ' + ' : ' ' + M + ' ') + bH(Math.abs(c)) + ')') : koef(b) + v;
    var h = (a.eq(Q(1)) ? '' : a.eq(Q(-1)) ? M : z(a) + ' · ') + f + arg(inner);
    if (d && !Q(d).isZero()) h += (Q(d).n > 0 ? ' + ' : ' ' + M + ' ') + z(Q(d).abs());
    return h;
  }
  function fNum(f, a, b, c, d) { return function (x) { var t = b.val() * (x + c * Math.PI / 180); return a.val() * (f === 'sin' ? Math.sin(t) : Math.cos(t)) + Q(d).val(); }; }
  function sinW(v) { return wH(v); }

  /* ===== c1 – Grad ↔ Bogenmaß (M10 LB 3) =====
     p = { v: 'gb' (Grad → Bogenmaß) | 'bg' (Bogenmaß → Grad), d (Grad) } */
  function c1(p) {
    var d = p.d, weg;
    if (p.v === 'gb') {
      var soll = bog(d), tipp = 'Umrechnen mit <i>x</i> = α · ' + GW.frac('π', '180°') + ' und dann kürzen. Im Bogenmaß bleibt π stehen (exakt, ohne Taschenrechner).';
      weg = ['<i>x</i> = α · ' + GW.frac('π', '180°'), '<i>x</i> = ' + GW.frac(d + 'π', '180') + ' = ' + bH(d)];
      return {
        frage: 'Den Winkel im Bogenmaß angeben (exakt, als Vielfaches von π):', term: 'α = ' + d + '°',
        felder: [{ id: 'a', art: 'wurzel', pi: true, vor: '<i>x</i> =' }], tipp: tipp,
        pruefe: function (w) {
          var r = GW.pruefWurzel(w.a, soll); if (r.ungueltig || r.ok) return r;
          var u = r.w;
          if (!u.pi && u.eq(W(Q(d, 180)))) return { ok: false, tipp: 'Fast: Es fehlt der Faktor π. ' + d + '° sind ' + GW.frac(d, 180) + ' von 180° – und 180° entsprechen π.' };
          if (!u.pi && Math.abs(u.val() - soll.val()) < 0.01) return { ok: false, tipp: 'Der Wert stimmt ungefähr – gesucht ist aber der exakte Wert mit π, z. B. ' + GW.frac('π', '3') + '.' };
          if (u.eq(Wp(Q(180, d)))) return { ok: false, tipp: 'Kehrwert erwischt: <i>x</i> = α · ' + GW.frac('π', '180°') + ', nicht 180° : α.' };
          if (u.eq(Wp(Q(d, 360)))) return { ok: false, tipp: '360° entsprechen 2π, nicht π: durch 180° teilen und mit π malnehmen.' };
          return { ok: false, tipp: tipp };
        },
        loesung: d + '° = ' + bH(d), weg: weg, muster: { a: bT(d) }, sig: 'c1|' + JSON.stringify(p), daten: p
      };
    }
    var tippG = 'Umrechnen mit α = <i>x</i> · ' + GW.frac('180°', 'π') + ': π durch 180° ersetzen.';
    weg = ['α = <i>x</i> · ' + GW.frac('180°', 'π'), 'α = ' + bH(d) + ' · ' + GW.frac('180°', 'π') + ' = ' + d + '°'];
    return {
      frage: 'Den Winkel im Gradmaß angeben:', term: '<i>x</i> = ' + bH(d),
      felder: [{ id: 'a', art: 'zahl', vor: 'α =', nach: '°' }], tipp: tippG,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(d)); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(Q(d, 180))) return { ok: false, tipp: 'Das ist nur der Anteil an π. Mit 180° malnehmen: π ≙ 180°.' };
        if (u.eq(Q(d * 2))) return { ok: false, tipp: 'π entspricht 180°, nicht 360°.' };
        return { ok: false, tipp: tippG };
      },
      loesung: bH(d) + ' = ' + d + '°', weg: weg, muster: { a: String(d) }, sig: 'c1|' + JSON.stringify(p), daten: p
    };
  }
  var GRAD15 = [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 210, 225, 240, 270, 300, 315, 330, 360];
  GW.typ({ id: 'c1', op: 'umrechnen', afb: 'I', k: ['K5', 'K4'], fehler: ['π im Bogenmaß vergessen (60° = 1/3)', 'Mit 180° : α statt α : 180° gerechnet', '360° statt 180° als π genommen'],
    nr: 156, titel: 'Gradmaß und Bogenmaß', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c1,
    gen: function (r) { return c1({ v: r.pick(['gb', 'gb', 'bg']), d: r.chance(0.15) ? r.pick([10, 18, 20, 36, 40, 72, 540, 720]) : r.pick(GRAD15) }); } });

  /* ===== c2 – Sinus- und Kosinuswerte am Einheitskreis (M10 LB 3) =====
     p = { f, d (Grad, Vielfaches von 30° oder 45°) } – Skizze des Einheitskreises mit dem Punkt P */
  function c2(p) {
    var f = p.f, d = p.d, soll = exakt(f, d), b = bezug(d), koord = f === 'sin' ? 'y' : 'x', anders = f === 'sin' ? 'cos' : 'sin';
    var tipp = 'Am Einheitskreis: ' + f + ' ist die ' + koord + '-Koordinate von P. Erst den Wert zum Bezugswinkel im 1. Quadranten bestimmen, dann das Vorzeichen im ' + quad(d) + '. Quadranten.';
    var weg = aufAchse(d) ? ['P liegt auf einer Achse: P(' + wH(exakt('cos', d)) + ' | ' + wH(exakt('sin', d)) + ')', f + arg(bH(d)) + ' = ' + wH(soll)]
      : [bH(d) + ' liegt im ' + quad(d) + '. Quadranten, Bezugswinkel ' + bH(b), f + arg(bH(b)) + ' = ' + wH(exakt(f, b)), f + ' ist dort ' + (soll.val() > 0 ? 'positiv' : 'negativ') + ': ' + f + arg(bH(d)) + ' = ' + wH(soll)];
    return {
      frage: 'Den Wert exakt angeben (ohne Taschenrechner, mit dem Einheitskreis):', term: f + arg(bH(d)) + ' = ?', bild: GW.svgEinheitskreis(d),
      felder: [{ id: 'a', art: 'wurzel', vor: f + arg(bH(d)) + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefWurzel(w.a, soll, { einfach: true }); if (r.ungueltig || r.ok || r.form) return r;
        var u = r.w;
        if (!soll.isZero() && u.eq(soll.neg())) return { ok: false, tipp: 'Der Betrag stimmt, das Vorzeichen nicht: Im ' + quad(d) + '. Quadranten ist die ' + koord + '-Koordinate ' + (soll.val() > 0 ? 'positiv' : 'negativ') + '.' };
        var e2 = exakt(anders, d); if (!aufAchse(d) && (u.eq(e2) || u.eq(e2.neg())) && !u.eq(soll)) return { ok: false, tipp: 'Das ist der Wert von ' + anders + '. ' + f + ' ist die ' + koord + '-Koordinate von P.' };
        if (u.pi) return { ok: false, tipp: 'Gesucht ist der Sinus- bzw. Kosinuswert (eine Zahl zwischen −1 und 1), nicht der Winkel.' };
        return { ok: false, tipp: tipp };
      },
      loesung: f + arg(bH(d)) + ' = ' + wH(soll), weg: weg, muster: { a: wT(soll) }, sig: 'c2|' + JSON.stringify(p), daten: p
    };
  }
  var WINKEL = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330];
  GW.typ({ id: 'c2', op: 'angeben', afb: 'I', k: ['K4', 'K5'], fehler: ['Vorzeichen im Quadranten falsch', 'Sinus und Kosinus (y- und x-Koordinate) vertauscht', 'Bezugswinkel falsch bestimmt'],
    nr: 157, titel: 'Sinus und Kosinus am Einheitskreis (Bogenmaß)', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c2,
    gen: function (r) { return c2({ f: r.pick(['sin', 'cos']), d: r.chance(0.12) ? r.pick([0, 90, 180, 270]) : r.pick(WINKEL) }); } });

  /* ===== c3 – Zurückführen: Periode 2π und Symmetrie (M10 LB 3) =====
     p = { f, d (Grad, negativ oder ≥ 360°) } */
  function c3(p) {
    var f = p.f, d = p.d, soll = exakt(f, d), n0 = norm(d), k = (n0 - d) / 360;
    var tipp = 'Periode 2π: Vielfache von 2π weglassen bzw. addieren, bis der Winkel zwischen 0 und 2π liegt. Bei negativen Winkeln auch: sin(−<i>x</i>) = −sin <i>x</i>, cos(−<i>x</i>) = cos <i>x</i>.';
    var weg = [f + arg(bH(d)) + ' = ' + f + arg(bH(d) + (k > 0 ? ' + ' : ' ' + M + ' ') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + '2π'.replace(/^2π$/, '2π')) + ' = ' + f + arg(bH(n0))];
    if (Math.abs(k) > 1) weg[0] = f + arg(bH(d)) + ' = ' + f + arg(bH(d) + (k > 0 ? ' + ' : ' ' + M + ' ') + Math.abs(k) + ' · 2π') + ' = ' + f + arg(bH(n0));
    weg.push(f + arg(bH(n0)) + ' = ' + wH(soll));
    return {
      frage: 'Den Wert exakt angeben – vorher auf einen Winkel zwischen 0 und 2π zurückführen:', term: f + arg(bH(d)) + ' = ?',
      felder: [{ id: 'a', art: 'wurzel', vor: f + arg(bH(d)) + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefWurzel(w.a, soll, { einfach: true }); if (r.ungueltig || r.ok || r.form) return r;
        var u = r.w;
        if (d < 0 && u.eq(exakt(f, -d)) && !u.eq(soll)) return { ok: false, tipp: f === 'sin' ? 'Minus vergessen: sin(−<i>x</i>) = −sin <i>x</i> (P wird an der x-Achse gespiegelt, die y-Koordinate wechselt das Vorzeichen).' : 'Beim Kosinus ändert das Spiegeln an der x-Achse nichts: cos(−<i>x</i>) = cos <i>x</i>.' };
        if (d < 0 && u.eq(exakt(f, -d).neg()) && !u.eq(soll)) return { ok: false, tipp: 'cos(−<i>x</i>) = cos <i>x</i> – das Vorzeichen bleibt beim Kosinus.' };
        if (!soll.isZero() && u.eq(soll.neg())) return { ok: false, tipp: 'Das Vorzeichen stimmt nicht. ' + bH(d) + ' gehört zum selben Punkt wie ' + bH(n0) + ' (' + quad(n0) + '. Quadrant).' };
        return { ok: false, tipp: tipp };
      },
      loesung: f + arg(bH(d)) + ' = ' + wH(soll), weg: weg, muster: { a: wT(soll) }, sig: 'c3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'c3', op: 'zurückführen', afb: 'I', k: ['K4', 'K6'], fehler: ['sin(−x) = sin x angenommen', 'cos(−x) = −cos x angenommen', 'Periode 2π falsch abgezogen (π statt 2π)'],
    nr: 158, titel: 'Zurückführen: große und negative Winkel', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c3,
    gen: function (r) {
      var f = r.pick(['sin', 'cos']), d0 = r.chance(0.1) ? r.pick([90, 180, 270]) : r.pick(WINKEL), d;
      if (r.chance(0.5)) d = -d0; else d = d0 + 360 * r.pick([1, 1, 2]);
      return c3({ f: f, d: d });
    } });

  /* ===== c4 – Winkel zu gegebenem Sinus- oder Kosinuswert in [0; 2π[ (M10 LB 3) =====
     p = { f, w ('0','1/2','w2','w3','1'), s (Vorzeichen) } */
  var WERTE = { '0': [W(0), 0], '1/2': [W(Q(1, 2)), 30], 'w2': [Ws(2, Q(1, 2)), 45], 'w3': [Ws(3, Q(1, 2)), 60], '1': [W(1), 90] };
  function loesC4(f, wv) { var l = []; for (var d = 0; d < 360; d += 15) if ((d % 30 === 0 || d % 45 === 0) && exakt(f, d).eq(wv)) l.push(d); return l; }
  function c4(p) {
    var f = p.f, wv = p.s < 0 ? WERTE[p.w][0].neg() : WERTE[p.w][0], loes = loesC4(f, wv), sollL = loes.map(bog), koord = f === 'sin' ? 'y' : 'x';
    var bz = WERTE[p.w][1], tipp = 'Erst den Winkel im 1. Quadranten mit dem Betrag des Werts suchen (Bezugswinkel), dann am Einheitskreis alle Punkte mit passender ' + koord + '-Koordinate: zwischen 0 und 2π gibt es meist zwei.';
    var fallen = [];
    if (loes.length === 2) { fallen.push([[sollL[0]], 'Es gibt noch einen zweiten Winkel zwischen 0 und 2π.']); fallen.push([[sollL[1]], 'Es gibt noch einen zweiten Winkel zwischen 0 und 2π.']); }
    fallen.push([loes.map(function (x) { return W(x); }), 'Die Winkel im Bogenmaß angeben, also mit π (z. B. 30° = ' + GW.frac('π', '6') + ').']);
    if (!WERTE[p.w][0].isZero()) {
      var gg = loesC4(f, wv.neg()).map(bog);
      fallen.push([gg, 'Vorzeichen beachten: ' + f + ' ist ' + (p.s > 0 ? 'positiv' : 'negativ') + ', wo die ' + koord + '-Koordinate von P ' + (p.s > 0 ? 'positiv' : 'negativ') + ' ist.']);
    }
    if (f === 'sin' && p.s < 0 && p.w !== '1' && p.w !== '0') fallen.push([[bog(-bz), bog(180 + bz)], 'Negative Winkel liegen nicht in [0; 2π[: 2π dazuzählen.']);
    var anders = loesC4(f === 'sin' ? 'cos' : 'sin', wv).map(bog); if (anders.length && !GW.gleicheMenge(anders, sollL)) fallen.push([anders, 'Das sind die Winkel mit diesem ' + (f === 'sin' ? 'Kosinus' : 'Sinus') + 'wert. ' + f + ' ist die ' + koord + '-Koordinate von P.']);
    var weg = p.w === '0' || p.w === '1' ? ['P liegt auf einer Achse: ' + f + ' <i>x</i> = ' + koord + '-Koordinate = ' + wH(wv), '<i>L</i> = { ' + loes.map(bH).join('; ') + ' }']
      : [f + arg(bH(bz)) + ' = ' + wH(WERTE[p.w][0]), f + ' ' + (p.s > 0 ? 'positiv' : 'negativ') + ' im ' + (f === 'sin' ? (p.s > 0 ? '1. und 2.' : '3. und 4.') : (p.s > 0 ? '1. und 4.' : '2. und 3.')) + ' Quadranten', '<i>L</i> = { ' + loes.map(bH).join('; ') + ' }'];
    return {
      frage: 'Alle Lösungen <i>x</i> mit 0 ≤ <i>x</i> < 2π angeben (Bogenmaß, exakt):', term: f + ' <i>x</i> = ' + wH(wv),
      felder: [{ id: 'a', art: 'menge', mehr: true, ohneAlle: true, pi: true }], tipp: tipp,
      pruefe: function (w) { return GW.pruefMenge(w.a, sollL, fallen, tipp); },
      loesung: '<i>L</i> = { ' + loes.map(bH).join('; ') + ' }', weg: weg, muster: { a: loes.map(bT).join('; ') }, sig: 'c4|' + JSON.stringify(p), daten: p,
      koll: fallen.some(function (fl) { return GW.gleicheMenge(fl[0], sollL); })
    };
  }
  GW.typ({ id: 'c4', op: 'bestimmen', afb: 'II', k: ['K2', 'K4'], fehler: ['Nur eine von zwei Lösungen angegeben', 'Quadranten mit falschem Vorzeichen gewählt', 'Lösung im Gradmaß statt im Bogenmaß'],
    nr: 159, titel: 'Winkel zu gegebenem Sinus- oder Kosinuswert', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c4,
    gen: function (r) {
      for (;;) {
        var w = r.pick(['1/2', '1/2', 'w2', 'w3', 'w3', '0', '1']), x = c4({ f: r.pick(['sin', 'cos']), w: w, s: w === '0' ? 1 : r.pick([1, -1]) });
        if (!x.koll) return x;
      }
    } });

  /* ===== c5 – Parameter aus dem Term: Amplitude, Periode, Wertebereich, Verschiebung; Riesenrad (M10 LB 3) =====
     p = { v: 'ap'|'wb'|'c'|'rad', f, a: [n, d], b: [n, d], c (Grad), d } bzw. Riesenrad { v: 'rad', r (Radius), m (Mittelpunktshöhe), k (π/k je Minute) } */
  function c5(p) {
    if (p.v === 'rad') {
      var T = 2 * p.k, hmax = p.m + p.r;
      var term = '<i>h</i>(<i>t</i>) = ' + p.m + ' ' + M + ' ' + p.r + ' · cos' + arg(GW.frac('π', String(p.k)) + ' · <i>t</i>');
      var tippR = 'Periode = 2π : <i>b</i> mit <i>b</i> = ' + GW.frac('π', String(p.k)) + '. Die größte Höhe: Mittellinie + Amplitude.';
      return {
        frage: 'Die Höhe einer Gondel im Riesenrad (in m, <i>t</i> in Minuten) wird beschrieben durch die Funktion unten. Umlaufzeit <i>T</i> und größte Höhe <i>h</i><sub>max</sub> angeben:', term: term,
        felder: [{ id: 'T', art: 'zahl', vor: '<i>T</i> =', nach: 'min' }, { id: 'h', art: 'zahl', vor: '<i>h</i><sub>max</sub> =', nach: 'm' }], tipp: tippR,
        pruefe: function (w) {
          return felderPruef(w, [
            { id: 'T', art: 'zahl', soll: Q(T), tipp: function (u) { return u.eq(Q(p.k)) ? 'Nicht π : <i>b</i>, sondern 2π : <i>b</i> – eine volle Umdrehung ist 2π.' : 'Umlaufzeit = Periode = 2π : ' + GW.frac('π', String(p.k)) + '.'; } },
            { id: 'h', art: 'zahl', soll: Q(hmax), tipp: function (u) { return u.eq(Q(p.r)) ? 'Das ist der Radius (Amplitude). Die Mitte des Rades liegt ' + p.m + ' m hoch.' : u.eq(Q(p.m - p.r)) ? 'Das ist die kleinste Höhe (cos = 1 gibt ' + p.m + ' − ' + p.r + ').' : 'Höchster Punkt: cos(…) = −1, also ' + p.m + ' + ' + p.r + '.'; } }]);
        },
        loesung: 'Umlaufzeit ' + T + ' min, größte Höhe ' + hmax + ' m',
        weg: ['Periode: 2π : ' + GW.frac('π', String(p.k)) + ' = 2 · ' + p.k + ' = ' + T + ' (Minuten)', 'cos(…) = −1: <i>h</i> = ' + p.m + ' + ' + p.r + ' = ' + hmax + ' (Meter)'],
        muster: { T: String(T), h: String(hmax) }, sig: 'c5|' + JSON.stringify(p), daten: p
      };
    }
    var a = Q(p.a[0], p.a[1]), b = Q(p.b[0], p.b[1]), A = a.abs(), per = Wp(Q(2).div(b)), term = FX + ' = ' + fTerm(p.f, a, b, p.c, p.d);
    var tippAP = 'Amplitude = |<i>a</i>| (Faktor vor ' + p.f + '), Periode = 2π : <i>b</i> (Faktor vor ' + X + ').';
    if (p.v === 'ap') return {
      frage: 'Amplitude und Periode der Funktion angeben:', term: term,
      felder: [{ id: 'A', art: 'zahl', vor: 'Amplitude:' }, { id: 'P', art: 'wurzel', pi: true, vor: 'Periode:' }], tipp: tippAP,
      pruefe: function (w) {
        return felderPruef(w, [
          { id: 'A', art: 'zahl', soll: A, tipp: function (u) { return u.eq(a) && a.n < 0 ? 'Die Amplitude ist ein Abstand – immer positiv: |<i>a</i>|. Das Minus spiegelt nur an der Mittellinie.' : u.eq(Q(p.d)) ? 'Das ist die Verschiebung nach oben/unten (<i>d</i>). Die Amplitude ist |<i>a</i>|.' : tippAP; } },
          { id: 'P', art: 'wurzel', soll: per, tipp: function (u) { return u.eq(W(b)) ? 'Die Periode ist nicht <i>b</i>, sondern 2π : <i>b</i>.' : u.eq(Wp(Q(2).mul(b))) ? 'Durch <i>b</i> teilen, nicht malnehmen: Bei <i>b</i> > 1 wird der Graph schmaler, die Periode kleiner.' : !u.pi ? 'Die Periode exakt mit π angeben: 2π : <i>b</i>.' : tippAP; } }]);
      },
      loesung: 'Amplitude ' + z(A) + ', Periode ' + wH(per), weg: ['Amplitude |' + z(a) + '| = ' + z(A), 'Periode 2π : ' + z(b) + ' = ' + wH(per)],
      muster: { A: GW.qText(A), P: wT(per) }, sig: 'c5|' + JSON.stringify(p), daten: p
    };
    if (p.v === 'wb') {
      var mx = Q(p.d).add(A), mn = Q(p.d).sub(A), tippW = 'Der Graph schwingt um die Mittellinie <i>y</i> = <i>d</i>, jeweils um die Amplitude |<i>a</i>| nach oben und unten.';
      return {
        frage: 'Größten und kleinsten Funktionswert angeben:', term: term,
        felder: [{ id: 'mx', art: 'zahl', vor: 'größter Wert:' }, { id: 'mn', art: 'zahl', vor: 'kleinster Wert:' }], tipp: tippW,
        pruefe: function (w) {
          return felderPruef(w, [
            { id: 'mx', art: 'zahl', soll: mx, tipp: function (u) { return u.eq(A) ? 'Die Mittellinie <i>y</i> = ' + z(Q(p.d)) + ' nicht vergessen.' : u.eq(Q(p.d).add(a)) && a.n < 0 ? 'Bei negativem <i>a</i> zählt der Betrag: Der Graph geht trotzdem |<i>a</i>| über die Mittellinie.' : tippW; } },
            { id: 'mn', art: 'zahl', soll: mn, tipp: function () { return tippW; } }]);
        },
        loesung: 'größter Wert ' + z(mx) + ', kleinster Wert ' + z(mn), weg: ['Mittellinie <i>y</i> = ' + z(Q(p.d)) + ', Amplitude ' + z(A), z(Q(p.d)) + ' + ' + z(A) + ' = ' + z(mx) + ', ' + z(Q(p.d)) + ' ' + M + ' ' + z(A) + ' = ' + z(mn)],
        muster: { mx: GW.qText(mx), mn: GW.qText(mn) }, sig: 'c5|' + JSON.stringify(p), daten: p
      };
    }
    // Verschiebung in x-Richtung
    var cc = Math.abs(p.c), richt = p.c > 0 ? 'links' : 'rechts', gegen = p.c > 0 ? 'rechts' : 'links', bc = Math.round(cc * b.val());
    var opt = [{ w: 'r', h: 'um ' + bH(cc) + ' nach ' + richt }, { w: 'g', h: 'um ' + bH(cc) + ' nach ' + gegen }];
    if (!b.eq(Q(1)) && bc !== cc && Math.abs(cc * b.val() - bc) < 1e-9) { opt.push({ w: 'b', h: 'um ' + bH(bc) + ' nach ' + richt }); opt.push({ w: 'bg', h: 'um ' + bH(bc) + ' nach ' + gegen }); }
    else { opt.push({ w: 'o', h: 'um ' + bH(cc) + ' nach oben' }); opt.push({ w: 'u', h: 'um ' + bH(cc) + ' nach unten' }); }
    var fF = fNum(p.f, a, b, p.c, p.d), g0 = fNum(p.f, a, b, 0, p.d), RAD = Math.PI / 180;
    var koll = opt.some(function (o) {   // Periodizität: eine andere Antwort darf nicht zufällig denselben Graphen liefern
      if (o.w === 'r') return false;
      var s0 = (o.w === 'b' || o.w === 'bg' ? bc : cc) * RAD, sg = p.c > 0 ? 1 : -1;
      var h = o.w === 'g' || o.w === 'bg' ? function (x) { return g0(x - sg * s0); } : o.w === 'b' ? function (x) { return g0(x + sg * s0); } : function (x) { return g0(x) + (o.w === 'o' ? s0 : -s0); };
      for (var i = 0; i < 40; i++) { var x = i * 0.37 - 7; if (Math.abs(h(x) - fF(x)) > 1e-9) return false; }
      return true;
    });
    opt = GW.rng(p.mix).shuffle(opt);
    var ref = fTerm(p.f, a, b, 0, p.d), felder = [GW.wahl('a', 'Verschiebung in <i>x</i>-Richtung', opt)];
    var tippC = '<i>f</i>(<i>x</i>) = <i>g</i>(<i>x</i> + <i>c</i>): Der Graph von <i>f</i> erreicht jeden Wert schon <i>c</i> früher – also Verschiebung um <i>c</i> nach <b>links</b> (bei <i>x</i> − <i>c</i> nach rechts). Den Faktor <i>b</i> vorher ausklammern.';
    return {
      frage: 'Wie geht der Graph von <i>f</i> aus dem Graphen von <i>g</i>(<i>x</i>) = ' + ref + ' hervor?', term: term, satz: true, felder: felder, tipp: tippC,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: 'r' }, function (f, w) {
          if (w.a === 'g') return 'Die Richtung stimmt nicht: „+ <i>c</i>“ in der Klammer heißt Verschiebung nach links.';
          if (w.a === 'b' || w.a === 'bg') return 'Die Verschiebung steht in der Klammer: <i>b</i>(<i>x</i> + <i>c</i>) – um <i>c</i>, nicht um <i>b</i> · <i>c</i>.';
          return 'Ein Summand in der Klammer verschiebt in <i>x</i>-Richtung, nicht nach oben oder unten.';
        });
      },
      loesung: 'um ' + bH(cc) + ' nach ' + richt, weg: ['In der Klammer steht <i>x</i> ' + (p.c > 0 ? '+ ' : M + ' ') + bH(cc) + ' → Verschiebung um ' + bH(cc) + ' nach ' + richt],
      muster: { a: 'r' }, sig: 'c5|' + JSON.stringify(p), daten: p, koll: koll
    };
  }
  var AS = [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [-3, 1], [4, 1]], BS = [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 2]];
  GW.typ({ id: 'c5', op: 'angeben', afb: 'I', k: ['K5', 'K4'], fehler: ['Periode = b statt 2π : b', 'Negatives a als Amplitude übernommen', 'Verschiebung x + c nach rechts statt links gedeutet'],
    nr: 160, titel: 'Parameter aus dem Term: Amplitude, Periode, Verschiebung', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c5,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['ap', 'ap', 'wb', 'c', 'c', 'rad']), p = { v: v };
        if (v === 'rad') { p.r = r.pick([8, 10, 12, 15, 20, 25]); p.m = p.r + r.pick([1, 2, 3]); p.k = r.pick([3, 4, 5, 6, 8, 10]); return c5(p); }
        p.f = r.pick(['sin', 'cos']); p.a = r.pick(AS); p.b = r.pick(BS); p.d = r.pick([0, 0, 1, 2, -1, -2, 3]); p.c = 0;
        if (v === 'ap' && p.a[0] === 1 && p.a[1] === 1 && p.b[0] === 1 && p.b[1] === 1) continue;
        if (v === 'wb' && p.d === 0) p.d = r.pick([1, 2, -1, -3]);
        if (v === 'c') { p.c = r.pick([1, -1]) * r.pick([30, 45, 60, 90]); p.mix = r.int(0, 1e9); if (r.chance(0.5)) p.b = r.pick([[2, 1], [3, 1], [4, 1]]); if (Math.abs(p.c) * p.b[0] / p.b[1] > 360) continue; }
        if (v === 'ap' && r.chance(0.3)) { p.c = r.pick([1, -1]) * r.pick([30, 45, 60]); }
        var x = c5(p); if (!x.koll) return x;
      }
    } });

  /* ===== c6 – Term aus dem Graphen: f(x) = a · sin(b · x) + d bzw. a · cos(b · x) + d mit a, b > 0 (M10 LB 3) =====
     p = { f, a, b: [n, d], d } – Graph mit x-Achse in Vielfachen von π */
  var PI_TEIL = { '1/2': 2, '1/1': 4, '2/1': 4, '3/1': 6 };
  function graphC(fs, b, yA, yB, S, extra) {
    var t = PI_TEIL[b.n + '/' + b.d] || 4, per = 2 * t * b.d / b.n;   // Periode in Kästchen
    var x1 = per >= 8 ? per + 2 : 2 * per + 2;
    return GW.svgKS(Object.assign({ fs: fs, x0: -1, x1: x1, y0: yA, y1: yB, S: S || 24, schritt: 1, piTeil: t, xSchritt: 2, label: 'Graph mit x-Achse in Vielfachen von π' }, extra || {}));
  }
  function c6(p) {
    var a = Q(p.a), b = Q(p.b[0], p.b[1]), d = Q(p.d), yA = Math.min(-1, p.d - p.a - 1), yB = Math.max(1, p.d + p.a + 1);
    var bild = graphC([fNum(p.f, a, b, 0, p.d)], b, yA, yB, 24), per = Wp(Q(2).div(b));
    var tipp = '<i>d</i>: Mittellinie in der Mitte zwischen Hoch- und Tiefpunkt. <i>a</i>: Abstand Hochpunkt – Mittellinie. <i>b</i> aus der Periode: <i>b</i> = 2π : Periode.';
    var form = FX + ' = <i>a</i> · ' + p.f + '(<i>b</i> · ' + X + ') + <i>d</i>';
    return {
      frage: 'Der Graph gehört zu ' + form + ' mit <i>a</i> > 0 und <i>b</i> > 0. Die Parameter ablesen:', term: '', bild: bild,
      felder: [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }, { id: 'b', art: 'wurzel', pi: true, vor: '<i>b</i> =' }, { id: 'd', art: 'zahl', vor: '<i>d</i> =' }], tipp: tipp,
      pruefe: function (w) {
        return felderPruef(w, [
          { id: 'a', art: 'zahl', soll: a, tipp: function (u) { return u.eq(a.mul(Q(2))) ? 'Das ist der Abstand zwischen Hoch- und Tiefpunkt. Die Amplitude ist die Hälfte davon.' : u.eq(a.add(d)) && !d.isZero() ? 'Das ist die <i>y</i>-Koordinate des Hochpunkts. <i>a</i> ist der Abstand zur Mittellinie <i>y</i> = <i>d</i>.' : tipp; } },
          { id: 'b', art: 'wurzel', soll: W(b), tipp: function (u) { return u.eq(per) ? 'Das ist die Periode. Gesucht ist <i>b</i> = 2π : Periode.' : u.pi ? '<i>b</i> ist eine Zahl ohne π: <i>b</i> = 2π : Periode.' : u.eq(W(Q(1).div(b))) ? 'Kehrwert erwischt: <i>b</i> = 2π : Periode.' : tipp; } },
          { id: 'd', art: 'zahl', soll: d, tipp: function () { return 'Die Mittellinie liegt genau in der Mitte zwischen größtem (' + z(d.add(a)) + ') und kleinstem Wert (' + z(d.sub(a)) + ').'; } }]);
      },
      loesung: FX + ' = ' + fTerm(p.f, a, b, 0, p.d), weg: ['Hochpunkt bei <i>y</i> = ' + z(d.add(a)) + ', Tiefpunkt bei <i>y</i> = ' + z(d.sub(a)) + ' ⇒ <i>d</i> = ' + z(d) + ', <i>a</i> = ' + z(a), 'Periode ' + wH(per) + ' ⇒ <i>b</i> = 2π : ' + wH(per) + ' = ' + z(b)],
      muster: { a: String(p.a), b: GW.qText(b), d: String(p.d) }, sig: 'c6|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'c6', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], fehler: ['Periode statt b angegeben', 'Abstand Hoch- zu Tiefpunkt als Amplitude', 'Mittellinie (d) nicht berücksichtigt'],
    nr: 161, titel: 'Term aus dem Graphen ablesen', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: c6,
    gen: function (r) { return c6({ f: r.pick(['sin', 'cos']), a: r.pick([1, 2, 2, 3]), b: r.pick([[1, 1], [2, 1], [2, 1], [3, 1], [1, 2]]), d: r.pick([0, 0, 1, -1, 2]) }); } });

  /* ===== cz – Zuordnen: Funktionsterm ↔ Graph (M10 LB 3) =====
     p = { g: [[f, a, bn, bd, d], …] (vier Funktionen, die letzte Karte bleibt übrig), mix } */
  function czF(g) { return fNum(g[0], Q(g[1]), Q(g[2], g[3]), 0, g[4]); }
  function czT(g) { return FX + ' = ' + fTerm(g[0], Q(g[1]), Q(g[2], g[3]), 0, g[4]); }
  function cz(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Funktionsterm den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: p.g.slice(0, 3).map(czT),
      rechts: p.g.map(function (g, i) { return { h: GW.svgKS({ fs: [czF(g)], x0: -2, x1: 10, y0: -3, y1: 3, S: 18, schritt: 1, piTeil: 4, xSchritt: 2, label: 'Graph mit x-Achse in Vielfachen von π' }), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Bei <i>x</i> = 0: sin ist 0, cos ist 1 (jeweils mal <i>a</i>, plus <i>d</i>). Amplitude = |<i>a</i>|, Periode = 2π : <i>b</i>, Mittellinie <i>y</i> = <i>d</i>.',
      weg: p.g.slice(0, 3).map(function (g, i) {
        var y0 = (g[0] === 'sin' ? 0 : g[1]) + g[4];
        return '(' + (i + 1) + ') durch (0 | ' + z(Q(y0)) + '), Amplitude ' + Math.abs(g[1]) + ', Periode ' + wH(Wp(Q(2 * g[3], g[2]))) + (g[4] ? ', Mittellinie <i>y</i> = ' + z(Q(g[4])) : '');
      }),
      sig: 'cz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'cz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Sinus und Kosinus am Wert bei x = 0 nicht unterschieden', 'Periode 2π : b mit b verwechselt', 'Negatives a (Spiegelung) übersehen'],
    nr: 162, titel: 'Zuordnen: Sinus- und Kosinusfunktion und Graph', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: cz,
    gen: function (r) {
      for (;;) {
        var gs = [];
        for (var i = 0; i < 4; i++) { var b = r.pick([[1, 1], [1, 1], [2, 1], [1, 2]]); gs.push([r.pick(['sin', 'cos']), r.pick([1, 2, -1, -2]), b[0], b[1], r.pick([0, 0, 1, -1])]); }
        var sig = gs.map(function (g) { return [-1, -0.4, 0.3, 0.9, 1.6, 2.5, 3.3, 4.4, 5.5].map(function (x) { return Math.round(czF(g)(x) * 3); }).join(','); });
        if (sig.some(function (s, i) { return sig.indexOf(s) !== i; })) continue;
        if (gs.some(function (g) { return Math.abs(g[1]) + Math.abs(g[4]) > 3; })) continue;
        return cz({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== cf – Fehler finden (M10 LB 3) =====
     p = { v: 'per'|'versch'|'loes'|'vz'|'rechnen', … } */
  var ARTEN_C = [{ w: 'per', h: 'Periode falsch bestimmt' }, { w: 'versch', h: 'Verschiebung in die falsche Richtung' }, { w: 'loes', h: 'Eine Lösung vergessen' },
    { w: 'vz', h: 'Vorzeichen im Quadranten falsch' }, { w: 'rechnen', h: 'Rechenfehler beim Kürzen' }];
  function cfZ(p, fehler) {
    if (p.v === 'per') {
      var a = Q(p.a), b = Q(p.b), A = a.abs(), d = Q(p.d), zl = {
        amp: 'Amplitude: |' + z(a) + '| = ' + z(A),
        per: 'Periode: <i>p</i> = ' + (fehler ? z(b) : '2π : ' + z(b) + ' = ' + wH(Wp(Q(2).div(b)))),
        wb: 'Wertebereich: [' + z(d.sub(A)) + '; ' + z(d.add(A)) + ']' };
      return { term: 'Amplitude, Periode und Wertebereich von ' + FX + ' = ' + fTerm('sin', a, b, 0, p.d) + ' bestimmen.', z: p.ord.map(function (k) { return zl[k]; }), k: p.ord.indexOf('per') + 1 };
    }
    if (p.v === 'versch') {
      var links = (p.c > 0) !== !!fehler, c = Math.abs(p.c), hx = 90 + (links ? -c : c);
      return { term: 'Wie entsteht der Graph von ' + FX + ' = ' + fTerm('sin', Q(1), Q(1), p.c, p.d) + ' aus sin ' + X + '?',
        z: [(p.d > 0 ? '+ ' + p.d : M + ' ' + (-p.d)) + ': um ' + Math.abs(p.d) + ' nach ' + (p.d > 0 ? 'oben' : 'unten'),
          X + ' ' + (p.c > 0 ? '+' : M) + ' ' + bH(c) + ': um ' + bH(c) + ' nach ' + (links ? 'links' : 'rechts'),
          'Hochpunkt (' + GW.frac('π', '2') + ' | 1) → (' + bH(hx) + ' | ' + (1 + p.d) + ')'], k: 2 };
    }
    if (p.v === 'loes') {
      var wv = p.s < 0 ? WERTE[p.w][0].neg() : WERTE[p.w][0], l = loesC4(p.f, wv);
      return { term: 'Alle Lösungen von ' + p.f + ' ' + X + ' = ' + wH(wv) + ' mit 0 ≤ ' + X + ' < 2π bestimmen.',
        z: [p.f + arg(bH(l[0])) + ' = ' + wH(wv), fehler ? 'Also ' + X + ' = ' + bH(l[0]) : 'Also ' + X + ' = ' + bH(l[0]) + ' oder ' + X + ' = ' + bH(l[1]), '<i>L</i> = { ' + (fehler ? bH(l[0]) : l.map(bH).join('; ')) + ' }'], k: 2 };
    }
    if (p.v === 'vz') {
      var v = exakt(p.f, p.d);
      return { term: p.f + arg(bH(p.d)) + ' exakt bestimmen.',
        z: [bH(p.d) + ' liegt im ' + quad(p.d) + '. Quadranten', 'Bezugswinkel ' + bH(bezug(p.d)) + ': ' + p.f + arg(bH(bezug(p.d))) + ' = ' + wH(exakt(p.f, bezug(p.d))), p.f + arg(bH(p.d)) + ' = ' + wH(fehler ? v.neg() : v)], k: 3 };
    }
    var g = GW.ggt(p.d, 180), rq = Q(p.d, 180), falsch = (180 / g) % 2 === 0 ? Q(p.d / g, 180 / g / 2) : Q(2 * p.d / g, 180 / g);
    return { term: p.d + '° ins Bogenmaß umrechnen.',
      z: [X + ' = ' + p.d + '° · ' + GW.frac('π', '180°'), X + ' = ' + GW.frac(p.d + 'π', '180'), X + ' = ' + wH(Wp(fehler ? falsch : rq))], k: 3 };
  }
  function cf(p) {
    var f = cfZ(p, true), richtig = cfZ(p, false);
    return GW.fehlerAufgabe({ term: f.term, schritte: f.z, k: f.k, art: p.v, arten: ARTEN_C, richtig: richtig.z, sig: 'cf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'cf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Periode = b statt 2π : b', 'sin(x + c) nach rechts verschoben', 'sin x = ½ mit nur einer Lösung'],
    nr: 163, titel: 'Fehler finden: Sinus und Kosinus', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: cf,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['per', 'per', 'versch', 'versch', 'loes', 'vz', 'rechnen']), p = { v: v };
        if (v === 'per') { p.a = r.pick([2, 3, -2, 4]); p.b = r.pick([2, 3, 4]); p.d = r.pick([0, 1, -1, 2]); p.ord = r.shuffle(['amp', 'per', 'wb']); }
        else if (v === 'versch') { p.c = r.pick([1, -1]) * r.pick([30, 45, 60, 90]); p.d = r.pick([1, 2, 3, -1, -2]); }
        else if (v === 'loes') { p.f = r.pick(['sin', 'cos']); p.w = r.pick(['1/2', 'w2', 'w3']); p.s = r.pick([1, -1]); }
        else if (v === 'vz') { p.f = r.pick(['sin', 'cos']); p.d = r.pick([120, 135, 150, 210, 225, 240, 300, 315, 330]); }
        else { p.d = r.pick([40, 72, 105, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]); if (GW.ggt(p.d, 180) === p.d && 180 / p.d % 2 === 1 && false) continue; }
        return cf(p);
      }
    } });

  /* ===== ce – Entscheiden und begründen (M10 LB 3) ===== */
  function ce(p) {
    var o = { sig: 'ce|' + JSON.stringify(p), daten: p }, pi2 = GW.frac('π', '2');
    if (p.t === 'shift') {
      if (p.w) {
        o.aussage = 'Für alle ' + X + ' gilt: cos ' + X + ' = sin' + arg(X + ' + ' + pi2) + '.'; o.wahr = true;
        o.R = 'Der Kosinusgraph ist der um ' + pi2 + ' nach links verschobene Sinusgraph – z. B. sin' + arg(pi2) + ' = 1 = cos 0 und sin π = 0 = cos' + arg(pi2) + '.';
        o.G = 'Sinus und Kosinus sind verschiedene Funktionen, sie können nicht überall gleich sein.';
        o.S = 'Sinus und Kosinus haben beide die Periode 2π.';
        o.warumS = 'Das stimmt, aber gleiche Periode heißt noch nicht, dass die Graphen nach einer Verschiebung übereinanderliegen.';
      } else {
        o.aussage = 'Für alle ' + X + ' gilt: cos ' + X + ' = sin' + arg(X + ' ' + M + ' ' + pi2) + '.'; o.wahr = false;
        o.R = 'Für ' + X + ' = 0: sin' + arg(M + pi2) + ' = ' + M + '1, aber cos 0 = 1. Richtig ist cos ' + X + ' = sin' + arg(X + ' + ' + pi2) + '.';
        o.G = 'Verschiebt man den Sinusgraphen um ' + pi2 + ', liegt er auf dem Kosinusgraphen.';
        o.S = 'Beide Graphen haben die Amplitude 1.';
        o.warumS = 'Das stimmt, entscheidet aber nichts – entscheidend ist die Richtung der Verschiebung.';
      }
    } else if (p.t === 'doppel') {
      o.aussage = 'Für alle ' + X + ' gilt: sin(2' + X + ') = 2 · sin ' + X + '.'; o.wahr = false;
      o.R = 'Gegenbeispiel ' + X + ' = ' + pi2 + ': sin π = 0, aber 2 · sin' + arg(pi2) + ' = 2.';
      o.G = 'Für ' + X + ' = 0 ist sin 0 = 0 = 2 · sin 0.';
      o.S = 'Die Sinusfunktion ist keine lineare Funktion.';
      o.warumS = 'Das ist nur eine Vermutung – erst ein Gegenbeispiel zeigt, dass die Gleichung nicht für alle ' + X + ' gilt.';
    } else if (p.t === 'periode') {
      var b = Q(p.b[0], p.b[1]), ok = Wp(Q(2).div(b)), falsch = Wp(Q(2).mul(b));
      o.aussage = 'Die Funktion ' + FX + ' = sin' + arg(koef(b) + X) + ' hat die Periode ' + wH(p.w ? ok : falsch) + '.'; o.wahr = !!p.w;
      o.R = p.w ? 'Wenn ' + X + ' um ' + wH(ok) + ' wächst, wächst ' + koef(b) + X + ' um genau 2π – eine volle Periode des Sinus.' : 'Die Periode ist 2π : ' + z(b) + ' = ' + wH(ok) + ', nicht ' + wH(falsch) + '.';
      o.G = p.w ? 'Der Faktor ' + z(b) + ' vor ' + X + ' wird mit der Periode 2π multipliziert: ' + wH(falsch) + '.' : 'Der Faktor ' + z(b) + ' vor ' + X + ' wird mit der Periode 2π multipliziert – das ergibt ' + wH(falsch) + '.';
      o.S = 'Die Funktion hat die Amplitude 1.';
      o.warumS = 'Das stimmt, sagt aber nichts über die Periode.';
    } else if (p.t === 'max') {
      o.aussage = 'sin ' + X + ' + cos ' + X + ' ist für kein ' + X + ' größer als 1.'; o.wahr = false;
      o.R = 'Für ' + X + ' = ' + GW.frac('π', '4') + ': ' + GW.wurzel('2') + '/2 + ' + GW.wurzel('2') + '/2 = ' + GW.wurzel('2') + ' > 1.';
      o.G = 'Wenn sin ' + X + ' = 1 ist, ist cos ' + X + ' = 0 – und umgekehrt. Mehr als 1 geht also nicht.';
      o.S = 'sin ' + X + ' + cos ' + X + ' hat die Periode 2π.';
      o.warumS = 'Das stimmt, sagt aber nichts über den größten Wert.';
    } else if (p.t === 'neg') {
      if (p.w) {
        o.aussage = 'Für alle ' + X + ' gilt: sin(' + M + X + ') = ' + M + 'sin ' + X + '.'; o.wahr = true;
        o.R = 'Zu ' + M + X + ' gehört der an der <i>x</i>-Achse gespiegelte Punkt: Seine <i>y</i>-Koordinate hat das andere Vorzeichen.';
        o.G = 'Wie beim Kosinus ändert ein Minus im Argument den Wert nicht: sin(' + M + X + ') = sin ' + X + '.';
        o.S = 'sin 0 = 0.';
        o.warumS = 'Das zeigt die Gleichung nur für ' + X + ' = 0, nicht für alle ' + X + '.';
      } else {
        o.aussage = 'Für alle ' + X + ' gilt: cos(' + M + X + ') = ' + M + 'cos ' + X + '.'; o.wahr = false;
        o.R = 'Für ' + X + ' = 0: cos 0 = 1, aber ' + M + 'cos 0 = ' + M + '1. Richtig ist cos(' + M + X + ') = cos ' + X + ' (gleiche <i>x</i>-Koordinate).';
        o.G = 'Wie beim Sinus wechselt beim Spiegeln an der <i>x</i>-Achse das Vorzeichen.';
        o.S = 'Die Kosinusfunktion ist periodisch.';
        o.warumS = 'Das stimmt, entscheidet aber nichts über negative Winkel.';
      }
    } else {
      o.aussage = 'Für alle ' + X + ' gilt: (sin ' + X + ')² + (cos ' + X + ')² = 1.'; o.wahr = true;
      o.R = 'P(cos ' + X + ' | sin ' + X + ') liegt auf dem Einheitskreis, hat also vom Ursprung den Abstand 1 – Satz des Pythagoras.';
      o.G = 'Für ' + X + ' = ' + GW.frac('π', '4') + ' ist sin ' + X + ' + cos ' + X + ' = ' + GW.wurzel('2') + ', also nicht 1.';
      o.S = 'Sinus und Kosinus liegen immer zwischen ' + M + '1 und 1.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass die Summe der Quadrate genau 1 ist.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ce', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['sin(2x) = 2 sin x angenommen', 'Richtung der Verschiebung zwischen sin und cos verwechselt', 'Periode mit b multipliziert'],
    nr: 164, titel: 'Entscheiden und begründen: Sinus und Kosinus', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: ce,
    gen: function (r) {
      var t = r.pick(['shift', 'doppel', 'periode', 'periode', 'max', 'neg', 'pyth']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'shift' || t === 'neg' || t === 'periode') p.w = r.chance(0.5);
      if (t === 'periode') p.b = r.pick([[2, 1], [3, 1], [4, 1], [1, 2]]);
      return ce(p);
    } });

  /* ===== cu – Umkehraufgabe: Funktion mit Amplitude, Periode und Mittellinie (M10 LB 3) =====
     p = { v: 'sin'|'hoch'|'tief', A, P: [n, d] (Periode P · π), d } */
  function cu(p) {
    var Pq = Q(p.P[0], p.P[1]), bS = Q(2).div(Pq), f = p.v === 'sin' ? 'sin' : 'cos';
    var form = FX + ' = <i>a</i> · ' + f + '(<i>b</i> · ' + X + ') + <i>d</i>';
    var bed = 'Amplitude <b>' + p.A + '</b>, Periode <b>' + wH(Wp(Pq)) + '</b>, Mittellinie <b><i>y</i> = ' + z(Q(p.d)) + '</b>' + (p.v === 'hoch' ? ', Hochpunkt bei ' + X + ' = 0' : p.v === 'tief' ? ', Tiefpunkt bei ' + X + ' = 0' : '');
    var tipp = 'Amplitude = |<i>a</i>|, Periode = 2π : <i>b</i> (also <i>b</i> = 2π : Periode), Mittellinie <i>y</i> = <i>d</i>.' + (p.v !== 'sin' ? ' Bei ' + X + ' = 0 ist <i>f</i>(0) = <i>a</i> + <i>d</i>.' : '');
    var aS = p.v === 'tief' ? -p.A : p.A;
    return {
      frage: 'Eine Funktion ' + form + ' angeben mit: ' + bed + '.', term: '', satz: true,
      felder: [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }, { id: 'b', art: 'zahl', vor: '<i>b</i> =' }, { id: 'd', art: 'zahl', vor: '<i>d</i> =' }], tipp: tipp,
      pruefe: function (w) {
        var e = {}, ids = ['a', 'b', 'd'];
        for (var i = 0; i < 3; i++) { var r = GW.pruefZahl(w[ids[i]], Q(0)); if (r.ungueltig) return r; e[ids[i]] = r.z.q; }
        if (e.b.isZero()) return { ok: false, falsch: ['b'], tipp: 'Mit <i>b</i> = 0 ist die Funktion konstant.' };
        if (!e.a.abs().eq(Q(p.A))) return { ok: false, falsch: ['a'], tipp: 'Die Amplitude ist |<i>a</i>| – sie muss ' + p.A + ' sein.' };
        if (!e.b.abs().eq(bS)) return { ok: false, falsch: ['b'], tipp: e.b.abs().eq(Pq) ? 'Das ist die Periode (ohne π). Gesucht ist <i>b</i> = 2π : Periode.' : 'Probe: Periode = 2π : ' + z(e.b.abs()) + ' = ' + wH(Wp(Q(2).div(e.b.abs()))) + ', gefordert ist ' + wH(Wp(Pq)) + '.' };
        if (!e.d.eq(Q(p.d))) return { ok: false, falsch: ['d'], tipp: 'Die Mittellinie <i>y</i> = ' + z(Q(p.d)) + ' gibt <i>d</i> direkt an.' };
        if (p.v !== 'sin' && !e.a.eq(Q(aS))) return { ok: false, falsch: ['a'], tipp: 'Bei ' + X + ' = 0 ist cos 0 = 1, also <i>f</i>(0) = <i>a</i> + <i>d</i>. Für einen ' + (p.v === 'hoch' ? 'Hochpunkt muss <i>a</i> positiv' : 'Tiefpunkt muss <i>a</i> negativ') + ' sein.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + FX + ' = ' + fTerm(f, Q(aS), bS, 0, p.d), weg: ['<i>a</i> = ' + (p.v === 'sin' ? '±' : '') + z(Q(aS)) + (p.v === 'hoch' ? ' (Hochpunkt bei 0: <i>a</i> > 0)' : p.v === 'tief' ? ' (Tiefpunkt bei 0: <i>a</i> < 0)' : ''), '<i>b</i> = 2π : ' + wH(Wp(Pq)) + ' = ' + z(bS), '<i>d</i> = ' + z(Q(p.d))],
      muster: { a: String(aS), b: GW.qText(bS), d: String(p.d) }, stoer: { a: String(aS), b: GW.qText(Pq), d: String(p.d) }, sig: 'cu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'cu', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Periode statt b eingesetzt', 'Hochpunkt bei x = 0 mit negativem a', 'Mittellinie nicht als d übernommen'],
    nr: 165, titel: 'Umkehraufgabe: Sinus- oder Kosinusfunktion angeben', jg: 10, lb: '3', thema: 'Sinus- und Kosinusfunktion', make: cu,
    gen: function (r) { return cu({ v: r.pick(['sin', 'hoch', 'tief']), A: r.int(2, 5), P: r.pick([[1, 1], [4, 1], [1, 2], [2, 3], [4, 3], [6, 1]]), d: r.pick([0, 1, 2, -1, -2, 3]) }); } });

  GW.mehr = GW.mehr || {};
})(typeof window !== 'undefined' ? window : globalThis);
