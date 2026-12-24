/* Grundwissen-Trainer – Jgst. 5 LB 2 Figuren und Lage, LB 4.2 Flächeninhalt, LB 4.1 Maßstab (Paket 33, 12/2026)
   LB 2: ha Punkte ablesen, hb Kreis und Gerade, hc zwei Kreise, hd Winkelarten, hg Geodreieck, hh Vierecke, hi vierter Eckpunkt, hj Entscheiden
   LB 4.2: ma Flächeneinheiten, mb Umfang und Fläche, mc fehlende Seite, md zusammengesetzt, mg Quader, mh Würfelnetze, mi Fehler finden, mj Umkehraufgabe
   LB 4.1: em Maßstab. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl, A1 = GW.zahlA, PF = GW.punktF, pruefP = GW.pruefPunkt, pk = GW.ptxt;
  function sig(id, p) { return id + '|' + JSON.stringify(p); }
  function t2(d) { d.jg = 5; d.lb = '2'; d.thema = 'Figuren und Lage'; GW.typ(d); }
  function t4(d) { d.jg = 5; d.lb = '4.2'; d.thema = 'Flächeninhalt'; GW.typ(d); }
  function ks(o) { o.rechts = true; o.x0 = -7; o.x1 = 7; o.y0 = -6; o.y1 = 6; o.S = 20; return GW.svgKS(o); }
  function ent(id, L, ti) {
    return function (p) { var s = L[p.i](p), x = GW.entscheidAufgabe(GW.rng(p.m), { aussage: s[0], wahr: s[1], R: s[2], G: s[3], S: s[4], warumS: s[5], sig: sig(id, p), daten: p }); x.tipp = ti; return x; };
  }
  function wahlA(o) {   // eine Auswahl: o = { frage, term, satz, bild, vor, opt: [[Wert, Text]], soll, klein, tipps: { Wert: Tipp }, tipp, loesung, weg, sig, daten }
    var fe = [GW.wahl('a', o.vor || '', o.opt.map(function (x) { return { w: x[0], h: x[1] }; }), o.klein ? { klein: true, beamer: false } : undefined)];
    return { frage: GW.nbEinheit(o.frage), term: o.term || '', satz: !!o.satz, bild: o.bild || '', felder: fe, tipp: o.tipp, pruefe: function (w) { return GW.pruefWahl(w, fe, { a: o.soll }, function () { return (o.tipps || {})[w.a] || o.tipp; }); },
      loesung: o.loesung || o.opt.filter(function (x) { return x[0] === o.soll; })[0][1], weg: o.weg, muster: { a: o.soll }, sig: o.sig, daten: o.daten };
  }

  GW.wahlA = wahlA; GW.entscheidListe = ent;

  /* ===== ha – Punkte im Koordinatensystem: p = { v: 'k' (Koordinaten) | 'n' (Name), l: [Punkte], i } ===== */
  function ha(p) {
    var l = p.l, P = l[p.i], N = GW.buchst(p.i), bild = ks({ schritt: 1, pkt: l, txt: l.map(function (q, i) { return [q[0], q[1], GW.buchst(i), q[0] < 0 ? -12 : 12, q[1] === -1 ? 20 : -8]; }), label: 'Koordinatensystem mit den Punkten ' + l.map(function (_, i) { return GW.buchst(i); }).join(', ') });
    var weg = ['Vom Ursprung ' + Math.abs(P[0]) + ' nach ' + (P[0] < 0 ? 'links' : 'rechts') + ': x = ' + z(P[0]), 'dann ' + Math.abs(P[1]) + ' nach ' + (P[1] < 0 ? 'unten' : 'oben') + ': y = ' + z(P[1])];
    if (p.v === 'k') return { frage: 'Welche Koordinaten hat der Punkt ' + N + '?', term: '', satz: true, felder: PF(N), bild: bild, tipp: 'Vom Ursprung aus zuerst nach rechts oder links (x), dann nach oben oder unten (y) zählen.',
      pruefe: pruefP(P, [[-P[0], P[1], 'Das Vorzeichen der x-Koordinate prüfen: Links vom Ursprung ist x negativ.'], [P[0], -P[1], 'Das Vorzeichen der y-Koordinate prüfen: Unterhalb der x-Achse ist y negativ.']], 'Vom Ursprung aus zuerst nach rechts oder links (x), dann nach oben oder unten (y) zählen.'), loesung: pk(N, P), weg: weg, muster: { x: String(P[0]), y: String(P[1]) }, sig: sig('ha', p), daten: p };
    var ti = {}; l.forEach(function (q, i) { ti[GW.buchst(i)] = q[0] === P[1] && q[1] === P[0] ? 'Die Koordinaten sind vertauscht: Die erste Zahl gehört zur x-Achse (nach rechts oder links).' : GW.buchst(i) + ' hat andere Koordinaten. Auf die Vorzeichen achten.'; });
    return wahlA({ frage: 'Welcher Punkt hat die Koordinaten ' + pk('', P) + '?', satz: true, bild: bild, klein: true, opt: l.map(function (_, i) { return [GW.buchst(i), GW.buchst(i)]; }), soll: N, tipps: ti, tipp: 'Zuerst die x-Koordinate (nach rechts oder links), dann die y-Koordinate.', weg: weg, sig: sig('ha', p), daten: p });
  }
  t2({ id: 'ha', nr: 432, titel: 'Punkte im Koordinatensystem ablesen', op: 'ablesen', afb: 'I', k: ['K4'], make: ha,
    fehler: ['x- und y-Koordinate vertauscht', 'Vorzeichen links vom Ursprung oder unterhalb der x-Achse vergessen', 'Punkte auf den Achsen falsch abgelesen'],
    gen: function (r) { for (;;) { var a = r.intNZ(-5, 5), b = r.intNZ(-5, 5), P = r.chance(0.2) ? r.pick([[a, 0], [0, b]]) : [a, b]; if (P[0] === P[1]) continue; var v = r.pick(['k', 'n']), l = v === 'n' ? [P, [P[1], P[0]], [-P[0], P[1]], [P[0], -P[1]]] : [P, [r.int(-5, 5), r.int(-5, 5)], [r.int(-5, 5), r.int(-5, 5)]], ok = true;
      l.forEach(function (q, i) { l.slice(i + 1).forEach(function (s) { if (Math.abs(q[0] - s[0]) + Math.abs(q[1] - s[1]) < (v === 'n' ? 1 : 3)) ok = false; if (q[1] === s[1] && Math.abs(q[0] - s[0]) < 2) ok = false; if (Math.abs(q[0] - s[0]) < 2 && Math.abs(q[1] - s[1]) < 2) ok = false; }); }); if (!ok) continue; l = r.shuffle(l); return ha({ v: v, l: l, i: l.indexOf(P) }); } } });

  /* ===== hb – Kreis und Gerade: p = { r, d, v: 'r' | 'dm' } (Längen in mm) ===== */
  function cm(x) { return z(Q(x, 10)) + ' cm'; }
  function hb(p) {
    var s = p.d < p.r ? 'sek' : p.d === p.r ? 'tan' : 'pas', V = { sek: 'kleiner als', tan: 'gleich', pas: 'größer als' }[s];
    var ti = p.v === 'dm' ? 'Zuerst aus dem Durchmesser den Radius berechnen, dann mit dem Abstand vergleichen.' : 'Den Abstand der Geraden vom Mittelpunkt mit dem Radius vergleichen.';
    return wahlA({ frage: 'Ein Kreis hat den ' + (p.v === 'dm' ? 'Durchmesser ' + cm(2 * p.r) : 'Radius ' + cm(p.r)) + '. Eine Gerade hat vom Mittelpunkt den Abstand ' + cm(p.d) + '. Wie liegt sie zum Kreis?', satz: true, vor: 'Die Gerade', opt: [['sek', 'schneidet den Kreis in zwei Punkten (Sekante)'], ['tan', 'berührt den Kreis in einem Punkt (Tangente)'], ['pas', 'hat keinen Punkt mit dem Kreis gemeinsam (Passante)']], soll: s, tipp: ti,
      weg: (p.v === 'dm' ? ['Radius: ' + cm(2 * p.r) + ' : 2 = ' + cm(p.r)] : []).concat(['Abstand ' + cm(p.d) + ' ist ' + V + (s === 'tan' ? ' dem' : ' der') + ' Radius ' + cm(p.r)]), sig: sig('hb', p), daten: p });
  }
  t2({ id: 'hb', nr: 433, titel: 'Lage von Kreis und Gerade', op: 'angeben', afb: 'I', k: ['K4', 'K6'], make: hb,
    fehler: ['Durchmesser statt Radius mit dem Abstand verglichen', 'Sekante, Tangente und Passante verwechselt', 'Abstand nicht als Lotlänge verstanden'],
    gen: function (r) { var R = r.int(3, 16) * 5, s = r.int(0, 2), d = s === 0 ? r.int(1, R - 1) : s === 1 ? R : R + r.pick([R, r.int(1, 30)]); return hb({ r: R, d: d, v: r.pick(['r', 'dm']) }); } });

  /* ===== hc – zwei Kreise: p = { a, b, d } (cm) ===== */
  function hc(p) {
    var a = Math.max(p.a, p.b), b = Math.min(p.a, p.b), d = p.d, s = d > a + b ? 'aus' : d === a + b ? 'ber' : d > a - b ? 'schn' : d === a - b ? 'inn' : 'drin';
    var W = { aus: d + ' cm > ' + a + ' cm + ' + b + ' cm', ber: d + ' cm = ' + a + ' cm + ' + b + ' cm', schn: a - b + ' cm < ' + d + ' cm < ' + (a + b) + ' cm', inn: d + ' cm = ' + a + ' cm ' + M + ' ' + b + ' cm', drin: d + ' cm < ' + a + ' cm ' + M + ' ' + b + ' cm' }[s];
    return wahlA({ frage: 'Zwei Kreise haben die Radien ' + p.a + ' cm und ' + p.b + ' cm. Ihre Mittelpunkte sind ' + d + ' cm voneinander entfernt. Wie liegen sie zueinander?', satz: true, vor: 'Die Kreise', opt: [['aus', 'liegen getrennt nebeneinander'], ['ber', 'berühren sich von außen'], ['schn', 'schneiden sich in zwei Punkten'], ['inn', 'berühren sich von innen'], ['drin', 'liegen ineinander, ohne sich zu berühren']], soll: s,
      tipp: 'Den Abstand der Mittelpunkte mit der Summe und mit der Differenz der Radien vergleichen. Eine Skizze hilft.', weg: ['Summe der Radien: ' + (a + b) + ' cm, Differenz: ' + (a - b) + ' cm', W], sig: sig('hc', p), daten: p });
  }
  t2({ id: 'hc', nr: 434, titel: 'Lage von zwei Kreisen', op: 'bestimmen', afb: 'II', k: ['K2', 'K4'], make: hc,
    fehler: ['Abstand nur mit einem Radius verglichen', 'Lage ineinander übersehen', 'Berühren von innen und von außen verwechselt'],
    gen: function (r) { for (;;) { var a = r.int(2, 9), b = r.int(1, 7), s = r.int(0, 4), D = Math.abs(a - b), d = s === 0 ? a + b + r.int(1, 4) : s === 1 ? a + b : s === 2 ? r.int(D + 1, a + b - 1) : s === 3 ? D : r.int(1, D - 1); if (a === b && s > 2 || d < 1 || s === 4 && D < 2) continue; return hc({ a: a, b: b, d: d }); } } });

  /* ===== hd – Winkelarten: p = { v: 'g' (Größe) | 'u' (Uhr, Minuten), w } ===== */
  var WA = [['spitz', 'spitz'], ['recht', 'rechter Winkel'], ['stumpf', 'stumpf'], ['gestr', 'gestreckt'], ['ueber', 'überstumpf']];
  function wart(w) { return w < 90 ? 'spitz' : w === 90 ? 'recht' : w < 180 ? 'stumpf' : w === 180 ? 'gestr' : 'ueber'; }
  function hd(p) {
    var ti = 'Grenzen: 90° ist ein rechter, 180° ein gestreckter Winkel. Dazwischen liegen stumpfe Winkel, darüber überstumpfe.', G2 = { spitz: 'kleiner als 90°', recht: 'genau 90°', stumpf: 'zwischen 90° und 180°', gestr: 'genau 180°', ueber: 'größer als 180°' };
    if (p.v === 'g') return wahlA({ frage: 'Welche Winkelart ist das?', term: 'α = ' + p.w + '°', opt: WA, soll: wart(p.w), tipp: ti, weg: [p.w + '° ist ' + G2[wart(p.w)] + '.'], sig: sig('hd', p), daten: p });
    var w = 6 * p.w, fe = [{ id: 'g', art: 'zahl', vor: 'Winkel:', nach: '°' }, GW.wahl('a', 'Winkelart', WA.map(function (x) { return { w: x[0], h: x[1] }; }))];
    return { frage: 'Um welchen Winkel dreht sich der Minutenzeiger einer Uhr in ' + p.w + ' Minuten? Welche Winkelart ist das?', term: '', satz: true, felder: fe, tipp: 'In 60 Minuten dreht sich der Zeiger um 360°, in 1 Minute also um 6°.',
      pruefe: function (q) { var r = GW.pruefZahl(q.g, Q(w)); if (r.ungueltig) return r; if (!q.a) return { ungueltig: true, tipp: 'Noch die Winkelart auswählen.' }; if (!r.ok) return { ok: false, tipp: r.z.q.val() === p.w ? 'Das sind die Minuten. In 1 Minute dreht sich der Zeiger um 6°.' : r.z.q.val() === w / 12 ? 'Das wäre der Stundenzeiger.' : 'In 60 Minuten dreht sich der Zeiger um 360°, in 1 Minute also um 6°.' }; return q.a === wart(w) ? { ok: true } : { ok: false, tipp: 'Der Winkel stimmt. ' + ti }; },
      loesung: w + '°, ' + WA.filter(function (x) { return x[0] === wart(w); })[0][1], weg: ['360° : 60 = 6° in jeder Minute', p.w + ' · 6° = ' + w + '°, ' + G2[wart(w)]], muster: { g: String(w), a: wart(w) }, sig: sig('hd', p), daten: p };
  }
  t2({ id: 'hd', nr: 435, titel: 'Winkelarten', op: 'angeben', afb: 'I', k: ['K6'], make: hd,
    fehler: ['Stumpf und überstumpf verwechselt', '180° als stumpf bezeichnet', 'Minuten und Grad verwechselt'],
    gen: function (r) { if (r.chance(0.35)) return hd({ v: 'u', w: r.pick([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 55]) }); var s = r.int(0, 9); return hd({ v: 'g', w: s === 0 ? 90 : s === 1 ? 180 : s < 4 ? r.int(5, 89) : s < 7 ? r.int(91, 179) : r.int(181, 355) }); } });

  /* ===== hg – Winkel am Geodreieck: p = { w (5er-Schritte), s: 0 | 1 (Schenkel rechts oder links auf der Kante), u: überstumpfer Winkel markiert } ===== */
  function geodreieck(w, li, ue) {
    var X = 200, Y = 186, R = 150, g = '', t;
    function P(a, l) { return [(X + l * Math.cos(a * Math.PI / 180)).toFixed(1), (Y - l * Math.sin(a * Math.PI / 180)).toFixed(1)]; }
    var a = li ? 180 - w : w, p0 = P(li ? 180 : 0, 40), p1 = P(a, 40);
    g += '<path class="gk" d="M' + (X - R) + ' ' + Y + 'A' + R + ' ' + R + ' 0 0 1 ' + (X + R) + ' ' + Y + 'Z"/>';
    for (t = 0; t <= 180; t += 5) { var i = P(t, t % 10 ? R - 6 : R - 11), k = P(t, R); g += '<line class="gk" x1="' + i[0] + '" y1="' + i[1] + '" x2="' + k[0] + '" y2="' + k[1] + '"/>'; }
    g += '<path class="gw" data-u="' + (ue ? 1 : 0) + '" d="M' + X + ' ' + Y + 'L' + p0.join(' ') + 'A40 40 0 ' + (ue ? '1 ' + (li ? 0 : 1) : '0 ' + (li ? 1 : 0)) + ' ' + p1.join(' ') + 'Z"/>';
    var e0 = P(li ? 180 : 0, R + 38), e1 = P(a, R);
    g += '<line class="st" data-r="0" x1="' + X + '" y1="' + Y + '" x2="' + e0[0] + '" y2="' + e0[1] + '"/><line class="st" data-r="1" x1="' + X + '" y1="' + Y + '" x2="' + e1[0] + '" y2="' + e1[1] + '"/><circle class="pk" cx="' + X + '" cy="' + Y + '" r="4"/>';
    for (t = 0; t <= 180; t += 20) { var q = P(t, R - 26), o = P(t, R + 14); g += '<text class="gd" x="' + o[0] + '" y="' + (+o[1] + 5 - (t % 180 ? 0 : 8)) + '" text-anchor="middle">' + t + '</text><text class="gd in" x="' + q[0] + '" y="' + (+q[1] + 5 - (t % 180 ? 0 : 8)) + '" text-anchor="middle">' + (180 - t) + '</text>'; }
    return '<svg class="fg" data-o="1" viewBox="0 0 400 ' + (ue ? 234 : 200) + '" role="img" aria-label="Winkelmesser mit zwei Skalen und einem markierten Winkel">' + g + '</svg>';
  }
  function hg(p) {
    var s = p.u ? 360 - p.w : p.w, ti = 'Die Skala benutzen, die an dem Schenkel auf der Kante mit 0 beginnt.' + (p.u ? ' Markiert ist der überstumpfe Winkel: 360° ' + M + ' abgelesener Winkel.' : '');
    return A1({ frage: 'Wie groß ist der markierte Winkel?', satz: true, vor: '', nach: '°', soll: s, bild: geodreieck(p.w, p.s, p.u), tipp: ti,
      fall: [[p.u ? p.w : 180 - p.w, p.u ? 'Das ist der kleinere Winkel zwischen den Schenkeln. Markiert ist der überstumpfe: Rest bis 360°.' : 'Das ist die falsche Skala. Der Winkel ist ' + (p.w < 90 ? 'spitz' : 'stumpf') + '.'], [360 - p.w, 'Das ist der überstumpfe Winkel. Markiert ist der kleinere.'], [180 + p.w, 'Hier wurde die falsche Skala benutzt.'], [s + 5, 'Genauer hinsehen: Ein kleiner Strich bedeutet 5°.'], [s - 5, 'Genauer hinsehen: Ein kleiner Strich bedeutet 5°.']],
      weg: ['Der Schenkel auf der Kante liegt ' + (p.s ? 'links' : 'rechts') + ': dort mit 0 beginnen', 'Abgelesen: ' + p.w + '°'].concat(p.u ? ['360° ' + M + ' ' + p.w + '° = ' + s + '°'] : []), sig: sig('hg', p), daten: p });
  }
  t2({ id: 'hg', nr: 436, titel: 'Winkel am Winkelmesser ablesen', op: 'ablesen', afb: 'I', k: ['K4', 'K5'], make: hg,
    fehler: ['Falsche Skala benutzt', 'Überstumpfen Winkel nicht erkannt', 'Zwischenstriche falsch gelesen'],
    gen: function (r) { for (;;) { var w = 5 * r.int(3, 33); if (w === 90) continue; return hg({ w: w, s: r.int(0, 1), u: r.chance(0.3) ? 1 : 0 }); } } });

  /* ===== hh – Vierecke und Eigenschaften: p = { s: [4 Schlüssel], m } ===== */
  var VI = { q: ['Quadrat', 'Alle vier Seiten sind gleich lang und alle Winkel sind rechte Winkel.'], r: ['Rechteck', 'Alle Winkel sind rechte Winkel, benachbarte Seiten sind verschieden lang.'], a: ['Raute', 'Alle vier Seiten sind gleich lang, es gibt keinen rechten Winkel.'],
    p: ['Parallelogramm', 'Gegenüberliegende Seiten sind parallel, benachbarte Seiten verschieden lang, es gibt keinen rechten Winkel.'], d: ['Drachenviereck', 'Zwei benachbarte Seiten sind 3 cm lang, die beiden anderen 5 cm.'], t: ['Trapez', 'Nur ein Paar gegenüberliegender Seiten ist parallel.'] };
  function hh(p) {
    return GW.zuordAufgabe(GW.rng(p.m), { lang: true, frage: 'Welcher Name passt am genauesten? Eine Karte bleibt übrig.', links: p.s.slice(0, 3).map(function (k) { return VI[k][1]; }), rechts: p.s.map(function (k, j) { return { h: VI[k][0], zu: j < 3 ? j : -1 }; }), tipp: 'Eine Skizze zeichnen: Welche Seiten sind gleich lang, welche parallel? Gibt es rechte Winkel?', weg: ['Auf Seitenlängen, Parallelität und rechte Winkel achten.'], sig: sig('hh', p), daten: p });
  }
  t2({ id: 'hh', nr: 437, titel: 'Vierecke und Eigenschaften zuordnen', op: 'zuordnen', afb: 'I', k: ['K4', 'K6'], make: hh,
    fehler: ['Raute und Quadrat verwechselt', 'Trapez und Parallelogramm verwechselt', 'Nur eine Eigenschaft beachtet'],
    gen: function (r) { return hh({ s: r.shuffle(Object.keys(VI)).slice(0, 4), m: r.int(1, 9999) }); } });

  /* ===== hi – vierter Eckpunkt: p = { t: Art, A, B, C } ===== */
  function hi(p) {
    var A = p.A, B = p.B, C = p.C, D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], l = [A, B, C], cx = (A[0] + C[0]) / 2, cy = (A[1] + C[1]) / 2, dx = C[0] - B[0], dy = C[1] - B[1];
    function sch(a, wo) { return a ? Math.abs(a) + ' nach ' + wo[a > 0 ? 0 : 1] : ''; } var t = [sch(dx, ['rechts', 'links']), sch(dy, ['oben', 'unten'])].filter(Boolean).join(' und ');
    return { frage: 'Die Punkte ' + pk('A', A) + ', ' + pk('B', B) + ' und ' + pk('C', C) + ' sind Eckpunkte ' + { par: 'des Parallelogramms', re: 'des Rechtecks', qu: 'des Quadrats', ra: 'der Raute' }[p.t] + ' ABCD. Welche Koordinaten hat D?', term: '', satz: true, felder: PF('D'),
      bild: ks({ pkt: l, ger: [[A[0], A[1], B[0], B[1]], [B[0], B[1], C[0], C[1]]], txt: l.map(function (q, i) { return [q[0], q[1], 'ABC'.charAt(i), q[0] === -1 || (q[0] !== 1 && q[0] < cx) ? -13 : 13, q[1] > cy ? -7 : 17]; }), label: 'Koordinatensystem mit den Punkten A, B und C' }), tipp: 'Von B nach C geht es ' + t + '. Von A nach D geht es genauso.',
      pruefe: pruefP(D, [[A[0] + B[0] - C[0], A[1] + B[1] - C[1], 'Diese vier Punkte bilden auch ein Parallelogramm, aber in anderer Reihenfolge. D liegt gegenüber von B.'], [B[0] + C[0] - A[0], B[1] + C[1] - A[1], 'Diese vier Punkte bilden auch ein Parallelogramm, aber in anderer Reihenfolge. D liegt gegenüber von B.'], [A[0] - dx, A[1] - dy, 'In die falsche Richtung gegangen: von A aus so weiter wie von B nach C.']], 'Von B nach C geht es ' + t + '. Von A nach D geht es genauso.'),
      loesung: pk('D', D), weg: ['Von B nach C: ' + t, 'Von A genauso weiter: ' + pk('D', D)], muster: { x: String(D[0]), y: String(D[1]) }, sig: sig('hi', p), daten: p };
  }
  t2({ id: 'hi', nr: 438, titel: 'Vierten Eckpunkt ergänzen', op: 'ermitteln', afb: 'II', k: ['K2', 'K4'], make: hi,
    fehler: ['Reihenfolge der Ecken nicht beachtet', 'Verschiebung in die falsche Richtung', 'x- und y-Koordinate vertauscht'],
    gen: function (r) { for (;;) { var t = r.pick(['par', 'par', 're', 'qu', 'ra']), u, v, a = r.intNZ(-4, 4), b = r.intNZ(-4, 4), e = r.pick([1, -1]); if (t === 're') { u = [r.int(3, 8), 0]; v = [0, e * r.int(2, 6)]; if (r.chance(0.5)) { u = [2 * a, 2 * b]; v = [-b * e, a * e]; } if (u[0] * u[0] + u[1] * u[1] === v[0] * v[0] + v[1] * v[1]) continue; } else if (t === 'qu') { u = [a, b]; v = [-b * e, a * e]; } else if (t === 'ra') { if (Math.abs(a) === Math.abs(b)) continue; u = [a, b]; v = r.pick([[-a, b], [a, -b]]); } else { u = [r.int(2, 6) * e, r.int(-2, 2)]; v = [r.int(-3, 3), r.intNZ(-5, 5)]; if (u[0] * v[0] + u[1] * v[1] === 0 || u[0] * u[0] + u[1] * u[1] === v[0] * v[0] + v[1] * v[1]) continue; }
      var A = [r.int(-5, 5), r.int(-5, 5)], B = [A[0] + u[0], A[1] + u[1]], C = [B[0] + v[0], B[1] + v[1]], D = [A[0] + v[0], A[1] + v[1]]; if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 5 || [B, C, D].some(function (q) { return Math.abs(q[0]) > 5 || Math.abs(q[1]) > 5; }) || D[0] === D[1] || v[0] * v[0] + v[1] * v[1] < 4) continue; return hi({ t: t, A: A, B: B, C: C }); } } });

  /* ===== hj – Entscheiden ===== */
  var HJ = [
    function () { return ['Jedes Quadrat ist auch ein Rechteck.', true, 'Ein Quadrat hat vier rechte Winkel, mehr verlangt der Name Rechteck nicht.', 'Bei einem Rechteck müssen die Seiten verschieden lang sein.', 'Ein Quadrat hat vier Ecken.', 'Das stimmt, gilt aber für jedes Viereck.']; },
    function () { return ['Jede Raute ist auch ein Quadrat.', false, 'Eine Raute hat vier gleich lange Seiten, aber nicht immer rechte Winkel.', 'Vier gleich lange Seiten reichen für ein Quadrat.', 'Eine Raute hat gar keine parallelen Seiten.', 'Falsch: Gegenüberliegende Seiten einer Raute sind parallel.']; },
    function () { return ['Jedes Rechteck ist auch ein Parallelogramm.', true, 'Im Rechteck sind gegenüberliegende Seiten parallel, das genügt.', 'Ein Parallelogramm muss schräg sein, also ohne rechte Winkel.', 'Beide Figuren haben vier Ecken.', 'Das stimmt, gilt aber für jedes Viereck.']; },
    function () { return ['Zwei Geraden in einer Ebene, die nicht parallel sind, schneiden sich immer.', true, 'Geraden sind unbegrenzt. Verlängert man sie weit genug, treffen sie sich in genau einem Punkt.', 'Manche Geraden sind zu kurz, um sich zu treffen.', 'Parallele Geraden haben überall denselben Abstand.', 'Das stimmt, sagt aber nichts über Geraden, die nicht parallel sind.']; },
    function (p) { return ['Alle Punkte, die von M genau ' + p.a + ' cm entfernt sind, liegen auf einem Kreis um M.', true, 'So ist die Kreislinie festgelegt: gleicher Abstand vom Mittelpunkt, hier Radius ' + p.a + ' cm.', 'Es gibt nur zwei solche Punkte, einen links und einen rechts von M.', 'Der Durchmesser ist halb so lang wie der Radius.', 'Falsch: Der Durchmesser ist doppelt so lang.']; },
    function (p) { return ['Zwei spitze Winkel ergeben zusammen immer einen stumpfen Winkel.', false, 'Gegenbeispiel: ' + 10 * p.b + '° + 25° = ' + (10 * p.b + 25) + '°, das ist noch ein spitzer Winkel.', 'Zwei Winkel zusammen sind immer größer als 90°.', 'Ein spitzer Winkel ist größer als 90°.', 'Falsch: Spitze Winkel sind kleiner als 90°.']; },
    function (p) { return ['Steht eine Gerade senkrecht auf einer von zwei parallelen Geraden, dann auch auf der anderen.', true, 'Parallele Geraden haben dieselbe Richtung, also entsteht an beiden ein rechter Winkel.', 'Die Gerade kann nur eine der beiden senkrecht treffen.', 'Senkrechte Geraden schneiden sich.', 'Das stimmt, begründet den zweiten rechten Winkel aber nicht.']; }
  ];
  var hj = ent('hj', HJ, 'Eine Skizze zeichnen und nach einem Gegenbeispiel suchen.');
  t2({ id: 'hj', nr: 439, titel: 'Entscheiden: Figuren und Lage', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], make: hj,
    fehler: ['Oberbegriff und Sonderfall verwechselt (Quadrat, Rechteck)', 'Vom Aussehen einer Skizze auf alle Fälle geschlossen', 'Gerade und Strecke verwechselt'],
    gen: function (r) { return hj({ i: r.int(0, HJ.length - 1), a: r.int(2, 9), b: r.int(1, 3), m: r.int(1, 999) }); } });

  /* ===== ma – Flächeneinheiten: p = { g, k: Index groß/klein, n, d: Wert groß = n / 10^d, v: 'gk' | 'kg' } ===== */
  var FE = ['km²', 'ha', 'a', 'm²', 'dm²', 'cm²', 'mm²'];
  function ma(p) {
    var F = Math.pow(100, p.k - p.g), gr = Q(p.n, Math.pow(10, p.d)), kl = gr.mul(Q(F)), gk = p.v === 'gk', S = gk ? kl : gr, v = S.val(), j = p.k - p.g;
    return A1({ frage: 'In <b>' + FE[gk ? p.k : p.g] + '</b> umrechnen:', term: z(gk ? gr : kl) + ' ' + FE[gk ? p.g : p.k], nach: FE[gk ? p.k : p.g], soll: S, tipp: 'Von einer Flächeneinheit zur nächsten ist die Umrechnungszahl 100. Reihenfolge: ' + FE.join(', ') + '.',
      fall: [[gk ? gr.val() * Math.pow(10, j) : kl.val() / Math.pow(10, j), 'Bei Flächen ist die Umrechnungszahl 100, nicht 10: 1 ' + FE[p.g] + ' = ' + z(F) + ' ' + FE[p.k] + '.'], [gk ? gr.val() / F : kl.val() * F, 'In die falsche Richtung umgerechnet: In der kleineren Einheit ist die Maßzahl größer.'], [v * 100, 'Eine Stufe zu viel oder das Komma falsch gesetzt. 1 ' + FE[p.g] + ' = ' + z(F) + ' ' + FE[p.k] + '.'], [v / 100, 'Eine Stufe zu wenig oder das Komma falsch gesetzt. 1 ' + FE[p.g] + ' = ' + z(F) + ' ' + FE[p.k] + '.'], [v * 10, 'Das Komma ist um eine Stelle verrutscht.'], [v / 10, 'Das Komma ist um eine Stelle verrutscht.']],
      weg: ['1 ' + FE[p.g] + ' = ' + z(F) + ' ' + FE[p.k], (gk ? 'Maßzahl mal ' : 'Maßzahl durch ') + z(F) + ': Komma um ' + 2 * j + ' Stellen nach ' + (gk ? 'rechts' : 'links')], sig: sig('ma', p), daten: p });
  }
  t4({ id: 'ma', nr: 440, titel: 'Flächeneinheiten umrechnen', op: 'umrechnen', afb: 'I', k: ['K5'], make: ma,
    fehler: ['Umrechnungszahl 10 statt 100 benutzt', 'Ar oder Hektar übersprungen', 'Komma in die falsche Richtung verschoben'],
    gen: function (r) { var j = r.pick([1, 1, 1, 2]), g = r.int(0, 6 - j), d = r.int(0, 2), n; do n = r.int(1, d === 2 ? 999 : 99); while (d && n % 10 === 0); return ma({ g: g, k: g + j, n: n, d: d, v: r.pick(['gk', 'kg']) }); } });

  /* Rechteck-Skizze */
  function rect(a, b, ta, tb) { return GW.svgGeo({ p: { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }, n: { A: null, B: null, C: null, D: null }, el: [['v', ['A', 'B', 'C', 'D']], ['s', 'A', 'B', 'st', ta], ['s', 'B', 'C', 'st', tb], ['s', 'C', 'D'], ['s', 'D', 'A']], w: 320, h: 180, rand: 52, label: 'Rechteck mit den Seiten ' + ta + ' und ' + tb }); }

  /* ===== mb – Umfang und Flächeninhalt: p = { a, b, e } ===== */
  function mb(p) {
    var a = p.a, b = p.b, U = 2 * (a + b), A = a * b, e = p.e, fe = [{ id: 'u', art: 'zahl', vor: 'Umfang:', nach: e }, { id: 'f', art: 'zahl', vor: 'Flächeninhalt:', nach: e + '²' }];
    return { frage: 'Umfang und Flächeninhalt ' + (a === b ? 'des Quadrats' : 'des Rechtecks') + ' berechnen:', term: '', satz: true, bild: rect(a, b, a + ' ' + e, b + ' ' + e), felder: fe, tipp: 'Umfang: alle vier Seiten addieren. Flächeninhalt: Länge mal Breite.',
      pruefe: function (w) { var r = GW.pruefZahl(w.u, Q(U)), s = GW.pruefZahl(w.f, Q(A)); if (r.ungueltig) return r; if (s.ungueltig) return s; if (r.ok && s.ok) return { ok: true }; var u = r.z.q.val(), f = s.z.q.val();
        if (u === A && f === U) return { ok: false, tipp: 'Umfang und Flächeninhalt sind vertauscht. Der Umfang ist die Länge des Randes.' }; if (!r.ok) return { ok: false, tipp: u === a + b ? 'Beim Umfang zählen alle vier Seiten, nicht nur zwei.' : u === A ? 'Das ist der Flächeninhalt. Der Umfang ist die Länge des Randes: alle vier Seiten addieren.' : 'Umfang: 2 · Länge + 2 · Breite.' }; return { ok: false, tipp: f === U ? 'Das ist der Umfang. Flächeninhalt: Länge mal Breite.' : f === 2 * A ? 'Den Flächeninhalt nicht verdoppeln: Länge mal Breite.' : 'Flächeninhalt: Länge mal Breite.' }; },
      loesung: 'U = ' + z(U) + ' ' + e + ', A = ' + z(A) + ' ' + e + '²', weg: ['U = 2 · ' + a + ' ' + e + ' + 2 · ' + b + ' ' + e + ' = ' + z(U) + ' ' + e, 'A = ' + a + ' ' + e + ' · ' + b + ' ' + e + ' = ' + z(A) + ' ' + e + '²'], muster: { u: String(U), f: String(A) }, sig: sig('mb', p), daten: p };
  }
  t4({ id: 'mb', nr: 441, titel: 'Umfang und Flächeninhalt von Rechtecken', op: 'berechnen', afb: 'I', k: ['K5'], make: mb,
    fehler: ['Umfang und Flächeninhalt verwechselt', 'Beim Umfang nur zwei Seiten addiert', 'Flächeninhalt verdoppelt'],
    gen: function (r) { for (;;) { var a = r.int(3, 20), b = r.chance(0.2) ? a : r.int(2, 15); if (b > a || a > 5 * b || a * b === 2 * (a + b)) continue; return mb({ a: a, b: b, e: r.pick(['cm', 'm', 'dm']) }); } } });

  /* ===== mc – fehlende Seite: p = { v: 'A' | 'U' | 'qU' | 'qA', a (gegeben), b (gesucht), e } ===== */
  function mc(p) {
    var a = p.a, b = p.b, e = p.e, U = 2 * (a + b), A = a * b;
    if (p.v === 'qU') return A1({ frage: 'Ein Quadrat hat den Umfang ' + 4 * b + ' ' + e + '. Wie lang ist eine Seite?', satz: true, vor: '', nach: e, soll: b, tipp: 'Ein Quadrat hat vier gleich lange Seiten.', fall: [[2 * b, 'Durch 4 teilen, nicht durch 2: Alle vier Seiten sind gleich lang.']], weg: [4 * b + ' ' + e + ' : 4 = ' + b + ' ' + e], sig: sig('mc', p), daten: p });
    if (p.v === 'qA') return A1({ frage: 'Ein Quadrat hat den Flächeninhalt ' + b * b + ' ' + e + '². Wie lang ist eine Seite?', satz: true, vor: '', nach: e, soll: b, tipp: 'Welche Zahl ergibt mit sich selbst multipliziert ' + b * b + '?', fall: [[b * b / 4, 'Das wäre richtig, wenn ' + b * b + ' der Umfang wäre. Gegeben ist der Flächeninhalt.'], [b * b / 2, 'Nicht halbieren: Gesucht ist die Zahl, die mit sich selbst multipliziert ' + b * b + ' ergibt.']], weg: [b + ' ' + e + ' · ' + b + ' ' + e + ' = ' + b * b + ' ' + e + '²'], sig: sig('mc', p), daten: p });
    var F = p.v === 'A';
    return A1({ frage: 'Ein Rechteck ist ' + a + ' ' + e + ' lang und hat den ' + (F ? 'Flächeninhalt ' + z(A) + ' ' + e + '²' : 'Umfang ' + U + ' ' + e) + '. Wie breit ist es?', satz: true, vor: '', nach: e, soll: b, tipp: F ? 'Flächeninhalt = Länge · Breite. Umkehraufgabe bilden.' : 'Vom Umfang zuerst die beiden langen Seiten abziehen.',
      fall: F ? [[A - a, 'Nicht subtrahieren: Flächeninhalt = Länge · Breite, also dividieren.'], [A / 2 - a, 'Hier ist der Flächeninhalt gegeben, nicht der Umfang.']] : [[U - 2 * a, 'Das sind beide Breiten zusammen. Noch halbieren.'], [U - a, 'Zwei Seiten sind ' + a + ' ' + e + ' lang, nicht nur eine.'], [U / a, 'Hier ist der Umfang gegeben, nicht der Flächeninhalt.']],
      weg: F ? [z(A) + ' ' + e + '² : ' + a + ' ' + e + ' = ' + b + ' ' + e] : [U + ' ' + e + ' ' + M + ' 2 · ' + a + ' ' + e + ' = ' + 2 * b + ' ' + e, 2 * b + ' ' + e + ' : 2 = ' + b + ' ' + e], sig: sig('mc', p), daten: p });
  }
  t4({ id: 'mc', nr: 442, titel: 'Fehlende Seite berechnen', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], make: mc,
    fehler: ['Umfang und Flächeninhalt verwechselt', 'Beim Umfang vergessen, durch 2 zu teilen', 'Quadratseite aus dem Flächeninhalt durch 4 geteilt'],
    gen: function (r) { var v = r.pick(['A', 'A', 'U', 'U', 'qU', 'qA']), e = r.pick(['cm', 'm', 'dm']), b = v === 'qA' ? r.int(3, 15) : r.int(2, 19); return mc({ v: v, a: v.charAt(0) === 'q' ? 0 : b + r.int(1, 12), b: b, e: e }); } });

  /* ===== md – zusammengesetzte Flächen: p = { v: 'L' | 'U' | 'T' | 'O', W, H, w, h, e } ===== */
  function md(p) {
    var W = p.W, H = p.H, w = p.w, h = p.h, e = p.e, T = function (x) { return x + ' ' + e; }, P, el, m = (W - w) / 2, A, weg;
    if (p.v === 'L') { P = { A: [0, 0], B: [W, 0], C: [W, H - h], D: [W - w, H - h], E: [W - w, H], F: [0, H] }; el = [['s', 'A', 'B', 'st', T(W)], ['s', 'B', 'C'], ['s', 'C', 'D', 'st', T(w)], ['s', 'D', 'E', 'st', T(h)], ['s', 'E', 'F'], ['s', 'F', 'A', 'st', T(H)]]; }
    if (p.v === 'U') { P = { A: [0, 0], B: [W, 0], C: [W, H], D: [W - m, H], E: [W - m, H - h], F: [m, H - h], G: [m, H], K: [0, H] }; el = [['s', 'A', 'B', 'st', T(W)], ['s', 'B', 'C', 'st', T(H)], ['s', 'C', 'D'], ['s', 'D', 'E', 'st', T(h)], ['s', 'E', 'F', 'st', T(w)], ['s', 'F', 'G'], ['s', 'G', 'K'], ['s', 'K', 'A']]; }
    if (p.v === 'T') { P = { A: [m, 0], B: [m + w, 0], C: [m + w, h], D: [W, h], E: [W, H], F: [0, H], G: [0, h], K: [m, h] }; el = [['s', 'A', 'B', 'st', T(w)], ['s', 'B', 'C', 'st', T(h)], ['s', 'C', 'D'], ['s', 'D', 'E', 'st', T(H - h)], ['s', 'E', 'F', 'st', T(W)], ['s', 'F', 'G'], ['s', 'G', 'K'], ['s', 'K', 'A']]; }
    var N = {}; Object.keys(P).forEach(function (k) { N[k] = null; });
    var x = H - h; if (p.v === 'T') { A = W * x + w * h; weg = ['Zerlegen: Balken ' + W + ' · ' + x + ' = ' + W * x, 'Steg ' + w + ' · ' + h + ' = ' + w * h, 'Zusammen: ' + W * x + ' + ' + w * h + ' = ' + A]; } else { A = W * H - w * h; weg = ['Ergänzen: ganzes Rechteck ' + W + ' · ' + H + ' = ' + W * H, (p.v === 'L' ? 'fehlende Ecke ' : 'Einschnitt ') + w + ' · ' + h + ' = ' + w * h, 'Also ' + W * H + ' ' + M + ' ' + w * h + ' = ' + A]; }
    return A1({ frage: 'Flächeninhalt der Figur berechnen (alle Winkel sind rechte Winkel):', satz: true, vor: 'A =', nach: e + '²', soll: A, bild: GW.svgGeo({ p: P, n: N, el: [['v', Object.keys(P)]].concat(el), w: 340, h: 220, rand: 42, label: 'Zusammengesetzte Figur mit Längenangaben' }).replace('<svg ', '<svg data-o="1" '), tipp: 'In Rechtecke zerlegen oder zu einem großen Rechteck ergänzen.',
      fall: p.v === 'T' ? [[W * H, 'Das ist das ganze umgebende Rechteck. Neben dem Steg fehlen zwei Stücke.'], [W * x, 'Der Steg fehlt noch.']] : [[W * H, p.v === 'L' ? 'Die fehlende Ecke muss noch abgezogen werden.' : 'Der Einschnitt muss noch abgezogen werden.'], [W * H + w * h, 'Das fehlende Stück abziehen, nicht addieren.'], [w * h, 'Das ist nur das fehlende Stück.'], [2 * (W + H), 'Das ist ein Umfang. Gesucht ist der Flächeninhalt.']], lvor: 'A = ', weg: weg, sig: sig('md', p), daten: p });
  }
  t4({ id: 'md', nr: 443, titel: 'Zusammengesetzte Flächen', op: 'berechnen', afb: 'II', k: ['K2', 'K4'], make: md,
    fehler: ['Teilflächen doppelt gezählt', 'Fehlende Seitenlänge falsch bestimmt', 'Ergänztes Stück nicht abgezogen'],
    gen: function (r) { for (;;) { var v = r.pick(['L', 'U', 'T']), W = r.int(7, 14), H = r.int(5, 9), w = r.int(3, W - 3), h = r.int(2, H - 2), p = { v: v, W: W, H: H, w: w, h: h, e: r.pick(['cm', 'm', 'dm']) }; if (v !== 'L' && ((W - w) % 2 || W - w < (v === 'U' ? 6 : 4))) continue; if (h * 1.3 > H && v === 'U') continue; var a = md(p); if (GW.geoKoll) continue; return a; } } });

  /* ===== mg – Oberflächeninhalt: p = { v: 'q' (Quader) | 'w' (Würfel) | 'o' (ohne Deckel), a, b, c } ===== */
  function mg(p) {
    var a = p.a, b = p.b, c = p.c, s = p.v === 'w' ? 6 * a * a : 2 * (a * b + b * c + a * c), o = p.v === 'o' ? s - a * b : s, x = [a * b, a * c, b * c];
    if (p.v === 'w') return A1({ frage: 'Oberflächeninhalt eines Würfels mit der Kantenlänge ' + a + ' cm berechnen:', satz: true, vor: 'O =', lvor: 'O = ', nach: 'cm²', soll: s, tipp: 'Ein Würfel hat sechs gleiche Quadrate als Seitenflächen.', fall: [[a * a * a, 'Das ist das Volumen (cm³). Gesucht ist der Inhalt aller Seitenflächen.'], [a * a, 'Das ist nur eine Seitenfläche. Der Würfel hat sechs.'], [4 * a * a, 'Boden und Deckel fehlen.'], [12 * a, 'Das ist die Länge aller Kanten zusammen.']], weg: ['eine Fläche: ' + a + ' · ' + a + ' = ' + a * a, '6 · ' + a * a + ' = ' + s], sig: sig('mg', p), daten: p });
    return A1({ frage: p.v === 'o' ? 'Eine Schachtel ohne Deckel ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. Wie viel Karton braucht man mindestens (ohne Klebeflächen)?' : 'Oberflächeninhalt eines Quaders berechnen, der ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch ist:', satz: true, vor: p.v === 'o' ? '' : 'O =', lvor: p.v === 'o' ? '' : 'O = ', nach: 'cm²', soll: o, tipp: 'Gegenüberliegende Seitenflächen sind gleich groß: drei verschiedene Rechtecke, jedes zweimal.' + (p.v === 'o' ? ' Der Deckel fehlt.' : ''),
      fall: [[a * b * c, 'Das ist das Volumen (cm³). Gesucht ist der Inhalt aller Seitenflächen.'], [s / 2, 'Jede Fläche gibt es zweimal, also noch verdoppeln' + (p.v === 'o' ? ' und den Deckel weglassen.' : '.')], [p.v === 'o' ? s : null, 'Das ist die Schachtel mit Deckel. Der Deckel ist ' + a + ' cm lang und ' + b + ' cm breit.'], [2 * (a + b) * c, 'Das sind nur die vier Seitenwände.'], [s - 2 * a * b, 'Das sind nur die vier Seitenwände.']],
      weg: [a + ' · ' + b + ' = ' + x[0] + ', ' + a + ' · ' + c + ' = ' + x[1] + ', ' + b + ' · ' + c + ' = ' + x[2], p.v === 'o' ? x[0] + ' + 2 · ' + x[1] + ' + 2 · ' + x[2] + ' = ' + o : '2 · (' + x.join(' + ') + ') = ' + s], sig: sig('mg', p), daten: p });
  }
  t4({ id: 'mg', nr: 444, titel: 'Oberflächeninhalt von Quader und Würfel', op: 'berechnen', afb: 'II', k: ['K2', 'K5'], make: mg,
    fehler: ['Volumen statt Oberfläche berechnet', 'Nur drei der sechs Flächen addiert', 'Fehlenden Deckel nicht beachtet'],
    gen: function (r) { var v = r.pick(['q', 'q', 'q', 'w', 'o']), a = r.int(3, 12), b = v === 'w' ? a : r.int(2, 10), c = v === 'w' ? a : r.int(2, 9); return mg({ v: v, a: a, b: b, c: c }); } });

  /* ===== mh – Würfelnetze: p = { v: 'nein' (eine Figur ist kein Netz) | 'ja' (nur eine ist ein Netz) | 'geg' (gegenüber), f: [Figuren: Liste von Feldern [x, y]], i } ===== */
  function falten(f) {   // Würfel über die Ebene rollen: jedes Feld bekommt die Würfelseite, die unten liegt → Liste der Seiten 0–5 (Gegenseiten: s ^ 1)
    var S = {}, start = { u: 0, o: 1, l: 2, r: 3, v: 4, h: 5 }, st = [[f[0], start]]; S[f[0]] = 0;
    while (st.length) {
      var a = st.pop(), q = a[0], c = a[1];
      [[1, 0, { u: c.r, o: c.l, l: c.u, r: c.o, v: c.v, h: c.h }], [-1, 0, { u: c.l, o: c.r, l: c.o, r: c.u, v: c.v, h: c.h }], [0, 1, { u: c.h, o: c.v, v: c.u, h: c.o, l: c.l, r: c.r }], [0, -1, { u: c.v, o: c.h, v: c.o, h: c.u, l: c.l, r: c.r }]].forEach(function (d) {
        var n = [q[0] + d[0], q[1] + d[1]]; if (S[n] !== undefined || !f.some(function (x) { return x[0] === n[0] && x[1] === n[1]; })) return; S[n] = d[2].u; st.push([n, d[2]]);
      });
    }
    return f.map(function (x) { return S[x]; });
  }
  function istNetz(f) { return new Set(falten(f)).size === 6; }
  function sechsling(r) {   // zufällige Figur aus 6 Quadraten, höchstens 5 breit und 3 hoch
    for (;;) {
      var f = [[0, 0]]; while (f.length < 6) { var q = r.pick(f), d = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), n = [q[0] + d[0], q[1] + d[1]]; if (!f.some(function (x) { return x[0] === n[0] && x[1] === n[1]; })) f.push(n); }
      var X = f.map(function (q) { return q[0]; }), Y = f.map(function (q) { return q[1]; }), x0 = Math.min.apply(0, X), y0 = Math.min.apply(0, Y), b = Math.max.apply(0, X) - x0 + 1, h = Math.max.apply(0, Y) - y0 + 1;
      f = f.map(function (q) { return b >= h ? [q[0] - x0, q[1] - y0] : [q[1] - y0, q[0] - x0]; }); if (Math.max(b, h) > 5 || Math.min(b, h) > 3) continue; return f.sort(function (a, c) { return a[1] - c[1] || a[0] - c[0]; });
    }
  }
  function schluessel(f) {   // gleich bis auf Drehen und Spiegeln?
    var b = []; for (var k = 0; k < 8; k++) { var g = f.map(function (q) { var x = q[0], y = q[1]; if (k & 1) x = -x; if (k & 2) y = -y; return k & 4 ? [y, x] : [x, y]; }), x0 = Math.min.apply(0, g.map(function (q) { return q[0]; })), y0 = Math.min.apply(0, g.map(function (q) { return q[1]; })); b.push(g.map(function (q) { return (q[0] - x0) + '' + (q[1] - y0); }).sort().join('.')); } return b.sort()[0];
  }
  function netzBild(p) {
    var g = '', S = p.v === 'geg' ? 46 : 27, W = p.v === 'geg' ? 5 * S + 10 : 330, H = p.v === 'geg' ? 3 * S + 10 : 2 * (3 * S + 24);
    p.f.forEach(function (f, j) { var ox = p.v === 'geg' ? 5 : 24 + (j % 2) * 165, oy = p.v === 'geg' ? 5 : 12 + Math.floor(j / 2) * (3 * S + 24); if (p.v !== 'geg') g += '<text class="lh" x="' + (ox - 12) + '" y="' + (oy + 14) + '" text-anchor="middle">' + GW.buchst(j) + '</text>'; f.forEach(function (q, k) { g += '<rect class="fl" data-n="' + j + '" data-q="' + q.join(',') + '" x="' + (ox + q[0] * S) + '" y="' + (oy + q[1] * S) + '" width="' + S + '" height="' + S + '"/>'; if (p.v === 'geg') g += '<text data-b="' + q.join(',') + '" x="' + (ox + q[0] * S + S / 2) + '" y="' + (oy + q[1] * S + S / 2 + 6) + '" text-anchor="middle">' + GW.buchst(k) + '</text>'; }); });
    return '<svg class="fg" data-o="1" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (p.v === 'geg' ? 'Würfelnetz mit den Feldern A bis F' : 'Vier Figuren aus je sechs Quadraten') + '">' + g + '</svg>';
  }
  function mh(p) {
    if (p.v === 'geg') { var s = falten(p.f[0]), j = s.indexOf(s[p.i] ^ 1); return wahlA({ frage: 'Das Netz wird zu einem Würfel gefaltet. Welche Fläche liegt gegenüber von ' + GW.buchst(p.i) + '?', satz: true, bild: netzBild(p), klein: true, vor: 'gegenüber', opt: s.map(function (_, k) { return [GW.buchst(k), GW.buchst(k)]; }).filter(function (_, k) { return k !== p.i; }), soll: GW.buchst(j), tipp: 'In einer geraden Reihe liegt immer das übernächste Feld gegenüber. Sonst in Gedanken falten.', weg: ['Übernächste Felder in einer Reihe liegen gegenüber.', 'Gegenüberliegende Paare: ' + s.map(function (x, k) { var m = s.indexOf(x ^ 1); return m > k ? GW.buchst(k) + ' und ' + GW.buchst(m) : ''; }).filter(Boolean).join(', ')], sig: sig('mh', p), daten: p }); }
    var ne = p.v === 'nein';
    return wahlA({ frage: ne ? 'Welche Figur ist <b>kein</b> Würfelnetz?' : 'Nur eine Figur ist ein Würfelnetz. Welche?', satz: true, bild: netzBild(p), klein: true, opt: p.f.map(function (_, k) { return [GW.buchst(k), GW.buchst(k)]; }), soll: GW.buchst(p.i), tipp: ne ? 'Diese Figur lässt sich zum Würfel falten. In Gedanken falten: Wo liegen zwei Flächen übereinander?' : 'Hier liegen beim Falten zwei Flächen übereinander, eine Seite bleibt offen.', weg: [ne ? 'Bei ' + GW.buchst(p.i) + ' liegen beim Falten Flächen übereinander, eine Seite bleibt offen.' : 'Bei ' + GW.buchst(p.i) + ' wird jede Würfelseite genau einmal bedeckt.'], sig: sig('mh', p), daten: p });
  }
  t4({ id: 'mh', nr: 445, titel: 'Würfelnetz oder nicht?', op: 'entscheiden', afb: 'II', k: ['K2', 'K4'], make: mh,
    fehler: ['Nur gezählt, ob es sechs Quadrate sind', 'Übereinanderliegende Flächen nicht erkannt', 'Benachbarte Felder für gegenüberliegend gehalten'],
    gen: function (r) { var v = r.pick(['nein', 'ja', 'geg']), f = [], keys = {}, i = r.int(0, 3), q; if (v === 'geg') { do q = sechsling(r); while (!istNetz(q)); return mh({ v: v, f: [q], i: r.int(0, 5) }); }
      while (f.length < 4) { q = sechsling(r); if (istNetz(q) !== ((v === 'ja') === (f.length === i)) || keys[schluessel(q)]) continue; keys[schluessel(q)] = 1; f.push(q); } return mh({ v: v, f: f, i: i }); } });

  /* ===== mi – Fehler finden: Rechteck mit verschiedenen Einheiten, p = { a (dm), b (cm), err } ===== */
  function mi(p) {
    var a = p.a, b = p.b, ac = 10 * a, A = ac * b, ri = ['a = ' + ac + ' cm, b = ' + b + ' cm', 'A = ' + ac + ' cm · ' + b + ' cm', 'A = ' + z(A) + ' cm²', 'A = ' + z(Q(A, 100)) + ' dm²'], st = ri.slice(), k;
    if (p.err === 'einheit') { k = 1; st[0] = 'a = ' + 100 * a + ' cm, b = ' + b + ' cm'; st[1] = 'A = ' + 100 * a + ' cm · ' + b + ' cm'; st[2] = 'A = ' + z(10 * A) + ' cm²'; st[3] = 'A = ' + z(Q(A, 10)) + ' dm²'; }
    if (p.err === 'formel') { k = 2; var U = 2 * (ac + b); st[1] = 'A = 2 · ' + ac + ' cm + 2 · ' + b + ' cm'; st[2] = 'A = ' + U + ' cm²'; st[3] = 'A = ' + z(Q(U, 100)) + ' dm²'; }
    if (p.err === 'zahl') { k = 4; st[3] = 'A = ' + z(Q(A, 10)) + ' dm²'; }
    return GW.fehlerAufgabe({ term: 'Rechteck: <span class="nw">a = ' + a + ' dm,</span> <span class="nw">b = ' + b + ' cm.</span> A in dm²?', schritte: st, k: k, art: p.err, arten: [{ w: 'einheit', h: 'Länge falsch umgerechnet' }, { w: 'formel', h: 'Umfang statt Flächeninhalt berechnet' }, { w: 'zahl', h: 'Umrechnungszahl für Flächeneinheiten falsch' }], richtig: ri, sig: sig('mi', p), daten: p });
  }
  t4({ id: 'mi', nr: 446, titel: 'Fehler finden: Flächeninhalt', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: mi,
    fehler: ['Umfang statt Flächeninhalt berechnet', 'Bei Flächen mit 10 statt 100 umgerechnet', 'Seiten in verschiedenen Einheiten verrechnet'],
    gen: function (r) { for (;;) { var b = r.int(12, 95); if (b % 10 === 0) continue; return mi({ a: r.int(2, 9), b: b, err: r.pick(['einheit', 'formel', 'zahl']) }); } } });

  /* ===== mj – Umkehraufgabe: p = { v: 'UA' (beides gegeben) | 'gA' (gleicher Flächeninhalt, größerer Umfang) | 'gU' (gleicher Umfang, kleinerer Flächeninhalt), a, b } ===== */
  function mj(p) {
    var a = p.a, b = p.b, U = 2 * (a + b), A = a * b, fe = [{ id: 'a', art: 'zahl', vor: 'Länge:', nach: 'cm' }, { id: 'b', art: 'zahl', vor: 'Breite:', nach: 'cm' }];
    var frage = p.v === 'UA' ? 'Ein Rechteck hat den Umfang ' + U + ' cm und den Flächeninhalt ' + A + ' cm². Wie lang sind die Seiten?' : 'Ein Rechteck ist ' + a + ' cm lang und ' + b + ' cm breit. Ein anderes Rechteck angeben mit ' + (p.v === 'gA' ? 'gleichem Flächeninhalt, aber größerem Umfang:' : 'gleichem Umfang, aber kleinerem Flächeninhalt:');
    var L = p.v === 'UA' ? [a, b] : p.v === 'gA' ? [A, 1] : [a + b - 1, 1];
    return { frage: frage, term: '', satz: true, felder: fe, tipp: p.v === 'UA' ? 'Länge und Breite sind zusammen halb so groß wie der Umfang. Zerlegungen ausprobieren.' : p.v === 'gA' ? 'Lange, schmale Rechtecke haben einen großen Umfang.' : 'Lange, schmale Rechtecke haben einen kleinen Flächeninhalt.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(L[0])), s = GW.pruefZahl(w.b, Q(L[1])); if (r.ungueltig) return r; if (s.ungueltig) return s; var x = r.z.q, y = s.z.q, u = x.add(y).mul(Q(2)).val(), f = x.mul(y).val();
        if (x.val() <= 0 || y.val() <= 0) return { ok: false, tipp: 'Seitenlängen müssen größer als 0 sein.' }; var uo = u === U, fo = f === A;
        if (p.v === 'UA') return uo && fo ? { ok: true } : { ok: false, tipp: 'Dieses Rechteck hat den Umfang ' + z(u) + ' cm und den Flächeninhalt ' + z(f) + ' cm². ' + (uo ? 'Der Umfang passt schon.' : fo ? 'Der Flächeninhalt passt schon.' : 'Gesucht: U = ' + U + ' cm und A = ' + A + ' cm².') };
        if (uo && fo) return { ok: false, tipp: 'Das ist dasselbe Rechteck. Gesucht ist ein anderes.' };
        if (p.v === 'gA') return fo && u > U ? { ok: true } : { ok: false, tipp: fo ? 'Der Flächeninhalt passt, aber der Umfang ist mit ' + z(u) + ' cm nicht größer als ' + U + ' cm.' : 'Der Flächeninhalt ist ' + z(f) + ' cm², er soll aber ' + A + ' cm² bleiben.' };
        return uo && f < A ? { ok: true } : { ok: false, tipp: uo ? 'Der Umfang passt, aber der Flächeninhalt ist mit ' + z(f) + ' cm² nicht kleiner als ' + A + ' cm².' : 'Der Umfang ist ' + z(u) + ' cm, er soll aber ' + U + ' cm bleiben.' };
      },
      loesung: (p.v === 'UA' ? '' : 'zum Beispiel ') + L[0] + ' cm und ' + L[1] + ' cm', weg: p.v === 'UA' ? ['Länge + Breite = ' + U + ' cm : 2 = ' + (a + b) + ' cm', a + ' + ' + b + ' = ' + (a + b) + ' und ' + a + ' · ' + b + ' = ' + A] : ['U = 2 · ' + L[0] + ' cm + 2 · ' + L[1] + ' cm = ' + 2 * (L[0] + L[1]) + ' cm (vorher ' + U + ' cm)', 'A = ' + L[0] + ' cm · ' + L[1] + ' cm = ' + L[0] * L[1] + ' cm² (vorher ' + A + ' cm²)'], muster: { a: String(L[0]), b: String(L[1]) }, stoer: { a: String(p.v === 'UA' ? a + 1 : a), b: String(b) }, sig: sig('mj', p), daten: p };
  }
  t4({ id: 'mj', nr: 447, titel: 'Umkehraufgabe: Rechteck gesucht', op: 'ermitteln', afb: 'III', k: ['K2', 'K5'], make: mj,
    fehler: ['Nur eine der beiden Bedingungen geprüft', 'Geglaubt, dass gleicher Umfang gleichen Flächeninhalt bedeutet', 'Umfang nicht halbiert'],
    gen: function (r) { var v = r.pick(['UA', 'UA', 'gA', 'gU']), b = r.int(2, 9), a = r.int(b + (v === 'UA' ? 1 : 0), 14); return mj({ v: v, a: a, b: b }); } });

  /* ===== em – Maßstab: p = { v: 'w' (Wirklichkeit gesucht) | 'k' (Karte gesucht) | 'm' (Maßstab gesucht), M, k: Kartenlänge in mm } ===== */
  function em(p) {
    var ecm = p.M * p.k / 10, km = p.M >= 10000, e = km ? 'km' : 'm', t = km ? 100000 : 100, W = Q(p.M * p.k, 10 * t), wt = z(W) + ' ' + e, kt = z(Q(p.k, 10)) + ' cm', O = km ? 'Auf einer Karte' : 'In einem Plan', w = W.val(), k = p.k / 10;
    if (p.v === 'w') return A1({ frage: O + ' im Maßstab <span class="nw">1 : ' + z(p.M) + '</span> ist eine Strecke ' + kt + ' lang. Wie lang ist sie in Wirklichkeit?', satz: true, vor: '', nach: e, soll: W, tipp: '1 cm ' + (km ? 'auf der Karte' : 'im Plan') + ' sind ' + z(p.M) + ' cm in Wirklichkeit. Danach in ' + e + ' umrechnen.', fall: [[ecm, 'Das sind Zentimeter. Noch in ' + e + ' umrechnen.'], [w * 10, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.'], [w / 10, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.'], [w * 100, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.'], [w * 1000, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.']],
      weg: [kt + ' · ' + z(p.M) + ' = ' + z(ecm) + ' cm', z(ecm) + ' cm = ' + wt], sig: sig('em', p), daten: p });
    if (p.v === 'k') return A1({ frage: 'Eine Strecke ist in Wirklichkeit ' + wt + ' lang. Wie lang ist sie ' + (km ? 'auf einer Karte' : 'in einem Plan') + ' im Maßstab <span class="nw">1 : ' + z(p.M) + '</span>?', satz: true, vor: '', nach: 'cm', soll: Q(p.k, 10), tipp: 'Zuerst die Wirklichkeit in cm umrechnen, dann durch ' + z(p.M) + ' teilen.', fall: [[k * 10, 'Das Komma ist verrutscht. 1 ' + e + ' = ' + z(t) + ' cm.'], [k / 10, 'Das Komma ist verrutscht. 1 ' + e + ' = ' + z(t) + ' cm.'], [ecm, 'Das ist die Wirklichkeit in cm. Noch durch ' + z(p.M) + ' teilen.'], [w * p.M, 'In der Zeichnung ist die Strecke kürzer: durch ' + z(p.M) + ' teilen, nicht multiplizieren.']], weg: [wt + ' = ' + z(ecm) + ' cm', z(ecm) + ' cm : ' + z(p.M) + ' = ' + kt], sig: sig('em', p), daten: p });
    return A1({ frage: O + ' ist eine Strecke ' + kt + ' lang, in Wirklichkeit ' + wt + '. Welcher Maßstab ist das?', satz: true, vor: '1 :', lvor: '1 : ', soll: p.M, tipp: 'Beide Längen in cm angeben. Wie oft passt die gezeichnete Länge in die wirkliche?', fall: [[w / k, 'Zuerst beide Längen in dieselbe Einheit umrechnen.'], [ecm, 'Das ist die wirkliche Länge in cm. Noch durch ' + z(k) + ' teilen.'], [p.M * 10, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.'], [p.M / 10, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.'], [p.M / 100, 'Beim Umrechnen: 1 ' + e + ' = ' + z(t) + ' cm.']], weg: [wt + ' = ' + z(ecm) + ' cm', z(ecm) + ' : ' + z(k) + ' = ' + z(p.M)], sig: sig('em', p), daten: p });
  }
  GW.typ({ id: 'em', nr: 448, titel: 'Maßstab', jg: 5, lb: '4.1', thema: 'Größen', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], make: em,
    fehler: ['Mit dem Maßstab in die falsche Richtung gerechnet', 'Zentimeter nicht in Meter oder Kilometer umgerechnet', '1 km = 100 000 cm nicht gewusst'],
    gen: function (r) { var v = r.pick(['w', 'k', 'm']), k = v === 'm' ? 10 * r.int(2, 12) : r.pick([5 * r.int(3, 30), 10 * r.int(2, 15)]); return em({ v: v, M: r.pick([100, 200, 500, 1000, 10000, 25000, 50000, 100000, 200000, 500000]), k: k }); } });
})(typeof window !== 'undefined' ? window : globalThis);
