/* Grundwissen-Trainer – Jgst. 7 LB 5: Kongruenz, besondere Dreiecke, Konstruktionen (Paket 30, 12/2026)
   ka Kongruenzsatz, kb eindeutig konstruierbar?, kc Dreiecksungleichung, kd entsprechende Stücke, kg/kh Konstruktionsschritte ordnen (ohne/mit Höhe),
   ki Konstruktionsbeschreibung ergänzen, kj Fehler finden, kk Tangente ordnen, kl gleichschenkliges Dreieck, km Thales, kn Umkreis/Inkreis,
   ko Kehrsatz, kp Entscheiden, kq Umkehraufgabe. Skizzen: GW.svgGeo (gw/geo.js). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl, TH = 'Kongruenz und Konstruktionen';
  var GR = { A: 'α', B: 'β', C: 'γ' }, ECK = ['A', 'B', 'C'], ZU = { α: 'a', β: 'b', γ: 'c' };
  function cm(x) { return z(x) + '\u00a0cm'; }
  function kl(X) { return X.toLowerCase(); }
  function str(X, Y) { return '[' + [X, Y].sort().join('') + ']'; }
  function istW(k) { return 'αβγ'.indexOf(k) >= 0; }
  function stueck(k, v) { return '<span class="nw">' + (istW(k) ? k + ' = ' + v + '°' : '<i>' + k + '</i> = ' + cm(v)) + '</span>'; }
  function liste(v) { return Object.keys(v).map(function (k) { return stueck(k, v[k]); }).join(', '); }
  function typ(d) { d.jg = 7; d.lb = '5'; d.thema = TH; GW.typ(d); }

  /* Lage der drei Stücke: 'sss' | 'sws' | 'wsw' (Seite und zwei Winkel) | 'ssw+' (Winkel gegenüber der größeren Seite) | 'ssw-' | 'www' */
  function lage(v) {
    var k = Object.keys(v), w = k.filter(istW), s = k.filter(function (x) { return !istW(x); });
    if (w.length === 0) return 'sss'; if (w.length === 3) return 'www'; if (w.length === 2) return 'wsw';
    var g = ZU[w[0]]; if (s.indexOf(g) < 0) return 'sws';
    return v[g] > v[s.filter(function (x) { return x !== g; })[0]] ? 'ssw+' : 'ssw-';
  }
  /* Anzahl nicht kongruenter Dreiecke: '0' | '1' | '2' | 'inf'; null = zu nah an der Grenze (Generator verwirft) */
  function anzahl(v) {
    var l = lage(v), k = Object.keys(v), w = k.filter(istW), s = k.filter(function (x) { return !istW(x); });
    if (l === 'sss') { var a = s.map(function (x) { return v[x]; }).sort(function (x, y) { return x - y; }); return a[0] + a[1] > a[2] ? '1' : '0'; }
    if (l === 'www') return v['α'] + v['β'] + v['γ'] === 180 ? 'inf' : '0';
    if (l === 'wsw') return v[w[0]] + v[w[1]] < 180 ? '1' : '0';
    if (l === 'sws' || l === 'ssw+') return '1';
    var g = v[ZU[w[0]]], n = v[s.filter(function (x) { return x !== ZU[w[0]]; })[0]]; if (g === n) return null;
    if (v[w[0]] >= 90) return '0';
    var h = n * Math.sin(v[w[0]] * Math.PI / 180); return Math.abs(g - h) < 0.35 ? null : g > h ? '2' : '0';
  }
  function planfigur(v) {
    var P = { A: [0, 0], B: [6, 0], C: [2.3, 3.6] }, el = [];
    [['A', 'B', 'c'], ['B', 'C', 'a'], ['A', 'C', 'b']].forEach(function (s) { el.push(v[s[2]] !== undefined ? ['s', s[0], s[1], 'pa', s[2], 'pn'] : ['s', s[0], s[1], 'st']); });
    [['A', 'B', 'C'], ['B', 'A', 'C'], ['C', 'A', 'B']].forEach(function (w) { if (v[GR[w[0]]] !== undefined) el.push(['w', w[0], w[1], w[2], GR[w[0]]]); });
    return GW.svgGeo({ p: P, el: el, h: 175, w: 330, rand: 28, label: 'Planfigur (nicht maßstäblich), gegebene Stücke hervorgehoben: ' + Object.keys(v).join(', ') });
  }
  function dreh(r, v) { return r.shuffle(Object.keys(v)).reduce(function (o, k) { o[k] = v[k]; return o; }, {}); }
  /* zufällige Stücke der gewünschten Lage */
  function stuecke(r, l) {
    var e = r.shuffle(ECK), v = {}, s = function () { return r.int(3, 9); };
    if (l === 'sss') { ECK.forEach(function (X) { v[kl(X)] = s(); }); }
    else if (l === 'sws') { v[kl(e[0])] = s(); v[kl(e[1])] = s(); v[GR[e[2]]] = 5 * r.int(5, 25); }
    else if (l === 'wsw') { v[kl(r.pick(ECK))] = s(); v[GR[e[0]]] = 5 * r.int(5, 20); v[GR[e[1]]] = 5 * r.int(5, 20); }
    else if (l === 'ssw') { v[kl(e[0])] = s(); v[kl(e[1])] = s(); v[GR[e[0]]] = 5 * r.int(5, 16); }
    else { v['α'] = 5 * r.int(5, 16); v['β'] = 5 * r.int(5, 16); v['γ'] = 180 - v['α'] - v['β']; }
    return dreh(r, v);
  }

  /* ===== ka – Kongruenzsatz nennen ===== */
  var SATZ = { sss: 'SSS', sws: 'SWS', wsw: 'WSW (bzw. SWW)', 'ssw+': 'SsW', kein: 'keiner' };
  var WARUM = {
    sss: 'Gegeben sind alle drei Seiten.', sws: 'Der Winkel liegt <b>zwischen</b> den beiden gegebenen Seiten.', wsw: 'Gegeben sind eine Seite und zwei Winkel.',
    'ssw+': 'Der Winkel liegt der <b>größeren</b> der beiden Seiten gegenüber.', 'ssw-': 'Der Winkel liegt der <b>kleineren</b> der beiden Seiten gegenüber. Dafür gibt es keinen Kongruenzsatz.',
    www: 'Drei Winkel legen nur die Form fest, nicht die Größe. Dafür gibt es keinen Kongruenzsatz.'
  };
  function ka(p) {
    var l = lage(p.v), soll = SATZ[l] ? l : 'kein', felder = [GW.wahl('a', 'Kongruenzsatz', ['sss', 'sws', 'wsw', 'ssw+', 'kein'].map(function (k) { return { w: k, h: SATZ[k] }; }), { klein: true, beamer: false })];
    return {
      frage: 'Von einem Dreieck ABC sind drei Stücke gegeben (Planfigur). Welcher Kongruenzsatz passt dazu: SSS, SWS, WSW, SsW oder keiner?', term: liste(p.v), satz: true, bild: planfigur(p.v), felder: felder,
      tipp: 'In der Planfigur nachsehen: Wie liegen die gegebenen Stücke zueinander?',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: soll }, function (f, w) {
          if (l === 'www') return 'Es sind nur Winkel gegeben. Ist die Größe des Dreiecks damit festgelegt?';
          if ((l === 'sws' || l === 'ssw+' || l === 'ssw-') && (w.a === 'sws' || w.a === 'ssw+' || w.a === 'kein')) return 'Liegt der Winkel zwischen den beiden Seiten – oder einer von ihnen gegenüber? Und welche ist die größere?';
          return 'Zählen: Wie viele Seiten (S) und wie viele Winkel (W) sind gegeben?';
        });
      },
      loesung: soll === 'kein' ? 'Kein Kongruenzsatz passt.' : 'Kongruenzsatz ' + SATZ[soll], weg: [WARUM[l]], muster: { a: soll }, sig: 'ka|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'ka', nr: 380, titel: 'Passenden Kongruenzsatz nennen', op: 'zuordnen', afb: 'I', k: ['K4', 'K5'], make: ka,
    fehler: ['SWS genannt, obwohl der Winkel nicht zwischen den Seiten liegt', 'Bei SsW nicht darauf geachtet, dass der Winkel der größeren Seite gegenüberliegt', 'WWW für einen Kongruenzsatz gehalten'],
    gen: function (r) {
      for (;;) {
        var l = r.pick(['sss', 'sws', 'sws', 'wsw', 'wsw', 'ssw+', 'ssw+', 'ssw-', 'www']), v = stuecke(r, l.slice(0, 3)), a = anzahl(v);
        if (lage(v) === l && a === { 'ssw-': '2', www: 'inf' }[l] || lage(v) === l && l !== 'ssw-' && a === '1') return ka({ v: v });
      }
    } });

  /* ===== kb – eindeutig konstruierbar? ===== */
  var ANZ = [{ w: '1', h: 'eindeutig konstruierbar' }, { w: '2', h: 'zwei verschiedene Dreiecke' }, { w: 'inf', h: 'unendlich viele verschiedene Dreiecke' }, { w: '0', h: 'kein Dreieck möglich' }];
  function kb(p) {
    var v = p.v, l = lage(v), soll = anzahl(v), felder = [GW.wahl('a', 'Das Dreieck ist', ANZ)], k = Object.keys(v), w = k.filter(istW), s = k.filter(function (x) { return !istW(x); }), grund;
    felder[0].vor = 'Ergebnis';
    var gr = l === 'sss' ? s.map(function (x) { return v[x]; }).sort(function (x, y) { return x - y; }) : null;
    if (l === 'sss') grund = soll === '1' ? 'Dreiecksungleichung: ' + gr[0] + ' + ' + gr[1] + ' > ' + gr[2] + '. Also eindeutig nach SSS.' : 'Dreiecksungleichung verletzt: ' + gr[0] + ' + ' + gr[1] + ' = ' + (gr[0] + gr[1]) + ' ist nicht größer als ' + gr[2] + '.';
    else if (l === 'www') grund = soll === 'inf' ? 'Die Winkelsumme ist 180°. Die Winkel legen aber nur die Form fest: Es gibt beliebig große und kleine Dreiecke.' : 'Die Winkelsumme wäre ' + (v['α'] + v['β'] + v['γ']) + '° statt 180°.';
    else if (l === 'wsw') grund = soll === '1' ? 'Eine Seite und zwei Winkel, Winkelsumme kleiner als 180°: eindeutig nach WSW (bzw. SWW).' : 'Die zwei Winkel ergeben zusammen schon ' + (v[w[0]] + v[w[1]]) + '°. Für den dritten bleibt nichts übrig.';
    else if (l === 'sws') grund = 'Der Winkel ' + w[0] + ' liegt zwischen den beiden Seiten: eindeutig nach SWS.';
    else if (l === 'ssw+') grund = 'Der Winkel ' + w[0] + ' liegt der größeren Seite ' + ZU[w[0]] + ' gegenüber: eindeutig nach SsW.';
    else grund = 'Der Winkel ' + w[0] + ' liegt der kleineren Seite ' + ZU[w[0]] + ' gegenüber. ' + (soll === '2' ? 'Der Kreis mit Radius ' + ZU[w[0]] + ' schneidet den freien Schenkel zweimal.' : 'Der Kreis mit Radius ' + ZU[w[0]] + ' erreicht den freien Schenkel nicht.');
    return {
      frage: 'Wie viele verschiedene (nicht kongruente) Dreiecke ABC gibt es mit diesen Stücken?', term: liste(v), satz: true, felder: felder,
      tipp: 'Planfigur skizzieren und die Stücke markieren. Passt ein Kongruenzsatz?',
      pruefe: function (e) {
        return GW.pruefWahl(e, felder, { a: soll }, function () {
          if (l === 'sss') return 'Dreiecksungleichung prüfen: Sind die zwei kürzeren Seiten zusammen länger als die längste?';
          if (l === 'www') return 'Winkelsumme prüfen. Und: Legen drei Winkel fest, wie groß das Dreieck ist?';
          if (l === 'wsw') return 'Die beiden Winkel addieren. Bleibt für den dritten noch etwas übrig?';
          if (l === 'sws') return 'Planfigur: Der Winkel liegt zwischen den beiden Seiten.';
          return 'Der Winkel ' + w[0] + ' liegt der Seite ' + ZU[w[0]] + ' gegenüber. Ist das die größere oder die kleinere der beiden Seiten? Mit dem Zirkel überlegen: Wie oft trifft der Kreis den freien Schenkel?';
        });
      },
      loesung: ANZ.filter(function (o) { return o.w === soll; })[0].h, weg: [grund], muster: { a: soll }, sig: 'kb|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'kb', nr: 381, titel: 'Dreieck eindeutig konstruierbar?', op: 'untersuchen', afb: 'II', k: ['K1', 'K5'], make: kb,
    fehler: ['Bei zwei Seiten und einem Winkel immer „eindeutig“ geantwortet', 'Dreiecksungleichung nicht geprüft', 'Drei Winkel für ausreichend gehalten'],
    gen: function (r) {
      var ziel = r.pick([['sss', '1'], ['sss', '0'], ['sws', '1'], ['wsw', '1'], ['wsw', '0'], ['ssw', '1'], ['ssw', '2'], ['ssw', '2'], ['ssw', '0'], ['www', 'inf'], ['www', '0']]);
      for (;;) {
        var v = stuecke(r, ziel[0]);
        if (ziel[0] === 'www' && ziel[1] === '0') v[r.pick(['α', 'β', 'γ'])] += r.pick([-10, 10, 20]);
        if (ziel[0] === 'wsw' && ziel[1] === '0') Object.keys(v).forEach(function (k) { if (istW(k)) v[k] = Math.min(140, v[k] + 40); });
        if (anzahl(v) === ziel[1]) return kb({ v: v });
      }
    } });

  /* ===== kc – Dreiecksungleichung: p = { v: 'geht', s: [3] } | { v: 'max'|'min', a, b } ===== */
  function kc(p) {
    if (p.v === 'geht') {
      var g = p.s.slice().sort(function (x, y) { return x - y; }), su = g[0] + g[1], soll = su > g[2] ? 'ja' : su === g[2] ? 'gerade' : 'nein';
      var felder = [GW.wahl('a', 'Ergebnis', [{ w: 'ja', h: 'Es gibt ein Dreieck.' }, { w: 'gerade', h: 'Kein Dreieck: Die zwei kürzeren sind zusammen genau so lang wie die längste.' }, { w: 'nein', h: 'Kein Dreieck: Die zwei kürzeren sind zusammen kürzer als die längste.' }])];
      return {
        frage: 'Lässt sich aus diesen drei Seitenlängen ein Dreieck bilden?', term: p.s.map(cm).join(', '), satz: true, felder: felder, tipp: 'Die zwei kürzeren Seiten addieren und mit der längsten vergleichen.',
        pruefe: function (w) { return GW.pruefWahl(w, felder, { a: soll }, function () { return 'Die zwei kürzeren Seiten addieren: ' + g[0] + ' + ' + g[1] + '. Mit der längsten Seite (' + cm(g[2]) + ') vergleichen.'; }); },
        loesung: felder[0].opt.filter(function (o) { return o.w === soll; })[0].h, weg: [g[0] + ' + ' + g[1] + ' = ' + su + (soll === 'ja' ? ' > ' : soll === 'nein' ? ' < ' : ' = ') + g[2], soll === 'ja' ? 'Zwei Seiten sind zusammen immer länger als die dritte: Das geht.' : 'Zwei Seiten müssen zusammen <b>länger</b> sein als die dritte.'],
        muster: { a: soll }, sig: 'kc|' + JSON.stringify(p), daten: p
      };
    }
    var mx = p.v === 'max', l = mx ? p.a + p.b - 1 : Math.abs(p.a - p.b) + 1;
    return {
      frage: 'Zwei Seiten eines Dreiecks sind ' + cm(p.a) + ' und ' + cm(p.b) + ' lang. Die dritte Seite hat eine ganzzahlige Länge in cm. Wie lang ist sie ' + (mx ? 'höchstens' : 'mindestens') + '?', term: '', satz: true,
      felder: [{ id: 'a', art: 'zahl', vor: '', nach: 'cm' }], tipp: 'Zwei Seiten sind zusammen immer länger als die dritte.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(l)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val();
        if (u === (mx ? l + 1 : l - 1)) return { ok: false, tipp: 'Genau dann liegen alle drei Seiten auf einer Geraden. Das ist noch kein Dreieck.' };
        if (mx && u === Math.max(p.a, p.b)) return { ok: false, tipp: 'Die dritte Seite darf auch die längste sein – nur kürzer als die beiden anderen zusammen.' };
        if (!mx && u === 1) return { ok: false, tipp: 'Mit 1 cm reicht die dritte Seite nicht: ' + cm(Math.min(p.a, p.b)) + ' + 1 cm muss länger als ' + cm(Math.max(p.a, p.b)) + ' sein.' };
        return { ok: false, tipp: mx ? 'Die dritte Seite muss kürzer sein als ' + p.a + ' cm + ' + p.b + ' cm.' : 'Die kürzere Seite und die dritte Seite müssen zusammen länger sein als ' + cm(Math.max(p.a, p.b)) + '.' };
      },
      loesung: cm(l), weg: mx ? ['dritte Seite < ' + p.a + ' cm + ' + p.b + ' cm = ' + cm(p.a + p.b), 'größte ganze Zahl darunter: ' + cm(l)] : ['dritte Seite > ' + Math.max(p.a, p.b) + ' cm ' + M + ' ' + Math.min(p.a, p.b) + ' cm = ' + cm(l - 1), 'kleinste ganze Zahl darüber: ' + cm(l)],
      muster: { a: String(l) }, sig: 'kc|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'kc', nr: 382, titel: 'Dreiecksungleichung', op: 'überprüfen', afb: 'I', k: ['K1', 'K5'], make: kc,
    fehler: ['Nur zwei beliebige Seiten statt der zwei kürzeren addiert', 'Gleichheit für ausreichend gehalten', 'Größte und kleinste mögliche Länge um 1 verfehlt'],
    gen: function (r) {
      for (;;) {
        var v = r.pick(['geht', 'geht', 'max', 'min']), a = r.int(2, 12), b = r.int(2, 12);
        if (v !== 'geht') { if (Math.abs(a - b) < (v === 'min' ? 2 : 1) || (v === 'max' && Math.min(a, b) < 3)) continue; return kc({ v: v, a: a, b: b }); }
        var art = r.pick([-1, 0, 1]), c = a + b - art * r.int(1, 3); if (c < Math.max(a, b) || c > 20) continue;
        return kc({ v: v, s: r.shuffle([a, b, c]) });
      }
    } });

  /* ===== kd – entsprechende Stücke: p = { v: 's'|'w', s: [a, b, c] oder w: [α, β], zu: Reihenfolge der Ecken von DEF, f: Index, rot, spieg } ===== */
  function kd(p) {
    var a, b, c, al;
    if (p.v === 's') { a = p.s[0]; b = p.s[1]; c = p.s[2]; al = Math.acos((b * b + c * c - a * a) / (2 * b * c)); }
    else { al = p.w[0] * Math.PI / 180; c = 6; b = c * Math.sin(p.w[1] * Math.PI / 180) / Math.sin(Math.PI - al - p.w[1] * Math.PI / 180); }
    var P = { A: [0, 0], B: [c, 0], C: [b * Math.cos(al), b * Math.sin(al)] }, rw = p.rot * Math.PI / 180, br = Math.max(c, P.C[0]), T = {};
    ECK.forEach(function (X, i) { var q = P[X], x = (p.spieg ? -1 : 1) * q[0], y = q[1]; T[p.zu[i]] = [x * Math.cos(rw) - y * Math.sin(rw), x * Math.sin(rw) + y * Math.cos(rw)]; });
    var tx = Math.min(T.D[0], T.E[0], T.F[0]), ty = Math.min(T.D[1], T.E[1], T.F[1]), li = Math.min(0, P.C[0]);
    ['D', 'E', 'F'].forEach(function (X) { P[X] = [T[X][0] - tx + br + (br - li) * 0.45, T[X][1] - ty]; });
    var el = [], SE = [['B', 'C'], ['A', 'C'], ['A', 'B']], bild, soll, frage, tipp, weg, fall = [];
    SE.forEach(function (s, i) { el.push(['s', s[0], s[1], 'st', p.v === 's' ? cm([a, b, c][i]) : '']); });
    [['E', 'F'], ['D', 'F'], ['D', 'E']].forEach(function (s) { el.push(['s', s[0], s[1], 'st']); });
    function entspr(Y) { return ECK[p.zu.indexOf(Y)]; }
    var kopf = 'Dreieck ABC ist kongruent zu Dreieck ' + p.zu.join('') + ' (entsprechende Ecken in dieser Reihenfolge). ';
    if (p.v === 's') {
      var sd = ['D', 'E', 'F'].filter(function (_, i) { return i !== p.f; }), orig = sd.map(entspr).sort(), ix = ECK.indexOf(ECK.filter(function (X) { return orig.indexOf(X) < 0; })[0]);
      soll = [a, b, c][ix]; frage = kopf + 'Wie lang ist die Seite ' + str(sd[0], sd[1]) + '?';
      fall = [a, b, c].filter(function (_, i) { return i !== ix; }).map(function (x) { return [x, 'Diese Länge gehört zu einer anderen Seite. ' + sd[0] + ' entspricht ' + entspr(sd[0]) + ' und ' + sd[1] + ' entspricht ' + entspr(sd[1]) + '.']; });
      tipp = 'Zuerst die Ecken zuordnen: ' + p.zu.map(function (Y, i) { return ECK[i] + ' zu ' + Y; }).join(', ') + '.';
      weg = [sd[0] + ' entspricht ' + entspr(sd[0]) + ', ' + sd[1] + ' entspricht ' + entspr(sd[1]), str(sd[0], sd[1]) + ' ist so lang wie ' + str(orig[0], orig[1]) + ': ' + cm(soll)];
    } else {
      var Y = ['D', 'E', 'F'][p.f], X = entspr(Y), w3 = [p.w[0], p.w[1], 180 - p.w[0] - p.w[1]]; soll = w3[ECK.indexOf(X)];
      el.push(['w', 'A', 'B', 'C', p.w[0] + '°'], ['w', 'B', 'A', 'C', p.w[1] + '°']);
      frage = kopf + 'Wie groß ist der Winkel bei ' + Y + '?';
      fall = w3.filter(function (x) { return x !== soll; }).map(function (x) { return [x, Y + ' entspricht ' + X + '. Also ist der Winkel bei ' + X + ' gesucht.']; });
      tipp = Y + ' entspricht ' + X + '.' + (X === 'C' ? ' Der dritte Winkel folgt aus der Winkelsumme 180°.' : '');
      weg = [Y + ' entspricht ' + X].concat(X === 'C' ? ['Winkel bei C: 180° ' + M + ' ' + p.w[0] + '° ' + M + ' ' + p.w[1] + '° = ' + soll + '°'] : ['Winkel bei ' + X + ': ' + soll + '°']);
    }
    bild = GW.svgGeo({ p: P, el: el, w: 420, h: 240, rand: 44, gruppe: [['A', 'B', 'C'], ['D', 'E', 'F']], label: 'Zwei kongruente Dreiecke ABC und DEF, das zweite gedreht' + (p.spieg ? ' und gespiegelt' : '') });
    return {
      frage: frage, term: '', satz: true, bild: bild, felder: [{ id: 'a', art: 'zahl', vor: '', nach: p.v === 's' ? 'cm' : '°' }], tipp: tipp,
      pruefe: function (w) { var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val(); for (var i = 0; i < fall.length; i++) if (u === fall[i][0]) return { ok: false, tipp: fall[i][1] }; return { ok: false, tipp: tipp }; },
      loesung: p.v === 's' ? cm(soll) : soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'kd|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'kd', nr: 383, titel: 'Entsprechende Stücke in kongruenten Dreiecken', op: 'bestimmen', afb: 'I', k: ['K4', 'K5'], make: kd,
    fehler: ['Ecken nach dem Alphabet statt nach der Kongruenz zugeordnet', 'Gedrehtes oder gespiegeltes Dreieck nicht erkannt', 'Dritten Winkel nicht über die Winkelsumme bestimmt'],
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['s', 'w']), zu: r.shuffle(['D', 'E', 'F']), f: r.int(0, 2), rot: r.pick([60, 100, 150, 200, 240, 290]), spieg: r.chance(0.5) }, w;
        if (p.zu.join('') === 'DEF') continue;
        if (p.v === 's') {
          p.s = [r.int(4, 9), r.int(4, 9), r.int(4, 9)]; var a = p.s[0], b = p.s[1], c = p.s[2]; if (a === b || b === c || a === c) continue;
          w = [Math.acos((b * b + c * c - a * a) / (2 * b * c)), Math.acos((a * a + c * c - b * b) / (2 * a * c))].map(function (x) { return x * 180 / Math.PI; });
        } else { p.w = [5 * r.int(6, 20), 5 * r.int(6, 20)]; w = p.w; if (w[0] === w[1] || 180 - w[0] - w[1] === w[0] || 180 - w[0] - w[1] === w[1]) continue; }
        if (!(w[0] >= 32 && w[1] >= 32 && 180 - w[0] - w[1] >= 32) || w[0] > 105 || w[1] > 105) continue;
        var x = kd(p); if (!GW.geoKoll) return x;
      }
    } });

  /* ---------- Konstruktionsschritte: X, Y = Ecken der ersten Strecke, Z = dritte Ecke ----------
     k: 'sss' | 'sws' (Winkel in X) | 'wsw' | 'ssw' (erste Strecke [XY], Winkel in X, gegenüberliegende Seite [YZ]) */
  function sk(X, Y) { return kl(ECK.filter(function (E) { return E !== X && E !== Y; })[0]); }
  function len(X, Y, v) { var s = sk(X, Y); return '<i>' + s + '</i> = ' + cm(v[s]); }
  function wk(X, v) { return GR[X] + ' = ' + v[GR[X]] + '°'; }
  function bau(p) {
    var X = p.e[0], Y = p.e[1], Z = p.e[2], v = p.v, S1 = 'Strecke ' + str(X, Y) + ' mit ' + len(X, Y, v) + ' zeichnen.', fr = 'den freien Schenkel';
    if (p.k === 'sss') return [S1, 'Kreis um ' + X + ' mit Radius ' + len(X, Z, v) + ' zeichnen.', 'Kreis um ' + Y + ' mit Radius ' + len(Y, Z, v) + ' zeichnen. Er schneidet den ersten Kreis in ' + Z + '.', Z + ' mit ' + X + ' und ' + Y + ' verbinden.'];
    if (p.k === 'sws') return [S1, 'In ' + X + ' den Winkel ' + wk(X, v) + ' an ' + str(X, Y) + ' antragen.', 'Kreis um ' + X + ' mit Radius ' + len(X, Z, v) + ' zeichnen. Er schneidet ' + fr + ' in ' + Z + '.', Z + ' mit ' + Y + ' verbinden.'];
    if (p.k === 'wsw') return [S1, 'In ' + X + ' den Winkel ' + wk(X, v) + ' an ' + str(X, Y) + ' antragen.', 'In ' + Y + ' den Winkel ' + wk(Y, v) + ' antragen. Der freie Schenkel schneidet den ersten freien Schenkel in ' + Z + '.', 'Das Dreieck mit den Ecken ' + ECK.join(', ') + ' nachziehen.'];
    return [S1, 'In ' + X + ' den Winkel ' + wk(X, v) + ' an ' + str(X, Y) + ' antragen.', 'Kreis um ' + Y + ' mit Radius ' + len(Y, Z, v) + ' zeichnen. Er schneidet ' + fr + ' in ' + Z + '.', Z + ' mit ' + Y + ' verbinden.'];
  }
  function gegeben(p) { var v = {}; Object.keys(p.v).sort().forEach(function (k) { v[k] = p.v[k]; }); return 'Gegeben: ' + liste(v); }
  function bauDaten(r) {
    for (;;) {
      var e = r.shuffle(ECK), k = r.pick(['sss', 'sws', 'wsw', 'ssw']), v = {}, X = e[0], Y = e[1], Z = e[2], s = function () { return r.int(3, 9); };
      v[sk(X, Y)] = s();
      if (k === 'sss') { v[sk(X, Z)] = s(); v[sk(Y, Z)] = s(); }
      if (k === 'sws') { v[GR[X]] = 5 * r.int(6, 22); v[sk(X, Z)] = s(); }
      if (k === 'wsw') { v[GR[X]] = 5 * r.int(6, 18); v[GR[Y]] = 5 * r.int(6, 18); }
      if (k === 'ssw') { v[GR[X]] = 5 * r.int(6, 20); v[sk(Y, Z)] = s(); if (v[sk(Y, Z)] <= v[sk(X, Y)]) continue; }
      var le = Object.keys(v).filter(function (q) { return !istW(q); }).map(function (q) { return v[q]; });
      if (le.some(function (x, i) { return le.indexOf(x) !== i; }) || (k === 'wsw' && v[GR[X]] === v[GR[Y]]) || anzahl(v) !== '1') continue;
      return { k: k, e: e, v: v };
    }
  }
  var ORD_TIPP = 'Überlegen: Welche Punkte müssen schon da sein, damit der Schritt möglich ist?';

  /* ===== kg – Konstruktionsschritte ordnen ===== */
  function kg(p) {
    return GW.ordnenAufgabe(GW.rng(p.m), { frage: 'Das Dreieck ABC soll mit Zirkel, Lineal und Geodreieck konstruiert werden. Die Schritte in die richtige Reihenfolge bringen:', term: gegeben(p), karten: bau(p), tipp: ORD_TIPP, weg: ['Zuerst die Strecke: Sie liefert ' + p.e[0] + ' und ' + p.e[1] + '.', p.e[2] + ' ist der Schnittpunkt zweier Linien. Beide zeichnen, erst dann verbinden.'], sig: 'kg|' + JSON.stringify(p), daten: p });
  }
  typ({ id: 'kg', nr: 384, titel: 'Konstruktionsschritte ordnen', op: 'ordnen', afb: 'II', k: ['K2', 'K6'], make: kg,
    fehler: ['Kreis gezeichnet, bevor der Mittelpunkt feststeht', 'Winkel angetragen, bevor es einen Schenkel gibt', 'Dreieck verbunden, bevor die dritte Ecke gefunden ist'],
    gen: function (r) { var p = bauDaten(r); p.m = r.int(1, 9999); return kg(p); } });

  /* ===== kh – Dreieck mit Höhe: Schritte ordnen (eine Karte zu viel) =====
     p = { e: [X, Y, Z], v: { Seite xy, h, und: Seite xz | Winkel in X | 'th' (rechter Winkel bei Z) } } */
  function hS(Z) { return '<i>h</i><sub>' + kl(Z) + '</sub>'; }
  function khK(p) {
    var X = p.e[0], Y = p.e[1], Z = p.e[2], h = hS(Z) + ' = ' + cm(p.h), par = 'Durch P die Parallele zu ' + str(X, Y) + ' zeichnen.';
    var k = ['Strecke ' + str(X, Y) + ' mit <i>' + kl(Z) + '</i> = ' + cm(p.c) + ' zeichnen.', 'In ' + X + ' das Lot zu ' + str(X, Y) + ' errichten und darauf ' + h + ' abtragen. Der Endpunkt heißt P.', par];
    if (p.u === 's') k.push('Kreis um ' + X + ' mit Radius <i>' + sk(X, Z) + '</i> = ' + cm(p.b) + ' zeichnen. Er schneidet die Parallele in ' + Z + '.');
    else if (p.u === 'w') k.push('In ' + X + ' den Winkel ' + GR[X] + ' = ' + p.w + '° an ' + str(X, Y) + ' antragen. Der freie Schenkel schneidet die Parallele in ' + Z + '.');
    else k.push('Thaleskreis über ' + str(X, Y) + ' zeichnen. Er schneidet die Parallele in ' + Z + '.');
    k.push(Z + ' mit ' + X + ' und ' + Y + ' verbinden.'); return k;
  }
  function kh(p) {
    var X = p.e[0], Y = p.e[1], Z = p.e[2];
    var geg = 'Gegeben: ' + ['<i>' + kl(Z) + '</i> = ' + cm(p.c), hS(Z) + ' = ' + cm(p.h), p.u === 's' ? '<i>' + sk(X, Z) + '</i> = ' + cm(p.b) : GR[p.u === 'w' ? X : Z] + ' = ' + (p.u === 'w' ? p.w : 90) + '°'].map(function (t) { return '<span class="nw">' + t + '</span>'; }).join(', ');
    return GW.ordnenAufgabe(GW.rng(p.m), {
      frage: 'Konstruktion eines Dreiecks ABC mit gegebener Höhe. Die Schritte ordnen – eine Karte wird nicht gebraucht:', term: geg, karten: khK(p),
      extra: ['Kreis um ' + Y + ' mit Radius ' + hS(Z) + ' = ' + cm(p.h) + ' zeichnen. Er schneidet ' + str(X, Y) + ' in ' + Z + '.'],
      tipp: 'Alle Punkte mit dem Abstand ' + hS(Z) + ' von ' + str(X, Y) + ' liegen auf einer Parallelen. Erst sie zeichnen, dann ' + Z + ' darauf finden.', weg: [Z + ' liegt auf der Parallelen und auf ' + (p.u === 's' ? 'dem Kreis um ' + X : p.u === 'w' ? 'dem freien Schenkel' : 'dem Thaleskreis') + '.', 'Karte zu viel: ' + hS(Z) + ' ist keine Seite.'], sig: 'kh|' + JSON.stringify(p), daten: p
    });
  }
  typ({ id: 'kh', nr: 385, titel: 'Dreieck mit Höhe: Schritte ordnen', op: 'ordnen', afb: 'III', k: ['K2', 'K6'], make: kh,
    fehler: ['Höhe als Seite des Dreiecks verwendet', 'Parallele im Abstand der Höhe vergessen', 'Dritte Ecke gesucht, bevor die Parallele gezeichnet ist'],
    gen: function (r) {
      for (;;) {
        var p = { e: r.shuffle(ECK), c: r.int(5, 10), h: r.int(2, 6), u: r.pick(['s', 'w', 'th']), m: r.int(1, 9999) };
        if (p.u === 's') { p.b = r.int(3, 9); if (p.b <= p.h || p.b === p.c) continue; }
        if (p.u === 'w') p.w = 5 * r.int(7, 16);
        if (p.u === 'th' && p.h * 2 >= p.c) continue;
        if (p.h >= p.c) continue;
        return kh(p);
      }
    } });

  /* ===== ki – Konstruktionsbeschreibung ergänzen: fehlender Kreis ===== */
  var LUE = '<b>?</b>';
  function kreisSoll(p) { var X = p.e[0], Y = p.e[1], Z = p.e[2]; return p.k === 'sss' || p.k === 'ssw' ? { m: Y, r: sk(Y, Z) } : { m: X, r: sk(X, Z) }; }
  function ki(p) {
    var st = bau(p), so = kreisSoll(p), i = 2, sn = Object.keys(p.v).filter(function (k) { return !istW(k); }).sort();
    st[i] = st[i].replace(/^Kreis um \w mit Radius <i>\w<\/i> = [^ ]* zeichnen/, 'Kreis um ' + LUE + ' mit Radius ' + LUE + ' zeichnen');
    var felder = [GW.wahl('m', 'Mittelpunkt', ECK.map(function (E) { return { w: E, h: E }; }), { klein: true, beamer: false }), GW.wahl('r', 'Radius', sn.map(function (s) { return { w: s, h: '<i>' + s + '</i> = ' + cm(p.v[s]) }; }), { klein: true, beamer: false })];
    var X = p.e[0], Y = p.e[1], Z = p.e[2], tipp = Z + ' fehlt noch. Von welcher Ecke ist die Entfernung zu ' + Z + ' gegeben? Um sie den Kreis zeichnen.';
    return {
      frage: 'Beim 3. Schritt der Konstruktion von Dreieck ABC fehlen Mittelpunkt und Radius. Beides ergänzen:', term: gegeben(p), satz: true, bild: GW.schritte(st), felder: felder, tipp: tipp,
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, so, function (f, w) {
          if (p.k === 'sss' && w.m === X && w.r === sk(X, Z)) return 'Dieser Kreis steht schon in Schritt 2. Welche Seite wurde noch nicht verwendet?';
          if (f.length === 1 && f[0] === 'r') return 'Der Mittelpunkt stimmt. Der Radius ist die Länge der Strecke von ' + so.m + ' nach ' + Z + '.';
          if (f.length === 1) return 'Der Radius stimmt. Die Seite ' + w.r + ' liegt der Ecke ' + w.r.toUpperCase() + ' gegenüber. Welche ihrer Ecken gibt es schon?';
          return tipp;
        });
      },
      loesung: 'Kreis um ' + so.m + ' mit Radius <i>' + so.r + '</i> = ' + cm(p.v[so.r]), weg: [Z + ' ist noch gesucht. Gegeben ist die Entfernung von ' + so.m + ' nach ' + Z + ': <i>' + so.r + '</i> = ' + cm(p.v[so.r]) + '.'], muster: so, sig: 'ki|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'ki', nr: 386, titel: 'Konstruktionsbeschreibung ergänzen', op: 'ergänzen', afb: 'II', k: ['K5', 'K6'], make: ki,
    fehler: ['Kreis um die falsche Ecke', 'Seite und gegenüberliegende Ecke verwechselt', 'Radius einer schon gezeichneten Seite genommen'],
    gen: function (r) { for (;;) { var p = bauDaten(r); if (p.k !== 'wsw') return ki(p); } } });

  /* ===== kj – Fehler in der Konstruktionsbeschreibung: err 'mitte' | 'radius' | 'winkel' ===== */
  var ARTEN = [{ w: 'mitte', h: 'Kreis um die falsche Ecke' }, { w: 'radius', h: 'falscher Radius' }, { w: 'winkel', h: 'Winkel an der falschen Ecke' }, { w: 'seite', h: 'erste Strecke mit falscher Länge' }];
  function kj(p) {
    var st = bau(p), ri = bau(p), X = p.e[0], Y = p.e[1], Z = p.e[2], so = p.k === 'wsw' ? null : kreisSoll(p), k = 3;
    if (p.err === 'mitte') st[2] = st[2].replace('Kreis um ' + so.m, 'Kreis um ' + (so.m === X ? Y : X));
    else if (p.err === 'radius') { var fs = sk(X, Y); st[2] = st[2].replace('<i>' + so.r + '</i> = ' + cm(p.v[so.r]), '<i>' + fs + '</i> = ' + cm(p.v[fs])); }
    else if (p.err === 'winkel') {
      if (p.k === 'wsw') st[2] = st[2].replace('In ' + Y + ' den', 'In ' + X + ' den');
      else { k = 2; st[1] = st[1].replace('In ' + X + ' den', 'In ' + Y + ' den'); }
    } else { k = 1; var an = Object.keys(p.v).filter(function (s) { return !istW(s) && s !== sk(X, Y); })[0]; st[0] = st[0].replace('<i>' + sk(X, Y) + '</i> = ' + cm(p.v[sk(X, Y)]), '<i>' + an + '</i> = ' + cm(p.v[an])); }
    var a = GW.fehlerAufgabe({ term: gegeben(p), schritte: st, k: k, art: p.err, arten: ARTEN, richtig: ri, sig: 'kj|' + JSON.stringify(p), daten: p });
    a.frage = 'Ein Dreieck ABC wurde konstruiert. In der Beschreibung steckt genau ein Fehler. In welchem Schritt – und welcher Fehler ist es?'; a.satz = true;
    a.weg = ['Richtig wäre Schritt ' + k + ':', ri[k - 1]];
    a.tipp = 'Planfigur skizzieren und Schritt für Schritt mitzeichnen. Die Seite a liegt der Ecke A gegenüber.';
    return a;
  }
  typ({ id: 'kj', nr: 387, titel: 'Fehler finden: Konstruktionsbeschreibung', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: kj,
    fehler: ['Seite a an die Ecke A gelegt statt gegenüber', 'Winkel am falschen Eckpunkt angetragen', 'Kreis mit dem Radius einer schon gezeichneten Seite'],
    gen: function (r) { for (;;) { var p = bauDaten(r); p.err = r.pick(p.k === 'sss' ? ['mitte', 'radius', 'seite'] : p.k === 'wsw' ? ['winkel'] : ['mitte', 'radius', 'winkel', 'seite']); return kj(p); } } });

  /* ===== kk – Tangenten von einem Punkt an einen Kreis: ordnen ===== */
  var KEX = [
    function (o) { return 'Kreis um ' + o.P + ' mit dem Radius von ' + o.k + ' zeichnen.'; },
    function (o) { return 'In ' + o.M + ' das Lot zu ' + str(o.M, o.P) + ' errichten.'; },
    function (o) { return 'Den Radius von ' + o.k + ' verdoppeln.'; }
  ];
  function kk(p) {
    var o = { M: p.n[0], P: p.n[1], k: '<i>' + p.n[2] + '</i>', T: p.n[3] }, B1 = p.n[4] + '<sub>1</sub>', B2 = p.n[4] + '<sub>2</sub>';
    var P = {}; P[o.M] = [0, 0]; P[o.P] = [p.d, 0]; var dir = {}; dir[o.M] = [-1, -1]; dir[o.P] = [1, 0.3];
    return GW.ordnenAufgabe(GW.rng(p.m), {
      frage: 'Vom Punkt ' + o.P + ' aus sollen die Tangenten an den Kreis ' + o.k + ' mit Mittelpunkt ' + o.M + ' konstruiert werden. Die Schritte ordnen – eine Karte wird nicht gebraucht:',
      bild: GW.svgGeo({ p: P, el: [['k', o.M, p.r, 'gk']], dir: dir, rot: p.rot, w: 330, h: 170, rand: 22, ohneO: true, label: 'Kreis mit Mittelpunkt ' + o.M + ' und ein Punkt ' + o.P + ' außerhalb' }),
      karten: ['Strecke ' + str(o.M, o.P) + ' zeichnen.', 'Mittelpunkt ' + o.T + ' von ' + str(o.M, o.P) + ' mit der Mittelsenkrechten konstruieren.', 'Kreis um ' + o.T + ' durch ' + o.M + ' und ' + o.P + ' zeichnen (Thaleskreis).', 'Schnittpunkte ' + B1 + ' und ' + B2 + ' des Thaleskreises mit ' + o.k + ' markieren.', 'Die Geraden durch ' + o.P + ' und ' + B1 + ' sowie durch ' + o.P + ' und ' + B2 + ' zeichnen.'],
      extra: [KEX[p.x](o)], tipp: 'Die Tangente steht im Berührpunkt senkrecht auf dem Radius. Rechte Winkel liefert der Thaleskreis über ' + str(o.M, o.P) + '.',
      weg: ['Die Tangente steht senkrecht auf dem Radius. Der Thaleskreis liefert die rechten Winkel.'],
      sig: 'kk|' + JSON.stringify(p), daten: p
    });
  }
  typ({ id: 'kk', nr: 388, titel: 'Tangenten an einen Kreis: Schritte ordnen', op: 'ordnen', afb: 'II', k: ['K1', 'K2'], make: kk,
    fehler: ['Tangente nur nach Augenmaß angelegt', 'Thaleskreis nicht über der Strecke vom Mittelpunkt zum Punkt gezeichnet', 'Rechten Winkel zwischen Tangente und Radius nicht genutzt'],
    gen: function (r) { return kk({ n: r.pick([['M', 'P', 'k', 'T', 'B'], ['M', 'A', 'k', 'N', 'B'], ['M', 'Q', 'k', 'H', 'S'], ['S', 'P', 'k', 'M', 'B']]), r: r.int(2, 4), d: r.int(6, 9), rot: r.pick([-20, 0, 15, 30, 160, 200]), x: r.int(0, 2), m: r.int(1, 9999) }); } });

  /* ===== kl – gleichschenkliges Dreieck: p = { v: 'spitze'|'basis'|'aussen'|'gleich', g: Basiswinkel, rot } ===== */
  function kl_(p) {
    var g = p.g, sp = 180 - 2 * g, t = Math.tan(g * Math.PI / 180), P = { A: [-1, 0], B: [1, 0], C: [0, t] }, el = [['s', 'A', 'B', 'st'], ['s', 'A', 'C', 'st'], ['s', 'B', 'C', 'st'], ['=', 'A', 'C', 1], ['=', 'B', 'C', 1]], soll, tipp, weg, fall, frage, n = {};
    frage = 'Im Dreieck ABC sind [AC] und [BC] gleich lang. ';
    if (p.v === 'spitze') { soll = g; el.push(['w', 'C', 'A', 'B', sp + '°'], ['w', 'A', 'B', 'C', 'x']);
      fall = [[180 - sp, 'Das sind beide Basiswinkel zusammen. Einer ist halb so groß.'], [sp, 'Gleich groß sind die beiden Basiswinkel bei A und B, nicht der Winkel an der Spitze.']]; weg = ['x = (180° ' + M + ' ' + sp + '°) : 2 = ' + (180 - sp) + '° : 2', 'x = ' + g + '°']; tipp = 'Die Basiswinkel bei A und B sind gleich groß. Alle drei Winkel ergeben zusammen 180°.'; }
    else if (p.v === 'basis') { soll = sp; el.push(['w', 'A', 'B', 'C', g + '°'], ['w', 'C', 'A', 'B', 'x']);
      fall = [[180 - g, 'Auch der Winkel bei B ist ' + g + '° groß. Beide Basiswinkel abziehen.'], [g, 'Gleich groß sind die beiden Basiswinkel, nicht der Winkel an der Spitze.'], [(180 - g) / 2, 'Der gegebene Winkel ist ein Basiswinkel, nicht der Winkel an der Spitze.']]; weg = ['Winkel bei B: ebenfalls ' + g + '°', 'x = 180° ' + M + ' 2 · ' + g + '° = ' + sp + '°']; tipp = 'Der Winkel bei B ist genauso groß wie der bei A.'; }
    else { soll = sp; P.D = [-1.75, 0]; n.D = false; el.push(['s', 'D', 'A', 'st'], ['w', 'A', 'D', 'C', (180 - g) + '°'], ['w', 'C', 'A', 'B', 'x']);
      fall = [[g, 'Das ist der Basiswinkel bei A. Gesucht ist der Winkel an der Spitze.'], [180 - g, 'Der gegebene Winkel liegt außerhalb des Dreiecks. Zuerst den Nebenwinkel bei A berechnen.']]; weg = ['Winkel im Dreieck bei A: 180° ' + M + ' ' + (180 - g) + '° = ' + g + '°, bei B ebenso', 'x = 180° ' + M + ' 2 · ' + g + '° = ' + sp + '°']; tipp = 'Zuerst den Nebenwinkel bei A im Dreieck berechnen. Der Winkel bei B ist genauso groß.'; }
    return {
      frage: frage + 'Den Winkel x berechnen (Skizze maßstäblich):', term: '', satz: true, bild: GW.svgGeo({ p: P, el: el, n: n, rot: p.rot, dir: p.v === 'aussen' ? { A: [0.15, -1] } : null, gruppe: [['A', 'B', 'C']], h: 250, label: 'Gleichschenkliges Dreieck ABC mit gleich langen Seiten AC und BC' }),
      felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: '°' }], tipp: tipp,
      pruefe: function (w) { var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val(); for (var i = 0; i < fall.length; i++) if (u === fall[i][0]) return { ok: false, tipp: fall[i][1] }; return { ok: false, tipp: tipp }; },
      loesung: 'x = ' + soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'kl|' + JSON.stringify(p), daten: p, koll: fall.some(function (f) { return f[0] === soll; })
    };
  }
  typ({ id: 'kl', nr: 389, titel: 'Winkel im gleichschenkligen Dreieck', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], make: kl_,
    fehler: ['Winkel an der Spitze mit einem Basiswinkel verwechselt', 'Nur einen Basiswinkel abgezogen', 'Vergessen, durch 2 zu teilen'],
    gen: function (r) { for (;;) { var a = kl_({ v: r.pick(['spitze', 'spitze', 'basis', 'basis', 'aussen']), g: r.int(36, 74), rot: r.pick([0, 0, 40, 90, 135, 180, 225, 270, 320]) }); if (!a.koll && !GW.geoKoll) return a; } } });

  /* ===== km – Satz des Thales: p = { v: 'beta'|'mitte'|'lage', a, b? } ===== */
  function km(p) {
    var a = p.a, soll, weg, tipp, fall, frage, felder;
    if (p.v === 'lage') {
      var c = 180 - p.a - p.b, so = c === 90 ? 'auf' : c > 90 ? 'in' : 'aus'; felder = [GW.wahl('a', 'C liegt', [{ w: 'in', h: 'innerhalb des Kreises' }, { w: 'auf', h: 'auf dem Kreis' }, { w: 'aus', h: 'außerhalb des Kreises' }])];
      return { frage: 'Im Dreieck ABC ist α = ' + p.a + '° und β = ' + p.b + '°. Wo liegt C bezogen auf den Kreis mit dem Durchmesser [AB]?', term: '', satz: true, felder: felder, tipp: 'Zuerst γ berechnen und mit 90° vergleichen.',
        pruefe: function (w) { return GW.pruefWahl(w, felder, { a: so }, function () { return 'γ = 180° ' + M + ' ' + p.a + '° ' + M + ' ' + p.b + '°. Auf dem Thaleskreis ist γ genau 90°, innen größer, außen kleiner.'; }); },
        loesung: 'C liegt ' + felder[0].opt.filter(function (o) { return o.w === so; })[0].h + '.', weg: ['γ = 180° ' + M + ' ' + p.a + '° ' + M + ' ' + p.b + '° = ' + c + '°', c === 90 ? 'γ = 90°, also liegt C auf dem Thaleskreis (Umkehrung des Satzes).' : c > 90 ? 'γ > 90°, also liegt C innerhalb.' : 'γ < 90°, also liegt C außerhalb.'], muster: { a: so }, sig: 'km|' + JSON.stringify(p), daten: p };
    }
    var w2 = 2 * a * Math.PI / 180, P = { A: [-1, 0], B: [1, 0], C: [Math.cos(w2), Math.sin(w2)], M: [0, 0] }, el = [['k', 'M', 1, 'gk', 0, 180], ['s', 'A', 'B', 'st'], ['s', 'A', 'C', 'st'], ['s', 'B', 'C', 'st'], ['w', 'A', 'B', 'C', a + '°']];
    if (p.v === 'beta') { soll = 90 - a; el.push(['w', 'B', 'A', 'C', 'x']); tipp = 'C liegt auf dem Thaleskreis über [AB]. Also ist der Winkel bei C ein rechter.';
      fall = [[180 - a, 'Der rechte Winkel bei C fehlt noch: Auch 90° abziehen.'], [a, 'Gleich groß wären die Winkel nur im gleichschenkligen Dreieck.'], [90, 'Der rechte Winkel liegt bei C. Gesucht ist der Winkel bei B.']]; weg = ['Satz des Thales: Der Winkel bei C ist 90°.', 'x = 180° ' + M + ' 90° ' + M + ' ' + a + '° = ' + soll + '°']; }
    else { soll = 2 * a; el.push(['s', 'M', 'C', 'st'], ['w', 'M', 'B', 'C', 'x']); tipp = '[MA] und [MC] sind Radien, also gleich lang. Dreieck AMC ist gleichschenklig.';
      fall = [[180 - 2 * a, 'Das ist der Winkel AMC im gleichschenkligen Dreieck. Gesucht ist sein Nebenwinkel.'], [90 - a, 'Das ist der Winkel bei B.'], [a, 'Dreieck AMC ist gleichschenklig: Auch der Winkel ACM ist ' + a + '° groß.']]; weg = ['Dreieck AMC ist gleichschenklig, der Winkel ACM ist auch ' + a + '°.', 'Winkel AMC = 180° ' + M + ' 2 · ' + a + '° = ' + (180 - 2 * a) + '°', 'Nebenwinkel: x = ' + soll + '°']; }
    return {
      frage: 'C liegt auf dem Halbkreis mit Mittelpunkt M über [AB]. Den Winkel x berechnen (Skizze maßstäblich):', term: '', satz: true, felder: [{ id: 'a', art: 'zahl', vor: 'x =', nach: '°' }], tipp: tipp,
      bild: GW.svgGeo({ p: P, el: el, dir: { M: [0, -1], A: [-1, -0.6], B: [1, -0.6], C: [Math.cos(w2), Math.sin(w2)] }, label: 'Dreieck ABC im Halbkreis über AB' }),
      pruefe: function (w) { var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val(); for (var i = 0; i < fall.length; i++) if (u === fall[i][0]) return { ok: false, tipp: fall[i][1] }; return { ok: false, tipp: tipp }; },
      loesung: 'x = ' + soll + '°', weg: weg, muster: { a: String(soll) }, sig: 'km|' + JSON.stringify(p), daten: p, koll: fall.some(function (f) { return f[0] === soll; })
    };
  }
  typ({ id: 'km', nr: 390, titel: 'Satz des Thales', op: 'berechnen', afb: 'II', k: ['K1', 'K5'], make: km,
    fehler: ['Rechten Winkel bei C nicht erkannt', 'Gleichschenklige Dreiecke mit dem Radius als Schenkel übersehen', 'Lage innerhalb und außerhalb des Thaleskreises verwechselt'],
    gen: function (r) {
      for (;;) {
        var v = r.pick(['beta', 'beta', 'mitte', 'lage']), p = { v: v, a: r.int(25, 65) };
        if (v === 'lage') { p.a = 5 * r.int(5, 14); p.b = r.pick([90 - p.a, 90 - p.a + 5 * r.int(2, 6), 90 - p.a - 5 * r.int(2, 6)]); if (p.b < 15 || p.b > 85) continue; return km(p); }
        var a = km(p); if (!a.koll && !GW.geoKoll) return a;
      }
    } });

  /* ===== kn – Umkreis, Inkreis, Ortslinien zuordnen: p = { s: [Schlüssel], i: [Variante je Schlüssel], x, m } ===== */
  var ORTE = {
    um: { l: ['Mittelpunkt des Umkreises', 'Punkt, der von allen drei Ecken gleich weit entfernt ist'], r: 'Schnittpunkt der Mittelsenkrechten' },
    ink: { l: ['Mittelpunkt des Inkreises', 'Punkt, der von allen drei Seiten gleich weit entfernt ist'], r: 'Schnittpunkt der Winkelhalbierenden' },
    rad: { l: ['Radius des Umkreises'], r: 'Entfernung des Umkreismittelpunkts von einer Ecke' },
    rin: { l: ['Radius des Inkreises'], r: 'Abstand des Inkreismittelpunkts von einer Seite' },
    mis: { l: ['Alle Punkte, die von A und B gleich weit entfernt sind'], r: 'Mittelsenkrechte von [AB]' },
    kre: { l: ['Alle Punkte, die von A genau 3\u00a0cm entfernt sind'], r: 'Kreis um A mit Radius 3\u00a0cm' },
    par: { l: ['Alle Punkte, die von der Geraden AB genau 3\u00a0cm entfernt sind'], r: 'zwei Parallelen zu AB' }
  }, ORT_X = ['Schnittpunkt der Höhen', 'Thaleskreis über [AB]', 'Mittelpunkt der längsten Seite'];
  function kn(p) {
    return GW.zuordAufgabe(GW.rng(p.m), {
      frage: 'Dreieck ABC: Welche Karte passt? Eine Karte bleibt übrig.', links: p.s.map(function (k, j) { return ORTE[k].l[p.i[j]]; }), rechts: p.s.map(function (k, j) { return { h: ORTE[k].r, zu: j }; }).concat([{ h: ORT_X[p.x], zu: -1 }]), lang: true,
      tipp: 'Gleich weit von Ecken entfernt: Mittelsenkrechte. Gleich weit von Seiten entfernt: Winkelhalbierende.', weg: ['Ecken: Mittelsenkrechte', 'Seiten: Winkelhalbierende'], sig: 'kn|' + JSON.stringify(p), daten: p
    });
  }
  typ({ id: 'kn', nr: 391, titel: 'Umkreis und Inkreis zuordnen', op: 'zuordnen', afb: 'I', k: ['K4', 'K6'], make: kn,
    fehler: ['Mittelsenkrechte und Winkelhalbierende verwechselt', 'Höhenschnittpunkt für den Umkreismittelpunkt gehalten', 'Radius des Inkreises bis zur Ecke statt bis zur Seite gemessen'],
    gen: function (r) { var s = r.shuffle(['um', 'ink']).slice(0, r.int(1, 2)).concat(r.shuffle(['rad', 'rin', 'mis', 'kre', 'par'])).slice(0, 3); s = r.shuffle(s); return kn({ s: s, i: s.map(function (k) { return r.int(0, ORTE[k].l.length - 1); }), x: r.int(0, 2), m: r.int(1, 9999) }); } });

  /* ===== ko – Kehrsatz: Satz [Wenn-Teil, Dann-Teil, Wenn-Teil verneint, Dann-Teil verneint, Kehrsatz wahr?, Grund, Kehrsatz-Wenn, Kehrsatz-Dann] ===== */
  var SAETZE = [
    ['ein Viereck ein Quadrat ist', 'hat es vier rechte Winkel', 'ein Viereck kein Quadrat ist', 'hat es nicht vier rechte Winkel', 'ein Viereck vier rechte Winkel hat', 'ist es ein Quadrat', 'ein Viereck nicht vier rechte Winkel hat', 'ist es kein Quadrat', false, 'Gegenbeispiel: ein Rechteck mit 2 cm und 3 cm langen Seiten.'],
    ['ein Dreieck gleichseitig ist', 'sind alle seine Winkel 60° groß', 'ein Dreieck nicht gleichseitig ist', 'sind nicht alle seine Winkel 60° groß', 'alle Winkel eines Dreiecks 60° groß sind', 'ist es gleichseitig', 'nicht alle Winkel eines Dreiecks 60° groß sind', 'ist es nicht gleichseitig', true, 'Zu gleich großen Winkeln gehören gleich lange Seiten.'],
    ['ein Dreieck gleichschenklig ist', 'hat es zwei gleich große Winkel', 'ein Dreieck nicht gleichschenklig ist', 'hat es keine zwei gleich großen Winkel', 'ein Dreieck zwei gleich große Winkel hat', 'ist es gleichschenklig', 'ein Dreieck keine zwei gleich großen Winkel hat', 'ist es nicht gleichschenklig', true, 'Zwei gleich großen Winkeln liegen gleich lange Seiten gegenüber.'],
    ['eine Zahl durch 10 teilbar ist', 'ist sie durch 5 teilbar', 'eine Zahl nicht durch 10 teilbar ist', 'ist sie nicht durch 5 teilbar', 'eine Zahl durch 5 teilbar ist', 'ist sie durch 10 teilbar', 'eine Zahl nicht durch 5 teilbar ist', 'ist sie nicht durch 10 teilbar', false, 'Gegenbeispiel: 15 ist durch 5 teilbar, aber nicht durch 10.'],
    ['zwei Dreiecke kongruent sind', 'haben sie gleich große Winkel', 'zwei Dreiecke nicht kongruent sind', 'haben sie nicht die gleichen Winkel', 'zwei Dreiecke gleich große Winkel haben', 'sind sie kongruent', 'zwei Dreiecke nicht die gleichen Winkel haben', 'sind sie nicht kongruent', false, 'Gegenbeispiel: zwei gleichseitige Dreiecke mit 2 cm und 3 cm Seitenlänge.'],
    ['zwei Dreiecke kongruent sind', 'haben sie den gleichen Flächeninhalt', 'zwei Dreiecke nicht kongruent sind', 'haben sie verschiedene Flächeninhalte', 'zwei Dreiecke den gleichen Flächeninhalt haben', 'sind sie kongruent', 'zwei Dreiecke verschiedene Flächeninhalte haben', 'sind sie nicht kongruent', false, 'Gegenbeispiel: Grundseite 6 cm, Höhe 2 cm und Grundseite 4 cm, Höhe 3 cm.'],
    ['C auf dem Kreis mit Durchmesser [AB] liegt (C nicht A oder B)', 'hat Dreieck ABC bei C einen rechten Winkel', 'C nicht auf dem Kreis mit Durchmesser [AB] liegt', 'hat Dreieck ABC bei C keinen rechten Winkel', 'Dreieck ABC bei C einen rechten Winkel hat', 'liegt C auf dem Kreis mit Durchmesser [AB]', 'Dreieck ABC bei C keinen rechten Winkel hat', 'liegt C nicht auf dem Kreis mit Durchmesser [AB]', true, 'Das ist die Umkehrung des Satzes von Thales.'],
    ['es regnet', 'wird die offene Straße nass', 'es nicht regnet', 'wird die offene Straße nicht nass', 'die offene Straße nass wird', 'regnet es', 'die offene Straße nicht nass wird', 'regnet es nicht', false, 'Gegenbeispiel: Ein Reinigungsfahrzeug spritzt die Straße ab.'],
    ['ein Viereck eine Raute ist', 'sind gegenüberliegende Seiten parallel', 'ein Viereck keine Raute ist', 'sind gegenüberliegende Seiten nicht parallel', 'in einem Viereck gegenüberliegende Seiten parallel sind', 'ist es eine Raute', 'in einem Viereck gegenüberliegende Seiten nicht parallel sind', 'ist es keine Raute', false, 'Gegenbeispiel: ein Rechteck mit 2 cm und 3 cm langen Seiten.'],
    ['ein Punkt auf der Mittelsenkrechten von [AB] liegt', 'ist er von A und B gleich weit entfernt', 'ein Punkt nicht auf der Mittelsenkrechten von [AB] liegt', 'ist er von A und B verschieden weit entfernt', 'ein Punkt von A und B gleich weit entfernt ist', 'liegt er auf der Mittelsenkrechten von [AB]', 'ein Punkt von A und B verschieden weit entfernt ist', 'liegt er nicht auf der Mittelsenkrechten von [AB]', true, 'Alle Punkte mit gleicher Entfernung zu A und B bilden genau die Mittelsenkrechte.'],
    ['zwei Zahlen gerade sind', 'ist ihre Summe gerade', 'zwei Zahlen nicht beide gerade sind', 'ist ihre Summe ungerade', 'die Summe zweier Zahlen gerade ist', 'sind beide Zahlen gerade', 'die Summe zweier Zahlen ungerade ist', 'sind nicht beide Zahlen gerade', false, 'Gegenbeispiel: 3 + 5 = 8.'],
    ['die letzte Ziffer einer Zahl 0 ist', 'ist die Zahl durch 10 teilbar', 'die letzte Ziffer einer Zahl nicht 0 ist', 'ist die Zahl nicht durch 10 teilbar', 'eine Zahl durch 10 teilbar ist', 'ist ihre letzte Ziffer 0', 'eine Zahl nicht durch 10 teilbar ist', 'ist ihre letzte Ziffer nicht 0', true, 'Vielfache von 10 enden immer auf 0.']
  ];
  function wd(a, b) { return 'Wenn ' + a + ', dann ' + b + '.'; }
  function ko(p) {
    var s = SAETZE[p.i], r = GW.rng(p.m), ord = r.shuffle(['kehr', 'neg', 'kontra']), T = { kehr: wd(s[4], s[5]), neg: wd(s[2], s[3]), kontra: wd(s[6], s[7]) };
    var felder = [GW.wahl('k', 'Kehrsatz', ord.map(function (k) { return { w: k, h: T[k] }; })), GW.wahl('w', 'Der Kehrsatz ist', [{ w: 'wahr', h: 'wahr' }, { w: 'falsch', h: 'falsch' }], { klein: true, beamer: false })], soll = { k: 'kehr', w: s[8] ? 'wahr' : 'falsch' };
    return {
      frage: 'Wie lautet der Kehrsatz – und ist er wahr?', term: wd(s[0], s[1]), satz: true, felder: felder, tipp: 'Beim Kehrsatz tauschen Voraussetzung (nach „Wenn“) und Behauptung (nach „dann“) die Plätze.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          if (f.indexOf('k') >= 0) return 'Beim Kehrsatz wird nur getauscht, nicht verneint: Die Behauptung kommt nach „Wenn“, die Voraussetzung nach „dann“.';
          return s[8] ? 'Der Kehrsatz stimmt hier. Ein Gegenbeispiel gibt es nicht.' : 'Der Kehrsatz ist richtig gewählt. Gibt es ein Gegenbeispiel, bei dem der Wenn-Teil stimmt, der Dann-Teil aber nicht?';
        });
      },
      loesung: T.kehr + ' Der Kehrsatz ist ' + soll.w + '.', weg: ['Voraussetzung: ' + s[0], 'Behauptung: ' + s[1], 'Vertauscht: ' + T.kehr, s[9]], muster: soll, sig: 'ko|' + p.i + '|' + ord.join(), daten: { i: p.i, wahr: s[8] }
    };
  }
  typ({ id: 'ko', nr: 392, titel: 'Kehrsatz bilden und beurteilen', op: 'formulieren und beurteilen', afb: 'II', k: ['K1', 'K6'], make: ko,
    fehler: ['Verneint statt vertauscht', 'Aus einem wahren Satz auf einen wahren Kehrsatz geschlossen', 'Kein Gegenbeispiel gesucht'],
    gen: function (r) { return ko({ i: r.int(0, SAETZE.length - 1), m: r.int(1, 9999) }); } });

  /* ===== kp – Entscheiden und begründen ===== */
  function kp(p) {
    var a = p.a, b = p.b, o = { sig: 'kp|' + JSON.stringify(p), daten: p };
    if (p.t === 'winkel') { o.aussage = 'Zwei Dreiecke mit den Winkeln ' + a + '°, ' + b + '° und ' + (180 - a - b) + '° sind immer kongruent.'; o.wahr = false; o.R = 'Die Winkel legen nur die Form fest. Das eine Dreieck kann doppelt so lange Seiten haben wie das andere.'; o.G = 'Stimmen alle drei Winkel überein, dann stimmen auch alle Seiten überein.'; o.S = 'Die Winkelsumme im Dreieck beträgt 180°.'; o.warumS = 'Das stimmt, sagt aber nichts über die Größe der Dreiecke.'; }
    else if (p.t === 'flaeche') { o.aussage = 'Zwei Dreiecke mit dem gleichen Flächeninhalt sind immer kongruent.'; o.wahr = false; o.R = 'Grundseite ' + cm(2 * a) + ' mit Höhe ' + cm(b) + ' und Grundseite ' + cm(2 * b) + ' mit Höhe ' + cm(a) + ' ergeben beide ' + a * b + '\u00a0cm², die Dreiecke können aber verschieden sein.'; o.G = 'Gleicher Flächeninhalt bedeutet, dass die Dreiecke genau aufeinanderpassen.'; o.S = 'Kongruente Dreiecke haben den gleichen Flächeninhalt.'; o.warumS = 'Das stimmt, ist aber die umgekehrte Richtung.'; }
    else if (p.t === 'stumpf') { o.aussage = 'Ein Dreieck kann zwei stumpfe Winkel haben, zum Beispiel ' + (90 + a) + '° und ' + (90 + b) + '°.'; o.wahr = false; o.R = 'Zwei stumpfe Winkel ergeben zusammen schon mehr als 180°, das ist die Summe aller drei Winkel.'; o.G = 'Der dritte Winkel wird dafür einfach sehr klein.'; o.S = 'Jedes Dreieck hat mindestens zwei spitze Winkel, weil es drei Ecken hat.'; o.warumS = 'Zwei spitze Winkel gibt es immer, aber nicht wegen der drei Ecken. Der Grund ist die Winkelsumme.'; }
    else if (p.t === 'seite') { o.aussage = 'Jedes gleichseitige Dreieck ist auch gleichschenklig.'; o.wahr = true; o.R = 'Gleichschenklig heißt: Mindestens zwei Seiten sind gleich lang. Im gleichseitigen Dreieck ist das erfüllt.'; o.G = 'Gleichschenklige Dreiecke haben genau zwei gleich lange Seiten, gleichseitige aber drei.'; o.S = 'Im gleichseitigen Dreieck sind alle Winkel 60° groß.'; o.warumS = 'Das stimmt, begründet aber nicht direkt, dass Seiten gleich lang sind.'; }
    else if (p.t === 'recht') { o.aussage = 'Ein rechtwinkliges Dreieck kann gleichschenklig sein.'; o.wahr = true; o.R = 'Mit den Winkeln 90°, 45° und 45° ist es rechtwinklig und hat zwei gleich große Winkel, also zwei gleich lange Seiten.'; o.G = 'Im gleichschenkligen Dreieck sind zwei Winkel gleich groß, zwei rechte Winkel sind aber unmöglich.'; o.S = 'In jedem rechtwinkligen Dreieck gibt es zwei spitze Winkel.'; o.warumS = 'Zwei spitze Winkel allein sind noch nicht gleich groß.'; }
    else if (p.t === 'ssw') { o.aussage = 'Alle Dreiecke mit <i>a</i> = ' + cm(a) + ', <i>b</i> = ' + cm(b) + ' und α = 30° sind kongruent.'; o.wahr = false; o.R = 'α liegt der kleineren Seite <i>a</i> gegenüber. Der Kreis um C mit Radius <i>a</i> schneidet den freien Schenkel zweimal.'; o.G = 'Zwei Seiten und ein Winkel legen ein Dreieck immer eindeutig fest.'; o.S = 'Mit nur drei Stücken kann ein Dreieck nie eindeutig festgelegt sein.'; o.warumS = 'Drei passende Stücke können genügen, zum Beispiel bei SSS oder SWS.'; }
    else if (p.t === 'umkreis') { o.aussage = 'Der Mittelpunkt des Umkreises liegt immer im Inneren des Dreiecks.'; o.wahr = false; o.R = 'Hat das Dreieck einen Winkel von ' + (90 + a) + '°, liegt der Umkreismittelpunkt außerhalb.'; o.G = 'Der Umkreis geht durch alle Ecken, also muss sein Mittelpunkt in der Mitte des Dreiecks liegen.'; o.S = 'Der Umkreismittelpunkt ist der Schnittpunkt der Winkelhalbierenden.'; o.warumS = 'Das ist der Inkreismittelpunkt. Der Umkreismittelpunkt ist der Schnittpunkt der Mittelsenkrechten.'; }
    else if (p.t === 'hypo') { o.aussage = 'Zwei rechtwinklige Dreiecke, deren längste Seite jeweils ' + cm(a) + ' lang ist, sind immer kongruent.'; o.wahr = false; o.R = 'Über der ' + cm(a) + ' langen Seite kann die dritte Ecke überall auf dem Thaleskreis liegen.'; o.G = 'Rechter Winkel und längste Seite stimmen überein, das genügt für die Kongruenz.'; o.S = 'Rechtwinklige Dreiecke sind nie kongruent.'; o.warumS = 'Das ist falsch: Stimmt noch eine weitere Seite überein, sind sie kongruent.'; }
    else { o.aussage = 'In jedem Dreieck liegt der längsten Seite der größte Winkel gegenüber.'; o.wahr = true; o.R = 'Je weiter sich zwei Schenkel öffnen, desto länger wird die gegenüberliegende Seite. Das gilt für jeden Vergleich zweier Seiten.'; o.G = 'Lange Seiten gehören zu spitzen Dreiecken, dort sind die Winkel klein.'; o.S = 'Die Winkelsumme ist in jedem Dreieck 180°.'; o.warumS = 'Das stimmt, vergleicht aber keine Seiten.'; }
    o.tippWf = 'Die Entscheidung stimmt noch nicht. Ein Beispiel oder Gegenbeispiel skizzieren.';
    var x = GW.entscheidAufgabe(GW.rng(p.m), o); x.tipp = 'Ein Beispiel oder Gegenbeispiel skizzieren. Die Begründung muss die Entscheidung wirklich tragen.'; return x;
  }
  typ({ id: 'kp', nr: 393, titel: 'Entscheiden: Kongruenz und Dreiecke', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], make: kp,
    fehler: ['Gleiche Winkel mit Kongruenz gleichgesetzt', 'Kein Gegenbeispiel gesucht', 'Gleichseitige Dreiecke nicht als gleichschenklig erkannt'],
    gen: function (r) {
      var t = r.pick(['winkel', 'flaeche', 'stumpf', 'seite', 'recht', 'ssw', 'umkreis', 'hypo', 'gegen']), p = { t: t, a: r.int(4, 9), b: r.int(4, 9), m: r.int(1, 9999) };
      if (t === 'winkel') { p.a = 5 * r.int(7, 12); p.b = 5 * r.int(7, 12); } if (t === 'stumpf') { p.a = 5 * r.int(1, 6); p.b = 5 * r.int(1, 6); } if (t === 'umkreis') p.a = 10 * r.int(1, 5);
      if (t === 'flaeche') { p.a = r.int(2, 4); p.b = r.int(5, 7); } if (t === 'ssw') { p.b = 2 * r.int(3, 5); p.a = r.int(p.b / 2 + 1, p.b - 1); }
      return kp(p);
    } });

  /* ===== kq – Umkehraufgabe: p = { v: 'gs', a, b } | { v: 'zwei', b } | { v: 'lang', a, b } | { v: 'wink', f } ===== */
  function kq(p) {
    var frage, ok, tippe, muster, weg, nach = 'cm', vor = '<i>c</i> =', stoer;
    var g = Math.max(p.a || 0, p.b || 0), kln = Math.min(p.a || 0, p.b || 0);
    if (p.v === 'gs') {
      frage = 'Ein Dreieck hat die Seiten <i>a</i> = ' + cm(p.a) + ' und <i>b</i> = ' + cm(p.b) + '. Eine Länge für <i>c</i> angeben, sodass das Dreieck gleichschenklig ist.';
      ok = function (u) { return u === g || (u === kln && 2 * kln > g); }; muster = g; stoer = g + kln;
      tippe = function (u) { return u === kln ? 'Zwei Seiten wären gleich lang, aber ' + kln + ' + ' + kln + ' = ' + 2 * kln + ' ist nicht größer als ' + g + '. Dieses Dreieck gibt es nicht.' : 'Gleichschenklig heißt: Zwei Seiten sind gleich lang. Welche Längen kommen dann für c in Frage?'; };
      weg = ['<i>c</i> muss so lang sein wie <i>a</i> oder <i>b</i>.', '<i>c</i> = ' + cm(g) + ': ' + g + ' + ' + kln + ' > ' + g + ' ✓', '<i>c</i> = ' + cm(kln) + ': ' + kln + ' + ' + kln + ' = ' + 2 * kln + (2 * kln > g ? ' > ' + g + ' ✓' : ' ist nicht größer als ' + g + ', geht nicht.')];
    } else if (p.v === 'zwei') {
      vor = '<i>a</i> ='; frage = 'Gegeben sind <i>b</i> = ' + cm(p.b) + ' und α = 30°. Dabei hat C von der Geraden AB den Abstand ' + cm(p.b / 2) + '. Eine Länge für <i>a</i> angeben, sodass es zwei verschiedene Dreiecke ABC gibt.';
      ok = function (u) { return u > p.b / 2 && u < p.b; }; muster = p.b / 2 + 1; stoer = p.b + 1;
      tippe = function (u) { return u === p.b / 2 ? 'Dann berührt der Kreis um C die Gerade AB nur in einem Punkt: Es gibt genau ein Dreieck.' : u < p.b / 2 ? 'Zu kurz: Der Kreis um C mit Radius a erreicht die Gerade AB nicht.' : 'Ist a mindestens so lang wie b, gibt es nur ein Dreieck. Der Winkel muss der kleineren Seite gegenüberliegen.'; };
      weg = ['Der Kreis um C mit Radius <i>a</i> muss den freien Schenkel zweimal schneiden.', 'Dazu muss <i>a</i> größer als der Abstand ' + cm(p.b / 2) + ' und kleiner als <i>b</i> = ' + cm(p.b) + ' sein.', 'Zum Beispiel <i>a</i> = ' + cm(muster)];
    } else if (p.v === 'lang') {
      frage = 'Ein Dreieck hat die Seiten <i>a</i> = ' + cm(p.a) + ' und <i>b</i> = ' + cm(p.b) + '. Eine Länge für <i>c</i> angeben, sodass <i>c</i> die längste Seite ist.';
      ok = function (u) { return u > g && u < p.a + p.b; }; muster = g + 1; stoer = p.a + p.b;
      tippe = function (u) { return u >= p.a + p.b ? 'Zu lang: c muss kürzer sein als a und b zusammen (' + cm(p.a + p.b) + ').' : 'Dann ist c nicht die längste Seite.'; };
      weg = ['<i>c</i> muss länger sein als ' + cm(g) + '.', 'Dreiecksungleichung: <i>c</i> < ' + p.a + ' cm + ' + p.b + ' cm = ' + cm(p.a + p.b), 'Zum Beispiel <i>c</i> = ' + cm(muster)];
    } else {
      vor = 'Basiswinkel:'; nach = '°'; var W = 180 / (p.f + 2);
      frage = 'In einem gleichschenkligen Dreieck ist der Winkel an der Spitze ' + p.f + '-mal so groß wie ein Basiswinkel. Wie groß ist ein Basiswinkel?';
      ok = function (u) { return u === W; }; muster = W; stoer = W * p.f;
      tippe = function (u) { return u === W * p.f ? 'Das ist der Winkel an der Spitze.' : 'Beide Basiswinkel und der Winkel an der Spitze ergeben zusammen ' + (p.f + 2) + ' gleiche Teile von 180°.'; };
      weg = ['Basiswinkel x, zweiter Basiswinkel x, Spitze ' + p.f + ' · x', 'zusammen ' + (p.f + 2) + ' · x = 180°', 'x = ' + W + '°'];
    }
    return {
      frage: frage, term: '', satz: true, felder: [{ id: 'a', art: 'zahl', vor: vor, nach: nach }], tipp: 'Planfigur skizzieren und die Dreiecksungleichung bzw. die Winkelsumme beachten.',
      pruefe: function (w) { var r = GW.pruefZahl(w.a, Q(muster)); if (r.ungueltig || r.ok) return r; var u = r.z.q.val(); return ok(u) ? { ok: true, z: r.z } : { ok: false, tipp: u <= 0 ? 'Der Wert muss positiv sein.' : tippe(u) }; },
      loesung: (p.v === 'wink' ? 'Basiswinkel ' + muster + '°' : 'zum Beispiel ' + vor + ' ' + cm(muster)), weg: weg, muster: { a: String(muster) }, stoer: { a: String(stoer) }, sig: 'kq|' + JSON.stringify(p), daten: p
    };
  }
  typ({ id: 'kq', nr: 394, titel: 'Umkehraufgabe: Dreieck mit Bedingung', op: 'angeben', afb: 'III', k: ['K1', 'K2'], make: kq,
    fehler: ['Dreiecksungleichung bei der eigenen Lösung nicht geprüft', 'Bedingung nur für eine Seite beachtet', 'Zweites Dreieck bei SSW nicht gesehen'],
    gen: function (r) {
      for (;;) {
        var p = { v: r.pick(['gs', 'gs', 'zwei', 'lang', 'wink']) };
        if (p.v === 'wink') { p.f = r.pick([2, 3, 4, 7, 8, 10]); return kq(p); }
        if (p.v === 'zwei') { p.b = 2 * r.int(3, 8); return kq(p); }
        p.a = r.int(3, 12); p.b = r.int(3, 12); if (p.a === p.b || (p.v === 'gs' && 2 * Math.min(p.a, p.b) === Math.max(p.a, p.b) && r.chance(0.5))) continue;
        return kq(p);
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
