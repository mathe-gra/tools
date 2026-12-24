/* Grundwissen-Trainer – Geometrie-Skizzen für Jgst. 5 und 7 (Pakete 30, 31, 33; 12/2026)
   GW.svgGeo(o): maßstäbliche Figur aus Punkten, Strecken, Geraden, Kreisen und Winkeln.
   o = { p: { Name: [x, y] } (y nach oben), el: [Elemente], n: { Name: Beschriftung | false }, w, h, rand, rot (Grad), spieg, label, ohneO }
   Elemente: ['s', P, Q, Klasse, Text]  Strecke (Text außen, weg vom Schwerpunkt), ['g', P, Q, Klasse, Überstand, Text] Gerade durch P und Q,
             ['k', M, r, Klasse, von°, bis°] Kreis bzw. Bogen, ['w', S, P, Q, Text, Klasse] Winkel PSQ (kleiner als 180°; Text '⊥' = rechter Winkel),
             ['v', [P, Q, …], Klasse] Vieleck, ['=', P, Q, Anzahl] Gleich-Striche.
   Für den Prüfer: Punkte <circle data-p>, Strecken-Text data-s="P,Q", Winkel-Text data-w="S,P,Q", Kreise data-k="M".
   GW.ordnenAufgabe: Schritte in die richtige Reihenfolge bringen (Karten A, B, …). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW;
  function r1(x) { return Math.round(x * 10) / 10; }
  /* Beschriftungen: überdecken sie sich, liegen sie auf einer Strecke oder ragen sie aus dem Bild? Generatoren würfeln dann neu (GW.geoKoll) */
  function kollision(g1, g2, W, H) {
    var K = [], n = 0, m, re = /<text([^>]*)>(.*?)<\/text>/g;
    while ((m = re.exec(g2))) {
      var x = +/ x="([-\d.]+)"/.exec(m[1])[1], y = +/ y="([-\d.]+)"/.exec(m[1])[1], b = m[2].replace(/<[^>]+>/g, '').length * 9.6;
      var x0 = /middle/.test(m[1]) ? x - b / 2 : /"end"/.test(m[1]) ? x - b : x; K.push([x0, y - 14, x0 + b, y + 2]); if (x0 < 0 || x0 + b > W || y < 14 || y > H) n++;
    }
    K.forEach(function (a, i) { K.slice(i + 1).forEach(function (c) { if (Math.min(a[2], c[2]) - Math.max(a[0], c[0]) > 1 && Math.min(a[3], c[3]) - Math.max(a[1], c[1]) > 1) n++; }); });
    re = /<line [^>]*data-l="[^"]*" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"|<line [^>]*x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" data-l/g;
    while ((m = re.exec(g1))) { var q = m.slice(1).filter(function (z) { return z !== undefined; }).map(Number); K.forEach(function (a) { for (var i = 0; i <= 80; i++) { var u = q[0] + (q[2] - q[0]) * i / 80, v = q[1] + (q[3] - q[1]) * i / 80; if (u > a[0] + 2 && u < a[2] - 2 && v > a[1] + 2 && v < a[3] - 2) { n++; return; } } }); }
    return n;
  }
  GW.svgGeo = function (o) {
    var W = o.w || 390, H = o.h || 240, R = o.rand === undefined ? 34 : o.rand, P = {}, rw = (o.rot || 0) * Math.PI / 180, N = Object.keys(o.p);
    N.forEach(function (k) { var a = o.p[k], x = a[0] * Math.cos(rw) - a[1] * Math.sin(rw), y = a[0] * Math.sin(rw) + a[1] * Math.cos(rw); P[k] = [o.spieg ? -x : x, y]; });
    var xs = [], ys = [];
    N.forEach(function (k) { xs.push(P[k][0]); ys.push(P[k][1]); });
    o.el.forEach(function (e) {
      if (e[0] === 'k') { var m = P[e[1]], v = e[4] === undefined ? 0 : e[4], b = e[5] === undefined ? 360 : e[5]; for (var t = 0; t <= 24; t++) { var w = (v + (b - v) * t / 24) * Math.PI / 180; xs.push(m[0] + e[2] * Math.cos(w)); ys.push(m[1] + e[2] * Math.sin(w)); } }
      if (e[0] === 'g') { var g = enden(e); xs.push(g[0][0], g[1][0]); ys.push(g[0][1], g[1][1]); }
    });
    function enden(e) { var a = P[e[1]], b = P[e[2]], f = e[4] || 0.2; return [[a[0] - (b[0] - a[0]) * f, a[1] - (b[1] - a[1]) * f], [b[0] + (b[0] - a[0]) * f, b[1] + (b[1] - a[1]) * f]]; }
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var s = Math.min((W - 2 * R) / Math.max(x1 - x0, 1e-6), (H - 2 * R) / Math.max(y1 - y0, 1e-6));
    if (o.eng) H = Math.round((y1 - y0) * s + 2 * R);
    var ox = (W - (x1 - x0) * s) / 2, oy = (H - (y1 - y0) * s) / 2;
    function sc(p) { return [r1(ox + (p[0] - x0) * s), r1(oy + (y1 - p[1]) * s)]; }
    var S = {}; N.forEach(function (k) { S[k] = sc(P[k]); });
    var cx = N.reduce(function (t, k) { return t + S[k][0]; }, 0) / N.length, cy = N.reduce(function (t, k) { return t + S[k][1]; }, 0) / N.length;
    function mitteVon(k) { var g = o.gruppe && o.gruppe.filter(function (l) { return l.indexOf(k) >= 0; })[0]; if (!g) return [cx, cy]; return [g.reduce(function (t, q) { return t + S[q][0]; }, 0) / g.length, g.reduce(function (t, q) { return t + S[q][1]; }, 0) / g.length]; }
    function linie(a, b, c, x) { return '<line class="' + c + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"' + (x || '') + '/>'; }
    var g1 = '', g2 = '';
    o.el.forEach(function (e) {
      var a, b, m, dx, dy, l;
      if (e[0] === 'v') g1 += '<polygon class="' + (e[2] || 'gf') + '" points="' + e[1].map(function (k) { return S[k].join(','); }).join(' ') + '"/>';
      else if (e[0] === 's') {
        a = S[e[1]]; b = S[e[2]]; g1 += linie(a, b, e[3] || 'st', ' data-l="' + e[1] + ',' + e[2] + '"');
        if (e[4]) {
          m = mitteVon(e[1]); dx = b[1] - a[1]; dy = a[0] - b[0]; l = Math.sqrt(dx * dx + dy * dy); dx /= l; dy /= l;
          var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if ((m[0] - mx) * dx + (m[1] - my) * dy > 0) { dx = -dx; dy = -dy; }
          g2 += '<text' + (e[5] ? ' class="' + e[5] + '"' : '') + ' data-s="' + e[1] + ',' + e[2] + '" x="' + r1(mx + dx * 12) + '" y="' + r1(my + dy * 14 + 6) + '"' + (dx > 0.35 ? '' : dx < -0.35 ? ' text-anchor="end"' : ' text-anchor="middle"') + '>' + e[4] + '</text>';
        }
      } else if (e[0] === 'g') {
        var en = enden(e).map(sc); g1 += linie(en[0], en[1], e[3] || 'st', ' data-l="' + e[1] + ',' + e[2] + '"');
        if (e[5]) { dx = en[1][0] - en[0][0]; dy = en[1][1] - en[0][1]; l = Math.sqrt(dx * dx + dy * dy); g2 += '<text class="pn" x="' + r1(en[1][0] - dx / l * 4 - dy / l * 14) + '" y="' + r1(en[1][1] - dy / l * 4 + dx / l * 14 + 5) + '" text-anchor="middle">' + e[5] + '</text>'; }
      } else if (e[0] === 'k') {
        m = S[e[1]]; l = r1(e[2] * s);
        if (e[4] === undefined) g1 += '<circle class="' + (e[3] || 'gk') + '" data-k="' + e[1] + '" cx="' + m[0] + '" cy="' + m[1] + '" r="' + l + '"/>';
        else { var p1 = [m[0] + l * Math.cos(e[4] * Math.PI / 180), m[1] - l * Math.sin(e[4] * Math.PI / 180)], p2 = [m[0] + l * Math.cos(e[5] * Math.PI / 180), m[1] - l * Math.sin(e[5] * Math.PI / 180)];
          g1 += '<path class="' + (e[3] || 'gk') + '" data-k="' + e[1] + '" d="M' + r1(p1[0]) + ' ' + r1(p1[1]) + ' A' + l + ' ' + l + ' 0 ' + (e[5] - e[4] > 180 ? 1 : 0) + ' 0 ' + r1(p2[0]) + ' ' + r1(p2[1]) + '"/>'; }
      } else if (e[0] === 'w') {
        var q = S[e[1]], u = Math.atan2(S[e[2]][1] - q[1], S[e[2]][0] - q[0]), v = Math.atan2(S[e[3]][1] - q[1], S[e[3]][0] - q[0]), d = v - u;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        var ha = Math.abs(d) / 2, ra = ha < 0.3 ? 40 : ha < 0.5 ? 30 : 24, c = e[5] || 'gw', w2 = u + d / 2;
        if (e[4] === '⊥') { ra = 13; g1 += '<path class="' + c + '" d="M' + r1(q[0] + ra * Math.cos(u)) + ' ' + r1(q[1] + ra * Math.sin(u)) + ' L' + r1(q[0] + ra * (Math.cos(u) + Math.cos(v))) + ' ' + r1(q[1] + ra * (Math.sin(u) + Math.sin(v))) + ' L' + r1(q[0] + ra * Math.cos(v)) + ' ' + r1(q[1] + ra * Math.sin(v)) + '"/>'; return; }
        g1 += '<path class="' + c + '" d="M' + r1(q[0]) + ' ' + r1(q[1]) + ' L' + r1(q[0] + ra * Math.cos(u)) + ' ' + r1(q[1] + ra * Math.sin(u)) + ' A' + ra + ' ' + ra + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r1(q[0] + ra * Math.cos(v)) + ' ' + r1(q[1] + ra * Math.sin(v)) + ' Z"/>';
        if (e[4]) { var br = String(e[4]).length > 2 ? 17 : 9, ab = Math.max(ra + 6 + br * Math.abs(Math.cos(w2)) * 0.9 + 6 * Math.abs(Math.sin(w2)), Math.min(76, (br * Math.abs(Math.sin(w2)) + 9 * Math.abs(Math.cos(w2)) + 3) / Math.max(0.2, Math.sin(Math.min(ha, Math.PI / 2)))));
          g2 += '<text' + (e[4] === 'x' ? ' class="lh"' : '') + ' data-w="' + e.slice(1, 4).join(',') + '" x="' + r1(q[0] + ab * Math.cos(w2)) + '" y="' + r1(q[1] + ab * Math.sin(w2) + 6) + '" text-anchor="middle">' + e[4] + '</text>'; }
      } else if (e[0] === '=') {
        a = S[e[1]]; b = S[e[2]]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = Math.sqrt(dx * dx + dy * dy); dx /= l; dy /= l;
        for (var i = 0; i < e[3]; i++) { var z = l / 2 + (i - (e[3] - 1) / 2) * 6; g1 += linie([r1(a[0] + dx * z - dy * 7), r1(a[1] + dy * z + dx * 7)], [r1(a[0] + dx * z + dy * 7), r1(a[1] + dy * z - dx * 7)], 'st'); }
      }
    });
    N.forEach(function (k) {
      var t = o.n && o.n[k] !== undefined ? o.n[k] : k, gn = t && t.charAt(0) === '~'; if (t === null) return; if (gn) t = t.slice(1);   // '~g' = Name einer Geraden, ohne Punkt
      g2 += '<circle class="pk" data-p="' + k + '" cx="' + S[k][0] + '" cy="' + S[k][1] + '" r="' + (t === false || gn ? 0 : 3) + '"/>';
      if (t === false) return;
      var m = mitteVon(k), r = o.dir && o.dir[k], dx = r ? (o.spieg ? -1 : 1) * (r[0] * Math.cos(rw) - r[1] * Math.sin(rw)) : S[k][0] - m[0], dy = r ? -(r[0] * Math.sin(rw) + r[1] * Math.cos(rw)) : S[k][1] - m[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      if (l < 1e-6) { dx = 0; dy = 1; l = 1; }
      g2 += '<text class="pn" x="' + r1(S[k][0] + dx / l * 16) + '" y="' + r1(S[k][1] + dy / l * 16 + 6) + '" text-anchor="middle">' + t + '</text>';
    });
    GW.geoKoll = kollision(g1, g2, W, H);
    return '<svg class="fg geo"' + (o.ohneO ? '' : ' data-o="1"') + ' viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + o.label + '">' + g1 + g2 + '</svg>';
  };

  /* Ordnen (K1/K5): o = { frage, term, satz, karten: [HTML in richtiger Reihenfolge], extra: [Karten, die nicht gebraucht werden], tipp, bild, weg, sig, daten }
     Nur für Abläufe, in denen jeder Schritt den vorigen braucht (Regel Luca 20.12.2026) – sonst wäre die Reihenfolge nicht eindeutig. */
  GW.ordnenAufgabe = function (r, o) {
    var alle = o.karten.map(function (h, i) { return { h: h, i: i }; }).concat((o.extra || []).map(function (h) { return { h: h, i: -1 }; }));
    do { alle = r.shuffle(alle); } while (alle.every(function (k, j) { return k.i === j || k.i < 0; }));   // nicht schon fertig sortiert
    var opt = alle.map(function (_, j) { return { w: GW.buchst(j), h: GW.buchst(j) }; }), soll = {};
    var felder = o.karten.map(function (_, i) { soll['p' + (i + 1)] = GW.buchst(alle.map(function (k) { return k.i; }).indexOf(i)); return GW.wahl('p' + (i + 1), (i + 1) + '. ' + (o.was || 'Schritt') + ':', opt, { klein: true, beamer: false }); });
    return {
      frage: o.frage, term: o.term || '', satz: true, felder: felder, tipp: o.tipp,
      bild: (o.bild || '') + '<div class="zuord lang ordnen"><div class="zr">' + alle.map(function (k, j) { return '<div class="zk"><b>' + GW.buchst(j) + '</b><span class="zt">' + k.h + '</span></div>'; }).join('') + '</div></div>',
      pruefe: function (w) {
        var ws = felder.map(function (f) { return w[f.id]; }), voll = ws.every(Boolean), dop = ws.filter(function (x, i) { return ws.indexOf(x) !== i; })[0];
        if (voll && dop) return { ungueltig: true, tipp: 'Karte ' + dop + ' ist doppelt gewählt. Jede Karte höchstens einmal verwenden.' };
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          var k = alle[GW.BU.indexOf(w[f[0]])];
          if (k.i < 0) return 'Karte ' + w[f[0]] + ' wird hier nicht gebraucht. ' + o.tipp;
          return 'Der ' + f[0].slice(1) + '. ' + (o.was || 'Schritt') + ' stimmt noch nicht. ' + o.tipp;
        });
      },
      loesung: felder.map(function (f) { return soll[f.id]; }).join(' → '), weg: o.weg || o.karten, muster: soll, sig: o.sig, daten: o.daten
    };
  };
  GW.BU = 'ABCDEFGH';
})(typeof window !== 'undefined' ? window : globalThis);
