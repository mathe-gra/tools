/* Grundwissen-Trainer – Jgst. 10 LB 5: Fortführung der Raumgeometrie (Paket 15, 12/2026); Jgst. 8 LB 7 Kreis und Zylinder (Paket 15a: j1–j4)
   m1 Fachbegriffe am Schrägbild, mz Zuordnen Netz ↔ Körper, m2 Volumen Pyramide und Kegel, m3 Oberfläche Kegel,
   m4 Kugel, m5 Längen im Körper, m6 Kegelnetz (Mittelpunktswinkel), m7 Zusammengesetzte Körper, mf Fehler finden,
   me Entscheiden + Begründen, mu Umkehraufgabe. Ohne Taschenrechner: Maße so gewählt, dass Ergebnisse exakt bleiben
   (Vielfache von π, Pythagoras-Tripel); Eingabe mit π wie in Paket 14.
   Skizzen maßstäblich (Schrägbild: Tiefe unter 45° auf die Hälfte verkürzt, Kreise als Ellipsen);
   Maße als <text data-s="…">, Eckpunkte als data-p am <svg> (der Prüfer misst zurück).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', W = GW.W, Ws = GW.Wsqrt, Wp = GW.Wpi, wH = GW.wH, wT = GW.wText, rad = GW.wurzel, z = GW.zahl;
  var DRITTEL = '⅓', T = 0.5 * Math.SQRT1_2;
  function r1(x) { return Math.round(x * 10) / 10; }
  function cm(x) { return z(x) + '\u00a0cm'; }
  function piH(q) { return wH(Wp(GW.istQ(q) ? q : Q(q))); }
  function fr(a, b) { return GW.frac(a, b); }
  var VIER3 = fr(4, 3);
  function sq(n) { var w = Math.round(Math.sqrt(n)); return w * w === n; }

  /* ---------- Zeichnen: Grundformen in Weltkoordinaten (x nach rechts, y nach oben), danach eingepasst ---------- */
  function pr(x, y, h) { return [x + y * T, h + y * T]; }   // Schrägbild (Kavalierprojektion)
  function mitte(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  /* prims: { t: 'poly'|'line'|'ell'|'kreis'|'d'|'text'|'dot'|'bogen', … }, o = { bw, bh, W, H, cls, aria, pkt: { Name: Weltpunkt }, attr } */
  function svg(prims, o) {
    var xs = [], ys = [];
    function add(p) { xs.push(p[0]); ys.push(p[1]); }
    prims.forEach(function (p) {
      (p.pts || []).forEach(add);
      if (p.t === 'line') { add(p.a); add(p.b); }
      if (p.t === 'd') p.seg.forEach(function (sg) { if (sg[0] === 'M' || sg[0] === 'L') add(sg[1]); else if (sg[0] === 'A') add(sg[5]); });
      if (p.t === 'ell') { add([p.c[0] - p.rx, p.c[1] - p.ry]); add([p.c[0] + p.rx, p.c[1] + p.ry]); }
      if (p.t === 'kreis') { add([p.c[0] - p.r, p.c[1] - p.r]); add([p.c[0] + p.r, p.c[1] + p.r]); }
      if (p.t === 'sek') add(p.c);
      if (p.t === 'sek') for (var i = 0; i <= 24; i++) { var w = (p.a1 + (p.a2 - p.a1) * i / 24) * Math.PI / 180; add([p.c[0] + p.r * Math.cos(w), p.c[1] + p.r * Math.sin(w)]); }
    });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var bw = o.bw || 390, bh = o.bh || 236, k = Math.min((o.W || 250) / (maxx - minx || 1), (o.H || 176) / (maxy - miny || 1));
    var ML = (bw - (maxx - minx) * k) / 2 + (o.dx || 0), MT = (bh - (maxy - miny) * k) / 2 + (o.dy || 0);
    function X(p) { return r1(ML + (p[0] - minx) * k); } function Y(p) { return r1(MT + (maxy - p[1]) * k); }
    function P(p) { return X(p) + ',' + Y(p); }
    function att(p) { return (p.cls ? ' class="' + p.cls + '"' : '') + (p.att || ''); }
    var g = '';
    prims.forEach(function (p) {
      if (p.t === 'poly') g += '<polygon' + att(p) + ' points="' + p.pts.map(P).join(' ') + '"/>';
      else if (p.t === 'line') g += '<line' + att(p) + ' x1="' + X(p.a) + '" y1="' + Y(p.a) + '" x2="' + X(p.b) + '" y2="' + Y(p.b) + '"/>';
      else if (p.t === 'ell') {
        var rx = r1(p.rx * k), ry = r1(p.ry * k), cx = X(p.c), cy = Y(p.c);
        if (!p.teil) g += '<ellipse' + att(p) + ' cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>';
        else g += '<path' + att(p) + ' d="M' + r1(cx - rx) + ' ' + cy + 'A' + rx + ' ' + ry + ' 0 0 ' + (p.teil === 'hinten' ? 1 : 0) + ' ' + r1(cx + rx) + ' ' + cy + '"/>';
      } else if (p.t === 'kreis') g += '<circle' + att(p) + ' cx="' + X(p.c) + '" cy="' + Y(p.c) + '" r="' + r1(p.r * k) + '"/>';
      else if (p.t === 'd') g += '<path' + att(p) + ' d="' + p.seg.map(function (s) {
        if (s[0] === 'M' || s[0] === 'L') return s[0] + X(s[1]) + ' ' + Y(s[1]);
        if (s[0] === 'A') return 'A' + r1(s[1] * k) + ' ' + r1(s[2] * k) + ' 0 ' + s[3] + ' ' + s[4] + ' ' + X(s[5]) + ' ' + Y(s[5]);
        return 'Z';
      }).join('') + '"/>';
      else if (p.t === 'sek') {   // Kreissektor (Winkel gegen den Uhrzeigersinn, Welt)
        var w1 = p.a1 * Math.PI / 180, w2 = p.a2 * Math.PI / 180, R = p.r;
        var A1 = [p.c[0] + R * Math.cos(w1), p.c[1] + R * Math.sin(w1)], A2 = [p.c[0] + R * Math.cos(w2), p.c[1] + R * Math.sin(w2)];
        g += '<path' + att(p) + ' d="M' + P(p.c).replace(',', ' ') + 'L' + P(A1).replace(',', ' ') + 'A' + r1(R * k) + ' ' + r1(R * k) + ' 0 ' + (p.a2 - p.a1 > 180 ? 1 : 0) + ' 0 ' + P(A2).replace(',', ' ') + 'Z"/>';
      } else if (p.t === 'dot') g += '<circle' + att(p) + ' cx="' + X(p.c) + '" cy="' + Y(p.c) + '" r="' + (p.r || 3) + '"/>';
      else if (p.t === 'bogen') {   // Winkelbogen um p.c mit Radius p.r (px) zwischen den Richtungen zu p.p1 und p.p2
        var cx2 = X(p.c), cy2 = Y(p.c);
        function dir(q) { var dx = X(q) - cx2, dy = Y(q) - cy2, l = Math.sqrt(dx * dx + dy * dy); return [dx / l, dy / l]; }
        var u = dir(p.p1), v = dir(p.p2), sw = (u[0] * v[1] - u[1] * v[0]) > 0 ? 1 : 0;
        if (p.gross) sw = 1 - sw;
        g += '<path' + att(p) + ' d="M' + r1(cx2 + u[0] * p.r) + ' ' + r1(cy2 + u[1] * p.r) + 'A' + p.r + ' ' + p.r + ' 0 ' + (p.gross ? 1 : 0) + ' ' + sw + ' ' + r1(cx2 + v[0] * p.r) + ' ' + r1(cy2 + v[1] * p.r) + '"/>';
      } else if (p.t === 'text') {
        var an = p.an === 'e' ? ' text-anchor="end"' : p.an === 'm' ? ' text-anchor="middle"' : '';
        g += '<text' + (p.cls ? ' class="' + p.cls + '"' : '') + (p.s ? ' data-s="' + p.s + '"' : '') + ' x="' + r1(X(p.p) + (p.dx || 0)) + '" y="' + r1(Y(p.p) + (p.dy || 0)) + '"' + an + '>' + p.txt + '</text>';
      }
    });
    var pk = o.pkt ? ' data-p="' + Object.keys(o.pkt).map(function (n) { return n + ':' + P(o.pkt[n]); }).join(';') + '"' : '';
    return '<svg class="fg' + (o.cls ? ' ' + o.cls : '') + '"' + (o.k ? ' data-k="' + o.k + '"' : '') + pk + (o.attr || '') + ' viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="' + o.aria + '">' + g + '</svg>';
  }
  function lab(txt, s, p, dx, dy, an, x) { return { t: 'text', txt: txt, s: s, p: p, dx: dx, dy: dy, an: an, cls: (x && x.cls) || (/[?x]$/.test(txt) && !/cm$/.test(txt) ? 'lh' : '') }; }
  var MK = ' data-mk="1"';

  /* ---------- Pyramide mit rechteckiger Grundfläche a × b, Höhe h ----------
     o = { lab: { a, b, h, hs, s }, mark: 'G'|'M'|'h'|'hs'|'s'|'a'|'S', linien: { h, hs } (gestrichelt zeigen) } */
  function pyrBild(a, b, h, o) {
    o = o || {}; var L = o.lab || {}, li = o.linien || {};
    var A = pr(0, 0, 0), B = pr(a, 0, 0), C = pr(a, b, 0), D = pr(0, b, 0), Mi = pr(a / 2, b / 2, 0), S = pr(a / 2, b / 2, h), Hab = pr(a / 2, 0, 0), Hbc = pr(a, b / 2, 0);
    var p = [];
    p.push({ t: 'poly', cls: 'fl', pts: [A, B, S] }, { t: 'poly', cls: 'fl f2', pts: [B, C, S] });
    p.push({ t: 'd', cls: 'vd', seg: [['M', A], ['L', D], ['L', C], ['M', D], ['L', S]] });
    if (li.h || L.h || o.mark === 'h') p.push({ t: 'line', cls: 'vd', a: S, b: Mi });
    if (li.hs || L.hs || o.mark === 'hs') p.push({ t: 'line', cls: 'vd', a: S, b: Hab });
    if (o.mark) {
      var mk = { G: { t: 'poly', pts: [A, B, C, D] }, M: { t: 'poly', pts: [A, B, S] }, h: { t: 'line', a: S, b: Mi }, hs: { t: 'line', a: S, b: Hab }, s: { t: 'line', a: S, b: C }, a: { t: 'line', a: A, b: B }, S: { t: 'dot', c: S, r: 6 } }[o.mark];
      mk.cls = mk.t === 'poly' ? 'wb' : mk.t === 'dot' ? 'rp' : 'pa'; mk.att = MK; p.push(mk);
    }
    if (L.a) p.push(lab(L.a, 'a', Hab, 0, 24, 'm'));
    if (L.b) p.push(lab(L.b, 'b', Hbc, 10, 16, ''));
    if (L.h) p.push(lab(L.h, 'h', [Mi[0], Mi[1] + h * 0.3], 7, 6, ''));
    if (L.hs) p.push(lab(L.hs, 'hs', mitte(S, Hab), -9, 6, 'e'));
    if (L.s) p.push(lab(L.s, 's', mitte(S, C), 10, 0, ''));
    return svg(p, { k: 'pyr', pkt: { A: A, B: B, C: C, D: D, M: Mi, S: S, H: Hab }, aria: o.aria || 'Schrägbild einer Pyramide', attr: ' data-o="k"' });
  }
  /* ---------- Kegel (r, h); o = { lab: { r, h, s, d, phi }, mark: 'G'|'M'|'h'|'s'|'r'|'d'|'S', winkel } ---------- */
  function kegelPrims(r, h, o, y0, unten) {   // unten: Spitze nach unten (Eiswaffel)
    o = o || {}; var L = o.lab || {}, ry = Math.min(0.35 * r, 0.25 * h), y = y0 || 0, Mi = [0, y], S = [0, y + (unten ? -h : h)], R = [r, y], Li = [-r, y], p = [];
    // Berührpunkte der Mantellinien am Grundkreis (Ellipse): sin t = ry / h
    var st0 = Math.min(ry / h, 0.98), ct0 = Math.sqrt(1 - st0 * st0), TR = [r * ct0, y + (unten ? -1 : 1) * ry * st0], TL = [-r * ct0, TR[1]];
    var mantel = [['M', TL], ['L', S], ['L', TR], ['A', r, ry, unten ? 0 : 1, 1, TL], ['Z']];
    var box = [[-r, y], [r, y], [0, y - ry], [0, y + ry]];
    if (unten) p.push({ t: 'd', cls: 'fl', pts: box, seg: mantel });
    else {
      p.push({ t: 'd', cls: 'fl', pts: box, seg: mantel });
      p.push({ t: 'd', cls: 'vd', seg: [['M', TL], ['A', r, ry, 0, 1, TR]] });
    }
    if (L.h || o.mark === 'h' || o.hLinie) p.push({ t: 'line', cls: 'vd', a: S, b: Mi });
    if (L.r || o.mark === 'r') p.push({ t: 'line', cls: 'st', a: Mi, b: R });
    if (L.d || o.mark === 'd') p.push({ t: 'line', cls: 'st', a: Li, b: R });
    if (L.r || L.d || L.h) p.push({ t: 'dot', cls: 'pk', c: Mi, r: 2.5 });
    if (o.mark) {
      var mk = { G: { t: 'ell', c: Mi, rx: r, ry: ry }, M: { t: 'd', seg: mantel }, h: { t: 'line', a: S, b: Mi }, s: { t: 'line', a: S, b: R }, r: { t: 'line', a: Mi, b: R }, d: { t: 'line', a: Li, b: R }, S: { t: 'dot', c: S, r: 6 } }[o.mark];
      mk.cls = mk.t === 'line' ? 'pa' : mk.t === 'dot' ? 'rp' : 'wb'; mk.att = MK; p.push(mk);
    }
    if (o.winkel) p.push({ t: 'bogen', cls: 'ra', c: S, r: 22, p1: Li, p2: R });
    if (L.h && unten) {   // Eiswaffel: Höhe als Maßlinie links außen
      var xm = -1.35 * r, t0 = [xm, y], t1 = [xm, y - h];
      p.push({ t: 'line', cls: 'ax', a: t0, b: t1 }, { t: 'line', cls: 'ax', a: [xm - 0.15 * r, y], b: [xm + 0.15 * r, y] }, { t: 'line', cls: 'ax', a: [xm - 0.15 * r, y - h], b: [xm + 0.15 * r, y - h] }, lab(L.h, 'h', [xm, y - h / 2], -8, 6, 'e'));
    } else if (L.h) p.push(lab(L.h, 'h', [0, y + h * (h < 0.8 * r ? 0.45 : 0.42)], 8, 6, ''));
    if (L.r) p.push(lab(L.r, 'r', [r / 2, y - ry], 0, 24, 'm'));
    if (L.d) p.push(lab('d = ' + L.d, 'd', [0, y - ry], 0, 24, 'm'));
    if (L.s) p.push(lab(L.s, 's', [S[0] + 0.3 * (R[0] - S[0]), S[1] + 0.3 * (R[1] - S[1])], 10, unten ? 12 : 4, ''));
    if (L.phi) p.push(lab(L.phi, 'phi', S, -16, 4, 'e'));
    return { p: p, pkt: { S: S, M: Mi, R: R, L: Li } };
  }
  function kegelBild(r, h, o) { var k = kegelPrims(r, h, o); return svg(k.p, { k: 'kegel', pkt: k.pkt, W: 290, aria: (o && o.aria) || 'Schrägbild eines Kegels', attr: ' data-o="k"' }); }
  /* ---------- Zylinder (r, h) ab Höhe y0; deckel: Deckfläche zeichnen ---------- */
  function zylPrims(r, h, o, y0) {
    o = o || {}; var L = o.lab || {}, ry = 0.35 * r, y = y0 || 0, M0 = [0, y], M1 = [0, y + h], L0 = [-r, y], R0 = [r, y], L1 = [-r, y + h], R1 = [r, y + h], p = [];
    p.push({ t: 'd', cls: 'fl', seg: [['M', L0], ['L', L1], ['L', R1], ['L', R0], ['A', r, ry, 0, 1, L0], ['Z']] });
    p.push({ t: 'ell', cls: 'vd', c: M0, rx: r, ry: ry, teil: 'hinten' });
    if (o.deckel !== false) p.push({ t: 'ell', cls: 'fl f3', c: M1, rx: r, ry: ry });
    if (L.h) p.push(lab(L.h, o.hKey || 'h', mitte(R0, R1), 10, 6, ''));
    if (L.r) { p.push({ t: 'line', cls: 'st', a: M1, b: R1 }, { t: 'dot', cls: 'pk', c: M1, r: 2.5 }); p.push(lab(L.r, 'r', mitte(M1, R1), 0, -8, 'm')); }
    return { p: p, pkt: { M0: M0, M1: M1, R0: R0, R1: R1 } };
  }
  /* ---------- Kugel bzw. Halbkugel (r), Mittelpunkt auf Höhe y0 ---------- */
  function kugelPrims(r, o, y0, halb) {
    o = o || {}; var L = o.lab || {}, ry = 0.35 * r, y = y0 || 0, Mi = [0, y], R = [r, y], Li = [-r, y], p = [];
    if (halb) p.push({ t: 'd', cls: 'fl', pts: [[0, y + r]], seg: [['M', Li], ['A', r, r, 0, 1, R], ['A', r, ry, 0, 1, Li], ['Z']] });
    else p.push({ t: 'kreis', cls: 'fl', c: Mi, r: r });
    p.push({ t: 'ell', cls: 'vd', c: Mi, rx: r, ry: ry, teil: 'hinten' }, { t: 'ell', cls: 'st', c: Mi, rx: r, ry: ry, teil: 'vorn' });
    if (L.r) { p.push({ t: 'line', cls: 'st', a: Mi, b: R }, { t: 'dot', cls: 'pk', c: Mi, r: 2.5 }); p.push(lab(L.r, 'r', mitte(Mi, R), 0, -8, 'm')); }
    if (L.d) { p.push({ t: 'line', cls: 'st', a: Li, b: R }, { t: 'dot', cls: 'pk', c: Mi, r: 2.5 }); p.push(lab('d = ' + L.d, 'd', Mi, 0, -8, 'm')); }
    return { p: p, pkt: { M: Mi, R: R } };
  }
  function kugelBild(r, o) { var k = kugelPrims(r, o); return svg(k.p, { k: 'kugel', pkt: k.pkt, aria: 'Kugel' + (o && o.lab && o.lab.r ? ' mit Radius ' + o.lab.r : o && o.lab && o.lab.d ? ' mit Durchmesser ' + o.lab.d : ''), attr: ' data-o="k"', W: 190, H: 176 }); }
  GW.svgPyramide = pyrBild; GW.svgKegel = kegelBild; GW.svgKugel = kugelBild;
  GW.svgRaum = { svg: svg, pr: pr, kegel: kegelPrims, zyl: zylPrims, kugel: kugelPrims, lab: lab };

  /* ---------- Netze (für mz) ---------- */
  var NETZ_NAME = { pyr4: 'quadratische Pyramide', pyr3: 'dreiseitige Pyramide', kegel: 'Kegel', prisma3: 'Dreiecksprisma', zyl: 'Zylinder', quader: 'Quader' };
  function netz(k) {
    var p = [], c = 'fl';
    function rect(x, y, w, h, cl) { p.push({ t: 'poly', cls: cl || c, pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]] }); }
    if (k === 'pyr4') {
      var a = 2, t = 1.7; rect(0, 0, a, a);
      p.push({ t: 'poly', cls: 'fl f2', pts: [[0, a], [a, a], [a / 2, a + t]] }, { t: 'poly', cls: 'fl f2', pts: [[0, 0], [a, 0], [a / 2, -t]] },
        { t: 'poly', cls: 'fl f2', pts: [[0, 0], [0, a], [-t, a / 2]] }, { t: 'poly', cls: 'fl f2', pts: [[a, 0], [a, a], [a + t, a / 2]] });
    } else if (k === 'pyr3') {
      var s = 2, hh = s * Math.sqrt(3) / 2, P0 = [0, 0], P1 = [2 * s, 0], P2 = [s, 2 * hh], m01 = [s, 0], m12 = [1.5 * s, hh], m02 = [0.5 * s, hh];
      p.push({ t: 'poly', cls: 'fl', pts: [m01, m12, m02] }, { t: 'poly', cls: 'fl f2', pts: [P0, m01, m02] }, { t: 'poly', cls: 'fl f2', pts: [m01, P1, m12] }, { t: 'poly', cls: 'fl f2', pts: [m02, m12, P2] });
    } else if (k === 'kegel') {
      var R = 3, rr = 1, w = 120; p.push({ t: 'sek', cls: 'fl', att: ' data-n="sek"', c: [0, 0], r: R, a1: 270 - w / 2, a2: 270 + w / 2 }); p.push({ t: 'kreis', cls: 'fl f2', c: [0, -R - rr], r: rr });
    } else if (k === 'prisma3') {
      var b = 1.4, hp = 2.4, ht = b * Math.sqrt(3) / 2;
      rect(0, 0, b, hp, 'fl f2'); rect(b, 0, b, hp); rect(2 * b, 0, b, hp, 'fl f2');
      p.push({ t: 'poly', cls: 'fl f3', pts: [[b, hp], [2 * b, hp], [1.5 * b, hp + ht]] }, { t: 'poly', cls: 'fl f3', pts: [[b, 0], [2 * b, 0], [1.5 * b, -ht]] });
    } else if (k === 'zyl') {
      var rz = 0.65, hz = 1.8, u = 2 * Math.PI * rz; rect(0, 0, u, hz); p.push({ t: 'kreis', cls: 'fl f2', c: [u / 2, hz + rz], r: rz }, { t: 'kreis', cls: 'fl f2', c: [u / 2, -rz], r: rz });
    } else {   // Quader
      var l = 1.6, br = 0.9, hq = 1.2;
      rect(0, 0, br, hq, 'fl f2'); rect(br, 0, l, hq); rect(br + l, 0, br, hq, 'fl f2'); rect(2 * br + l, 0, l, hq); rect(br, hq, l, br, 'fl f3'); rect(br, -br, l, br, 'fl f3');
    }
    return svg(p, { cls: 'netz', bw: 240, bh: 180, W: 200, H: 150, aria: 'Netz eines Körpers' });
  }
  GW.svgNetz = netz;

  /* gemeinsame Prüfung: Ergebnis mit π (bzw. ohne), typische Fehler als Fallen */
  function pruefPi(w, soll, fallen, tipp) {
    var r = GW.pruefWurzel(w, soll, {});
    if (r.ungueltig || r.ok) return r;
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && r.w.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    if (soll.pi && !r.w.pi && Math.abs(r.w.val() - soll.val()) <= 0.01 * Math.abs(soll.val()) + 0.01) return { ok: false, tipp: 'Fast – das Ergebnis bitte exakt als Vielfaches von π angeben (π nicht ausrechnen).' };
    if (soll.pi && !r.w.pi) return { ok: false, tipp: 'Bei Kreis, Kegel, Zylinder und Kugel kommt π vor – das Ergebnis exakt mit π angeben (Taste π).' };
    if (!soll.pi && r.w.pi) return { ok: false, tipp: 'Hier kommt kein π vor.' };
    return { ok: false, tipp: tipp };
  }
  function koll(soll, fallen) { return fallen.some(function (f) { return f[0] && f[0].eq(soll); }); }
  /* Länge: exakt mit Wurzel oder auf zwei Nachkommastellen (Regel Luca 18.12.2026) */
  function pruefL(w, soll, fallen, tipp) {
    var r = GW.pruefWurzel(w, soll, { dez: 2 });
    if (r.ungueltig || r.ok) return r;
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && r.w.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    if (r.dez === 0 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.5) return { ok: false, tipp: 'Fast – das Ergebnis ist keine ganze Zahl. Exakt mit Wurzel angeben oder auf zwei Nachkommastellen runden.' };
    if (r.dez === 1 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.1) return { ok: false, tipp: 'Fast – auf zwei Nachkommastellen runden (oder exakt mit Wurzel angeben).' };
    if (r.dez >= 2 && !soll.istQ() && Math.abs(r.w.val() - soll.val()) < 0.02) return { ok: false, tipp: 'Fast – die letzte Stelle ist nicht richtig gerundet. Ab 5 wird aufgerundet.' };
    return { ok: false, tipp: tipp };
  }
  function ungef(w, u) { return w.istQ() ? '' : ' ≈ ' + z(Math.round(w.val() * 100) / 100) + (u ? ' ' + u : ''); }
  function piFeld(id, vor, nach) { return { id: id, art: 'wurzel', pi: true, vor: vor, nach: nach }; }

  /* ===== m1 – Fachbegriffe am Schrägbild (M10 LB 5) =====
     p = { k: 'pyr'|'kegel', e: markiertes Element, a, b, h | r, h, opt: [Elemente in Anzeigereihenfolge] } */
  var NAME = { pyr: { G: 'Grundfläche', M: 'Seitenfläche', h: 'Höhe', hs: 'Seitenhöhe (Höhe einer Seitenfläche)', s: 'Seitenkante', a: 'Grundkante', S: 'Spitze' },
    kegel: { G: 'Grundfläche', M: 'Mantelfläche', h: 'Höhe', s: 'Mantellinie', r: 'Radius', d: 'Durchmesser', S: 'Spitze' } };
  var DEF = { pyr: { G: 'die Fläche, auf der die Pyramide steht', M: 'eines der Dreiecke, die zur Spitze laufen', h: 'die Strecke von der Spitze senkrecht auf die Grundfläche (zu ihrem Mittelpunkt)', hs: 'die Höhe in einer Seitenfläche: von der Spitze zur Mitte einer Grundkante', s: 'die Kante von einer Ecke der Grundfläche zur Spitze', a: 'eine Kante der Grundfläche', S: 'der Punkt, in dem alle Seitenkanten zusammenlaufen' },
    kegel: { G: 'der Kreis, auf dem der Kegel steht', M: 'die gekrümmte Fläche zwischen Grundkreis und Spitze', h: 'die Strecke von der Spitze senkrecht zum Mittelpunkt des Grundkreises', s: 'eine Strecke auf dem Mantel vom Rand des Grundkreises zur Spitze', r: 'die Strecke vom Mittelpunkt des Grundkreises zum Rand', d: 'die Strecke quer durch den Grundkreis, durch den Mittelpunkt', S: 'der Punkt oben, in dem alle Mantellinien zusammenlaufen' } };
  var VERW = { pyr: { h: ['hs', 's', 'a'], hs: ['h', 's', 'a'], s: ['hs', 'h', 'a'], a: ['s', 'hs', 'h'], G: ['M', 'a', 'h'], M: ['G', 'hs', 's'], S: ['h', 's', 'G'] },
    kegel: { h: ['s', 'r', 'd'], s: ['h', 'r', 'd'], r: ['d', 'h', 's'], d: ['r', 'h', 's'], G: ['M', 'r', 'd'], M: ['G', 's', 'h'], S: ['h', 's', 'G'] } };
  function m1(p) {
    var N = NAME[p.k], bild = p.k === 'pyr' ? pyrBild(p.a, p.b, p.h, { mark: p.e, linien: { h: true, hs: true }, aria: 'Schrägbild einer Pyramide mit gestrichelter Höhe und Seitenhöhe; ein Teil ist farbig markiert' })
      : kegelBild(p.r, p.h, { mark: p.e, hLinie: true, aria: 'Schrägbild eines Kegels mit gestrichelter Höhe; ein Teil ist farbig markiert' });
    var felder = [GW.wahl('a', 'Das farbig Markierte ist', p.opt.map(function (e) { return { w: e, h: N[e] }; }))];
    var art = p.k === 'pyr' ? (p.a === p.b ? 'einer quadratischen Pyramide' : 'einer Pyramide mit rechteckiger Grundfläche') : 'eines Kegels';
    return {
      frage: 'Wie heißt der farbig markierte Teil ' + (p.k === 'pyr' ? 'der Pyramide' : 'des Kegels') + '?', term: 'Schrägbild ' + art, bild: bild, felder: felder,
      tipp: 'Auf die Lage achten: Liegt es in der Grundfläche, auf dem ' + (p.k === 'pyr' ? 'Mantel (den Seitenflächen)' : 'Mantel') + ' oder im Inneren des Körpers?',
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: p.e }, function (f, w) { return N[w.a].replace(/ \(.*\)$/, '') + ' ist ' + DEF[p.k][w.a] + '. Das Markierte ist etwas anderes.'; }); },
      loesung: N[p.e], weg: [N[p.e].replace(/ \(.*\)$/, '') + ': ' + DEF[p.k][p.e] + '.'], muster: { a: p.e }, sig: 'm1|' + JSON.stringify([p.k, p.e, p.a, p.b, p.r, p.h]), daten: p
    };
  }
  GW.typ({ id: 'm1', op: 'benennen', afb: 'I', k: ['K4', 'K6'], fehler: ['Höhe, Seitenhöhe und Seitenkante verwechselt', 'Mantellinie und Höhe des Kegels verwechselt', 'Radius und Durchmesser verwechselt'],
    nr: 166, titel: 'Fachbegriffe an Pyramide und Kegel', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m1,
    gen: function (r) {
      var k = r.pick(['pyr', 'kegel']), e = r.pick(Object.keys(NAME[k])), p = { k: k, e: e, opt: r.shuffle([e].concat(VERW[k][e])) };
      if (k === 'pyr') { p.a = r.int(4, 7); p.b = r.chance(0.6) ? p.a : r.int(3, 7); p.h = r.int(4, 8); } else { p.r = r.int(3, 5); p.h = r.int(5, 9); }
      return m1(p);
    } });

  /* ===== mz – Zuordnen: Netz ↔ Körper (M10 LB 5, M8 LB 7) =====
     p = { k: [4 Körper, die ersten 3 stehen links], mix } */
  function mz(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Körper das passende Netz zuordnen (ein Netz bleibt übrig):',
      links: p.k.slice(0, 3).map(function (k) { return NETZ_NAME[k]; }),
      rechts: p.k.map(function (k, i) { return { h: netz(k), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Flächen zählen: Pyramiden haben Dreiecke, die zu einer Spitze zusammenklappen; Prismen und Zylinder haben zwei gleiche Grundflächen; zum Kegel gehört ein Kreissektor.',
      weg: p.k.slice(0, 3).map(function (k, i) { return '(' + (i + 1) + ') ' + NETZ_NAME[k] + ': ' + { pyr4: 'ein Quadrat und vier Dreiecke', pyr3: 'vier Dreiecke', kegel: 'ein Kreissektor (Mantel) und ein Kreis', prisma3: 'drei Rechtecke und zwei Dreiecke', zyl: 'ein Rechteck (Mantel) und zwei Kreise', quader: 'sechs Rechtecke' }[k]; }),
      sig: 'mz|' + p.k.join(','), daten: p });
  }
  GW.typ({ id: 'mz', op: 'zuordnen', afb: 'I', k: ['K4'], fehler: ['Pyramide und Prisma verwechselt (Dreiecke als Grundflächen gedeutet)', 'Kegelnetz und Zylindernetz verwechselt', 'Anzahl der Seitenflächen nicht gezählt'],
    nr: 167, titel: 'Zuordnen: Netz und Körper', jg: 10, lb: '5', thema: 'Raumgeometrie', make: mz,
    gen: function (r) { return mz({ k: r.shuffle(Object.keys(NETZ_NAME)).slice(0, 4), mix: r.int(0, 1e9) }); } });

  /* ===== m2 – Volumen von Pyramide und Kegel (M10 LB 5) =====
     p = { v: 'pq' (quadratische Pyramide) | 'pr' (rechteckig) | 'k' (Kegel, Radius) | 'kd' (Kegel, Durchmesser), a, b, r, h } */
  function m2(p) {
    var soll, fallen, bild, weg, tipp, feld, kegel = p.v === 'k' || p.v === 'kd';
    if (!kegel) {
      var b = p.v === 'pq' ? p.a : p.b, G0 = p.a * b; soll = W(Q(G0 * p.h, 3));
      bild = pyrBild(p.a, b, p.h, { lab: { a: cm(p.a), b: p.v === 'pr' ? cm(b) : '', h: cm(p.h) }, aria: 'Pyramide mit ' + (p.v === 'pq' ? 'quadratischer Grundfläche, Grundkante ' + cm(p.a) : 'rechteckiger Grundfläche ' + cm(p.a) + ' mal ' + cm(b)) + ', Höhe ' + cm(p.h) });
      fallen = [[W(G0 * p.h), 'Bei der Pyramide gehört der Faktor ' + DRITTEL + ' dazu: V = ' + DRITTEL + ' · G · h.'],
        [W(Q((p.v === 'pq' ? p.a : p.a + b) * p.h, 3)), 'G ist der Flächeninhalt der Grundfläche: ' + (p.v === 'pq' ? 'G = a² = ' + p.a + '² cm².' : 'G = a · b.')],
        [W(Q(G0 * p.h, 2)), 'Bei Pyramide und Kegel ist es ein Drittel, nicht die Hälfte: V = ' + DRITTEL + ' · G · h.']];
      tipp = 'V = ' + DRITTEL + ' · G · h mit G = ' + (p.v === 'pq' ? 'a²' : 'a · b') + '.';
      weg = ['G = ' + (p.v === 'pq' ? p.a + '² cm²' : p.a + ' cm · ' + b + ' cm') + ' = ' + G0 + ' cm²', 'V = ' + DRITTEL + ' · G · h = ' + DRITTEL + ' · ' + G0 + ' cm² · ' + p.h + ' cm = ' + wH(soll) + ' cm³'];
      feld = { id: 'a', art: 'zahl', vor: '<i>V</i> =', nach: 'cm³' };
      return { frage: 'Das Volumen der Pyramide berechnen:', term: '', bild: bild, felder: [feld], tipp: tipp,
        pruefe: function (w) { var r = GW.pruefZahl(w.a, soll.q()); if (r.ungueltig || r.ok || r.form) return r; for (var i = 0; i < fallen.length; i++) if (W(r.z.q).eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] }; return { ok: false, tipp: tipp }; },
        loesung: '<i>V</i> = ' + wH(soll) + ' cm³', weg: weg, muster: { a: wT(soll) }, sig: 'm2|' + JSON.stringify(p), daten: p, fallenW: fallen };
    }
    var r = p.r, h = p.h; soll = Wp(Q(r * r * h, 3));
    bild = kegelBild(r, h, { lab: p.v === 'kd' ? { d: cm(2 * r), h: cm(h) } : { r: cm(r), h: cm(h) }, aria: 'Kegel mit ' + (p.v === 'kd' ? 'Durchmesser ' + cm(2 * r) : 'Radius ' + cm(r)) + ' und Höhe ' + cm(h) });
    fallen = [[Wp(r * r * h), 'Beim Kegel gehört der Faktor ' + DRITTEL + ' dazu: V = ' + DRITTEL + ' · π · r² · h.'],
      [Wp(Q(r * h, 3)), 'Der Radius wird quadriert: G = π · r².'],
      [Wp(Q(2 * r * h, 3)), 'r² heißt r · r, nicht 2 · r.'],
      [Wp(Q(4 * r * r * h, 3)), 'In die Formel kommt der Radius, also der halbe Durchmesser: r = ' + (2 * r) + ' cm : 2.']];
    if (p.v !== 'kd') fallen.pop();
    tipp = 'V = ' + DRITTEL + ' · G · h, beim Kegel mit G = π · r².';
    weg = (p.v === 'kd' ? ['r = ' + (2 * r) + ' cm : 2 = ' + r + ' cm'] : []).concat(['V = ' + DRITTEL + ' · π · r² · h = ' + DRITTEL + ' · π · ' + r + '² · ' + h + ' cm³ = ' + wH(soll) + ' cm³' + ungef(soll, 'cm³')]);
    return { frage: 'Das Volumen des Kegels berechnen (exakt mit π):', term: '', bild: bild, felder: [piFeld('a', '<i>V</i> =', 'cm³')], tipp: tipp,
      pruefe: function (w) { return pruefPi(w.a, soll, fallen, tipp); },
      loesung: '<i>V</i> = ' + wH(soll) + ' cm³', weg: weg, muster: { a: wT(soll) }, sig: 'm2|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }
  GW.typ({ id: 'm2', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Faktor ⅓ vergessen', 'Radius nicht quadriert (oder r² als 2r gerechnet)', 'Durchmesser statt Radius eingesetzt'],
    nr: 168, titel: 'Volumen von Pyramide und Kegel', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m2,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['pq', 'pr', 'k', 'k', 'kd']) };
        if (p.v === 'pq' || p.v === 'pr') { p.a = r.int(2, 9); if (p.v === 'pr') { p.b = r.int(2, 8); if (p.b === p.a) continue; } p.h = r.int(3, 12); if ((p.a * (p.b || p.a) * p.h) % 3) continue; if (p.h > 2.4 * Math.max(p.a, p.b || 0) || p.h < 0.8 * Math.max(p.a, p.b || 0)) continue; }
        else { p.r = r.int(2, 6); p.h = r.int(2, 12); if (p.h < 0.6 * p.r || p.h > 2.2 * p.r) continue; if (r.chance(0.6) && (p.r * p.r * p.h) % 3) continue; }
        var a = m2(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== m3 – Oberfläche des Kegels (M10 LB 5) =====
     p = { v: 'rh' (r, h gegeben: erst s) | 'rs' | 'M' (nur Mantel, r und h), r, h, s } */
  var TRIPEL = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [7, 24, 25]];
  function m3(p) {
    var r = p.r, h = p.h, s = p.s, Ms = Wp(r * s), O = Wp(r * r + r * s), soll = p.v === 'M' ? Ms : O, mitS = p.v !== 'rs';
    var bild = kegelBild(r, h, { lab: p.v === 'rs' ? { r: cm(r), s: cm(s) } : { r: cm(r), h: cm(h), s: 's = ?' }, hLinie: true, aria: 'Kegel mit Radius ' + cm(r) + (p.v === 'rs' ? ' und Mantellinie ' + cm(s) : ' und Höhe ' + cm(h) + ', Mantellinie gesucht') });
    var fO = p.v === 'M' ? [[O, 'Gefragt ist nur der Mantel – ohne Grundfläche: M = π · r · s.'], [Wp(r * h), 'In die Mantelformel gehört die Mantellinie s, nicht die Höhe h.'], [Wp(2 * r * s), 'M = π · r · s, ohne Faktor 2.']]
      : [[Ms, 'Das ist nur der Mantel. Zur Oberfläche gehört noch die Grundfläche π · r².'], [Number.isInteger(h) ? Wp(r * r + r * h) : null, 'In die Mantelformel gehört die Mantellinie s, nicht die Höhe h.'], [Wp(r * s), 'Das ist nur der Mantel.'], [Wp(r * r * 2 + r * s), 'Der Kegel hat nur eine Grundfläche (keinen Deckel).']];
    var tipp = (mitS ? 's mit Pythagoras: s² = r² + h². Dann ' : '') + (p.v === 'M' ? 'M = π · r · s.' : 'O = G + M = π · r² + π · r · s.');
    var felder = (mitS ? [{ id: 's', art: 'zahl', vor: '<i>s</i> =', nach: 'cm' }] : []).concat([piFeld('a', p.v === 'M' ? '<i>M</i> =' : '<i>O</i> =', 'cm²')]);
    var weg = (mitS ? ['s² = r² + h² = ' + r + '² + ' + h + '² = ' + (r * r + h * h) + ', also s = ' + s + ' cm'] : [])
      .concat([p.v === 'M' ? 'M = π · r · s = π · ' + r + ' · ' + s + ' cm² = ' + wH(Ms) + ' cm²' : 'O = π · r² + π · r · s = π · ' + r + '² + π · ' + r + ' · ' + s + ' = ' + piH(r * r) + ' + ' + piH(r * s) + ' = ' + wH(O) + ' cm²']);
    return { frage: p.v === 'M' ? 'Die Mantellinie und den Flächeninhalt des Mantels berechnen (exakt mit π):' : mitS ? 'Die Mantellinie und die Oberfläche des Kegels berechnen (exakt mit π):' : 'Die Oberfläche des Kegels berechnen (exakt mit π):', term: '', bild: bild, felder: felder, tipp: tipp,
      pruefe: function (w) {
        if (mitS) {
          var rs = GW.pruefZahl(w.s, Q(s)); if (rs.ungueltig) return rs;
          var ra = GW.pruefWurzel(w.a, soll, {}); if (ra.ungueltig) return ra;
          if (!rs.ok) return { ok: false, falsch: ['s'], tipp: rs.z.q.eq(Q(r + h)) ? 'Nicht r und h addieren: s² = r² + h², dann die Wurzel ziehen.' : rs.z.q.eq(Q(r * r + h * h)) ? 'Noch die Wurzel ziehen: s² = ' + (r * r + h * h) + '.' : 'Die Mantellinie mit Pythagoras: s² = r² + h².' };
        }
        var e = pruefPi(w.a, soll, fO, tipp); if (e.ok) return e; e.falsch = ['a']; return e;
      },
      loesung: (mitS ? '<i>s</i> = ' + s + ' cm; ' : '') + (p.v === 'M' ? '<i>M</i>' : '<i>O</i>') + ' = ' + wH(soll) + ' cm²', weg: weg,
      muster: mitS ? { s: String(s), a: wT(soll) } : { a: wT(soll) }, sig: 'm3|' + JSON.stringify(p), daten: p, fallenW: fO };
  }
  GW.typ({ id: 'm3', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], fehler: ['Höhe statt Mantellinie in M = π · r · s eingesetzt', 'Grundfläche vergessen (nur Mantel)', 'Mantellinie als r + h statt mit Pythagoras'],
    nr: 169, titel: 'Oberfläche des Kegels', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m3,
    gen: function (r) {
      for (;;) {
        var t = r.pick(TRIPEL.slice(0, 8)), p = { v: r.pick(['rh', 'rh', 'rs', 'M']), r: t[0], h: t[1], s: t[2] };
        if (p.h < 0.6 * p.r || (p.v !== 'rs' && p.h > 2.2 * p.r)) continue;
        if (p.v === 'rs' && r.chance(0.5)) { p.r = r.int(2, 8); p.s = r.int(p.r + 1, 14); p.h = Math.sqrt(p.s * p.s - p.r * p.r); if (p.h < 0.6 * p.r) continue; }
        var a = m3(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== m4 – Kugel: Volumen und Oberfläche, Radius zurück (M10 LB 5) =====
     p = { v: 'V' | 'O' | 'Vd' (Durchmesser gegeben) | 'rO' (r aus O) | 'rV' (r aus V), r } */
  function m4(p) {
    var r = p.r, V = Wp(Q(4 * r * r * r, 3)), O = Wp(4 * r * r), soll, fallen, feld, frage, weg, tipp, bild, term = '';
    if (p.v === 'V' || p.v === 'Vd') {
      soll = V; feld = piFeld('a', '<i>V</i> =', 'cm³'); frage = 'Das Volumen der Kugel berechnen (exakt mit π):';
      bild = kugelBild(r, { lab: p.v === 'Vd' ? { d: cm(2 * r) } : { r: cm(r) } });
      fallen = [[Wp(4 * r * r * r), 'V = ' + VIER3 + ' · π · r³ – der Faktor ist vier Drittel, nicht 4.'], [Wp(Q(4 * r * r, 3)), 'Beim Volumen steht r³ (r · r · r), nicht r².'], [O, 'Das ist die Oberfläche (4 · π · r²). Gesucht ist das Volumen: V = ' + VIER3 + ' · π · r³.'],
        [Wp(Q(4 * r, 1)), 'r³ heißt r · r · r, nicht 3 · r.']];
      if (p.v === 'Vd') fallen.push([Wp(Q(32 * r * r * r, 3)), 'In die Formel kommt der Radius: r = ' + (2 * r) + ' cm : 2.']);
      tipp = 'V = ' + VIER3 + ' · π · r³.';
      weg = (p.v === 'Vd' ? ['r = ' + (2 * r) + ' cm : 2 = ' + r + ' cm'] : []).concat(['V = ' + VIER3 + ' · π · ' + r + '³ cm³ = ' + VIER3 + ' · π · ' + r * r * r + ' cm³ = ' + wH(V) + ' cm³' + ungef(V, 'cm³')]);
    } else if (p.v === 'O') {
      soll = O; feld = piFeld('a', '<i>O</i> =', 'cm²'); frage = 'Die Oberfläche der Kugel berechnen (exakt mit π):'; bild = kugelBild(r, { lab: { r: cm(r) } });
      fallen = [[Wp(r * r), 'Das ist die Fläche eines Großkreises. Die Kugeloberfläche ist viermal so groß: O = 4 · π · r².'], [V, 'Das ist das Volumen. Gesucht ist die Oberfläche: O = 4 · π · r².'], [Wp(2 * r * r), 'O = 4 · π · r², nicht 2 · π · r².'], [Wp(8 * r), 'r² heißt r · r, nicht 2 · r.']];
      tipp = 'O = 4 · π · r².'; weg = ['O = 4 · π · ' + r + '² cm² = ' + wH(O) + ' cm²' + ungef(O, 'cm²')];
    } else {
      soll = W(r); feld = { id: 'a', art: 'zahl', vor: '<i>r</i> =', nach: 'cm' }; bild = kugelBild(r, { lab: { r: 'r = ?' } });
      if (p.v === 'rO') {
        frage = 'Eine Kugel hat diese Oberfläche. Ihren Radius berechnen:'; term = '<i>O</i> = ' + wH(O) + ' cm²';
        fallen = [[W(r * r), 'Das ist r². Noch die Wurzel ziehen.'], [W(r * r * 4), 'Erst durch 4π teilen: r² = O : (4π).'], [W(2 * r), 'Das ist der Durchmesser. Gesucht ist der Radius.']];
        tipp = 'O = 4 · π · r² nach r auflösen: r² = O : (4π), dann die Wurzel ziehen.';
        weg = ['4 · π · r² = ' + wH(O) + ' | : 4π', 'r² = ' + r * r, 'r = ' + r + ' cm'];
      } else {
        frage = 'Eine Kugel hat dieses Volumen. Ihren Radius berechnen:'; term = '<i>V</i> = ' + wH(V) + ' cm³';
        fallen = [[W(r * r * r), 'Das ist r³. Noch die dritte Wurzel ziehen.'], [W(2 * r), 'Das ist der Durchmesser. Gesucht ist der Radius.']];
        tipp = 'V = ' + VIER3 + ' · π · r³ nach r auflösen: r³ = V · 3 : (4π), dann die dritte Wurzel ziehen.';
        weg = [VIER3 + ' · π · r³ = ' + wH(V) + ' | · 3 : 4π', 'r³ = ' + r * r * r, 'r = ' + r + ' cm (denn ' + r + '³ = ' + r * r * r + ')'];
      }
      return { frage: frage, term: term, bild: bild, felder: [feld], tipp: tipp,
        pruefe: function (w) { var e = GW.pruefZahl(w.a, Q(r)); if (e.ungueltig || e.ok) return e; for (var i = 0; i < fallen.length; i++) if (W(e.z.q).eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] }; return { ok: false, tipp: tipp }; },
        loesung: '<i>r</i> = ' + r + ' cm', weg: weg, muster: { a: String(r) }, sig: 'm4|' + JSON.stringify(p), daten: p, fallenW: fallen };
    }
    return { frage: frage, term: term, bild: bild, felder: [feld], tipp: tipp, pruefe: function (w) { return pruefPi(w.a, soll, fallen, tipp); },
      loesung: feld.vor + ' ' + wH(soll) + ' ' + feld.nach, weg: weg, muster: { a: wT(soll) }, sig: 'm4|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }
  GW.typ({ id: 'm4', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Volumen- und Oberflächenformel verwechselt', 'r³ als 3r bzw. r² als 2r gerechnet', 'Durchmesser statt Radius eingesetzt'],
    nr: 170, titel: 'Kugel: Volumen, Oberfläche, Radius', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m4,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['V', 'V', 'Vd', 'O', 'O', 'rO', 'rV']), p = { v: v, r: v === 'rV' ? r.pick([3, 6]) : v === 'Vd' ? r.pick([1, 2, 3, 4, 5, 6]) : r.int(1, 9) };
        if (v === 'V' && r.chance(0.5) && p.r % 3) continue;
        if (p.r === 1 && v !== 'O') continue;
        var a = m4(p), s = GW.leseWurzel(a.muster.a).w; if (koll(s, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== m5 – Längen im Körper (M10 LB 5, mit Pythagoras und Trigonometrie) =====
     p = { v: 'hs' | 'h' (aus Seitenhöhe) | 'hk' (aus Seitenkante) | 'kh' (Kegel: h aus r, s) | 'kr' (Kegel: r aus h, s) | 'phi' (Öffnungswinkel), a, h, hs, s, r, phi, ges } */
  function m5(p) {
    var soll, fallen, bild, weg, tipp, frage = 'Die gesuchte Länge x berechnen (exakt mit Wurzel oder auf zwei Nachkommastellen gerundet):', a2 = Q(p.a || 0, 2), term = '';
    if (p.v === 'hs' || p.v === 'h' || p.v === 'hk') {
      var a = p.a, ah = a / 2, h2 = p.h2, lb;   // h2 = h² (Quadrat der Körperhöhe, rational)
      if (p.v === 'hs') { soll = Ws(h2 + ah * ah); lb = { a: cm(a), h: cm(Math.sqrt(h2)), hs: 'x' }; term = 'Quadratische Pyramide: Seitenhöhe x gesucht';
        fallen = [[Ws(h2 + a * a), 'In der Seitenhöhe steckt ein rechtwinkliges Dreieck mit der Höhe und der halben Grundkante (' + z(ah) + ' cm), nicht der ganzen.'], [W(Math.sqrt(h2) + ah), 'Nicht addieren: x² = h² + (a/2)².']];
        weg = ['Rechtwinkliges Dreieck aus Höhe h, halber Grundkante a/2 = ' + z(ah) + ' cm und Seitenhöhe x', 'x² = ' + z(Math.sqrt(h2)) + '² + ' + z(ah) + '² = ' + z(h2 + ah * ah), 'x = ' + wH(soll) + ' cm' + ungef(soll, 'cm')];
        tipp = 'Die Höhe steht senkrecht auf der Grundfläche. Sie bildet mit der halben Grundkante und der Seitenhöhe ein rechtwinkliges Dreieck.'; }
      else if (p.v === 'h') { var hs2 = h2 + ah * ah; soll = Ws(h2); lb = { a: cm(a), hs: sq(hs2) ? cm(Math.sqrt(hs2)) : '√' + hs2 + '\u00a0cm', h: 'x' }; term = 'Quadratische Pyramide: Höhe x gesucht';
        fallen = [[Ws(hs2 + ah * ah), 'x ist eine Kathete, nicht die Hypotenuse: x² = h<sub>s</sub>² − (a/2)².'], [Ws(Math.max(hs2 - a * a, 0)), 'Mit der halben Grundkante rechnen: (a/2)² = ' + z(ah * ah) + '.']];
        weg = ['Rechtwinkliges Dreieck aus Höhe x, halber Grundkante ' + z(ah) + ' cm und Seitenhöhe (Hypotenuse)', 'x² = ' + z(hs2) + ' − ' + z(ah) + '² = ' + z(h2), 'x = ' + wH(soll) + ' cm' + ungef(soll, 'cm')];
        tipp = 'Die Seitenhöhe ist die Hypotenuse im Dreieck aus Höhe, halber Grundkante und Seitenhöhe.'; }
      else { var s2 = h2 + a * a / 2; soll = Ws(h2); lb = { a: cm(a), s: sq(s2) ? cm(Math.sqrt(s2)) : '√' + s2 + '\u00a0cm', h: 'x' }; term = 'Quadratische Pyramide: Höhe x gesucht';
        fallen = [[Ws(Math.max(s2 - a * a, 0)), 'Die Höhe trifft die Grundfläche in der Mitte. Der Fußpunkt ist eine halbe Diagonale (a/2 · √2) von der Ecke entfernt, nicht a.'], [Ws(s2 - a * a / 4), 'Das wäre die Seitenhöhe-Rechnung. Hier ist die Seitenkante gegeben: Im Dreieck liegt die halbe Diagonale d/2 = a/2 · √2.'], [Ws(s2 + a * a / 2), 'x ist eine Kathete, nicht die Hypotenuse.']];
        weg = ['Halbe Diagonale der Grundfläche: d/2 = ' + z(ah) + rad(2) + ' cm, also (d/2)² = ' + z(a * a / 2), 'x² = s² − (d/2)² = ' + z(s2) + ' − ' + z(a * a / 2) + ' = ' + z(h2), 'x = ' + wH(soll) + ' cm' + ungef(soll, 'cm')];
        tipp = 'Seitenkante, Höhe und halbe Diagonale der Grundfläche bilden ein rechtwinkliges Dreieck.'; }
      bild = pyrBild(a, a, Math.sqrt(h2), { lab: lb, linien: { h: true, hs: p.v !== 'hk' }, aria: 'Quadratische Pyramide mit Grundkante ' + cm(a) + ' und den gegebenen Maßen; gesuchte Strecke x' });
    } else if (p.v === 'kh' || p.v === 'kr') {
      var r = p.r, h = p.h, s = p.s; soll = p.v === 'kh' ? Ws(s * s - r * r) : Ws(s * s - h * h);
      var known = p.v === 'kh' ? r : h;
      bild = kegelBild(p.v === 'kh' ? r : soll.val(), p.v === 'kh' ? soll.val() : h, { lab: p.v === 'kh' ? { r: cm(r), s: cm(s), h: 'x' } : { r: 'x', s: cm(s), h: cm(h) }, aria: 'Kegel mit Mantellinie ' + cm(s) + ' und ' + (p.v === 'kh' ? 'Radius ' + cm(r) : 'Höhe ' + cm(h)) + '; gesuchte Strecke x' });
      term = p.v === 'kh' ? 'Kegel: Höhe x gesucht' : 'Kegel: Radius x gesucht';
      fallen = [[Ws(s * s + known * known), 'x ist eine Kathete. Die Mantellinie s ist die Hypotenuse: x² = s² − ' + (p.v === 'kh' ? 'r²' : 'h²') + '.'], [W(s - known), 'Nicht subtrahieren: mit den Quadraten rechnen.']];
      weg = ['Höhe, Radius und Mantellinie bilden ein rechtwinkliges Dreieck (s ist die Hypotenuse).', 'x² = ' + s + '² − ' + known + '² = ' + (s * s - known * known), 'x = ' + wH(soll) + ' cm' + ungef(soll, 'cm')];
      tipp = 'Im Kegel: s² = r² + h².';
    } else {   // Öffnungswinkel
      var s0 = p.s, half = p.phi / 2;
      var rW = half === 30 ? W(Q(s0, 2)) : half === 45 ? Ws(2, Q(s0, 2)) : Ws(3, Q(s0, 2)), hW = half === 30 ? Ws(3, Q(s0, 2)) : half === 45 ? Ws(2, Q(s0, 2)) : W(Q(s0, 2));
      soll = p.ges === 'r' ? rW : hW;
      bild = kegelBild(rW.val(), hW.val(), { lab: p.ges === 'r' ? { s: cm(s0), r: 'x', phi: 'φ = ' + p.phi + '°' } : { s: cm(s0), h: 'x', phi: 'φ = ' + p.phi + '°' }, winkel: true, aria: 'Kegel mit Mantellinie ' + cm(s0) + ' und Öffnungswinkel ' + p.phi + '°; gesucht ' + (p.ges === 'r' ? 'der Radius x' : 'die Höhe x') });
      term = 'Kegel mit Öffnungswinkel φ = ' + p.phi + '°: ' + (p.ges === 'r' ? 'Radius' : 'Höhe') + ' x gesucht';
      var fW = p.ges === 'r' ? hW : rW;
      fallen = [[fW, 'Sinus und Kosinus vertauscht: Im Dreieck aus h, r und s liegt r dem halben Öffnungswinkel gegenüber, also r = s · sin(φ/2), h = s · cos(φ/2).'],
        [p.ges === 'r' ? (p.phi === 90 ? W(s0) : Ws(3, Q(s0, 2))) : (p.phi === 60 ? W(Q(s0, 2)) : null), 'Mit dem halben Öffnungswinkel φ/2 = ' + half + '° rechnen.']].filter(function (f) { return f[0] && !f[0].eq(soll); });
      weg = ['Der halbe Öffnungswinkel φ/2 = ' + half + '° liegt an der Spitze im rechtwinkligen Dreieck aus h, r und s.', p.ges === 'r' ? 'x = s · sin ' + half + '° = ' + s0 + ' · ' + wH({ 30: W(Q(1, 2)), 45: Ws(2, Q(1, 2)), 60: Ws(3, Q(1, 2)) }[half]) + ' = ' + wH(soll) + ' cm' + ungef(soll, 'cm')
        : 'x = s · cos ' + half + '° = ' + s0 + ' · ' + wH({ 30: Ws(3, Q(1, 2)), 45: Ws(2, Q(1, 2)), 60: W(Q(1, 2)) }[half]) + ' = ' + wH(soll) + ' cm' + ungef(soll, 'cm')];
      tipp = 'Die Höhe halbiert den Öffnungswinkel. Im rechtwinkligen Dreieck: r = s · sin(φ/2), h = s · cos(φ/2).';
    }
    return { frage: frage, term: term, bild: bild, felder: [{ id: 'a', art: 'wurzel', vor: 'x =', nach: 'cm' }], tipp: tipp,
      pruefe: function (w) { return pruefL(w.a, soll, fallen, tipp); },
      loesung: 'x = ' + wH(soll) + ' cm' + ungef(soll, 'cm'), weg: weg, muster: { a: wT(soll) }, sig: 'm5|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }
  GW.typ({ id: 'm5', op: 'berechnen', afb: 'II', k: ['K2', 'K4'], fehler: ['Ganze statt halbe Grundkante (bzw. halbe Diagonale) im Stützdreieck', 'Hypotenuse und Kathete verwechselt', 'Sinus und Kosinus beim halben Öffnungswinkel vertauscht'],
    nr: 171, titel: 'Längen in Pyramide und Kegel', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m5,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['hs', 'h', 'hk', 'kh', 'kr', 'phi']), p = { v: v };
        if (v === 'hs' || v === 'h' || v === 'hk') { p.a = 2 * r.int(1, 5); var hh = r.int(2, 9); p.h2 = hh * hh; if (hh > 2.5 * p.a || hh < p.a * 0.8) continue; if (v === 'h' && r.chance(0.5)) { var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]); p.a = 2 * t[0]; p.h2 = t[1] * t[1]; } }
        else if (v === 'kh' || v === 'kr') { var t2 = r.pick(TRIPEL); if (r.chance(0.4)) { p.r = r.int(2, 7); p.s = r.int(p.r + 1, 12); p.h = Math.sqrt(p.s * p.s - p.r * p.r); } else { p.r = t2[0]; p.h = t2[1]; p.s = t2[2]; } if (p.h < 0.6 * p.r || p.h > 2.2 * p.r) continue; if (v === 'kr' && !Number.isInteger(p.h)) { var tmp = p.r; p.r = p.h; p.h = tmp; if (!Number.isInteger(p.h)) continue; } }
        else { p.phi = r.pick([60, 90, 120]); p.s = 2 * r.int(2, 6); p.ges = r.pick(['r', 'h']); }
        var a = m5(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== m6 – Kegelnetz: Mittelpunktswinkel des Mantels (M10 LB 5) =====
     p = { v: 'a' (α aus r, s) | 'ah' (α aus r, h: erst s) | 'r' (r aus α, s), r, s, h, al } */
  function kegelNetz(s, al, r, L) {
    var p = [], c = [0, 0], a1 = 270 - al / 2, a2 = 270 + al / 2, M0 = [0, -s - r], w2 = a2 * Math.PI / 180;
    function pt(w) { return [s * Math.cos(w * Math.PI / 180), s * Math.sin(w * Math.PI / 180)]; }
    p.push({ t: 'sek', cls: 'fl', c: c, r: s, a1: a1, a2: a2 });
    p.push({ t: 'kreis', cls: 'fl f2', c: M0, r: r });
    p.push({ t: 'bogen', cls: 'ra', c: c, r: 22, p1: pt(a1), p2: pt(a2), gross: al > 180 });
    p.push({ t: 'line', cls: 'st', a: M0, b: [M0[0] + r, M0[1]] }, { t: 'dot', cls: 'pk', c: M0, r: 2.5 });
    if (L.s) {
      if (al >= 120) { var Q3 = pt(330); p.push({ t: 'line', cls: 'st', a: c, b: Q3 }, lab(L.s, 's', mitte(c, Q3), 16, -14, '')); }
      else p.push(lab(L.s, 's', mitte(c, pt(a2)), 10, 4, ''));
    }
    if (L.al) p.push(al < 100 ? lab(L.al, 'al', c, -16, 30, 'e') : lab(L.al, 'al', c, 0, 46, 'm'));
    if (L.r) p.push(lab(L.r, 'r', [M0[0] + r, M0[1]], 8, 6, ''));
    return svg(p, { k: 'netz', bw: 360, bh: 270, W: 230, H: 210, dy: 6, aria: 'Kegelnetz: Kreissektor (Mantel) mit Radius s und Mittelpunktswinkel α, darunter der Grundkreis mit Radius r', attr: ' data-o="k"' });
  }
  function m6(p) {
    var r = p.r, s = p.s, al = 360 * r / s, soll, fallen, felder, bild, weg, tipp = 'Der Bogen des Sektors ist so lang wie der Umfang des Grundkreises: α/360° · 2πs = 2πr, also α = 360° · r / s.';
    if (p.v === 'r') {
      soll = Q(r); bild = kegelNetz(s, al, r, { s: 's = ' + cm(s), al: 'α = ' + al + '°', r: 'r = ?' });
      felder = [{ id: 'a', art: 'zahl', vor: '<i>r</i> =', nach: 'cm' }];
      fallen = [[Q(s * al, 180), 'Das ist der Durchmesser. Gesucht ist der Radius: r = s · α / 360°.'], [Q(s * 360, al), 'Umgekehrt: r = s · α / 360°.']];
      weg = ['r = s · α / 360° = ' + s + ' cm · ' + al + '° / 360° = ' + z(Q(r)) + ' cm'];
    } else {
      soll = Q(al); felder = [{ id: 'a', art: 'zahl', vor: 'α =', nach: '°' }];
      bild = p.v === 'ah' ? kegelBild(r, p.h, { lab: { r: cm(r), h: cm(p.h) }, aria: 'Kegel mit Radius ' + cm(r) + ' und Höhe ' + cm(p.h) })
        : kegelNetz(s, al, r, { s: 's = ' + cm(s), al: 'α = ?', r: 'r = ' + cm(r) });
      fallen = [[Q(360 * s, r), 'Bruch umgedreht: α = 360° · r / s (r < s, also α < 360°).'], [Q(180 * r, s), 'Mit dem vollen Winkel 360° rechnen: α = 360° · r / s.']];
      if (p.v === 'ah') fallen.push([Q(360 * r, p.h), 'In die Formel gehört die Mantellinie s (Radius des Sektors), nicht die Höhe. Erst s mit Pythagoras.']);
      weg = (p.v === 'ah' ? ['s² = ' + r + '² + ' + p.h + '² = ' + s * s + ', also s = ' + s + ' cm'] : []).concat(['α = 360° · r / s = 360° · ' + r + ' / ' + s + ' = ' + al + '°']);
    }
    return { frage: p.v === 'r' ? 'Aus diesem Kegelnetz entsteht ein Kegel. Den Radius des Grundkreises berechnen:' : p.v === 'ah' ? 'Den Mittelpunktswinkel α des Mantels im Netz dieses Kegels berechnen:' : 'Den Mittelpunktswinkel α des Kegelmantels berechnen:',
      term: '', bild: bild, felder: felder, tipp: tipp,
      pruefe: function (w) { var e = GW.pruefZahl(w.a, soll); if (e.ungueltig || e.ok) return e; for (var i = 0; i < fallen.length; i++) if (e.z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] }; return { ok: false, tipp: tipp }; },
      loesung: p.v === 'r' ? '<i>r</i> = ' + z(soll) + ' cm' : 'α = ' + al + '°', weg: weg, muster: { a: soll.toString() }, sig: 'm6|' + JSON.stringify(p), daten: p, fallenQ: fallen };
  }
  GW.typ({ id: 'm6', op: 'berechnen', afb: 'II', k: ['K2', 'K4'], fehler: ['α = 360° · s / r (Bruch umgedreht)', 'Höhe statt Mantellinie als Radius des Sektors', 'Mit 180° statt 360° gerechnet'],
    nr: 172, titel: 'Kegelnetz: Mittelpunktswinkel', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m6,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['a', 'a', 'ah', 'r']), p = { v: v };
        if (v === 'ah') { var t = r.pick(TRIPEL.slice(0, 8)); p.r = t[0]; p.h = t[1]; p.s = t[2]; if (p.h < 0.6 * p.r) continue; }
        else { p.r = r.int(1, 8); p.s = r.int(p.r + 1, 15); }
        var al = 360 * p.r / p.s; if (al !== Math.round(al) || al < 60 || al > 300) continue;
        var a = m6(p), sq0 = GW.leseZahl(a.muster.a).q; if (a.fallenQ.some(function (f) { return f[0].eq(sq0); })) continue;
        return a;
      }
    } });

  /* ===== m7 – Zusammengesetzte Körper (M10 LB 5) =====
     p = { v: 'silo' (Zylinder + Kegel) | 'eis' (Kegel + Halbkugel) | 'kuppel' (Zylinder + Halbkugel) | 'bohr' (Zylinder − Kegel), r, h, h2 } */
  function m7(p) {
    var r = p.r, h = p.h, h2 = p.h2, prims = [], pk, soll, teile, fallen, text, weg;
    var zyl = Wp(r * r * h), keg2 = Wp(Q(r * r * (h2 || 0), 3)), kegH = Wp(Q(r * r * h, 3)), hk = Wp(Q(2 * r * r * r, 3)), vk = Wp(Q(4 * r * r * r, 3));
    if (p.v === 'silo') {
      var Z = zylPrims(r, h, { lab: { h: cm(h), r: '' }, deckel: false, hKey: 'hz' }), K = kegelPrims(r, h2, { lab: {}, hLinie: true }, h);
      prims = Z.p.concat(K.p); prims.push(lab(cm(h2), 'hk', [0, h + h2 * 0.4], 8, 6, ''), { t: 'line', cls: 'vd', a: [0, 0], b: [r, 0] }, lab(cm(r), 'r', [r / 2, 0], 0, -8, 'm'), { t: 'dot', cls: 'pk', c: [0, 0], r: 2.5 });
      soll = zyl.add(keg2); text = 'Ein Silo besteht aus einem Zylinder mit aufgesetztem Kegel (gleicher Radius). Sein Volumen berechnen (exakt mit π):';
      fallen = [[zyl.add(Wp(r * r * h2)), 'Beim Kegeldach gehört der Faktor ' + DRITTEL + ' dazu: V = ' + DRITTEL + ' · π · r² · h.'], [zyl, 'Das ist nur der Zylinder. Das Kegeldach kommt noch dazu.'], [keg2, 'Das ist nur das Kegeldach. Der Zylinder kommt noch dazu.']];
      weg = ['Zylinder: π · ' + r + '² · ' + h + ' = ' + wH(zyl), 'Kegel: ' + DRITTEL + ' · π · ' + r + '² · ' + h2 + ' = ' + wH(keg2), 'V = ' + wH(zyl) + ' + ' + wH(keg2) + ' = ' + wH(soll) + ' cm³'];
    } else if (p.v === 'eis') {
      var K2 = kegelPrims(r, h, { lab: { h: cm(h) } }, 0, true), H2 = kugelPrims(r, { lab: { r: cm(r) } }, 0, true);
      prims = K2.p.concat(H2.p); soll = kegH.add(hk); text = 'Eine Eiswaffel (Kegel) ist bis oben gefüllt, darauf sitzt eine Halbkugel Eis. Das Volumen des Eises berechnen (exakt mit π):';
      fallen = [[kegH.add(vk), 'Oben sitzt nur eine Halbkugel: ' + fr(1, 2) + ' · ' + VIER3 + ' · π · r³ = ' + fr(2, 3) + ' · π · r³.'], [Wp(r * r * h).add(hk), 'Beim Kegel gehört der Faktor ' + DRITTEL + ' dazu.'], [kegH, 'Das ist nur die Waffel. Die Halbkugel kommt noch dazu.'], [hk, 'Das ist nur die Halbkugel. Die Waffel ist auch gefüllt.']];
      weg = ['Kegel: ' + DRITTEL + ' · π · ' + r + '² · ' + h + ' = ' + wH(kegH), 'Halbkugel: ' + fr(2, 3) + ' · π · ' + r + '³ = ' + wH(hk), 'V = ' + wH(kegH) + ' + ' + wH(hk) + ' = ' + wH(soll) + ' cm³'];
    } else if (p.v === 'kuppel') {
      var Z2 = zylPrims(r, h, { lab: { h: cm(h) }, deckel: false }), H3 = kugelPrims(r, { lab: { r: cm(r) } }, h, true);
      prims = Z2.p.concat(H3.p); soll = zyl.add(hk); text = 'Ein Turm besteht aus einem Zylinder mit einer Halbkugel als Kuppel. Sein Volumen berechnen (exakt mit π):';
      fallen = [[zyl.add(vk), 'Die Kuppel ist nur eine Halbkugel: ' + fr(2, 3) + ' · π · r³.'], [zyl, 'Das ist nur der Zylinder. Die Kuppel kommt noch dazu.'], [hk, 'Das ist nur die Kuppel.']];
      weg = ['Zylinder: π · ' + r + '² · ' + h + ' = ' + wH(zyl), 'Halbkugel: ' + fr(2, 3) + ' · π · ' + r + '³ = ' + wH(hk), 'V = ' + wH(zyl) + ' + ' + wH(hk) + ' = ' + wH(soll) + ' cm³'];
    } else {
      var Z3 = zylPrims(r, h, { lab: { h: cm(h), r: cm(r) } });
      prims = Z3.p.concat([{ t: 'd', cls: 'vd', seg: [['M', [-r, h]], ['L', [0, 0]], ['L', [r, h]]] }]);
      soll = zyl.sub(kegH); text = 'Aus einem Holzzylinder wird von oben ein Kegel mit gleichem Radius und gleicher Höhe ausgefräst. Das Volumen des Restkörpers berechnen (exakt mit π):';
      fallen = [[zyl.add(kegH), 'Der Kegel wird herausgenommen – also abziehen, nicht addieren.'], [kegH, 'Das ist das ausgefräste Stück. Gesucht ist, was übrig bleibt.'], [zyl, 'Der Kegel fehlt noch: Zylinder minus Kegel.']];
      weg = ['Zylinder: π · ' + r + '² · ' + h + ' = ' + wH(zyl), 'Kegel: ' + DRITTEL + ' · π · ' + r + '² · ' + h + ' = ' + wH(kegH), 'V = ' + wH(zyl) + ' − ' + wH(kegH) + ' = ' + wH(soll) + ' cm³ (zwei Drittel des Zylinders)'];
    }
    var bild = svg(prims, { k: p.v, aria: { silo: 'Silo: Zylinder mit Radius ' + cm(r) + ' und Höhe ' + cm(h) + ', darauf ein Kegel der Höhe ' + cm(h2), eis: 'Eiswaffel: Kegel mit Höhe ' + cm(h) + ', darauf eine Halbkugel mit Radius ' + cm(r), kuppel: 'Turm: Zylinder mit Höhe ' + cm(h) + ', darauf eine Halbkugel mit Radius ' + cm(r), bohr: 'Zylinder mit Radius ' + cm(r) + ' und Höhe ' + cm(h) + ', von oben kegelförmig ausgefräst' }[p.v], attr: ' data-o="k"', H: 190 });
    var tipp = 'In Teilkörper zerlegen, jedes Volumen einzeln berechnen, dann addieren bzw. abziehen.';
    return { frage: text, term: '', bild: bild, felder: [piFeld('a', '<i>V</i> =', 'cm³')], tipp: tipp, pruefe: function (w) { return pruefPi(w.a, soll, fallen, tipp); },
      loesung: '<i>V</i> = ' + wH(soll) + ' cm³', weg: weg, muster: { a: wT(soll) }, sig: 'm7|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }
  GW.typ({ id: 'm7', op: 'berechnen', afb: 'II', k: ['K2', 'K3'], fehler: ['Ganze Kugel statt Halbkugel', 'Faktor ⅓ beim Kegel vergessen', 'Ausgefrästes Volumen addiert statt abgezogen'],
    nr: 173, titel: 'Zusammengesetzte Körper', jg: 10, lb: '5', thema: 'Raumgeometrie', make: m7,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['silo', 'eis', 'kuppel', 'bohr']), r: r.int(2, 6), h: r.int(3, 12) };
        if (p.v === 'silo') { p.h2 = r.int(2, 6); if (p.h2 > p.h) continue; }
        if (p.v === 'eis' && p.h < 1.5 * p.r) continue;
        if (p.h > 3 * p.r || p.h < p.r * 0.8) continue;
        var a = m7(p); if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== mf – Fehler finden (M10 LB 5) =====
     p = { c: 'kv' (Kegelvolumen) | 'ko' (Kegeloberfläche) | 'kg' (Kugelvolumen) | 'pv' (Pyramidenvolumen), art, r, h, s, a, d (Durchmesser gegeben) } */
  var ARTEN_M = [{ w: 'drittel', h: 'Faktor ' + DRITTEL + ' vergessen' }, { w: 'hoehe', h: 'Höhe statt Mantellinie eingesetzt' }, { w: 'radius', h: 'Durchmesser statt Radius eingesetzt' },
    { w: 'quadrat', h: 'Falsche Hochzahl beim Radius' }, { w: 'rechnen', h: 'Rechenfehler' }];
  function mfZ(p, art) {
    var r = p.r, h = p.h, st = [], k = 0, term;
    function q3(n) { return Q(n, 3); }
    if (p.c === 'kv') {
      term = 'Kegel mit ' + (p.d ? 'Durchmesser d = ' + cm(2 * r) : 'Radius r = ' + cm(r)) + ' und Höhe h = ' + cm(h) + ': Volumen?';
      if (p.d) st.push('r = ' + (2 * r) + ' cm : 2 = ' + r + ' cm');
      var R = art === 'radius' ? 2 * r : r, oh = art === 'drittel', val;
      st.push('V = ' + (oh ? '' : DRITTEL + ' · ') + 'π · r² · h'); if (oh) k = st.length;
      if (art === 'quadrat') { st.push('V = ' + DRITTEL + ' · π · ' + r + ' · ' + h); k = st.length; val = q3(r * h); }
      else { st.push('V = ' + (oh ? '' : DRITTEL + ' · ') + 'π · ' + R + '² · ' + h); if (art === 'radius') k = st.length; val = oh ? Q(R * R * h) : q3(R * R * h); }
      if (art === 'rechnen') { val = q3(2 * r * h); k = st.length + 1; }
      st.push('V = ' + piH(val) + ' cm³');
    } else if (p.c === 'ko') {
      var s = p.s, S = art === 'hoehe' ? h : art === 'rechnen' ? r + h : s;
      term = 'Kegel mit Radius r = ' + cm(r) + ' und Höhe h = ' + cm(h) + ': Oberfläche?';
      st.push('s = ' + rad('r² + h²') + ' = ' + rad(r * r + ' + ' + h * h) + ' = ' + (art === 'rechnen' ? r + ' + ' + h + ' = ' + (r + h) : s) + ' cm'); if (art === 'rechnen') k = 1;
      st.push('O = π · r² + π · r · s');
      st.push('O = π · ' + r + (art === 'quadrat' ? '' : '²') + ' + π · ' + r + ' · ' + S); if (art === 'hoehe' || art === 'quadrat') k = 3;
      var g0 = art === 'quadrat' ? r : r * r;
      st.push('O = ' + piH(g0) + ' + ' + piH(r * S) + ' = ' + piH(g0 + r * S) + ' cm²');
    } else if (p.c === 'kg') {
      term = 'Kugel mit Durchmesser d = ' + cm(2 * r) + ': Volumen?';
      var R2 = art === 'radius' ? 2 * r : r, e = art === 'quadrat' ? '²' : '³';
      st.push('r = ' + (2 * r) + ' cm : 2 = ' + r + ' cm');
      st.push('V = ' + VIER3 + ' · π · r' + e); if (art === 'quadrat') k = 2;
      st.push('V = ' + VIER3 + ' · π · ' + R2 + e); if (art === 'radius') k = 3;
      var v2 = art === 'quadrat' ? Q(4 * r * r, 3) : art === 'rechnen' ? Q(4 * r) : Q(4 * R2 * R2 * R2, 3); if (art === 'rechnen') k = 4;
      st.push('V = ' + piH(v2) + ' cm³');
    } else {
      var a = p.a, G0 = art === 'rechnen' ? 2 * a : a * a;
      term = 'Quadratische Pyramide mit Grundkante a = ' + cm(a) + ' und Höhe h = ' + cm(h) + ': Volumen?';
      st.push('G = a² = ' + (art === 'rechnen' ? a + ' · 2' : a + '²') + ' cm² = ' + G0 + ' cm²'); if (art === 'rechnen') k = 1;
      st.push('V = ' + (art === 'drittel' ? '' : DRITTEL + ' · ') + 'G · h'); if (art === 'drittel') k = 2;
      st.push('V = ' + (art === 'drittel' ? '' : DRITTEL + ' · ') + G0 + ' · ' + h);
      st.push('V = ' + wH(W(art === 'drittel' ? Q(G0 * h) : Q(G0 * h, 3))) + ' cm³');
    }
    return { term: term, z: st, k: k };
  }
  var MF_ARTEN = { kv: ['drittel', 'quadrat', 'rechnen', 'radius'], ko: ['hoehe', 'rechnen', 'quadrat'], kg: ['radius', 'quadrat', 'rechnen'], pv: ['drittel', 'rechnen'] };
  function mf(p) {
    var f = mfZ(p, p.art), ok = mfZ(p, '');
    return GW.fehlerAufgabe({ term: f.term, schritte: f.z, k: f.k, art: p.art, arten: ARTEN_M, richtig: ok.z, sig: 'mf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'mf', op: 'Fehler finden', afb: 'II', k: ['K1', 'K6'], fehler: ['Faktor ⅓ vergessen', 'Höhe statt Mantellinie in M = π · r · s', 'Durchmesser statt Radius eingesetzt'],
    nr: 174, titel: 'Fehler finden: Körperberechnung', jg: 10, lb: '5', thema: 'Raumgeometrie', make: mf,
    gen: function (r) {
      var c = r.pick(['kv', 'kv', 'ko', 'kg', 'pv']), p = { c: c };
      if (c === 'kv') { p.d = r.chance(0.6); p.art = r.pick(MF_ARTEN.kv.slice(0, p.d ? 4 : 3)); p.r = r.int(3, 6); p.h = r.int(2, 9); }
      else if (c === 'ko') { var t = r.pick(TRIPEL.slice(0, 8)); p.r = t[0]; p.h = t[1]; p.s = t[2]; p.art = r.pick(MF_ARTEN.ko); }
      else if (c === 'kg') { p.art = r.pick(MF_ARTEN.kg); p.r = p.art === 'rechnen' ? r.pick([2, 4, 5]) : r.int(2, 5); }   // r = 3: 4πr = ⁴⁄₃πr² (Fehlerart nicht eindeutig)
      else { p.a = r.int(3, 9); p.h = 3 * r.int(1, 4); p.art = r.pick(MF_ARTEN.pv); }
      return mf(p);
    } });

  /* ===== me – Entscheiden und begründen (M10 LB 5) =====
     p = { v: 'skal' | 'cav' | 'drittel' | 'mant', … } */
  var SKAL = { kugelV: ['den Radius einer Kugel', 'ihr Volumen', 'V = ' + VIER3 + ' · π · r³', 'r', 3], kugelO: ['den Radius einer Kugel', 'ihre Oberfläche', 'O = 4 · π · r²', 'r', 2],
    kegelR: ['den Radius eines Kegels', 'sein Volumen', 'V = ' + DRITTEL + ' · π · r² · h', 'r', 2], kegelH: ['die Höhe eines Kegels', 'sein Volumen', 'V = ' + DRITTEL + ' · π · r² · h', 'h', 1],
    zylR: ['den Radius eines Zylinders', 'sein Volumen', 'V = π · r² · h', 'r', 2] };
  function me(p) {
    var o;
    if (p.v === 'skal') {
      var S = SKAL[p.b], k = p.k, e = S[4], c = p.c, wahr = c === Math.pow(k, e), pot = e === 1 ? S[3] : S[3] + (e === 2 ? '²' : '³'), ec = Math.round(Math.log(c) / Math.log(k));
      var gross = S[1].replace(/^(ihr|ihre|sein) /, ''), Gross = gross.charAt(0).toUpperCase() + gross.slice(1);
      var G;
      if (wahr) G = e === 1 ? 'Ein Körper ist dreidimensional, also wächst das Volumen mit der dritten Potenz – nicht nur ' + k + '-fach.' : 'Nur ein Maß wird verändert, alles andere bleibt gleich – deshalb wird ' + S[1] + ' nur ' + k + '-mal so groß.';
      else G = ec === 1 ? 'In der Formel wird mit ' + S[3] + ' multipliziert – also wächst ' + S[1] + ' im gleichen Verhältnis wie ' + S[3] + '.' : ec === 2 ? 'Wie beim Flächeninhalt eines Kreises (π · r²) wächst es mit dem Quadrat: ' + k + '² = ' + k * k + '.' : 'Ein Körper ist dreidimensional, also wächst es mit der dritten Potenz: ' + k + '³ = ' + k * k * k + '.';
      o = { aussage: (k === 2 ? 'Verdoppelt' : 'Verdreifacht') + ' man ' + S[0] + ', so wird ' + S[1] + ' ' + c + '-mal so groß.', wahr: wahr,
        R: 'In ' + S[2] + ' steht ' + pot + ': Mit dem ' + k + '-fachen ' + (S[3] === 'r' ? 'Radius' : 'der Höhe') + ' wird ' + S[1] + ' ' + k + (e > 1 ? (e === 2 ? '²' : '³') + ' = ' + Math.pow(k, e) : '') + '-mal so groß.',
        G: G, S: 'Die Zahl π ändert sich dabei nicht.', warumS: 'Das stimmt, sagt aber nichts darüber, wie stark sich ' + S[1] + ' ändert.',
        weg: ['Beispiel mit ' + S[3] + ' = 1 und ' + S[3] + ' = ' + k + ': ' + Gross + ' wird ' + Math.pow(k, e) + '-mal so groß (' + pot + ').', 'Die Aussage ist ' + (wahr ? 'wahr.' : 'falsch.')] };
    } else if (p.v === 'cav') {
      var K = { prisma: ['Ein schiefes Prisma', 'ein gerades Prisma', 'Die Seitenflächen eines schiefen Prismas sind Parallelogramme.'], kegel: ['Ein schiefer Kegel', 'ein gerader Kegel', 'Ein schiefer Kegel ist kein Rotationskörper.'], zyl: ['Ein schiefer Zylinder', 'ein gerader Zylinder', 'Ein schiefer Zylinder ist kein Rotationskörper.'] }[p.b];
      var rel = p.rel, wahr2 = rel === 'gleich';
      o = { aussage: K[0] + ' hat ' + (rel === 'gleich' ? 'dasselbe Volumen wie ' : rel === 'kleiner' ? 'ein kleineres Volumen als ' : 'ein größeres Volumen als ') + K[1] + ' mit gleicher Grundfläche und gleicher Höhe.', wahr: wahr2,
        R: 'Prinzip von Cavalieri: In jeder Höhe sind die Querschnitte gleich groß, also sind auch die Volumina gleich (V = G · h' + (p.b === 'kegel' ? ' · ' + DRITTEL : '') + ').',
        G: rel === 'kleiner' ? 'Der Körper ist gekippt, dadurch geht Volumen verloren.' : 'Der schiefe Körper hat längere Seitenkanten bzw. Mantellinien, also mehr Volumen.',
        S: K[2], warumS: 'Das stimmt zwar, hat aber mit dem Volumen nichts zu tun.',
        weg: ['Querschnitte in gleicher Höhe sind gleich groß (Cavalieri) ⇒ gleiches Volumen.', 'Die Aussage ist ' + (wahr2 ? 'wahr.' : 'falsch.')] };
    } else if (p.v === 'drittel') {
      var D = { pyr: ['Eine Pyramide hat ein Drittel des Volumens eines Prismas', true], kegelH: ['Ein Kegel hat die Hälfte des Volumens eines Zylinders', false], zyl3: ['Ein Zylinder hat das Dreifache des Volumens eines Kegels', true], pyr2: ['Eine Pyramide hat die Hälfte des Volumens eines Prismas', false] }[p.b];
      o = { aussage: D[0] + ' mit gleicher Grundfläche und gleicher Höhe.', wahr: D[1],
        R: 'Pyramide und Kegel: V = ' + DRITTEL + ' · G · h; Prisma und Zylinder: V = G · h. Bei gleichem G und h ist das Verhältnis 1 : 3.',
        G: D[1] ? 'Zur Spitze hin wird der Körper schmaler, im Mittel ist er etwa halb so breit – also hat er die Hälfte des Volumens, nicht ein Drittel.' : 'Zur Spitze hin wird der Körper schmaler, im Mittel ist er etwa halb so breit – also stimmt die Hälfte.',
        S: 'Pyramide und Kegel laufen in einer Spitze zusammen.', warumS: 'Das stimmt, erklärt aber nicht, welcher Anteil des Volumens es ist.',
        weg: ['V(Spitzkörper) : V(Prisma bzw. Zylinder) = ' + DRITTEL + ' · G · h : G · h = 1 : 3', 'Die Aussage ist ' + (D[1] ? 'wahr.' : 'falsch.')] };
    } else {
      o = p.b === 'h' ? { aussage: 'Die Mantellinie eines Kegels ist immer länger als seine Höhe.', wahr: true,
        R: 'Höhe, Radius und Mantellinie bilden ein rechtwinkliges Dreieck mit s als Hypotenuse: s² = r² + h² > h², also s > h.',
        G: 'Bei einem sehr spitzen Kegel ist die Höhe länger als die Mantellinie.', S: 'Die Mantellinie liegt auf dem Mantel.', warumS: 'Das stimmt, vergleicht aber nicht die Längen.',
        weg: ['s² = r² + h² > h² (r > 0)', 'Die Aussage ist wahr.'] }
        : { aussage: 'Die Mantellinie eines Kegels ist immer länger als Radius und Höhe zusammen.', wahr: false,
        R: 'Im Dreieck aus r, h und s ist jede Seite kürzer als die beiden anderen zusammen, z. B. r = 3, h = 4: s = 5 < 7.',
        G: 's ist die Hypotenuse und damit die längste Strecke – also länger als r und h zusammen.', S: 'Die Mantellinie ist immer länger als die Höhe.', warumS: 'Das stimmt, aber verglichen wird hier mit r + h, nicht mit h allein.',
        weg: ['Beispiel r = 3 cm, h = 4 cm: s = 5 cm < 3 cm + 4 cm', 'Die Aussage ist falsch.'] };
    }
    o.sig = 'me|' + JSON.stringify(p); o.daten = p;
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'me', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Doppelter Radius = doppeltes Volumen angenommen', 'Schiefe Körper für kleiner gehalten (Cavalieri)', 'Verhältnis 1 : 3 von Pyramide und Prisma nicht gekannt'],
    nr: 175, titel: 'Wahr oder falsch? Körper', jg: 10, lb: '5', thema: 'Raumgeometrie', make: me,
    gen: function (r) {
      var v = r.pick(['skal', 'skal', 'skal', 'cav', 'drittel', 'mant']), p = { v: v, mix: r.int(0, 1e9) };
      if (v === 'skal') { p.b = r.pick(Object.keys(SKAL)); p.k = r.pick([2, 3]); p.c = Math.pow(p.k, r.pick([1, 2, 3])); }
      else if (v === 'cav') { p.b = r.pick(['prisma', 'kegel', 'zyl']); p.rel = r.pick(['gleich', 'kleiner', 'groesser']); }
      else if (v === 'drittel') p.b = r.pick(['pyr', 'kegelH', 'zyl3', 'pyr2']);
      else p.b = r.pick(['h', 'rh']);
      return me(p);
    } });

  /* ===== mu – Umkehraufgabe: Körper zu vorgegebenem Volumen (M10 LB 5, AFB III) =====
     p = { v: 'k' (Kegel) | 'z' (Zylinder) | 'p' (quadratische Pyramide), r0, h0 } – jede passende Wahl zählt */
  function mu(p) {
    var r0 = p.r0, h0 = p.h0, fak = p.v === 'z' ? Q(1) : Q(1, 3), V = fak.mul(Q(r0 * r0 * h0)), name = { k: 'Kegel', z: 'Zylinder', p: 'quadratische Pyramide' }[p.v];
    var x = p.v === 'p' ? 'a' : 'r', Vh = p.v === 'p' ? z(V) + ' cm³' : piH(V) + ' cm³';
    var felder = [{ id: 'r', art: 'zahl', vor: p.v === 'p' ? '<i>a</i> =' : '<i>r</i> =', nach: 'cm' }, { id: 'h', art: 'zahl', vor: '<i>h</i> =', nach: 'cm' }];
    var bed = (p.v === 'z' ? '' : DRITTEL + ' · ') + (p.v === 'p' ? 'a² · h = ' + z(V) : 'π · r² · h = ' + piH(V));
    var tipp = 'Bedingung aufstellen: ' + bed + '. Ein Maß frei wählen, das andere ausrechnen.';
    function lese(w) { var a = GW.pruefZahl(w.r, Q(1)), b = GW.pruefZahl(w.h, Q(1)); if (a.ungueltig) return a; if (b.ungueltig) return b; return { r: a.z.q, h: b.z.q }; }
    return {
      frage: (p.v === 'p' ? 'Eine quadratische Pyramide' : 'Einen ' + name) + ' mit dem Volumen ' + Vh + ' angeben: ' + (p.v === 'p' ? 'Grundkante' : 'Radius') + ' und Höhe wählen (jede passende Wahl zählt).',
      term: '<i>V</i> = ' + Vh, felder: felder, tipp: tipp,
      pruefe: function (w) {
        var l = lese(w); if (l.ungueltig) return l;
        if (l.r.n <= 0 || l.h.n <= 0) return { ok: false, tipp: 'Längen müssen positiv sein.' };
        var v = fak.mul(l.r).mul(l.r).mul(l.h);
        if (v.eq(V)) return { ok: true };
        if (p.v !== 'z' && l.r.mul(l.r).mul(l.h).eq(V)) return { ok: false, tipp: 'Das wäre ein ' + (p.v === 'p' ? 'Prisma (Quader)' : 'Zylinder') + '. Bei ' + (p.v === 'p' ? 'der Pyramide' : 'dem Kegel') + ' kommt der Faktor ' + DRITTEL + ' dazu: ' + bed + '.' };
        if (fak.mul(l.r).mul(l.h).eq(V)) return { ok: false, tipp: (p.v === 'p' ? 'Die Grundkante' : 'Der Radius') + ' wird quadriert: ' + bed + '.' };
        return { ok: false, tipp: 'Mit diesen Maßen ist das Volumen ' + (p.v === 'p' ? z(v) : piH(v)) + ' cm³, nicht ' + Vh + '. ' + tipp };
      },
      loesung: 'z. B. ' + x + ' = ' + r0 + ' cm, h = ' + h0 + ' cm', weg: ['Bedingung: ' + bed, 'Wähle ' + x + ' = ' + r0 + ' cm: ' + (p.v === 'z' ? '' : DRITTEL + ' · ') + (p.v === 'p' ? '' : 'π · ') + r0 + '² · h = ' + (p.v === 'p' ? z(V) : piH(V)) + ' ⇒ h = ' + h0 + ' cm', 'Jede andere Wahl, die die Bedingung erfüllt, ist auch richtig.'],
      muster: { r: String(r0), h: String(h0) }, stoer: { r: String(r0), h: String(2 * h0) }, sig: 'mu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'mu', op: 'Beispiel angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['Faktor ⅓ vergessen (Zylinder bzw. Prisma statt Kegel bzw. Pyramide)', 'Radius nicht quadriert', 'Kein Maß frei gewählt'],
    nr: 176, titel: 'Umkehraufgabe: Körper zum Volumen', jg: 10, lb: '5', thema: 'Raumgeometrie', make: mu,
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['k', 'k', 'z', 'p']), r0: r.int(2, 6), h0: r.int(2, 9) };
        if (p.v !== 'z' && (p.r0 * p.r0 * p.h0) % 3) continue;
        return mu(p);
      }
    } });
  /* ===== Paket 15a: Jgst. 8 LB 7 – Kreis und Zylinder (j1 Kreis, j2 Kreisteile, j3 Zylindervolumen, j4 Zylinderoberfläche) =====
     Ohne Taschenrechner: Ergebnisse exakt als Vielfaches von π (Taste π). Skizzen maßstäblich wie oben. */
  function kreisBild(r, o) {
    o = o || {}; var L = o.lab || {}, Mi = [0, 0], R = [r, 0], Li = [-r, 0], p = [{ t: 'kreis', cls: 'fl', c: Mi, r: r }];
    if (L.d) { p.push({ t: 'line', cls: 'st', a: Li, b: R }, { t: 'dot', cls: 'pk', c: Mi, r: 2.5 }, lab(L.d, 'd', Mi, 0, -8, 'm')); }
    else { p.push({ t: 'line', cls: 'st', a: Mi, b: R }, { t: 'dot', cls: 'pk', c: Mi, r: 2.5 }); if (L.r) p.push(lab(L.r, 'r', mitte(Mi, R), 0, -8, 'm')); }
    return svg(p, { k: 'kreis', pkt: { M: Mi, R: R }, W: 170, H: 170, aria: o.aria || 'Kreis', attr: ' data-o="k"' });
  }
  function antG(al) { var a = al, b = 360, t; while (b) { t = a % b; a = b; b = t; } return al === 360 ? '1' : fr(al / a, 360 / a); }   // Anteil α/360° gekürzt
  function sektorBild(r, al, L) {
    var c = [0, 0], a1 = 90 - al / 2, a2 = 90 + al / 2, p = [];
    function pt(w) { return [r * Math.cos(w * Math.PI / 180), r * Math.sin(w * Math.PI / 180)]; }
    p.push({ t: 'kreis', cls: 'vd', c: c, r: r }, { t: 'sek', cls: 'fl', c: c, r: r, a1: a1, a2: a2 });
    p.push({ t: 'bogen', cls: 'ra', c: c, r: 20, p1: pt(a1), p2: pt(a2), gross: al > 180 }, { t: 'dot', cls: 'pk', c: c, r: 2.5 });
    if (L.r) { var sg = al > 180 ? -1 : 1, nx = sg * Math.sin(a1 * Math.PI / 180), ny = sg * Math.cos(a1 * Math.PI / 180);   // Normale (Bildschirm-y nach unten): bis 180° nach außen, sonst in den Sektor
      p.push(lab(L.r, 'r', mitte(c, pt(a1)), r1(12 * nx), r1(12 * ny + 5), nx >= 0.2 ? '' : nx <= -0.2 ? 'e' : 'm')); }
    if (L.al) p.push(al >= 90 ? lab(L.al, 'al', [0, (al < 150 ? 0.62 : 0.42) * r], 0, 4, 'm') : lab(L.al, 'al', c, 0, 26, 'm'));
    if (L.b) p.push(lab(L.b, 'b', pt(90), 0, -8, 'm'));
    return svg(p, { k: 'sektor', pkt: { M: c, A: pt(a1), B: pt(a2) }, W: 190, H: 190, bh: 250, aria: 'Kreissektor mit Radius r und Mittelpunktswinkel α; der Rest des Kreises gestrichelt', attr: ' data-o="k"' });
  }
  function ringBild(R, r, L) {
    var c = [0, 0], p = [{ t: 'd', cls: 'fl', att: ' fill-rule="evenodd"', pts: [[-R, -R], [R, R]], seg: [['M', [-R, 0]], ['A', R, R, 1, 0, [R, 0]], ['A', R, R, 1, 0, [-R, 0]], ['M', [-r, 0]], ['A', r, r, 1, 0, [r, 0]], ['A', r, r, 1, 0, [-r, 0]], ['Z']] }];
    var w = 150 * Math.PI / 180, Ra = [R * Math.cos(w), R * Math.sin(w)];
    p.push({ t: 'dot', cls: 'pk', c: c, r: 2.5 }, { t: 'line', cls: 'st', a: c, b: [r, 0] }, { t: 'line', cls: 'st', a: c, b: Ra });
    p.push(lab(L.r, 'r', [r / 2, 0], 0, -5, 'm'), lab(L.R, 'R', [(R + r) / 2 * Math.cos(w), (R + r) / 2 * Math.sin(w)], 5, -8, 'm'));
    return svg(p, { k: 'ring', pkt: { M: c, I: [r, 0], A: Ra }, W: 180, H: 180, aria: 'Kreisring mit Außenradius R und Innenradius r', attr: ' data-o="k"' });
  }
  function zylBild(r, h, o) {
    o = o || {}; var L = o.lab || {}, z0 = zylPrims(r, h, { lab: { h: L.h }, hKey: 'h' }), p = z0.p, M1 = [0, h], L1 = [-r, h], R1 = [r, h], oben = [0, h + 0.35 * r];
    p.push({ t: 'line', cls: 'st', a: L.d ? L1 : M1, b: R1 }, { t: 'dot', cls: 'pk', c: M1, r: 2.5 });
    if (L.d) p.push(lab(L.d, 'd', oben, 0, -7, 'm')); else if (L.r) p.push(lab(L.r, 'r', [r / 2, oben[1]], 0, -7, 'm'));
    return svg(p, { k: 'zyl', pkt: z0.pkt, W: 230, aria: o.aria || 'Schrägbild eines Zylinders', attr: ' data-o="k"' });
  }
  function zylNetzBild(r, h, L) {   // Mantel-Rechteck (Länge 2πr) mit Grund- und Deckkreis
    var u = 2 * Math.PI * r, p = [];
    p.push({ t: 'poly', cls: 'fl', pts: [[0, 0], [u, 0], [u, h], [0, h]] }, { t: 'kreis', cls: 'fl f2', c: [u / 2, h + r], r: r }, { t: 'kreis', cls: 'fl f2', c: [u / 2, -r], r: r });
    p.push({ t: 'line', cls: 'st', a: [u / 2, -r], b: [u / 2 + r, -r] }, { t: 'dot', cls: 'pk', c: [u / 2, -r], r: 2.5 });
    p.push(lab(L.r, 'r', [u / 2 + r, -r], 8, 5, ''), lab(L.h, 'h', [u, h / 2], 8, 5, ''), lab(L.u, 'u', [u / 2, 0], 0, -9, 'm'));
    return svg(p, { k: 'zylnetz', pkt: { A: [0, 0], B: [u, 0], C: [u, h], K: [u / 2, -r], R: [u / 2 + r, -r] }, bw: 390, bh: 260, W: 300, H: 220, aria: 'Netz eines Zylinders: Rechteck (Mantel) mit Höhe h, oben und unten je ein Kreis mit Radius r', attr: ' data-o="k"' });
  }
  function piErg(id, p, soll, fallen, tipp, feld, frage, term, bild, weg) {
    return { frage: frage, term: term || '', bild: bild, felder: [feld], tipp: tipp, pruefe: function (w) { return pruefPi(w.a, soll, fallen, tipp); },
      loesung: feld.vor + ' ' + wH(soll) + ' ' + feld.nach, weg: weg, muster: { a: wT(soll) }, sig: id + '|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }
  function zahlErg(id, p, soll, fallen, tipp, feld, frage, term, bild, weg) {
    return { frage: frage, term: term || '', bild: bild, felder: [feld], tipp: tipp,
      pruefe: function (w) { var e = GW.pruefZahl(w.a, Q(soll)); if (e.ungueltig || e.ok) return e; for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && W(e.z.q).eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] }; return { ok: false, tipp: tipp }; },
      loesung: feld.vor + ' ' + z(soll) + (feld.nach === '°' ? '' : ' ') + feld.nach, weg: weg, muster: { a: String(soll) }, sig: id + '|' + JSON.stringify(p), daten: p, fallenW: fallen };
  }

  /* ===== j1 – Umfang und Flächeninhalt des Kreises (M8 LB 7) – p = { v: 'U'|'Ud'|'A'|'Ad'|'rU'|'rA', r } ===== */
  function j1(p) {
    var r = p.r, d = 2 * r, U = Wp(d), A = Wp(r * r), mitD = p.v === 'Ud' || p.v === 'Ad', bild = kreisBild(r, { lab: mitD ? { d: 'd = ' + cm(d) } : { r: p.v[0] === 'r' ? 'r = ?' : 'r = ' + cm(r) }, aria: mitD ? 'Kreis mit Durchmesser ' + cm(d) : p.v[0] === 'r' ? 'Kreis, Radius r gesucht' : 'Kreis mit Radius ' + cm(r) });
    if (p.v === 'U' || p.v === 'Ud') {
      var f = [[A, 'Das ist der Flächeninhalt (π · r²). Gesucht ist der Umfang: u = 2 · π · r.'], [Wp(r), 'u = 2 · π · r – die 2 fehlt (oder: u = π · d).']];
      if (p.v === 'Ud') f = [[Wp(2 * d), 'Mit dem Durchmesser gilt u = π · d (2 · r = d schon enthalten).'], [Wp(r * r), 'Das ist der Flächeninhalt. Gesucht ist der Umfang: u = π · d.'], [Wp(d * d), 'Gesucht ist der Umfang: u = π · d, nicht π · d².']];
      return piErg('j1', p, U, f, 'u = 2 · π · r = π · d.', piFeld('a', '<i>u</i> =', 'cm'), 'Den Umfang des Kreises berechnen (exakt mit π):', '', bild,
        p.v === 'Ud' ? ['u = π · d = π · ' + d + ' cm = ' + wH(U) + ' cm' + ungef(U, 'cm')] : ['u = 2 · π · r = 2 · π · ' + r + ' cm = ' + wH(U) + ' cm' + ungef(U, 'cm')]);
    }
    if (p.v === 'A' || p.v === 'Ad') {
      var g = [[U, 'Das ist der Umfang (2 · π · r). Gesucht ist der Flächeninhalt: A = π · r².'], [Wp(2 * r * r), 'A = π · r², nicht 2 · π · r².']];
      if (p.v === 'Ad') g.push([Wp(d * d), 'In die Formel kommt der Radius: r = ' + d + ' cm : 2 = ' + r + ' cm.']);
      return piErg('j1', p, A, g, 'A = π · r² (r² = r · r).', piFeld('a', '<i>A</i> =', 'cm²'), 'Den Flächeninhalt des Kreises berechnen (exakt mit π):', '', bild,
        (p.v === 'Ad' ? ['r = ' + d + ' cm : 2 = ' + r + ' cm'] : []).concat(['A = π · r² = π · ' + r + '² cm² = ' + wH(A) + ' cm²' + ungef(A, 'cm²')]));
    }
    if (p.v === 'rU') return zahlErg('j1', p, r, [[W(d), 'Das ist der Durchmesser (u : π). Gesucht ist der Radius: r = u : (2π).'], [W(r * r), 'Aus dem Umfang: r = u : (2π), keine Wurzel nötig.']],
      'u = 2 · π · r nach r auflösen: r = u : (2π).', { id: 'a', art: 'zahl', vor: '<i>r</i> =', nach: 'cm' }, 'Ein Kreis hat diesen Umfang. Seinen Radius berechnen:', '<i>u</i> = ' + wH(U) + ' cm', bild,
      ['2 · π · r = ' + wH(U) + ' cm | : 2π', 'r = ' + r + ' cm']);
    return zahlErg('j1', p, r, [[W(r * r), 'Das ist r². Noch die Wurzel ziehen.'], [W(d), 'Das ist der Durchmesser. Gesucht ist der Radius.'], [W(Q(r * r, 2)), 'Durch π teilen, nicht durch 2π: A = π · r².']],
      'A = π · r² nach r auflösen: r² = A : π, dann die Wurzel ziehen.', { id: 'a', art: 'zahl', vor: '<i>r</i> =', nach: 'cm' }, 'Ein Kreis hat diesen Flächeninhalt. Seinen Radius berechnen:', '<i>A</i> = ' + wH(A) + ' cm²', bild,
      ['π · r² = ' + wH(A) + ' cm² | : π', 'r² = ' + r * r, 'r = ' + r + ' cm (denn ' + r + '² = ' + r * r + ')']);
  }
  GW.typ({ id: 'j1', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Umfang- und Flächenformel verwechselt', 'Durchmesser statt Radius eingesetzt', 'r² als 2 · r gerechnet'],
    nr: 177, titel: 'Kreis: Umfang und Flächeninhalt', jg: 8, lb: '7', thema: 'Kreis und Zylinder', make: j1,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['U', 'U', 'Ud', 'A', 'A', 'Ad', 'rU', 'rA']), p = { v: v, r: r.int(v === 'rA' ? 2 : 1, 12) };
        if (p.r === 1 && v !== 'U') continue;
        var a = j1(p), s = GW.leseWurzel(a.muster.a).w; if (koll(s, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== j2 – Kreisteile: Bogen, Sektor, Ring (M8 LB 7) – p = { v: 'b'|'As'|'al'|'ring', r, al, R } ===== */
  function j2(p) {
    if (p.v === 'ring') {
      var R = p.R, r = p.r, A = Wp(R * R - r * r), bild = ringBild(R, r, { R: 'R', r: 'r' });
      return piErg('j2', p, A, [[Wp((R - r) * (R - r)), '(R − r)² ist nicht R² − r². Erst beide Kreisflächen berechnen, dann subtrahieren.'], [Wp(R * R + r * r), 'Der innere Kreis fehlt – seine Fläche abziehen, nicht addieren.'],
        [Wp(2 * (R - r)), 'Das ist ein Unterschied von Umfängen. Gesucht ist die Fläche: A = π · R² − π · r².'], [Wp(R * R), 'Das ist der ganze Kreis. Das Loch (innerer Kreis) noch abziehen.']],
        'Ringfläche = großer Kreis − kleiner Kreis: A = π · R² − π · r².', piFeld('a', '<i>A</i> =', 'cm²'), 'Den Flächeninhalt des Kreisrings berechnen (exakt mit π):', '<i>R</i> = ' + cm(R) + ', <i>r</i> = ' + cm(r), bild,
        ['A = π · R² − π · r² = π · ' + R * R + ' cm² − π · ' + r * r + ' cm² = ' + wH(A) + ' cm²' + ungef(A, 'cm²')]);
    }
    var rr = p.r, al = p.al, b = Wp(Q(al * rr, 180)), As = Wp(Q(al * rr * rr, 360)), ant = antG(al) + ' · ', rL = 'r', rT = '<i>r</i> = ' + cm(rr);
    if (p.v === 'b') return piErg('j2', p, b, [[As, 'Das ist die Sektorfläche. Gesucht ist die Bogenlänge: b = α/360° · 2 · π · r.'], [Wp(2 * rr), 'Das ist der ganze Umfang. Davon nur den Anteil α/360° nehmen.'], [Wp(Q(al * rr, 360)), 'Beim Bogen 2 · π · r verwenden (Umfang), nicht π · r.']],
      'Der Bogen ist der Anteil α/360° vom Umfang: b = α/360° · 2 · π · r.', piFeld('a', '<i>b</i> =', 'cm'), 'Die Länge des Kreisbogens b berechnen (exakt mit π):', rT, sektorBild(rr, al, { r: rL, al: 'α = ' + al + '°', b: 'b = ?' }),
      ['Anteil: α/360° = ' + antG(al), 'b = ' + ant + '2 · π · ' + rr + ' cm = ' + wH(b) + ' cm' + ungef(b, 'cm')]);
    if (p.v === 'As') return piErg('j2', p, As, [[b, 'Das ist die Bogenlänge. Gesucht ist die Fläche: A = α/360° · π · r².'], [Wp(rr * rr), 'Das ist der ganze Kreis. Davon nur den Anteil α/360° nehmen.'], [Wp(Q(al * rr, 360)), 'Beim Flächeninhalt steht r² (r · r).']],
      'Der Sektor ist der Anteil α/360° vom ganzen Kreis: A = α/360° · π · r².', piFeld('a', '<i>A</i> =', 'cm²'), 'Den Flächeninhalt des Kreissektors berechnen (exakt mit π):', rT, sektorBild(rr, al, { r: rL, al: 'α = ' + al + '°' }),
      ['Anteil: α/360° = ' + antG(al), 'A = ' + ant + 'π · ' + rr + '² cm² = ' + wH(As) + ' cm²' + ungef(As, 'cm²')]);
    return zahlErg('j2', p, al, [[W(Q(al, 2)), 'Der ganze Umfang ist 2 · π · r. Anteil = b : (2 · π · r), dann · 360°.'], [W(360 - al), 'Das ist der Winkel des restlichen Kreises.']],
      'Anteil am Umfang: b : (2 · π · r) – dieser Anteil von 360° ist α.', { id: 'a', art: 'zahl', vor: 'α =', nach: '°' }, 'Den Mittelpunktswinkel α des Kreissektors berechnen:', '<i>b</i> = ' + wH(b) + ' cm, ' + rT, sektorBild(rr, al, { r: rL, al: 'α = ?' }),
      ['Umfang: u = 2 · π · ' + rr + ' cm = ' + wH(Wp(2 * rr)) + ' cm', 'Anteil: b : u = ' + antG(al), 'α = ' + antG(al) + ' · 360° = ' + al + '°']);
  }
  GW.typ({ id: 'j2', op: 'berechnen', afb: 'II', k: ['K4', 'K5'], fehler: ['Anteil α/360° vergessen', 'Bogenlänge und Sektorfläche verwechselt', '(R − r)² statt R² − r² beim Kreisring'],
    nr: 178, titel: 'Kreisteile: Bogen, Sektor, Ring', jg: 8, lb: '7', thema: 'Kreis und Zylinder', make: j2,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['b', 'b', 'As', 'As', 'al', 'ring']), p = { v: v };
        if (v === 'ring') { p.R = r.int(3, 10); p.r = r.int(1, p.R - 1); if (3 * p.r < p.R) continue; }
        else {
          p.al = r.pick([30, 45, 60, 72, 90, 120, 135, 144, 150, 180, 216, 240, 270, 300]); p.r = r.int(2, 12);
          if (v === 'As' ? (p.al * p.r * p.r) % 180 : (p.al * p.r) % 90) continue;
        }
        var a = j2(p), s = GW.leseWurzel(a.muster.a).w; if (koll(s, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== j3 – Volumen des Zylinders (M8 LB 7) – p = { v: 'V'|'Vd'|'h', r, h } ===== */
  function j3(p) {
    var r = p.r, h = p.h, d = 2 * r, V = Wp(r * r * h);
    if (p.v === 'h') return zahlErg('j3', p, h, [[W(r * h), 'Durch die Grundfläche π · r² teilen (r² = ' + r * r + '), nicht durch π · r.'], [W(r * r * h * 2), 'Teilen statt malnehmen: h = V : (π · r²).']].filter(function (f) { return !f[0].eq(W(h)); }),
      'V = G · h mit G = π · r². Also h = V : (π · r²).', { id: 'a', art: 'zahl', vor: '<i>h</i> =', nach: 'cm' }, 'Ein Zylinder hat dieses Volumen. Seine Höhe berechnen:', '<i>V</i> = ' + wH(V) + ' cm³',
      zylBild(r, h, { lab: { r: 'r = ' + cm(r), h: 'h = ?' }, aria: 'Zylinder mit Radius ' + cm(r) + ', Höhe h gesucht' }),
      ['Grundfläche: G = π · ' + r + '² cm² = ' + wH(Wp(r * r)) + ' cm²', 'h = V : G = ' + wH(V) + ' : ' + wH(Wp(r * r)) + ' = ' + h + ' cm']);
    var f = [[Wp(2 * r * h), 'Das ist der Mantel (2 · π · r · h). Gesucht ist das Volumen: V = π · r² · h.'], [Wp(r * h), 'Beim Volumen steht r² (Grundfläche π · r²).'], [Wp(Q(r * r * h, 3)), 'Kein Drittel: V = G · h wie beim Prisma.']];
    if (p.v === 'Vd') f.push([Wp(d * d * h), 'In die Formel kommt der Radius: r = ' + d + ' cm : 2.']);
    return piErg('j3', p, V, f, 'V = G · h = π · r² · h.', piFeld('a', '<i>V</i> =', 'cm³'), 'Das Volumen des Zylinders berechnen (exakt mit π):', '',
      zylBild(r, h, { lab: p.v === 'Vd' ? { d: 'd = ' + cm(d), h: 'h = ' + cm(h) } : { r: 'r = ' + cm(r), h: 'h = ' + cm(h) }, aria: 'Zylinder mit ' + (p.v === 'Vd' ? 'Durchmesser ' + cm(d) : 'Radius ' + cm(r)) + ' und Höhe ' + cm(h) }),
      (p.v === 'Vd' ? ['r = ' + d + ' cm : 2 = ' + r + ' cm'] : []).concat(['V = π · r² · h = π · ' + r + '² · ' + h + ' cm³ = ' + wH(V) + ' cm³' + ungef(V, 'cm³')]));
  }
  GW.typ({ id: 'j3', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['π · r · h statt π · r² · h', 'Durchmesser statt Radius eingesetzt', 'Volumen mit Mantelfläche verwechselt'],
    nr: 179, titel: 'Zylinder: Volumen', jg: 8, lb: '7', thema: 'Kreis und Zylinder', make: j3,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['V', 'V', 'Vd', 'h']), p = { v: v, r: r.int(1, 8), h: r.int(2, 15) };
        if (p.h < 0.5 * p.r || p.h > 4 * p.r) continue;
        if (v === 'h' && p.r === 1) continue;
        var a = j3(p), s = GW.leseWurzel(a.muster.a).w; if (koll(s, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== j4 – Mantel und Oberfläche des Zylinders (M8 LB 7) – p = { v: 'M'|'O'|'Od'|'oD'|'u', r, h } ===== */
  function j4(p) {
    var r = p.r, h = p.h, d = 2 * r, M_ = Wp(2 * r * h), G2 = Wp(2 * r * r), O = Wp(2 * r * r + 2 * r * h), bild;
    if (p.v === 'u') return piErg('j4', p, Wp(2 * r), [[Wp(r), 'Die Länge ist der ganze Umfang des Kreises: 2 · π · r.'], [Wp(r * r), 'Das ist die Kreisfläche. Das Rechteck wird um den Kreis gewickelt – seine Länge ist der Umfang.'], [W(h), 'Das ist die Höhe (die andere Seite des Rechtecks).']],
      'Das Rechteck wird um den Grundkreis gewickelt: Seine Länge ist der Kreisumfang.', piFeld('a', 'Länge =', 'cm'), 'Im Netz des Zylinders: Wie lang muss das Rechteck (der Mantel) sein? (exakt mit π)', '',
      zylNetzBild(r, h, { r: 'r = ' + cm(r), h: 'h = ' + cm(h), u: 'Länge = ?' }), ['Die Rechtecklänge ist der Umfang des Grundkreises: u = 2 · π · ' + r + ' cm = ' + wH(Wp(2 * r)) + ' cm' + ungef(Wp(2 * r), 'cm')]);
    bild = zylBild(r, h, { lab: p.v === 'Od' ? { d: 'd = ' + cm(d), h: 'h = ' + cm(h) } : { r: 'r = ' + cm(r), h: 'h = ' + cm(h) }, aria: 'Zylinder mit ' + (p.v === 'Od' ? 'Durchmesser ' + cm(d) : 'Radius ' + cm(r)) + ' und Höhe ' + cm(h) });
    if (p.v === 'M') return piErg('j4', p, M_, [[Wp(r * h), 'Der Mantel ist ein Rechteck: Umfang 2 · π · r mal Höhe. Die 2 fehlt.'], [Wp(r * r * h), 'Das ist das Volumen. Gesucht ist der Mantel: M = 2 · π · r · h.'], [O, 'Das ist die ganze Oberfläche. Gesucht ist nur der Mantel.']],
      'Der Mantel ist ein Rechteck: Länge = Umfang 2 · π · r, Breite = Höhe h.', piFeld('a', '<i>M</i> =', 'cm²'), 'Den Flächeninhalt des Mantels berechnen (exakt mit π):', '', bild,
      ['M = 2 · π · r · h = 2 · π · ' + r + ' · ' + h + ' cm² = ' + wH(M_) + ' cm²' + ungef(M_, 'cm²')]);
    var ohne = p.v === 'oD', soll = ohne ? Wp(r * r + 2 * r * h) : O;
    var f = [[M_, 'Das ist nur der Mantel. ' + (ohne ? 'Der Boden fehlt noch.' : 'Die beiden Kreise (Boden und Deckel) fehlen noch.')], [Wp(r * r * h), 'Das ist das Volumen. Gesucht ist die Oberfläche.'], [Wp(2 * r * r + r * h), 'Der Mantel ist 2 · π · r · h (Umfang mal Höhe), nicht π · r · h.']];
    if (ohne) f.push([O, 'Ohne Deckel: nur ein Kreis (der Boden), nicht zwei.']); else f.push([Wp(r * r + 2 * r * h), 'Zwei Kreise: Boden und Deckel, also 2 · π · r².']);
    if (p.v === 'Od') f.push([Wp(2 * d * d + 2 * d * h), 'In die Formel kommt der Radius: r = ' + d + ' cm : 2.']);
    return piErg('j4', p, soll, f, ohne ? 'Oberfläche ohne Deckel = Boden + Mantel = π · r² + 2 · π · r · h.' : 'O = 2 · G + M = 2 · π · r² + 2 · π · r · h.', piFeld('a', '<i>O</i> =', 'cm²'),
      ohne ? 'Eine Dose ohne Deckel hat diese Maße. Ihre Oberfläche (Boden und Mantel) berechnen (exakt mit π):' : 'Die Oberfläche des Zylinders berechnen (exakt mit π):', '', bild,
      (p.v === 'Od' ? ['r = ' + d + ' cm : 2 = ' + r + ' cm'] : []).concat([(ohne ? 'Boden: π · ' + r + '² = ' + wH(Wp(r * r)) : 'Boden und Deckel: 2 · π · ' + r + '² = ' + wH(G2)) + ' cm²', 'Mantel: 2 · π · ' + r + ' · ' + h + ' = ' + wH(M_) + ' cm²',
        'O = ' + wH(ohne ? Wp(r * r) : G2) + ' cm² + ' + wH(M_) + ' cm² = ' + wH(soll) + ' cm²' + ungef(soll, 'cm²')]));
  }
  GW.typ({ id: 'j4', op: 'berechnen', afb: 'II', k: ['K4', 'K5'], fehler: ['Nur einen Kreis (oder keinen) zum Mantel addiert', 'Mantel als π · r · h statt 2 · π · r · h', 'Mantel-Rechteck: Länge ist der Umfang, nicht der Radius'],
    nr: 180, titel: 'Zylinder: Mantel und Oberfläche', jg: 8, lb: '7', thema: 'Kreis und Zylinder', make: j4,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['M', 'O', 'O', 'Od', 'oD', 'u']), p = { v: v, r: r.int(1, 8), h: r.int(2, 12) };
        if (p.h < 0.5 * p.r || p.h > 4 * p.r) continue;
        if (v === 'u' && (p.h < 2 * p.r || p.h > 3.5 * p.r)) continue;
        var a = j4(p), s = GW.leseWurzel(a.muster.a).w; if (koll(s, a.fallenW)) continue;
        return a;
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
