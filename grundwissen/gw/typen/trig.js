/* Grundwissen-Trainer – Jgst. 9 LB 7: Trigonometrie (Paket 11, 12/2026)
   o1 Seitenverhältnis benennen, o2 Seite berechnen, o3 exakte Werte, o4 Zusammenhänge, of Fehler finden,
   o5 Einheitskreis, o6 Welcher Satz passt?, ou Umkehraufgabe (Dreieck zu sin/cos/tan angeben).
   Ohne Taschenrechner: Winkelfunktionswerte sind gegeben (Verhältnisse aus pythagoreischen Tripeln) oder exakt (30°, 45°, 60°).
   Skizzen maßstäblich: Ecken als <text class="pn" data-p>, Polygon mit data-ecken, Seiten als <text data-s>, markierter Winkel
   als <path class="wb" data-w> (der Prüfer misst zurück). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', W = GW.W, Ws = GW.Wsqrt, wH = GW.wH, z = GW.zahl;
  function r1(x) { return Math.round(x * 10) / 10; }
  function cm(x) { return z(x) + '\u00a0cm'; }
  var GR = { A: 'α', B: 'β', C: 'γ' }, ECKEN = ['A', 'B', 'C'];
  function kl(e) { return e.toLowerCase(); }
  function si(e) { return '<i>' + kl(e) + '</i>'; }
  function endlich(q) { var d = q.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; }
  function wert(q) { return endlich(q) ? z(q.val()) : GW.q(q); }   // 3/5 → „0,6“, 5/13 → Bruch
  function wertT(q) { return endlich(q) ? z(q.val()) : q.n + '/' + q.d; }   // für Musterlösungen
  function ungef(q) { return endlich(q) && Math.round(q.val() * 100) === q.val() * 100 ? '= ' + z(q.val()) : '≈ ' + z(Math.round(q.val() * 10) / 10); }
  var TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];

  /* ---------- Skizze: rechtwinkliges Dreieck mit beliebigem rechten Winkel ----------
     o = { R: Ecke mit rechtem Winkel, lu, lv: Katheten zu den beiden anderen Ecken (alphabetisch), w: markierte Ecke oder '',
           lab: { a, b, c } (Text, '' = ohne), rot (Grad), spieg } */
  function dreieck(o) {
    var rest = ECKEN.filter(function (e) { return e !== o.R; }), P = {};
    P[o.R] = [0, 0]; P[rest[0]] = [o.lu, 0]; P[rest[1]] = [0, o.lv];
    var rw = (o.rot || 0) * Math.PI / 180;
    ECKEN.forEach(function (e) { var p = P[e], x = p[0] * Math.cos(rw) - p[1] * Math.sin(rw), y = p[0] * Math.sin(rw) + p[1] * Math.cos(rw); P[e] = [o.spieg ? -x : x, y]; });
    var xs = ECKEN.map(function (e) { return P[e][0]; }), ys = ECKEN.map(function (e) { return P[e][1]; });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var bw = 390, bh = 230, k = Math.min((bw - 120) / (maxx - minx || 1), (bh - 76) / (maxy - miny || 1));
    var ML = (bw - (maxx - minx) * k) / 2, MT = (bh - (maxy - miny) * k) / 2, S = {};
    ECKEN.forEach(function (e) { S[e] = [r1(ML + (P[e][0] - minx) * k), r1(MT + (maxy - P[e][1]) * k)]; });
    var g = '<polygon class="fl" data-ecken="A B C" points="' + ECKEN.map(function (e) { return S[e][0] + ',' + S[e][1]; }).join(' ') + '"/>';
    function dir(a, b) { var dx = S[b][0] - S[a][0], dy = S[b][1] - S[a][1], l = Math.sqrt(dx * dx + dy * dy); return [dx / l, dy / l]; }
    // rechter Winkel: Viertelkreis mit Punkt
    var u = dir(o.R, rest[0]), w = dir(o.R, rest[1]), R0 = 16, c0 = S[o.R], sw = (u[0] * w[1] - u[1] * w[0]) > 0 ? 1 : 0;
    g += '<path class="ra" d="M' + r1(c0[0] + u[0] * R0) + ' ' + r1(c0[1] + u[1] * R0) + 'A' + R0 + ' ' + R0 + ' 0 0 ' + sw + ' ' + r1(c0[0] + w[0] * R0) + ' ' + r1(c0[1] + w[1] * R0) + '"/>';
    g += '<circle class="rp" cx="' + r1(c0[0] + (u[0] + w[0]) * 6.5) + '" cy="' + r1(c0[1] + (u[1] + w[1]) * 6.5) + '" r="2"/>';
    // markierter spitzer Winkel: Kreissektor und griechischer Buchstabe auf der Winkelhalbierenden
    if (o.w) {
      var an = ECKEN.filter(function (e) { return e !== o.w; }), d1 = dir(o.w, an[0]), d2 = dir(o.w, an[1]), cw = S[o.w], Rw = 30;
      var sw2 = (d1[0] * d2[1] - d1[1] * d2[0]) > 0 ? 1 : 0, th = Math.acos(d1[0] * d2[0] + d1[1] * d2[1]);
      g += '<path class="wb" data-w="' + o.w + '" d="M' + cw[0] + ' ' + cw[1] + 'L' + r1(cw[0] + d1[0] * Rw) + ' ' + r1(cw[1] + d1[1] * Rw) + 'A' + Rw + ' ' + Rw + ' 0 0 ' + sw2 + ' ' + r1(cw[0] + d2[0] * Rw) + ' ' + r1(cw[1] + d2[1] * Rw) + 'Z"/>';
      var hx = d1[0] + d2[0], hy = d1[1] + d2[1], hl = Math.sqrt(hx * hx + hy * hy), ab = Math.min(70, Math.max(46, 13 / Math.sin(th / 2)));
      g += '<text class="wn" x="' + r1(cw[0] + hx / hl * ab) + '" y="' + r1(cw[1] + hy / hl * ab + 6) + '" text-anchor="middle">' + GR[o.w] + '</text>';
    }
    // Ecken: vom Schwerpunkt weg
    var sx = (S.A[0] + S.B[0] + S.C[0]) / 3, sy = (S.A[1] + S.B[1] + S.C[1]) / 3;
    ECKEN.forEach(function (e) {
      var dx = S[e][0] - sx, dy = S[e][1] - sy, l = Math.sqrt(dx * dx + dy * dy) || 1;
      g += '<text class="pn" data-p="' + e + '" x="' + r1(S[e][0] + dx / l * 17) + '" y="' + r1(S[e][1] + dy / l * 17 + 6) + '" text-anchor="middle">' + e + '</text>';
    });
    // Seiten: außen, weg von der gegenüberliegenden Ecke
    ECKEN.forEach(function (e) {
      var t = o.lab[kl(e)]; if (!t) return;
      var p1 = S[ECKEN.filter(function (x) { return x !== e; })[0]], p2 = S[ECKEN.filter(function (x) { return x !== e; })[1]];
      var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, nx = p2[1] - p1[1], ny = p1[0] - p2[0], l = Math.sqrt(nx * nx + ny * ny);
      nx /= l; ny /= l; if ((S[e][0] - mx) * nx + (S[e][1] - my) * ny > 0) { nx = -nx; ny = -ny; }
      var schraeg = Math.abs(nx) > 0.2 && Math.abs(ny) > 0.2, a2 = schraeg ? 13 : 11;
      var tx = mx + nx * a2, ty = my + ny * a2 + 6 + (ny > 0.2 ? 8 : ny < -0.2 ? -2 : 0), anc = nx > 0.2 ? '' : nx < -0.2 ? ' text-anchor="end"' : ' text-anchor="middle"';
      g += '<text class="' + (t === 'x' ? 'lh' : /^[a-c]$/.test(t) ? 'sl' : 'sv') + '"' + ' data-s="' + kl(e) + '" x="' + r1(tx) + '" y="' + r1(ty) + '"' + anc + '>' + t + '</text>';
    });
    var aria = 'Skizze eines rechtwinkligen Dreiecks ABC, rechter Winkel bei ' + o.R + (o.w ? ', markiert ist der Winkel ' + GR[o.w] + ' bei ' + o.w : '');
    return '<svg class="fg" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="' + aria + '">' + g + '</svg>';
  }
  GW.svgDreieckW = dreieck;
  function lage(r, p) { p.rot = r.int(0, 359); p.spieg = r.chance(0.5); return p; }
  function rollen(R, Wk) { var O = ECKEN.filter(function (e) { return e !== R && e !== Wk; })[0]; return { h: kl(R), g: kl(Wk), a: kl(O), O: O }; }   // Hypotenuse, Gegen-, Ankathete
  var FN = { sin: ['g', 'h'], cos: ['a', 'h'], tan: ['g', 'a'] };   // Zähler, Nenner
  var FN_TXT = { sin: 'Gegenkathete : Hypotenuse', cos: 'Ankathete : Hypotenuse', tan: 'Gegenkathete : Ankathete' };

  /* ===== o1 – Seitenverhältnis benennen (M9 LB 7.1) =====
     p = { R, w (spitzer Winkel), f, lu, lv, ord (Reihenfolge der Auswahl), rot, spieg } */
  function o1(p) {
    var ro = rollen(p.R, p.w), arten = [['g', 'h'], ['a', 'h'], ['g', 'a'], ['a', 'g']], sollA = FN[p.f];
    var opt = p.ord.map(function (i) { var x = arten[i]; return { w: ro[x[0]] + '/' + ro[x[1]], h: GW.frac('<i>' + ro[x[0]] + '</i>', '<i>' + ro[x[1]] + '</i>'), art: x.join('') }; });
    var soll = ro[sollA[0]] + '/' + ro[sollA[1]], felder = [GW.wahl('a', p.f + ' ' + GR[p.w] + ' =', opt.map(function (o) { return { w: o.w, h: o.h }; }), { klein: true })];
    var tippAllg = 'Erst die Hypotenuse suchen (sie liegt dem rechten Winkel gegenüber), dann vom Winkel ' + GR[p.w] + ' aus: Die Gegenkathete liegt ihm gegenüber, die Ankathete liegt an ihm an.';
    var lab = { a: 'a', b: 'b', c: 'c' };
    return {
      frage: 'Im rechtwinkligen Dreieck: Welcher Quotient ist <b>' + p.f + ' ' + GR[p.w] + '</b>?', term: '', bild: dreieck({ R: p.R, lu: p.lu, lv: p.lv, w: p.w, lab: lab, rot: p.rot, spieg: p.spieg }),
      felder: felder, tipp: tippAllg,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: soll }, function (f, w) {
          var gew = opt.filter(function (o) { return o.w === w.a; })[0].art;
          if (p.f === 'tan' && gew === 'ag') return 'Kehrwert: tan ' + GR[p.w] + ' = Gegenkathete : Ankathete.';
          if (p.f === 'tan') return 'Beim Tangens kommt die Hypotenuse nicht vor: tan = Gegenkathete : Ankathete.';
          if (gew === 'ga' || gew === 'ag') return 'Bei ' + p.f + ' steht die Hypotenuse im Nenner.';
          return tippAllg;
        });
      },
      loesung: p.f + ' ' + GR[p.w] + ' = ' + GW.frac('<i>' + soll.split('/')[0] + '</i>', '<i>' + soll.split('/')[1] + '</i>'),
      weg: ['Rechter Winkel bei ' + p.R + ' → Hypotenuse ' + si(p.R), 'Vom Winkel ' + GR[p.w] + ' aus: Gegenkathete ' + si(p.w) + ', Ankathete ' + si(ro.O), p.f + ' ' + GR[p.w] + ' = ' + FN_TXT[p.f] + ' = ' + GW.frac('<i>' + soll.split('/')[0] + '</i>', '<i>' + soll.split('/')[1] + '</i>')],
      muster: { a: soll }, sig: 'o1|' + JSON.stringify(p), daten: p
    };
  }
  function katheten(r) { for (;;) { var lu = r.int(3, 9), lv = r.int(3, 9); if (Math.max(lu, lv) / Math.min(lu, lv) <= 2.2 && lu !== lv) return [lu, lv]; } }
  GW.typ({ id: 'o1', op: 'benennen', afb: 'I', k: ['K4', 'K5'], fehler: ['Gegenkathete und Ankathete verwechselt', 'Hypotenuse nicht als längste Seite gegenüber dem rechten Winkel erkannt', 'Beim Tangens den Kehrwert genommen'],
    nr: 120, titel: 'Sinus, Kosinus, Tangens im Dreieck', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: o1,
    gen: function (r) {
      var R = r.pick(['C', 'C', 'A', 'B']), w = r.pick(ECKEN.filter(function (e) { return e !== R; })), kk = katheten(r);
      return o1(lage(r, { R: R, w: w, f: r.pick(['sin', 'cos', 'tan']), lu: kk[0], lv: kk[1], ord: r.shuffle([0, 1, 2, 3]) }));
    } });

  /* ===== o2 – Seite berechnen mit gegebenem sin/cos/tan (M9 LB 7.1) =====
     p = { R, w, f, t (Tripel-Index), sw (Gegenkathete = größere Kathete), k (Faktor), bek ('z' Zähler- oder 'n' Nennerseite bekannt), rot, spieg } */
  function o2seiten(p) { var t = TRIPEL[p.t], s = { h: t[2] * p.k, g: (p.sw ? t[1] : t[0]) * p.k, a: (p.sw ? t[0] : t[1]) * p.k }; return s; }
  function o2(p) {
    var ro = rollen(p.R, p.w), s = o2seiten(p), fz = FN[p.f][0], fn = FN[p.f][1], q = Q(s[fz], s[fn]), qH = wert(q);
    var bekR = p.bek === 'z' ? fz : fn, gesR = p.bek === 'z' ? fn : fz, bek = s[bekR], soll = s[gesR];
    var lab = { a: '', b: '', c: '' }; lab[ro[bekR]] = cm(bek); lab[ro[gesR]] = 'x';
    // Kathete zur Ecke … : Seitenlängen in der Skizze passend zuordnen
    var rest = ECKEN.filter(function (e) { return e !== p.R; }), L = {}; L[kl(p.w)] = s.g; L[ro.a] = s.a;
    var lu = L[kl(rest[1])], lv = L[kl(rest[0])];   // Kathete zur Ecke rest[0] liegt gegenüber rest[1]
    var gl = p.f + ' ' + GR[p.w] + ' = ' + (p.bek === 'z' ? GW.frac(z(bek), 'x') : GW.frac('x', z(bek)));
    var fallen = [[p.bek === 'z' ? Q(bek).mul(q) : Q(bek).div(q), 'Umstellen prüfen: ' + (p.bek === 'z' ? 'x steht im Nenner – also ' + z(bek) + ' durch den Wert teilen.' : 'x steht im Zähler – also mit ' + z(bek) + ' multiplizieren.')]];
    var tipp = p.f + ' ' + GR[p.w] + ' = ' + FN_TXT[p.f] + '. Die Seiten in der Skizze zuordnen, einsetzen und nach x auflösen.';
    var weg = [p.f + ' ' + GR[p.w] + ' = ' + FN_TXT[p.f], qH + ' = ' + (p.bek === 'z' ? GW.frac(z(bek), 'x') : GW.frac('x', z(bek))),
      p.bek === 'z' ? 'x = ' + z(bek) + ' : ' + qH + ' = ' + cm(soll) : 'x = ' + z(bek) + ' · ' + qH + ' = ' + cm(soll)];
    return {
      frage: 'Im rechtwinkligen Dreieck ist <b>' + p.f + ' ' + GR[p.w] + ' = ' + qH + '</b>. Die Länge x berechnen:', term: '',
      bild: dreieck({ R: p.R, lu: lu, lv: lv, w: p.w, lab: lab, rot: p.rot, spieg: p.spieg }),
      felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: 'cm' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r;
        for (var i = 0; i < fallen.length; i++) if (r.z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: 'x = ' + cm(soll), weg: weg, muster: { a: String(soll) }, sig: 'o2|' + JSON.stringify(p),
      daten: { R: p.R, w: p.w, f: p.f, wert: [q.n, q.d], bek: bek, soll: soll, gl: gl }, koll: fallen.some(function (f) { return f[0].eq(Q(soll)); })
    };
  }
  GW.typ({ id: 'o2', op: 'berechnen', afb: 'I', k: ['K5', 'K4'], fehler: ['Beim Umstellen multipliziert statt dividiert (oder umgekehrt)', 'Falsches Seitenverhältnis zur Funktion gewählt', 'Gegenkathete und Ankathete verwechselt'],
    nr: 121, titel: 'Seite berechnen mit sin, cos, tan', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: o2,
    gen: function (r) {
      for (;;) {
        var R = r.pick(['C', 'C', 'A', 'B']), p = lage(r, { R: R, w: r.pick(ECKEN.filter(function (e) { return e !== R; })), f: r.pick(['sin', 'cos', 'tan']), t: r.pick([0, 0, 1, 2]), sw: r.chance(0.5), k: r.int(1, 4), bek: r.pick(['z', 'n']) });
        if (TRIPEL[p.t][2] * p.k > 40) continue;
        var x = o2(p); if (!x.koll) return x;
      }
    } });

  /* ===== o3 – Exakte Werte bei 0°, 30°, 45°, 60°, 90° (M9 LB 7.1) =====
     p = { v: 'wert'|'winkel', f, g } */
  function exakt(f, g) {
    var h = Q(1, 2), S = { 0: W(0), 30: W(h), 45: Ws(2, h), 60: Ws(3, h), 90: W(1) };
    if (f === 'sin') return S[g]; if (f === 'cos') return S[90 - g];
    return { 0: W(0), 30: Ws(3, Q(1, 3)), 45: W(1), 60: Ws(3) }[g];
  }
  function o3(p) {
    var soll = exakt(p.f, p.g), merk = 'Merkhilfe: sin 0°, 30°, 45°, 60°, 90° = ½√0, ½√1, ½√2, ½√3, ½√4 – beim Kosinus in umgekehrter Reihenfolge; tan = sin : cos.';
    if (p.v === 'wert') {
      var andere = p.f === 'tan' ? null : exakt(p.f === 'sin' ? 'cos' : 'sin', p.g);
      var weg = p.f === 'tan' ? ['tan ' + p.g + '° = sin ' + p.g + '° : cos ' + p.g + '° = ' + wH(exakt('sin', p.g)) + ' : ' + wH(exakt('cos', p.g)), '= ' + wH(soll)]
        : [p.f === 'sin' ? 'sin 0°, 30°, 45°, 60°, 90° = ½√0, ½√1, ½√2, ½√3, ½√4' : 'cos 0°, 30°, 45°, 60°, 90° = ½√4, ½√3, ½√2, ½√1, ½√0', p.f + ' ' + p.g + '° = ' + wH(soll)];
      return {
        frage: 'Den exakten Wert angeben (ohne Taschenrechner):', term: p.f + ' ' + p.g + '°',
        felder: [{ id: 'a', art: 'wurzel', vor: p.f + ' ' + p.g + '° =' }], tipp: merk,
        pruefe: function (w) {
          var r = GW.pruefWurzel(w.a, soll, {}); if (r.ungueltig || r.ok) return r;
          if (andere && !andere.eq(soll) && r.w.eq(andere)) return { ok: false, tipp: 'Das ist ' + (p.f === 'sin' ? 'cos' : 'sin') + ' ' + p.g + '°. ' + merk };
          if (r.dez && Math.abs(r.w.val() - soll.val()) < 0.06) return { ok: false, tipp: 'Gerundet – gesucht ist der exakte Wert, z. B. mit √ und Bruchstrich.' };
          return { ok: false, tipp: merk };
        },
        loesung: p.f + ' ' + p.g + '° = ' + wH(soll), weg: weg, muster: { a: GW.wText(soll) }, sig: 'o3|' + JSON.stringify(p), daten: p
      };
    }
    var komp = 90 - p.g;
    return {
      frage: 'Welcher Winkel α mit 0° ≤ α ≤ 90° hat den angegebenen Wert? (ohne Taschenrechner)', term: p.f + ' α = ' + wH(soll),
      felder: [{ id: 'a', art: 'zahl', vor: 'α =', nach: '°' }], tipp: merk,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(p.g)); if (r.ungueltig || r.ok) return r;
        if (komp !== p.g && r.z.q.eq(Q(komp))) return { ok: false, tipp: p.f === 'tan' ? 'Probe: tan ' + komp + '° = ' + wH(exakt('tan', komp)) + '. ' + merk : 'Das wäre der Winkel für ' + (p.f === 'sin' ? 'cos' : 'sin') + '. ' + merk };
        return { ok: false, tipp: merk };
      },
      loesung: 'α = ' + p.g + '°', weg: [p.f + ' ' + p.g + '° = ' + wH(soll), 'α = ' + p.g + '°'], muster: { a: String(p.g) }, sig: 'o3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'o3', op: 'angeben', afb: 'I', k: ['K5'], fehler: ['Sinus- und Kosinuswert vertauscht', 'Gerundeten Taschenrechnerwert statt des exakten Werts angegeben', 'tan 30° und tan 60° verwechselt'],
    nr: 122, titel: 'Exakte Werte von sin, cos, tan', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: o3,
    gen: function (r) {
      var v = r.chance(0.6) ? 'wert' : 'winkel', f = r.pick(['sin', 'sin', 'cos', 'cos', 'tan']), g = r.pick(f === 'tan' ? [0, 30, 45, 60, 60] : [0, 30, 30, 45, 60, 60, 90]);
      if (v === 'winkel' && (g === 0 || g === 90)) g = r.pick([30, 45, 60]);
      return o3({ v: v, f: f, g: g });
    } });

  /* ===== o4 – Zusammenhänge sin² + cos² = 1, sin(90° − α), tan = sin : cos (M9 LB 7.1) =====
     p = { v: 'pyth'|'kompl'|'kw'|'tan', t, sw, geg ('sin'|'cos'), g } */
  function o4(p) {
    var frage, term = '', soll, fallen = [], tipp, weg, vor, nach = '';
    if (p.v === 'pyth' || p.v === 'tan') {
      var t = TRIPEL[p.t], sn = Q(p.sw ? t[1] : t[0], t[2]), cs = Q(p.sw ? t[0] : t[1], t[2]);
      if (p.v === 'pyth') {
        var gq = p.geg === 'sin' ? sn : cs, ges = p.geg === 'sin' ? 'cos' : 'sin'; soll = p.geg === 'sin' ? cs : sn;
        frage = 'Für einen spitzen Winkel α gilt ' + p.geg + ' α = ' + wert(gq) + '. Den Wert von ' + ges + ' α berechnen (ohne Taschenrechner):'; vor = ges + ' α =';
        fallen = [[Q(1).sub(gq), 'Nicht 1 − ' + p.geg + ' α: Es gilt (sin α)² + (cos α)² = 1 – mit den Quadraten rechnen.'], [Q(1).sub(gq.mul(gq)), 'Das ist (' + ges + ' α)². Noch die Wurzel ziehen.']];
        tipp = '(sin α)² + (cos α)² = 1. Also (' + ges + ' α)² = 1 − (' + p.geg + ' α)², dann die Wurzel ziehen (α spitz: positiv).';
        weg = ['(' + ges + ' α)² = 1 − (' + wert(gq) + ')² = 1 − ' + wert(gq.mul(gq)) + ' = ' + wert(soll.mul(soll)), ges + ' α = √' + (endlich(soll.mul(soll)) ? z(soll.mul(soll).val()) : '(' + wertT(soll.mul(soll)) + ')') + ' = ' + wert(soll) + ' (α spitz, also positiv)'];
      } else {
        soll = sn.div(cs);
        frage = 'Für einen spitzen Winkel α gilt sin α = ' + wert(sn) + ' und cos α = ' + wert(cs) + '. Den Wert von tan α berechnen:'; vor = 'tan α =';
        fallen = [[cs.div(sn), 'Kehrwert: tan α = sin α : cos α, nicht cos α : sin α.'], [sn.mul(cs), 'Nicht multiplizieren: tan α = sin α : cos α.']];
        tipp = 'tan α = sin α : cos α (im Dreieck: Gegenkathete : Ankathete).';
        weg = ['tan α = sin α : cos α', '= ' + wert(sn) + ' : ' + wert(cs) + ' = ' + wert(soll)];
      }
    } else if (p.v === 'kompl') {
      var v = Q(Math.round(Math.sin(p.g * Math.PI / 180) * 1000), 1000), gF = p.geg, ges2 = gF === 'sin' ? 'cos' : 'sin', g2 = 90 - p.g;
      if (gF === 'cos') v = Q(Math.round(Math.cos(p.g * Math.PI / 180) * 1000), 1000);
      soll = v;
      frage = 'Es gilt ' + gF + ' ' + p.g + '° ≈ ' + z(v.val()) + '. Ohne Taschenrechner: Welchen Wert hat ' + ges2 + ' ' + g2 + '°?'; vor = ges2 + ' ' + g2 + '° ≈';
      fallen = [[Q(1).sub(v), 'Nicht 1 − ' + z(v.val()) + ': Es gilt ' + ges2 + ' ' + g2 + '° = ' + gF + '(90° − ' + g2 + '°) = ' + gF + ' ' + p.g + '°.']];
      tipp = 'cos α = sin(90° − α) und sin α = cos(90° − α). Im rechtwinkligen Dreieck ist die Gegenkathete des einen Winkels die Ankathete des anderen.';
      weg = [ges2 + ' ' + g2 + '° = ' + gF + '(90° − ' + g2 + '°) = ' + gF + ' ' + p.g + '°', '≈ ' + z(v.val())];
    } else {
      var gF2 = p.geg, ges3 = gF2 === 'sin' ? 'cos' : 'sin';
      soll = Q(90 - p.g);
      frage = 'Für welchen spitzen Winkel β gilt ' + ges3 + ' β = ' + gF2 + ' ' + p.g + '°? (ohne Taschenrechner)'; vor = 'β ='; nach = '°';
      fallen = [[Q(p.g), 'Mit β = ' + p.g + '° wäre ' + ges3 + ' β = ' + ges3 + ' ' + p.g + '° – das ist ein anderer Wert. Es gilt ' + ges3 + ' β = ' + gF2 + '(90° − β).'], [Q(180 - p.g), 'β soll spitz sein. Es gilt ' + ges3 + ' β = ' + gF2 + '(90° − β).']];
      tipp = 'sin α = cos(90° − α) und cos α = sin(90° − α).';
      weg = [ges3 + ' β = ' + gF2 + '(90° − β)', '90° − β = ' + p.g + '° ⇒ β = ' + (90 - p.g) + '°'];
    }
    return {
      frage: frage, term: term, satz: true, felder: [{ id: 'a', art: 'zahl', vor: vor, nach: nach }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r;
        for (var i = 0; i < fallen.length; i++) if (r.z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: vor + ' ' + wert(soll) + (nach ? nach : ''), weg: weg, muster: { a: endlich(soll) ? z(soll.val()).replace(M, '-') : soll.n + '/' + soll.d },
      sig: 'o4|' + JSON.stringify(p), daten: p, koll: fallen.some(function (f) { return f[0].eq(soll); })
    };
  }
  GW.typ({ id: 'o4', op: 'berechnen', afb: 'II', k: ['K1', 'K5'], fehler: ['Aus (sin α)² + (cos α)² = 1 geschlossen: cos α = 1 − sin α', 'Am Ende die Wurzel vergessen', 'tan α als cos α : sin α berechnet', 'cos α = sin(90° − α) nicht erkannt'],
    nr: 123, titel: 'Zusammenhänge zwischen sin, cos, tan', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: o4,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['pyth', 'pyth', 'kompl', 'kw', 'tan']), p = { v: v };
        if (v === 'pyth' || v === 'tan') { p.t = r.pick([0, 0, 1, 2]); p.sw = r.chance(0.5); if (v === 'pyth') p.geg = r.pick(['sin', 'cos']); }
        else { p.g = 5 * r.int(2, 16); if (p.g === 45) continue; p.geg = r.pick(['sin', 'cos']); }
        var x = o4(p); if (!x.koll) return x;
      }
    } });

  /* ===== of – Fehler finden: Seite im rechtwinkligen Dreieck (M9 LB 7.1) =====
     γ = 90°, Winkel α bei A: a Gegenkathete, b Ankathete, c Hypotenuse (Tripel 3-4-5 · k).
     p = { v: 'gc'|'ac'|'ca'|'tb', k, sw, err: 'kathete'|'umstellen'|'rechnen', rs } */
  var ARTEN_O = [{ w: 'kathete', h: 'Gegenkathete und Ankathete verwechselt' }, { w: 'umstellen', h: 'Falsch nach der gesuchten Seite aufgelöst' }, { w: 'rechnen', h: 'Rechenfehler' }, { w: 'hyp', h: 'Hypotenuse falsch erkannt' }];
  function ofDaten(p) { var a = (p.sw ? 4 : 3) * p.k, b = (p.sw ? 3 : 4) * p.k, c = 5 * p.k; return { a: a, b: b, c: c, sin: Q(a, c), cos: Q(b, c), tan: Q(a, b) }; }
  function ofZ(p, err) {
    var D = ofDaten(p), kat = err === 'kathete', x, fn, zeilen;
    function wq(q) { return wert(q); }
    if (p.v === 'gc' || p.v === 'ac') {   // c bekannt, Kathete gesucht: Kathete = c · f
      var ges = p.v === 'gc' ? 'a' : 'b', istG = (ges === 'a') !== kat;
      fn = istG ? 'sin' : 'cos';
      zeilen = [ges + ' ist die ' + (istG ? 'Gegenkathete' : 'Ankathete') + ' von α, c die Hypotenuse.', fn + ' α = ' + ges + ' : c'];
      if (err === 'umstellen') { x = Q(D.c).div(D[fn]); zeilen.push(ges + ' = c : ' + fn + ' α'); zeilen.push(ges + ' = ' + D.c + ' : ' + wq(D[fn]) + ' ' + ungef(x) + ' cm'); }
      else { x = Q(D.c).mul(D[fn]); if (err === 'rechnen') x = x.add(Q(p.rs)); zeilen.push(ges + ' = c · ' + fn + ' α'); zeilen.push(ges + ' = ' + D.c + ' · ' + wq(D[fn]) + ' = ' + z(x.val()) + ' cm'); }
      return zeilen;
    }
    if (p.v === 'ca') {   // a bekannt, c gesucht: c = a : sin α
      fn = kat ? 'cos' : 'sin';
      zeilen = ['a ist die ' + (kat ? 'Ankathete' : 'Gegenkathete') + ' von α, c die Hypotenuse.', fn + ' α = a : c'];
      if (err === 'umstellen') { x = Q(D.a).mul(D[fn]); zeilen.push('c = a · ' + fn + ' α'); zeilen.push('c = ' + D.a + ' · ' + wq(D[fn]) + ' = ' + z(x.val()) + ' cm'); }
      else { x = Q(D.a).div(D[fn]); if (err === 'rechnen') x = x.add(Q(p.rs)); zeilen.push('c = a : ' + fn + ' α'); zeilen.push('c = ' + D.a + ' : ' + wq(D[fn]) + ' ' + ungef(x) + ' cm'); }
      return zeilen;
    }
    // tb: b bekannt, tan gegeben, a gesucht: a = b · tan α
    zeilen = ['a ist die Gegenkathete, b die Ankathete von α.', 'tan α = a : b'];
    if (err === 'umstellen') { x = Q(D.b).div(D.tan); zeilen.push('a = b : tan α'); zeilen.push('a = ' + D.b + ' : ' + wq(D.tan) + ' ' + ungef(x) + ' cm'); }
    else { x = Q(D.b).mul(D.tan); if (err === 'rechnen') x = x.add(Q(p.rs)); zeilen.push('a = b · tan α'); zeilen.push('a = ' + D.b + ' · ' + wq(D.tan) + ' = ' + z(x.val()) + ' cm'); }
    return zeilen;
  }
  function of(p) {
    var D = ofDaten(p), geg, ges;
    if (p.v === 'gc' || p.v === 'ac') { geg = 'c = ' + cm(D.c) + ', sin α = ' + wert(D.sin) + ', cos α = ' + wert(D.cos); ges = p.v === 'gc' ? 'a' : 'b'; }
    else if (p.v === 'ca') { geg = 'a = ' + cm(D.a) + ', sin α = ' + wert(D.sin) + ', cos α = ' + wert(D.cos); ges = 'c'; }
    else { geg = 'b = ' + cm(D.b) + ', tan α = ' + wert(D.tan); ges = 'a'; }
    var term = 'Dreieck ABC, γ = 90°: ' + geg + '. Gesucht: ' + ges + '.';
    var k = p.err === 'kathete' ? 1 : p.err === 'umstellen' ? 3 : 4;
    return GW.fehlerAufgabe({ term: term, schritte: ofZ(p, p.err), k: k, art: p.err, arten: ARTEN_O, richtig: ofZ(p, ''), sig: 'of|' + JSON.stringify(p), daten: { v: p.v, err: p.err, rs: p.rs, a: D.a, b: D.b, c: D.c } });
  }
  GW.typ({ id: 'of', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Gegenkathete und Ankathete verwechselt (Winkel an der falschen Ecke betrachtet)', 'Beim Auflösen multipliziert statt dividiert', 'Rechenfehler mit Dezimalzahlen'],
    nr: 124, titel: 'Fehler finden: Trigonometrie', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: of,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['gc', 'ac', 'ca', 'tb']), k: r.int(1, 4), sw: r.chance(0.5), err: r.pick(['kathete', 'umstellen', 'rechnen']) };
        if (p.v === 'tb') { p.sw = false; if (p.err === 'kathete') continue; }
        if (p.err === 'rechnen') p.rs = r.pick([-2, -1, 1, 2]);
        return of(p);
      }
    } });

  /* ---------- Einheitskreis-Skizze: Punkt P zum Winkel g, Koordinaten gestrichelt ---------- */
  function kreis(g) {
    var bw = 300, bh = 250, cx = 150, cy = 125, R = 92, t = g * Math.PI / 180, px = r1(cx + R * Math.cos(t)), py = r1(cy - R * Math.sin(t));
    var s = '<line class="ax" x1="' + (cx - R - 26) + '" y1="' + cy + '" x2="' + (cx + R + 26) + '" y2="' + cy + '"/><line class="ax" x1="' + cx + '" y1="' + (cy + R + 22) + '" x2="' + cx + '" y2="' + (cy - R - 22) + '"/>';
    s += '<circle class="ek" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>';
    s += '<line class="vd" x1="' + px + '" y1="' + py + '" x2="' + px + '" y2="' + cy + '"/><line class="vd" x1="' + px + '" y1="' + py + '" x2="' + cx + '" y2="' + py + '"/>';
    s += '<line class="st" x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '"/>';
    var Rb = 26, gross = g > 180 ? 1 : 0;
    s += '<path class="wb" d="M' + cx + ' ' + cy + 'L' + (cx + Rb) + ' ' + cy + 'A' + Rb + ' ' + Rb + ' 0 ' + gross + ' 0 ' + r1(cx + Rb * Math.cos(t)) + ' ' + r1(cy - Rb * Math.sin(t)) + 'Z"/>';
    var lx = r1(px + (Math.cos(t) >= 0 ? 12 : -12)), ly = r1(py + (Math.sin(t) >= 0 ? -8 : 20)), la = Math.cos(t) >= 0 ? 'start' : 'end', gn = ((g % 360) + 360) % 360;
    if (gn === 90) { lx = r1(px + 10); ly = r1(py + 18); } else if (gn === 0) { lx = r1(px - 6); ly = r1(py - 10); la = 'end'; }   // nicht auf der Achsenbeschriftung x bzw. y
    s += '<circle class="pk" data-p="P" cx="' + px + '" cy="' + py + '" r="4"/><text class="pn" x="' + lx + '" y="' + ly + '" text-anchor="' + la + '">P</text>';
    s += '<text x="' + (cx + R + 4) + '" y="' + (cy + 20) + '">1</text><text x="' + (cx - 7) + '" y="' + (cy - R + 18) + '" text-anchor="end">1</text>';
    s += '<text x="' + (cx + R + 26) + '" y="' + (cy - 6) + '" text-anchor="end"><tspan font-style="italic">x</tspan></text><text x="' + (cx + 8) + '" y="' + (cy - R - 14) + '"><tspan font-style="italic">y</tspan></text>';
    return '<svg class="fg" data-o="' + cx + ',' + cy + ',' + R + '" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="Einheitskreis mit dem Punkt P zum Winkel ' + g + '°">' + s + '</svg>';
  }
  GW.svgEinheitskreis = kreis;

  /* ===== o5 – Einheitskreis: Vorzeichen, zweiter Winkel, alle Winkel (M9 LB 7.2) =====
     p = { v: 'vz'|'zweit'|'alle', f, g (Grad) | w ('0','1/2','w2','w3','1' mit Vorzeichen s) } */
  function quad(g) { return g < 90 ? 1 : g < 180 ? 2 : g < 270 ? 3 : 4; }
  var MENGE_W = { id: 'a', art: 'menge', mehr: true, ohneAlle: true };
  var WERTE = { '0': [W(0), 0], '1/2': [W(Q(1, 2)), 30], 'w2': [Ws(2, Q(1, 2)), 45], 'w3': [Ws(3, Q(1, 2)), 60], '1': [W(1), 90] };
  function normW(x) { return ((x % 360) + 360) % 360; }
  function o5(p) {
    var f = p.f, koord = f === 'sin' ? 'y' : 'x';
    if (p.v === 'vz') {
      var val = f === 'sin' ? Math.sin(p.g * Math.PI / 180) : Math.cos(p.g * Math.PI / 180), soll = Math.abs(val) < 1e-9 ? 'null' : val > 0 ? 'pos' : 'neg';
      var opt = [{ w: 'pos', h: 'positiv' }, { w: 'neg', h: 'negativ' }, { w: 'null', h: 'gleich 0' }], felder = [GW.wahl('a', f + ' ' + p.g + '° ist', opt, { klein: true })];
      var lageT = p.g % 90 === 0 ? 'P liegt auf einer Achse: P(' + z(Math.round(Math.cos(p.g * Math.PI / 180))) + ' | ' + z(Math.round(Math.sin(p.g * Math.PI / 180))) + ')' : p.g + '° liegt im ' + quad(p.g) + '. Quadranten';
      return {
        frage: 'Ohne Taschenrechner, mit dem Einheitskreis: Welches Vorzeichen hat ' + f + ' ' + p.g + '°?', term: '', satz: true, felder: felder,
        tipp: 'Am Einheitskreis ist cos α die x-Koordinate und sin α die y-Koordinate des Punktes P zum Winkel α.',
        pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function () { return lageT + '. ' + f + ' ist die ' + koord + '-Koordinate von P – liegt P rechts/links bzw. oberhalb/unterhalb der Achse?'; }); },
        loesung: f + ' ' + p.g + '° ist ' + opt.filter(function (o) { return o.w === soll; })[0].h, weg: [lageT, f + ' α = ' + koord + '-Koordinate von P', f + ' ' + p.g + '° ' + (soll === 'pos' ? '> 0' : soll === 'neg' ? '< 0' : '= 0')],
        muster: { a: soll }, sig: 'o5|' + JSON.stringify(p), daten: p
      };
    }
    if (p.v === 'zweit') {
      var sollZ = f === 'sin' ? normW(180 - p.g) : normW(360 - p.g), falsch = f === 'sin' ? normW(360 - p.g) : normW(180 - p.g);
      var fallen = [[falsch, f === 'sin' ? 'Dieser Winkel hat denselben Kosinuswert. Gleicher Sinus heißt: gleiche y-Koordinate – an der y-Achse spiegeln: 180° − α.' : 'Dieser Winkel hat denselben Sinuswert. Gleicher Kosinus heißt: gleiche x-Koordinate – an der x-Achse spiegeln: 360° − α.'],
        [normW(p.g + 180), 'Bei α + 180° liegt P gegenüber – dort haben sin und cos das andere Vorzeichen.'], [p.g, 'Gesucht ist der <b>andere</b> Winkel mit demselben Wert.']];
      var tippZ = f === 'sin' ? 'Gleicher Sinus = gleiche y-Koordinate: Der zweite Punkt liegt spiegelbildlich zur y-Achse, also bei 180° − α (eventuell + 360°).' : 'Gleicher Kosinus = gleiche x-Koordinate: Der zweite Punkt liegt spiegelbildlich zur x-Achse, also bei 360° − α.';
      return {
        frage: 'Der Punkt P gehört zum Winkel ' + p.g + '°. Für welchen anderen Winkel β mit 0° ≤ β < 360° gilt ' + f + ' β = ' + f + ' ' + p.g + '°?', term: '', bild: kreis(p.g), satz: true,
        felder: [{ id: 'a', art: 'zahl', vor: 'β =', nach: '°' }], tipp: tippZ,
        pruefe: function (w) {
          var r = GW.pruefZahl(w.a, Q(sollZ)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val();
          if (u < 0) return { ok: false, tipp: 'Negativer Winkel (wie ihn der Taschenrechner oft liefert): 360° dazuzählen. Gesucht ist ein Winkel zwischen 0° und 360°.' };
          for (var i = 0; i < fallen.length; i++) if (Math.abs(u - fallen[i][0]) < 1e-9) return { ok: false, tipp: fallen[i][1] };
          return { ok: false, tipp: tippZ };
        },
        loesung: 'β = ' + sollZ + '°', weg: [f === 'sin' ? 'gleiche y-Koordinate → an der y-Achse spiegeln' : 'gleiche x-Koordinate → an der x-Achse spiegeln', 'β = ' + (f === 'sin' ? '180° − ' + p.g + '°' : '360° − ' + p.g + '°') + (f === 'sin' && p.g > 180 ? ' + 360°' : '') + ' = ' + sollZ + '°'],
        muster: { a: String(sollZ) }, sig: 'o5|' + JSON.stringify(p), daten: p
      };
    }
    // alle Winkel in [0°; 360°) mit f α = s · Wert
    var W0 = WERTE[p.w], bez = f === 'cos' && p.w !== '0' && p.w !== '1' ? 90 - W0[1] : W0[1], wv = p.s < 0 ? W0[0].neg() : W0[0], loes;
    if (p.w === '0') loes = f === 'sin' ? [0, 180] : [90, 270];
    else if (p.w === '1') loes = f === 'sin' ? [p.s > 0 ? 90 : 270] : [p.s > 0 ? 0 : 180];
    else if (f === 'sin') loes = p.s > 0 ? [bez, 180 - bez] : [180 + bez, 360 - bez];
    else loes = p.s > 0 ? [bez, 360 - bez] : [180 - bez, 180 + bez];
    var sollL = loes.map(function (x) { return W(x); }), wHtml = wH(wv);
    var fallenL = [];
    if (loes.length === 2) { fallenL.push([[W(loes[0])], 'Es gibt noch einen zweiten Winkel zwischen 0° und 360°.']); fallenL.push([[W(loes[1])], 'Es gibt noch einen zweiten Winkel zwischen 0° und 360°.']); }
    if (p.w !== '0') {
      var gg = f === 'sin' ? (p.s > 0 ? [180 + bez, 360 - bez] : [bez, 180 - bez]) : (p.s > 0 ? [180 - bez, 180 + bez] : [bez, 360 - bez]);
      if (p.w === '1') gg = f === 'sin' ? [p.s > 0 ? 270 : 90] : [p.s > 0 ? 180 : 0];
      fallenL.push([gg.map(function (x) { return W(x); }), 'Vorzeichen beachten: ' + f + ' ist ' + (p.s > 0 ? 'positiv' : 'negativ') + ', wo die ' + koord + '-Koordinate von P ' + (p.s > 0 ? 'positiv' : 'negativ') + ' ist.']);
      if (f === 'sin' && p.s < 0 && p.w !== '1') fallenL.push([[W(-bez), W(180 + bez)], 'Negative Winkel (Taschenrechner): 360° dazuzählen.']);
    }
    var tippL = 'Erst den Winkel im 1. Quadranten mit dem Betrag des Werts suchen, dann am Einheitskreis die Quadranten mit dem passenden Vorzeichen.';
    var wegL = p.w === '0' || p.w === '1' ? ['P liegt auf einer Achse: ' + f + ' α = ' + koord + '-Koordinate = ' + wHtml, 'α ∈ {' + loes.map(function (x) { return x + '°'; }).join('; ') + '}']
      : [f + ' ' + bez + '° = ' + wH(W0[0]), f + ' ' + (p.s > 0 ? 'positiv' : 'negativ') + ' im ' + (f === 'sin' ? (p.s > 0 ? '1. und 2.' : '3. und 4.') : (p.s > 0 ? '1. und 4.' : '2. und 3.')) + ' Quadranten', 'α = ' + loes.map(function (x) { return x + '°'; }).join(' oder α = ')];
    return {
      frage: 'Alle Winkel α mit 0° ≤ α < 360° angeben, für die gilt (ohne Taschenrechner):', term: f + ' α = ' + wHtml, felder: [MENGE_W], tipp: tippL,
      pruefe: function (w) { return GW.pruefMenge(String(w.a || '').replace(/°/g, ''), sollL, fallenL, tippL); },
      loesung: '<i>L</i> = { ' + loes.map(function (x) { return x + '°'; }).join('; ') + ' }', weg: wegL, muster: { a: loes.join('; ') }, sig: 'o5|' + JSON.stringify(p), daten: p,
      koll: fallenL.some(function (fl) { return GW.gleicheMenge(fl[0], sollL); })
    };
  }
  GW.typ({ id: 'o5', op: 'bestimmen', afb: 'I', k: ['K4', 'K5'], fehler: ['Vorzeichen im Quadranten falsch (sin = y-, cos = x-Koordinate verwechselt)', 'Nur einen von zwei Winkeln angegeben', 'Negativen Taschenrechner-Winkel nicht umgerechnet'],
    nr: 125, titel: 'Sinus und Kosinus am Einheitskreis', jg: 9, lb: '7.2', thema: 'Trigonometrie', make: o5,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['vz', 'zweit', 'alle', 'alle']), p = { v: v, f: r.pick(['sin', 'cos']) };
        if (v === 'vz') p.g = r.chance(0.12) ? r.pick([90, 180, 270]) : 5 * r.int(1, 71);
        else if (v === 'zweit') { p.g = 5 * r.int(1, 71); if (p.g % 90 === 0) continue; }
        else { p.w = r.pick(['1/2', '1/2', 'w2', 'w3', 'w3', '0', '1']); p.s = p.w === '0' ? 1 : r.pick([1, -1]); }
        var x = o5(p); if (!x.koll) return x;
      }
    } });

  /* ===== o6 – Welcher Satz passt? (M9 LB 7.2) =====
     p = { v: 'sws'|'sss'|'wsw'|'ssw'|'rk'|'rw', perm (Umbenennung der Ecken), … Werte } */
  var SAETZE = [{ w: 'kos', h: 'Kosinussatz' }, { w: 'sin', h: 'Sinussatz' }, { w: 'pyth', h: 'Satz des Pythagoras' }, { w: 'trig', h: 'sin, cos oder tan im rechtwinkligen Dreieck' }];
  function o6(p) {
    // Grund-Ecken X, Y, Z → Namen über perm; Seite gegenüber einer Ecke = Kleinbuchstabe
    var N = { X: p.perm[0], Y: p.perm[1], Z: p.perm[2] };
    function S(e) { return '<i>' + kl(N[e]) + '</i>'; } function Wn(e) { return GR[N[e]]; }
    var geg, ges, soll, warum, tipps = {};
    if (p.v === 'sws') { geg = [S('X') + ' = ' + cm(p.s1), S('Y') + ' = ' + cm(p.s2), Wn('Z') + ' = ' + p.w1 + '°']; ges = 'die Seite ' + S('Z'); soll = 'kos'; warum = 'Zwei Seiten und der eingeschlossene Winkel: Kosinussatz ' + S('Z') + '² = ' + S('X') + '² + ' + S('Y') + '² − 2' + S('X') + S('Y') + ' · cos ' + Wn('Z') + '.'; tipps.sin = 'Für den Sinussatz bräuchte man ein Paar aus Seite und gegenüberliegendem Winkel – das gibt es hier nicht.'; }
    else if (p.v === 'sss') { geg = [S('X') + ' = ' + cm(p.s1), S('Y') + ' = ' + cm(p.s2), S('Z') + ' = ' + cm(p.s3)]; ges = 'der Winkel ' + Wn('Z'); soll = 'kos'; warum = 'Drei Seiten: Kosinussatz nach cos ' + Wn('Z') + ' auflösen.'; tipps.sin = 'Für den Sinussatz bräuchte man schon einen Winkel.'; }
    else if (p.v === 'wsw') { geg = [Wn('X') + ' = ' + p.w1 + '°', Wn('Y') + ' = ' + p.w2 + '°', S('X') + ' = ' + cm(p.s1)]; ges = 'die Seite ' + S('Y'); soll = 'sin'; warum = 'Seite ' + S('X') + ' und der gegenüberliegende Winkel ' + Wn('X') + ' bilden ein Paar: Sinussatz ' + S('Y') + ' : sin ' + Wn('Y') + ' = ' + S('X') + ' : sin ' + Wn('X') + '.'; tipps.kos = 'Für den Kosinussatz bräuchte man zwei Seiten.'; }
    else if (p.v === 'ssw') { geg = [S('X') + ' = ' + cm(p.s1), S('Y') + ' = ' + cm(p.s2), Wn('X') + ' = ' + p.w1 + '°']; ges = 'der Winkel ' + Wn('Y'); soll = 'sin'; warum = 'Seite ' + S('X') + ' und der gegenüberliegende Winkel ' + Wn('X') + ' bilden ein Paar: Sinussatz sin ' + Wn('Y') + ' : ' + S('Y') + ' = sin ' + Wn('X') + ' : ' + S('X') + '.'; tipps.kos = 'Mit dem Kosinussatz käme man hier nur über eine quadratische Gleichung weiter – der gegebene Winkel liegt einer gegebenen Seite gegenüber.'; }
    else if (p.v === 'rk') { geg = [Wn('Z') + ' = 90°', S('X') + ' = ' + cm(p.s1), S('Y') + ' = ' + cm(p.s2)]; ges = 'die Seite ' + S('Z'); soll = 'pyth'; warum = 'Rechtwinklig mit zwei Katheten: ' + S('Z') + '² = ' + S('X') + '² + ' + S('Y') + '².'; tipps.kos = 'Das geht auch – mit ' + Wn('Z') + ' = 90° wird der Kosinussatz aber genau zum Satz des Pythagoras (cos 90° = 0). Direkter ist Pythagoras.'; tipps.trig = 'Ohne gegebenen spitzen Winkel helfen sin, cos und tan nicht direkt.'; }
    else { geg = [Wn('Z') + ' = 90°', S('Z') + ' = ' + cm(p.s1), Wn('X') + ' = ' + p.w1 + '°']; ges = 'die Seite ' + S('X'); soll = 'trig'; warum = 'Rechtwinklig, Hypotenuse und spitzer Winkel gegeben: sin ' + Wn('X') + ' = ' + S('X') + ' : ' + S('Z') + '.'; tipps.sin = 'Das geht auch (sin 90° = 1), ist aber nur ein Umweg: Im rechtwinkligen Dreieck direkt sin ' + Wn('X') + ' = Gegenkathete : Hypotenuse.'; tipps.pyth = 'Für Pythagoras bräuchte man zwei Seiten.'; }
    var felder = [GW.wahl('a', 'Am direktesten hilft', SAETZE)];
    var std = 'Gegeben sind ' + geg.length + ' Stücke. Sinussatz: ein Paar aus Seite und gegenüberliegendem Winkel ist bekannt. Kosinussatz: zwei Seiten und der eingeschlossene Winkel oder drei Seiten. Rechtwinklig: Pythagoras bzw. sin, cos, tan.';
    return {
      frage: 'Im Dreieck ABC ist gegeben: ' + geg.join(', ') + '. Gesucht ist ' + ges + '. Womit kommt man am direktesten zum Ziel?', term: '', satz: true, felder: felder, tipp: std,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function (f, w) { return tipps[w.a] || std; }); },
      loesung: SAETZE.filter(function (s) { return s.w === soll; })[0].h, weg: [warum], muster: { a: soll }, sig: 'o6|' + JSON.stringify(p),
      daten: { v: p.v, geg: geg.map(function (g) { return g.replace(/<[^>]+>/g, ''); }), ges: ges.replace(/<[^>]+>/g, '') }
    };
  }
  GW.typ({ id: 'o6', op: 'auswählen und begründen', afb: 'II', k: ['K2', 'K1'], fehler: ['Sinussatz ohne bekanntes Paar aus Seite und Gegenwinkel angesetzt', 'Bei rechtwinkligen Dreiecken den Umweg über Sinus- oder Kosinussatz genommen', 'Kosinussatz nicht als Verallgemeinerung des Satzes des Pythagoras erkannt'],
    nr: 126, titel: 'Welcher Satz passt?', jg: 9, lb: '7.2', thema: 'Trigonometrie', make: o6,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['sws', 'sss', 'wsw', 'ssw', 'rk', 'rw']), p = { v: v, perm: r.shuffle(['A', 'B', 'C']) };
        if (v === 'sws') { p.s1 = r.int(3, 12); p.s2 = r.int(3, 12); p.w1 = 5 * r.int(5, 25); if (p.w1 === 90) continue; }
        else if (v === 'sss') { p.s1 = r.int(3, 12); p.s2 = r.int(3, 12); p.s3 = r.int(3, 12); var a = [p.s1, p.s2, p.s3].sort(function (x, y) { return x - y; }); if (a[0] + a[1] <= a[2] || a[0] * a[0] + a[1] * a[1] === a[2] * a[2]) continue; }
        else if (v === 'wsw') { p.w1 = 5 * r.int(6, 20); p.w2 = 5 * r.int(6, 20); if (p.w1 + p.w2 > 160 || p.w1 === 90 || p.w2 === 90 || p.w1 + p.w2 === 90) continue; p.s1 = r.int(4, 12); }
        else if (v === 'ssw') { p.s1 = r.int(5, 12); p.s2 = r.int(3, p.s1 - 1); p.w1 = 5 * r.int(8, 24); if (p.w1 === 90) continue; }   // Winkel liegt der größeren Seite gegenüber: eindeutig
        else if (v === 'rk') { p.s1 = r.int(3, 12); p.s2 = r.int(3, 12); }
        else { p.s1 = r.int(5, 15); p.w1 = 5 * r.int(4, 14); }
        return o6(p);
      }
    } });

  /* ===== ou – Umkehraufgabe: Dreieck zu gegebenem sin/cos/tan angeben (M9 LB 7.1) =====
     p = { f, t (Tripel-Index), sw } – Dreieck ABC mit γ = 90°, gesucht passende Seiten a, b, c */
  function ou(p) {
    var t = TRIPEL[p.t], A0 = p.sw ? t[1] : t[0], B0 = p.sw ? t[0] : t[1], C0 = t[2];
    var q = { sin: Q(A0, C0), cos: Q(B0, C0), tan: Q(A0, B0) }[p.f], ids = ['a', 'b', 'c'];
    var felder = ids.map(function (id) { return { id: id, art: 'zahl', vor: id + ' =', nach: 'cm' }; });
    var tipp = p.f + ' α = ' + FN_TXT[p.f] + ' – und die drei Seiten müssen den Satz des Pythagoras erfüllen: a² + b² = c².';
    return {
      frage: 'Seitenlängen eines rechtwinkligen Dreiecks ABC mit γ = 90° angeben, für das <b>' + p.f + ' α = ' + wert(q) + '</b> gilt (α bei A, a gegenüber von A).', term: '', satz: true, felder: felder, tipp: tipp,
      pruefe: function (w) {
        var e = {}, leer = 0, bad = null;
        ids.forEach(function (id) { var r = GW.pruefZahl(w[id], Q(0)); if (r.ungueltig) { if (r.leer) leer++; else bad = bad || r; } else e[id] = r.z.q; });
        if (bad) return bad;
        if (leer === 3) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (leer) return { ungueltig: true, tipp: 'Bitte alle drei Seiten angeben.' };
        if (ids.some(function (id) { return e[id].n <= 0; })) return { ok: false, tipp: 'Seitenlängen sind positiv.' };
        var V = { sin: e.a.div(e.c), cos: e.b.div(e.c), tan: e.a.div(e.b) }, py = e.a.mul(e.a).add(e.b.mul(e.b)).eq(e.c.mul(e.c));
        if (!V[p.f].eq(q)) {
          var anders = ['sin', 'cos', 'tan'].filter(function (g) { return g !== p.f && V[g].eq(q); })[0];
          return { ok: false, tipp: anders ? 'Mit diesen Seiten ist ' + anders + ' α = ' + wert(q) + ', nicht ' + p.f + ' α. ' + p.f + ' α = ' + FN_TXT[p.f] + '.' : 'Probe: ' + p.f + ' α = ' + FN_TXT[p.f] + ' = ' + wert(V[p.f]) + ', nicht ' + wert(q) + '.' };
        }
        if (!py) return { ok: false, tipp: 'Das Verhältnis stimmt, aber das Dreieck ist nicht rechtwinklig: ' + z(e.a) + '² + ' + z(e.b) + '² ≠ ' + z(e.c) + '². Die dritte Seite mit dem Satz des Pythagoras bestimmen.' };
        return { ok: true };
      },
      loesung: 'z. B. a = ' + cm(A0) + ', b = ' + cm(B0) + ', c = ' + cm(C0), weg: [p.f + ' α = ' + FN_TXT[p.f] + ' = ' + wert(q) + ' = ' + GW.frac(String(q.n), String(q.d)),
        'z. B. ' + (p.f === 'sin' ? 'a = ' + A0 + ', c = ' + C0 : p.f === 'cos' ? 'b = ' + B0 + ', c = ' + C0 : 'a = ' + A0 + ', b = ' + B0) + ' (jedes Vielfache passt auch)',
        p.f === 'sin' ? 'b² = ' + C0 + '² − ' + A0 + '² = ' + B0 * B0 + ' ⇒ b = ' + B0 : p.f === 'cos' ? 'a² = ' + C0 + '² − ' + B0 + '² = ' + A0 * A0 + ' ⇒ a = ' + A0 : 'c² = ' + A0 + '² + ' + B0 + '² = ' + C0 * C0 + ' ⇒ c = ' + C0],
      muster: { a: String(A0), b: String(B0), c: String(C0) }, stoer: p.f === 'tan' ? { a: String(A0), b: String(B0), c: String(A0 + B0) } : p.f === 'sin' ? { a: String(A0), b: String(A0), c: String(C0) } : { a: String(B0), b: String(B0), c: String(C0) },
      sig: 'ou|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ou', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Seiten zum Verhältnis gewählt, aber die dritte Seite ohne Pythagoras geraten', 'Gegenkathete und Ankathete vertauscht'],
    nr: 127, titel: 'Umkehraufgabe: Dreieck zu sin, cos, tan', jg: 9, lb: '7.1', thema: 'Trigonometrie', make: ou,
    gen: function (r) { return ou({ f: r.pick(['sin', 'cos', 'tan']), t: r.pick([0, 0, 1, 2]), sw: r.chance(0.5) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
