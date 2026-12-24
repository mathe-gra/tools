/* Grundwissen-Trainer – Jgst. 5 LB 1 und LB 3: natürliche und ganze Zahlen (Paket 32, 12/2026)
   LB 1: aa große Zahlen, ab runden, ac Zahlengerade, ad ordnen/Betrag, ag plus/minus, ah Klammern, ai Gleichungen, aj geschickt rechnen,
         ak Text und Term, al Fehler finden, am Entscheiden
   LB 3: ta mal/geteilt, tb schriftlich, tc Potenzen, td Primfaktoren, tg Teilbarkeit, th Zählprinzip, ti Punkt vor Strich,
         tj Distributivgesetz, tk Gleichungen, tl rückwärts rechnen, tm Fehler finden, tn Klammern setzen. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl;
  function kl(x) { return x < 0 ? '(' + z(x) + ')' : z(x); }           // negative Zahl in Klammern
  function t1(d) { d.jg = 5; d.lb = '1'; d.thema = 'Ganze Zahlen: plus und minus'; GW.typ(d); }
  function t3(d) { d.jg = 5; d.lb = '3'; d.thema = 'Ganze Zahlen: mal und geteilt'; GW.typ(d); }
  GW.nbEinheit = function (s) { return s.replace(/(\d) (?=(?:km|dm|cm|mm|m|ha|a|h|€)(?:[²³]|(?![a-zäöüß])))/g, '$1\u00a0'); };   // Zahl und Einheit nicht trennen
  /* Aufgabe mit einer Zahl als Ergebnis: fall = [[Wert, Tipp], …]; der erste passende Eintrag gilt */
  function A1(o) {
    var S = o.soll.val ? o.soll : Q(o.soll), sv = S.val(), fe = [{ id: 'a', art: 'zahl', vor: o.vor === undefined ? '=' : o.vor, nach: o.nach || '' }];
    return {
      frage: GW.nbEinheit(o.frage), term: o.term || '', satz: !!o.satz, bild: o.bild || '', felder: fe, tipp: o.tipp,
      pruefe: function (w) { var r = GW.pruefZahl(w.a, S); if (r.ungueltig || r.ok) return r; var u = r.z.q.val(); for (var i = 0; i < (o.fall || []).length; i++) if (o.fall[i][0] !== null && o.fall[i][0] !== sv && Math.abs(u - o.fall[i][0]) < 1e-9) return { ok: false, tipp: o.fall[i][1] }; return { ok: false, tipp: o.tipp }; },
      loesung: (o.lvor || '') + z(o.soll) + (o.nach ? (o.nach === '°' ? '' : ' ') + o.nach : ''), weg: o.weg, muster: { a: o.soll.val ? z(S) : String(o.soll) }, sig: o.sig, daten: o.daten
    };
  }
  GW.zahlA = A1;   // auch für die anderen Pakete der Jgst. 5–8
  function sig(id, p) { return id + '|' + JSON.stringify(p); }

  /* ===== aa – große Zahlen: p = { v: 'z' (Wort → Ziffern) | 'w' (Ziffern → Wort), n, m } ===== */
  var EI = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZE = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function w999(n) { var h = Math.floor(n / 100), r = n % 100; return (h ? EI[h] + 'hundert' : '') + (r < 20 ? EI[r] : (r % 10 ? EI[r % 10] + 'und' : '') + ZE[Math.floor(r / 10)]); }
  function wort(n) {
    var t = [], md = Math.floor(n / 1e9), mi = Math.floor(n / 1e6) % 1000, ta = Math.floor(n / 1000) % 1000, r = n % 1000, kl2 = '';
    if (md) t.push(md === 1 ? 'eine Milliarde' : w999(md) + ' Milliarden'); if (mi) t.push(mi === 1 ? 'eine Million' : w999(mi) + ' Millionen');
    if (ta) kl2 += w999(ta) + 'tausend'; if (r) kl2 += w999(r) + (r % 100 === 1 ? 's' : ''); if (kl2) t.push(kl2); return t.join(' ');
  }
  function trenn(s) { return s.replace(/(hundert|tausend|und)(?=\S)/g, '$1\u00ad'); }   // weiche Trennstellen, sonst ragen lange Zahlwörter auf dem iPhone aus dem Kasten
  function aa(p) {
    if (p.v === 'z') return A1({ frage: 'In Ziffern schreiben:', term: trenn(wort(p.n)), satz: true, soll: p.n, vor: '', tipp: 'Von rechts in Dreierblöcke gliedern: Tausender, Millionen, Milliarden. Leere Stellen mit 0 füllen.',
      fall: [[p.n * 10, 'Eine 0 zu viel. Jeder Block hinter dem ersten hat genau drei Stellen.'], [p.n * 1000, 'Ein Dreierblock zu viel: Eine Million hat sechs Nullen, eine Milliarde neun.'], [p.n / 10, 'Hier fehlt eine Stelle. Jeder Block hinter dem ersten hat genau drei Stellen.']],
      weg: ['Dreierblöcke: ' + z(p.n)], sig: sig('aa', p), daten: p });
    var r = GW.rng(p.m), alt = [p.n * 10, p.n * 1000, p.n / 10, Math.floor(p.n / 1e6) * 1e6 + (p.n % 1e6) / 10, Math.floor(p.n / 1e6) * 1e6 + (p.n % 1e6) * 10].filter(function (x, i, l) { return Math.floor(x) === x && x > 999 && x < 1e12 && x !== p.n && l.indexOf(x) === i; });
    var opt = r.shuffle([p.n].concat(r.shuffle(alt).slice(0, 2))), fe = [GW.wahl('a', 'In Worten', opt.map(function (x) { return { w: String(x), h: trenn(wort(x)) }; }))];
    return { frage: 'Wie heißt diese Zahl in Worten?', term: z(p.n), felder: fe, tipp: 'Von rechts in Dreierblöcke gliedern: Tausender, Millionen, Milliarden.', pruefe: function (w) { return GW.pruefWahl(w, fe, { a: String(p.n) }, function () { return 'Dreierblöcke zählen: ' + z(p.n) + ' hat ' + String(p.n).length + ' Stellen.'; }); },
      loesung: trenn(wort(p.n)), weg: ['Erst die Millionen (bzw. Milliarden), dann die Tausender lesen.'], muster: { a: String(p.n) }, sig: sig('aa', p), daten: p };
  }
  t1({ id: 'aa', nr: 409, titel: 'Große Zahlen lesen und schreiben', op: 'angeben', afb: 'I', k: ['K5'], make: aa,
    fehler: ['Leere Stellen nicht mit 0 gefüllt', 'Millionen und Milliarden verwechselt', 'Dreierblöcke nicht beachtet'],
    gen: function (r) { var g = r.pick([1e6, 1e6, 1e9, 1e5]), a = r.int(1, 48), n = g === 1e5 ? r.int(1, 9) * 1e5 + r.pick([0, r.int(1, 99)]) * 100 + r.int(0, 9) : g * a + r.pick([r.int(1, 9) * 1e4, r.int(1, 99) * 1000, r.int(1, 9) * 100, r.int(11, 99) * 1e4]); return aa({ v: r.pick(['z', 'z', 'w']), n: n, m: r.int(1, 999) }); } });

  /* ===== ab – runden: p = { n, s } ===== */
  var ST = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender', 1000000: 'Millionen' };
  function rund(n, s) { return Math.floor(n / s + 0.5) * s; }
  function ab(p) {
    var s = p.s, soll = rund(p.n, s), zi = Math.floor(p.n / (s / 10)) % 10;
    return A1({ frage: 'Auf ' + ST[s] + ' runden:', term: z(p.n), vor: '≈', soll: soll, tipp: 'Die Ziffer rechts neben der Rundungsstelle entscheidet: 0 bis 4 abrunden, 5 bis 9 aufrunden.',
      fall: [[soll > p.n ? soll - s : soll + s, 'Falsch herum gerundet: Rechts neben der Rundungsstelle steht eine ' + zi + '.'], [rund(p.n, s * 10), 'Das ist auf ' + (ST[s * 10] || 'die nächste Stelle') + ' gerundet.'], [rund(p.n, s / 10), 'Das ist nur auf ' + (ST[s / 10] || 'Einer') + ' gerundet.'], [rund(rund(p.n, s / 10), s), 'Nicht stufenweise runden: Nur die Ziffer direkt rechts neben der Rundungsstelle zählt.'], [soll / s, 'Die gestrichenen Stellen mit 0 auffüllen.']],
      weg: ['Rechts neben der ' + (s === 1e6 ? 'Millionen' : ST[s]) + 'stelle steht eine ' + zi + ': ' + (zi < 5 ? 'abrunden' : 'aufrunden')], sig: sig('ab', p), daten: p });
  }
  t1({ id: 'ab', nr: 410, titel: 'Natürliche Zahlen runden', op: 'runden', afb: 'I', k: ['K5'], make: ab,
    fehler: ['Falsche Ziffer entscheidet', 'Stufenweise gerundet', 'Gestrichene Stellen nicht mit 0 aufgefüllt'],
    gen: function (r) { var s = r.pick([10, 100, 1000, 10000, 100000, 1000000]), n; do { n = r.int(2, 99) * s + r.pick([r.int(1, 9), 9, 4, 5]) * s / 10 + (s > 10 ? r.int(1, s / 10 - 1) : 0); if (r.chance(0.25)) n = (r.int(1, 9) * 10 + 9) * s + r.int(5, 9) * s / 10; } while (n % s === 0); return ab({ n: n, s: s }); } });

  /* ===== ac – Zahlengerade ablesen: p = { u: kleinste Einheit, i0: linker Teilstrich, g: Striche je Beschriftung, k: Position von A } ===== */
  GW.svgZahlengerade = function (o) {   // o = { u, i0, n, g, k, name, fmt, je (Beschriftung nur an diesen Indizes) }
    var W = 440, x0 = 40, d = (W - 84) / o.n, g = '<line class="st" x1="6" y1="52" x2="' + (W - 10) + '" y2="52"/><path class="st" d="M' + (W - 18) + ' 46L' + (W - 8) + ' 52L' + (W - 18) + ' 58"/>', f = o.fmt || z;
    for (var i = 0; i <= o.n; i++) { var x = (x0 + i * d).toFixed(1), l = (((o.i0 + i) % o.g) + o.g) % o.g === 0; g += '<line class="st" data-t="' + i + '" x1="' + x + '" y1="' + (l ? 42 : 46) + '" x2="' + x + '" y2="' + (l ? 62 : 58) + '"/>'; if (l && o.je.indexOf(o.i0 + i) >= 0) g += '<text x="' + x + '" y="84" text-anchor="middle">' + f(o.i0 + i) + '</text>'; }
    var xa = (x0 + (o.k - o.i0) * d).toFixed(1); g += '<circle class="rp" data-p="A" cx="' + xa + '" cy="52" r="6"/><text class="lh" x="' + xa + '" y="30" text-anchor="middle">' + (o.name || 'A') + '</text>';
    return '<svg class="fg zg" viewBox="0 0 ' + W + ' 96" role="img" aria-label="Zahlengerade mit markiertem Punkt">' + g + '</svg>';
  };
  function ac(p) {
    var j0 = Math.ceil(p.i0 / p.g) * p.g, je = [j0, j0 + p.g], f = function (i) { return z(i * p.u); }, a = p.k * p.u;
    return A1({ frage: 'Welche Zahl ist bei A markiert?', satz: true, vor: 'A:', soll: a, bild: GW.svgZahlengerade({ u: p.u, i0: p.i0, n: 2 * p.g + 2, g: p.g, k: p.k, fmt: f, je: je }), tipp: 'Zuerst herausfinden, wie viel ein kleiner Schritt wert ist.',
      fall: [[-a, 'Das Vorzeichen stimmt nicht. Links von 0 stehen die negativen Zahlen.'], [je[0] * p.u + (p.k - je[0]), 'Ein kleiner Schritt ist nicht 1 wert, sondern ' + z(p.u) + '.'], [a + p.u, 'Um einen Strich daneben. Noch einmal zählen.'], [a - p.u, 'Um einen Strich daneben. Noch einmal zählen.'], [2 * je[0] * p.u - a, 'In die falsche Richtung gezählt. Nach rechts werden die Zahlen größer.']],
      weg: ['Von ' + f(je[0]) + ' bis ' + f(je[1]) + ' sind es ' + p.g + ' Schritte: ein Schritt = ' + z(p.u), 'A = ' + z(a)], sig: sig('ac', p), daten: p });
  }
  t1({ id: 'ac', nr: 411, titel: 'Zahlen an der Zahlengeraden ablesen', op: 'ablesen', afb: 'I', k: ['K4'], make: ac,
    fehler: ['Wert eines kleinen Schritts nicht bestimmt', 'Bei negativen Zahlen in die falsche Richtung gezählt', 'Striche statt Abstände gezählt'],
    gen: function (r) { for (;;) { var g = r.pick([4, 5, 5, 10]), p = { u: r.pick([1, 2, 5, 10, 20, 25, 50, 100, 1000]), g: g, i0: r.int(-3 * g, 2 * g) }; p.k = p.i0 + r.int(1, 2 * g + 1); if (p.k % g === 0) continue; return ac(p); } } });

  /* ===== ad – ordnen und Betrag: p = { v: 'ord' | 'bet', l: [4 Zahlen] } ===== */
  function ad(p) {
    var l = p.l, s = l.slice().sort(function (a, b) { return a - b; }), fe, soll, frage;
    if (p.v === 'ord') { fe = [0, 1, 2, 3].map(function (i) { return { id: 'a' + i, art: 'zahl', vor: '', nach: i < 3 ? '&lt;' : '' }; }); soll = s; frage = 'Der Größe nach ordnen, die kleinste Zahl zuerst:'; }
    else { var b = l.slice().sort(function (x, y) { return Math.abs(y) - Math.abs(x); }); fe = [{ id: 'a0', art: 'zahl', vor: 'kleinste Zahl:', nach: '' }, { id: 'a1', art: 'zahl', vor: 'größter Betrag bei der Zahl', nach: '' }, { id: 'a2', art: 'zahl', vor: 'Betrag dieser Zahl:', nach: '' }]; soll = [s[0], b[0], Math.abs(b[0])]; frage = 'Kleinste Zahl und Zahl mit dem größten Betrag angeben:'; }
    var mu = {}; fe.forEach(function (f, i) { mu[f.id] = String(soll[i]); });
    return {
      frage: frage, term: l.map(z).join('; '), felder: fe, tipp: 'An die Zahlengerade denken: Je weiter links, desto kleiner. Der Betrag ist der Abstand von 0.',
      pruefe: function (w) {
        var u = []; for (var i = 0; i < fe.length; i++) { var r = GW.pruefZahl(w['a' + i], Q(soll[i])); if (r.ungueltig) return r; u.push(r.z.q.val()); }
        if (u.every(function (x, i) { return x === soll[i]; })) return { ok: true };
        if (p.v === 'ord') { if (u.slice().sort(function (a, b) { return a - b; }).some(function (x, i) { return x !== s[i]; })) return { ok: false, tipp: 'Jede der vier Zahlen genau einmal eintragen.' }; if (u.every(function (x, i) { return x === s[3 - i]; })) return { ok: false, tipp: 'Das ist genau umgekehrt: Die kleinste Zahl kommt zuerst.' }; var ne = u.filter(function (x) { return x < 0; }); if (ne.some(function (x, i) { return i && ne[i - 1] > x; })) return { ok: false, tipp: 'Bei negativen Zahlen gilt: Größerer Betrag heißt kleinere Zahl. ' + M + '7 liegt links von ' + M + '3.' }; return { ok: false, tipp: 'Negative Zahlen sind kleiner als 0, positive größer. An der Zahlengeraden von links nach rechts vorgehen.' }; }
        if (u[0] !== soll[0]) return { ok: false, tipp: 'Die kleinste Zahl liegt auf der Zahlengeraden ganz links.' };
        if (u[1] !== soll[1]) return { ok: false, tipp: 'Der Betrag ist der Abstand von 0. Welche Zahl ist am weitesten von 0 entfernt?' };
        return { ok: false, tipp: 'Ein Betrag ist ein Abstand und deshalb nie negativ.' };
      },
      loesung: p.v === 'ord' ? s.map(z).join(' &lt; ') : 'kleinste Zahl ' + z(soll[0]) + ', größter Betrag bei ' + z(soll[1]) + ': |' + z(soll[1]) + '| = ' + soll[2], weg: p.v === 'ord' ? ['Erst die negativen Zahlen: Die mit dem größten Betrag ist die kleinste.'] : ['Ganz links auf der Zahlengeraden: ' + z(soll[0]), 'Am weitesten von 0 entfernt: ' + z(soll[1])], muster: mu, sig: sig('ad', p), daten: p
    };
  }
  t1({ id: 'ad', nr: 412, titel: 'Ganze Zahlen ordnen, Betrag', op: 'ordnen', afb: 'I', k: ['K4', 'K5'], make: ad,
    fehler: ['Negative Zahlen nach dem Betrag geordnet', 'Betrag mit Minuszeichen angegeben', '0 falsch eingeordnet'],
    gen: function (r) { for (;;) { var m = r.pick([12, 30, 120]), l = [-r.int(1, m), -r.int(1, m), r.int(1, m), r.pick([0, r.int(-m, m)])], a = l.map(Math.abs).sort(function (x, y) { return y - x; }), v = r.pick(['ord', 'ord', 'bet']); if (new Set(l).size < 4 || a[0] === a[1]) continue; return ad({ v: v, l: r.shuffle(l) }); } } });

  /* ===== ag – addieren und subtrahieren: p = { a, b, op } ===== */
  function ag(p) {
    var a = p.a, b = p.b, s = p.op === '+' ? a + b : a - b, d = p.op === '+' ? b : -b;
    return A1({ frage: 'Berechnen:', term: z(a) + ' ' + (p.op === '+' ? '+' : M) + ' ' + kl(b), soll: s, tipp: 'Zuerst Vorzeichen und Rechenzeichen zusammenfassen: + (' + M + ' …) wird ' + M + ', ' + M + ' (' + M + ' …) wird +.',
      fall: [[-s, 'Der Betrag stimmt, das Vorzeichen nicht. ' + (Math.abs(a) === Math.abs(d) ? '' : (a < 0) === (d < 0) ? 'Beide Schritte gehen in dieselbe Richtung.' : 'Es gilt das Vorzeichen der Zahl mit dem größeren Betrag.')], [a - d, b < 0 ? 'Rechenzeichen und Vorzeichen prüfen: ' + (p.op === '+' ? '+ (' + M : M + ' (' + M) + Math.abs(b) + ') bedeutet ' + (d < 0 ? M : '+') + ' ' + Math.abs(b) + '.' : 'Das Rechenzeichen beachten: ' + (p.op === '+' ? 'Plus geht auf der Zahlengeraden nach rechts.' : 'Minus geht auf der Zahlengeraden nach links.')], [d - a, 'Rechenzeichen und Vorzeichen prüfen. An der Zahlengeraden bei ' + z(a) + ' starten.']],
      weg: (b < 0 ? ['= ' + z(a) + ' ' + (d < 0 ? M : '+') + ' ' + Math.abs(b)] : []).concat(['= ' + z(s)]), sig: sig('ag', p), daten: p });
  }
  t1({ id: 'ag', nr: 413, titel: 'Ganze Zahlen addieren und subtrahieren', op: 'berechnen', afb: 'I', k: ['K5'], make: ag,
    fehler: ['Minus und Minus nicht zu Plus zusammengefasst', 'Falsches Vorzeichen im Ergebnis', 'Von einer negativen Zahl aus in die falsche Richtung gerechnet'],
    gen: function (r) { for (;;) { var m = r.pick([20, 20, 60, 100]), p = { a: r.intNZ(-m, m), b: r.intNZ(-m, m), op: r.pick(['+', M]) }; if (p.a > 0 && p.b > 0 && (p.op === '+' || p.a >= p.b)) continue; if (p.a === -p.b || p.a === p.b) continue; return ag(p); } } });

  /* ===== ah – Klammern: p = { a, b, c, d, o1, o2, o3 } → a o1 (b o2 c) o3 d ===== */
  function op(o, a, b) { return o === '+' ? a + b : a - b; }
  function ah(p) {
    var k = op(p.o2, p.b, p.c), m = op(p.o1, p.a, k), s = op(p.o3, m, p.d), falsch = op(p.o3, op(p.o2, op(p.o1, p.a, p.b), p.c), p.d), re = op(p.o1, p.a, op(p.o3, k, p.d));
    return A1({ frage: 'Berechnen:', term: z(p.a) + ' ' + p.o1 + ' (' + z(p.b) + ' ' + p.o2 + ' ' + p.c + ') ' + p.o3 + ' ' + p.d, soll: s, tipp: 'Zuerst die Klammer berechnen, dann von links nach rechts.',
      fall: [[falsch, 'Die Klammer kommt zuerst. Hier wurde einfach von links nach rechts gerechnet.'], [op(p.o3, op(p.o1, p.a, -k), p.d), 'Die Klammer hat den Wert ' + z(k) + '. Vorzeichen und Rechenzeichen zusammenfassen.'], [re, 'Nach der Klammer von links nach rechts weiterrechnen.'], [-s, 'Der Betrag stimmt, das Vorzeichen nicht.']],
      weg: ['= ' + z(p.a) + ' ' + p.o1 + ' ' + kl(k) + ' ' + p.o3 + ' ' + p.d, '= ' + z(m) + ' ' + p.o3 + ' ' + p.d, '= ' + z(s)], sig: sig('ah', p), daten: p });
  }
  t1({ id: 'ah', nr: 414, titel: 'Summen und Differenzen mit Klammern', op: 'berechnen', afb: 'II', k: ['K5'], make: ah,
    fehler: ['Klammer nicht zuerst berechnet', 'Minus vor einem negativen Klammerwert falsch behandelt', 'Nicht von links nach rechts gerechnet'],
    gen: function (r) { for (;;) { var p = { a: r.intNZ(-20, 30), b: r.int(-12, 15), c: r.int(2, 25), d: r.int(2, 15), o1: r.pick([M, M, '+']), o2: r.pick([M, M, '+']), o3: r.pick(['+', M]) }; if (!p.b || !op(p.o2, p.b, p.c) || !op(p.o1, p.a, op(p.o2, p.b, p.c)) || p.o1 + p.o2 === '++') continue; return ah(p); } } });

  /* ===== ai / tk – Gleichungen: p = { v, a, x } ===== */
  function gl(p) {   // → [Term, Ergebnis b, Umkehrschritt, Falschwerte]
    var a = p.a, x = p.x, X = '<i>x</i>', b;
    if (p.v === 'xpa') { b = x + a; return [X + ' ' + (a < 0 ? M : '+') + ' ' + Math.abs(a) + ' = ' + z(b), X + ' = ' + z(b) + ' ' + (a < 0 ? '+' : M) + ' ' + Math.abs(a), b + a]; }
    if (p.v === 'apx') { b = a + x; return [z(a) + ' + ' + X + ' = ' + z(b), X + ' = ' + z(b) + ' ' + M + ' ' + kl(a), a - b]; }
    if (p.v === 'amx') { b = a - x; return [z(a) + ' ' + M + ' ' + X + ' = ' + z(b), X + ' = ' + z(a) + ' ' + M + ' ' + kl(b), b - a]; }
    if (p.v === 'amalx') { b = a * x; return [z(a) + ' · ' + X + ' = ' + z(b), X + ' = ' + z(b) + ' : ' + kl(a), a * b]; }
    if (p.v === 'xdurch') { b = x; x = b * a; return [X + ' : ' + kl(a) + ' = ' + z(b), X + ' = ' + z(b) + ' · ' + kl(a), null, x]; }
    b = a / x; return [z(a) + ' : ' + X + ' = ' + z(b), X + ' = ' + z(a) + ' : ' + kl(b), a * b];
  }
  function glA(id, p, tipp, ft) {
    var g = gl(p), x = g[3] === undefined ? p.x : g[3];
    return A1({ frage: 'Welche Zahl muss für <i>x</i> eingesetzt werden?', term: g[0], vor: '<i>x</i> =', lvor: '<i>x</i> = ', soll: x, tipp: tipp, fall: [[-x, 'Der Betrag stimmt, das Vorzeichen nicht. Einsetzen und nachrechnen.']].concat(g[2] === null ? [] : [[g[2], ft]]), weg: [g[1], '<i>x</i> = ' + z(x)], sig: sig(id, p), daten: p });
  }
  function ai(p) { return glA('ai', p, 'Die Umkehraufgabe bilden oder an der Zahlengeraden überlegen. Zur Probe einsetzen.', 'Probe durch Einsetzen: Das passt nicht. Welche Umkehraufgabe gehört zu dieser Gleichung?'); }
  t1({ id: 'ai', nr: 415, titel: 'Gleichungen mit plus und minus', op: 'lösen', afb: 'I', k: ['K2', 'K5'], make: ai,
    fehler: ['Falsche Umkehraufgabe gebildet', 'Bei a − x = b nicht a − b gerechnet', 'Probe nicht gemacht'],
    gen: function (r) { for (;;) { var p = { v: r.pick(['xpa', 'apx', 'amx', 'amx']), a: r.intNZ(-25, 25), x: r.intNZ(-25, 25) }; if (p.v === 'xpa' && p.a > 0 && p.x > 0 && r.chance(0.7)) continue; if (p.a === p.x || p.a === -p.x) continue; return ai(p); } } });

  /* ===== aj – geschickt rechnen: p = { a, b, c, v, m }: a und c ergänzen sich, b stört ===== */
  function aj(p) {
    var a = p.a, b = p.b, c = p.c, sg = p.v === 'plus' ? 1 : -1, s = a + (p.v === 'plus' ? c : -c) + p.sb * b, ob = p.sb > 0 ? '+' : M, oc = sg > 0 ? '+' : M, zs = a + sg * c;
    var R = '(' + a + ' ' + oc + ' ' + c + ') ' + ob + ' ' + b, F1 = '(' + a + ' ' + (sg > 0 ? M : '+') + ' ' + c + ') ' + ob + ' ' + b, F2 = a + ' ' + ob + ' (' + b + ' ' + oc + ' ' + c + ')';
    var F3 = '(' + a + ' ' + oc + ' ' + c + ') ' + (p.sb > 0 ? M : '+') + ' ' + b, wF = p.sb > 0 ? null : F2;   // hinter Plus ist die Klammer erlaubt, also keine Falle
    var opt = GW.rng(p.m).shuffle([['R', R], ['F1', F1], wF ? ['F2', F2] : ['F3', F3]]), fe = [GW.wahl('w', 'Geschickt umgestellt', opt.map(function (o) { return { w: o[0], h: o[1] }; })), { id: 'a', art: 'zahl', vor: 'Ergebnis:', nach: '' }];
    return {
      frage: 'Welche Umstellung ist richtig und macht die Rechnung leicht? Dann berechnen:', term: a + ' ' + ob + ' ' + b + ' ' + oc + ' ' + c, felder: fe, tipp: 'Welche zwei Zahlen ergeben zusammen eine glatte Zahl? Jede Zahl nimmt beim Umstellen ihr Rechenzeichen mit.',
      pruefe: function (w) { if (!w.w) return { ungueltig: true, tipp: 'Zuerst eine Umstellung auswählen.' }; var r = GW.pruefZahl(w.a, Q(s)); if (r.ungueltig) return r; if (w.w !== 'R') return { ok: false, tipp: 'Beim Umstellen hat sich ein Rechenzeichen geändert. Jede Zahl behält das Zeichen, das vor ihr steht.' }; return r.ok ? { ok: true } : { ok: false, tipp: 'Die Umstellung stimmt: Erst die Klammer ergibt ' + z(zs) + ', dann mit ' + b + ' weiterrechnen.' }; },
      loesung: '= ' + z(s), weg: ['= ' + R, '= ' + z(zs) + ' ' + ob + ' ' + b, '= ' + z(s)], muster: { w: 'R', a: String(s) }, sig: sig('aj', p), daten: p
    };
  }
  t1({ id: 'aj', nr: 416, titel: 'Geschickt rechnen mit plus und minus', op: 'geschickt berechnen', afb: 'II', k: ['K1', 'K5'], make: aj,
    fehler: ['Beim Umstellen das Rechenzeichen verloren', 'Klammer hinter einem Minus gesetzt', 'Passende Zahlen nicht erkannt'],
    gen: function (r) { for (;;) { var v = r.pick(['plus', 'plus', 'minus']), a = r.int(21, 480), e = a % 10, c = v === 'plus' ? 100 * r.int(1, 5) - a % 100 : 100 * r.int(0, 3) + a % 100, p = { v: v, a: a, b: r.int(12, 190), c: c, sb: r.pick([1, -1]), m: r.int(1, 99) }; if (!e || c < 11 || c === a || c === p.b || p.b % 10 === 0 || (p.a + p.sb * p.b) % 10 === 0 || (p.b + c) % 10 === 0 || (p.b - c) % 10 === 0) continue; return aj(p); } } });

  /* ===== ak – Text und Term zuordnen: p = { a, b, c, s: [4 Schlüssel], m } ===== */
  var TX = {
    d1: ['Differenz aus {a} und der Summe von {b} und {c}', '{a} − ({b} + {c})'], s1: ['Summe aus {a} und der Differenz von {b} und {c}', '{a} + ({b} − {c})'], p1: ['Produkt aus {a} und der Summe von {b} und {c}', '{a} · ({b} + {c})'],
    p2: ['Produkt aus der Differenz von {a} und {b} und der Zahl {c}', '({a} − {b}) · {c}'], d2: ['Differenz aus dem Produkt von {a} und {b} und der Zahl {c}', '{a} · {b} − {c}'], s2: ['Summe aus {a} und dem Produkt von {b} und {c}', '{a} + {b} · {c}'],
    q1: ['Quotient aus {a} und der Summe von {b} und {c}', '{a} : ({b} + {c})'], q2: ['Quotient aus der Summe von {a} und {b} und der Zahl {c}', '({a} + {b}) : {c}'], s3: ['Summe aus dem Quotienten von {a} und {b} und der Zahl {c}', '{a} : {b} + {c}'],
    d3: ['Differenz aus {a} und dem Quotienten von {b} und {c}', '{a} − {b} : {c}'], e1: ['Differenz aus der Summe von {a} und {b} und der Zahl {c}', '{a} + {b} − {c}'], p3: ['Produkt aus der Summe von {a} und {b} und der Zahl {c}', '({a} + {b}) · {c}']
  };
  function ak(p) {
    var f = function (t) { return t.replace('{a}', p.a).replace('{b}', p.b).replace('{c}', p.c); }, l = p.s.slice(0, 3);
    return GW.zuordAufgabe(GW.rng(p.m), { frage: 'Welcher Term passt zum Text? Eine Karte bleibt übrig.', links: l.map(function (k) { return f(TX[k][0]); }), rechts: p.s.map(function (k, j) { return { h: f(TX[k][1]), zu: j < 3 ? j : -1 }; }), tipp: 'Das erste Wort nennt die letzte Rechenart: Summe (+), Differenz (−), Produkt (·), Quotient (:).', weg: ['Das erste Wort nennt die letzte Rechenart.'], sig: sig('ak', p), daten: p });
  }
  t1({ id: 'ak', nr: 417, titel: 'Text und Term zuordnen', op: 'zuordnen', afb: 'II', k: ['K5', 'K6'], make: ak,
    fehler: ['Summe und Produkt bzw. Differenz und Quotient verwechselt', 'Klammer vergessen', 'Reihenfolge bei Differenz und Quotient vertauscht'],
    gen: function (r) { var c = r.int(2, 4), b = c * r.int(2, 4); return ak({ a: (b + c) * r.int(2, 4) * (r.chance(0.5) ? b : 1), b: b, c: c, s: r.shuffle(Object.keys(TX)).slice(0, 4), m: r.int(1, 9999) }); } });

  /* ===== al / tm – Fehler finden ===== */
  function al(p) {
    var a = p.a, b = p.b, c = p.c, d = p.d, st, ri, k, e1 = a + b, zE = p.err;
    /* a − (b' ± c) + d … hier: Term a − (−b + c) − d */
    var T = z(a) + ' ' + M + ' (' + z(-b) + ' + ' + c + ') ' + M + ' ' + d;
    var kw = c - b, u = a - kw;
    ri = ['= ' + z(a) + ' ' + M + ' ' + kl(kw) + ' ' + M + ' ' + d, '= ' + z(a) + ' ' + (kw < 0 ? '+' : M) + ' ' + Math.abs(kw) + ' ' + M + ' ' + d, '= ' + z(u) + ' ' + M + ' ' + d, '= ' + z(u - d)]; st = ri.slice();
    function rest(v, j) { if (j < 3) st[2] = '= ' + z(v) + ' ' + M + ' ' + d; st[3] = '= ' + z(v - d); }
    if (zE === 'klammer') { k = 1; var f = -(b + c); st[0] = '= ' + z(a) + ' ' + M + ' ' + kl(f) + ' ' + M + ' ' + d; st[1] = '= ' + z(a) + ' + ' + Math.abs(f) + ' ' + M + ' ' + d; rest(a - f, 1); }
    if (zE === 'vz') { k = 2; st[1] = '= ' + z(a) + ' ' + (kw < 0 ? M : '+') + ' ' + Math.abs(kw) + ' ' + M + ' ' + d; rest(a + kw, 2); }
    if (zE === 'reihe') { k = 4; st[3] = '= ' + z(u + d); }
    return GW.fehlerAufgabe({ term: T, schritte: st, k: k, art: zE, arten: [{ w: 'klammer', h: 'Klammer falsch berechnet' }, { w: 'vz', h: 'Rechen- und Vorzeichen falsch zusammengefasst' }, { w: 'reihe', h: 'am Ende addiert statt subtrahiert' }], richtig: ri, sig: sig('al', p), daten: p });
  }
  t1({ id: 'al', nr: 418, titel: 'Fehler finden: plus und minus', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: al,
    fehler: ['Minus vor einer negativen Zahl falsch zusammengefasst', 'Klammer mit negativer Zahl falsch berechnet', 'Letztes Minuszeichen übersehen'],
    gen: function (r) { for (;;) { var p = { a: r.int(5, 40), b: r.int(3, 25), c: r.int(2, 25), d: r.int(2, 20), err: r.pick(['klammer', 'vz', 'reihe']) }; if (p.b <= p.c) continue; return al(p); } } });

  /* ===== am – Entscheiden ===== */
  function ent(id, L, ti) {
    return function (p) { var s = L[p.i](p), x = GW.entscheidAufgabe(GW.rng(p.m), { aussage: s[0], wahr: s[1], R: s[2], G: s[3], S: s[4], warumS: s[5], sig: sig(id, p), daten: p }); x.tipp = ti; return x; };
  }
  var AM = [
    function (p) { return ['Von zwei ganzen Zahlen ist die mit dem größeren Betrag immer die größere.', false, 'Gegenbeispiel: ' + z(-p.a - p.b) + ' hat einen größeren Betrag als ' + p.a + ', ist aber kleiner.', 'Der Betrag gibt an, wie groß eine Zahl ist.', 'Alle negativen Zahlen haben einen negativen Betrag.', 'Falsch: Beträge sind nie negativ.']; },
    function (p) { return ['Die Summe zweier negativer Zahlen ist immer negativ.', true, 'Von einer negativen Zahl aus geht es auf der Zahlengeraden noch weiter nach links, zum Beispiel ' + z(-p.a) + ' + (' + z(-p.b) + ') = ' + z(-p.a - p.b) + '.', 'Minus und Minus ergibt immer Plus.', 'Negative Zahlen sind kleiner als positive.', 'Das stimmt, sagt aber nichts über die Summe.']; },
    function (p) { return ['Zieht man etwas ab, wird das Ergebnis immer kleiner.', false, 'Gegenbeispiel: ' + p.a + ' ' + M + ' (' + z(-p.b) + ') = ' + (p.a + p.b) + '. Beim Abziehen einer negativen Zahl wird es größer.', 'Abziehen bedeutet wegnehmen, also bleibt weniger übrig.', 'Beim Abziehen bleibt das Ergebnis immer gleich.', 'Falsch: Das gilt nur, wenn 0 abgezogen wird.']; },
    function (p) { return ['Beim Subtrahieren darf man die beiden Zahlen vertauschen.', false, 'Gegenbeispiel: ' + p.a + ' ' + M + ' ' + (p.a + p.b) + ' = ' + z(-p.b) + ', aber ' + (p.a + p.b) + ' ' + M + ' ' + p.a + ' = ' + p.b + '.', 'Das Kommutativgesetz gilt für Plus und Minus.', 'Beim Addieren darf man die Zahlen auch nicht vertauschen.', 'Falsch: Beim Addieren ist das Vertauschen erlaubt.']; },
    function (p) { return ['Zu jeder natürlichen Zahl gibt es eine noch größere.', true, 'Man kann immer 1 addieren. Auch nach einer Milliarde kommt noch eine Milliarde und eins.', 'Irgendwann gibt es keine Namen mehr für die Zahlen, dann ist Schluss.', 'Es gibt unendlich viele negative Zahlen.', 'Das stimmt, sagt aber nichts über große natürliche Zahlen.']; },
    function (p) { return ['Eine Zahl und ihre Gegenzahl haben denselben Betrag.', true, z(p.a) + ' und ' + z(-p.a) + ' sind gleich weit von 0 entfernt.', 'Eine der beiden Zahlen ist negativ, also ist auch ihr Betrag negativ.', 'Die Summe aus einer Zahl und 0 ist die Zahl selbst.', 'Das stimmt, hat mit Beträgen aber nichts zu tun.']; },
    function (p) { return ['Rundet man eine Zahl auf Hunderter, ändert sie sich höchstens um 50.', true, 'Bis zum nächsten vollen Hunderter sind es nie mehr als 50, zum Beispiel ' + (p.a * 100 + 50) + ' ≈ ' + (p.a * 100 + 100) + '.', 'Beim Runden auf Hunderter kann sich die Zahl um fast 100 ändern.', 'Gerundete Zahlen enden immer auf 0.', 'Das stimmt hier, begründet aber die Grenze 50 nicht.']; }
  ];
  var am = ent('am', AM, 'Ein Beispiel mit negativen Zahlen ausprobieren. Ein einziges Gegenbeispiel genügt.');
  t1({ id: 'am', nr: 419, titel: 'Entscheiden: ganze Zahlen', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], make: am,
    fehler: ['Nur an positive Zahlen gedacht', 'Betrag und Zahl verwechselt', 'Beispiel statt Gegenbeispiel gesucht'],
    gen: function (r) { return am({ i: r.int(0, AM.length - 1), a: r.int(2, 9), b: r.int(2, 9), m: r.int(1, 999) }); } });

  /* ================= LB 3: Multiplikation und Division ================= */
  /* ===== ta – mal und geteilt: p = { a, b, o: '·' | ':' } ===== */
  function ta(p) {
    var a = p.o === ':' ? p.a * p.b : p.a, s = p.o === ':' ? p.a : p.a * p.b;
    return A1({ frage: 'Berechnen:', term: z(a) + ' ' + p.o + ' ' + kl(p.b), soll: s, tipp: 'Erst die Beträge rechnen. Gleiche Vorzeichen ergeben plus, verschiedene minus.',
      fall: [[-s, 'Der Betrag stimmt, das Vorzeichen nicht: Gleiche Vorzeichen ergeben plus, verschiedene minus.'], [a + p.b, 'Hier wurde addiert statt ' + (p.o === ':' ? 'dividiert.' : 'multipliziert.')], [p.o === ':' ? a * p.b : null, 'Hier wurde multipliziert statt dividiert.']],
      weg: ['Vorzeichen: ' + ((a < 0) === (p.b < 0) ? 'gleich, also plus' : 'verschieden, also minus'), 'Beträge: ' + Math.abs(a) + ' ' + p.o + ' ' + Math.abs(p.b) + ' = ' + Math.abs(s)], sig: sig('ta', p), daten: p });
  }
  t3({ id: 'ta', nr: 420, titel: 'Ganze Zahlen multiplizieren und dividieren', op: 'berechnen', afb: 'I', k: ['K5'], make: ta,
    fehler: ['Vorzeichenregel verwechselt', 'Vorzeichenregel der Addition benutzt', 'Einmaleins-Fehler'],
    gen: function (r) { for (;;) { var p = { a: r.intNZ(-15, 15), b: r.intNZ(-12, 12), o: r.pick(['·', ':']) }; if ((p.a > 0 && p.b > 0) || Math.abs(p.a) === 1 || Math.abs(p.b) === 1) continue; return ta(p); } } });

  /* ===== tb – schriftlich: p = { a, b, o } ===== */
  function tb(p) {
    if (p.o === '·') { var e = p.b % 10, zz = p.b - e; return A1({ frage: 'Schriftlich multiplizieren:', term: z(p.a) + ' · ' + p.b, soll: p.a * p.b, tipp: 'Stellenweise multiplizieren und die Zeilen passend eingerückt untereinanderschreiben. Zur Kontrolle überschlagen.',
      fall: [[p.a * (zz / 10) + p.a * e, 'Die Zehnerzeile ist nicht eingerückt: Es wird mit ' + zz + ' multipliziert, nicht mit ' + zz / 10 + '.'], [p.a * zz, 'Die Einerzeile fehlt: noch ' + z(p.a) + ' · ' + e + ' dazu.'], [Number(String(p.a).replace(/0/g, '')) * p.b, 'Eine 0 in ' + z(p.a) + ' ist verloren gegangen.']],
      weg: [z(p.a) + ' · ' + zz + ' = ' + z(p.a * zz), z(p.a) + ' · ' + e + ' = ' + z(p.a * e), 'Summe: ' + z(p.a * p.b)], sig: sig('tb', p), daten: p }); }
    var q = p.a, d = p.b, n = q * d; return A1({ frage: 'Schriftlich dividieren (die Division geht auf):', term: z(n) + ' : ' + d, soll: q, tipp: 'Schritt für Schritt: teilen, zurückmultiplizieren, abziehen, nächste Ziffer herunterholen. Zur Kontrolle überschlagen.',
      fall: [[Number(String(q).replace(/0/g, '')), 'Im Ergebnis fehlt eine 0: Auch wenn der Teiler nicht hineinpasst, eine 0 schreiben.'], [q * 10, 'Eine Stelle zu viel. Überschlag machen.'], [q / 10, 'Eine Stelle zu wenig. Überschlag machen.']],
      weg: ['Probe: ' + z(q) + ' · ' + d + ' = ' + z(n)], sig: sig('tb', p), daten: p });
  }
  t3({ id: 'tb', nr: 421, titel: 'Schriftlich multiplizieren und dividieren', op: 'berechnen', afb: 'I', k: ['K5'], make: tb,
    fehler: ['Zeilen beim Multiplizieren nicht eingerückt', 'Null im Ergebnis der Division vergessen', 'Überschlag nicht genutzt'],
    gen: function (r) { for (;;) { var p = { a: r.chance(0.5) ? r.int(1, 9) * 100 + r.int(1, 9) : r.int(112, 989), b: r.chance(0.5) ? r.int(12, 48) : r.int(6, 25), o: r.pick(['·', ':']) }; if (p.o === '·' && p.b < 12) continue; if (p.b % 10 === 0 || p.a % 10 === 0) continue; return tb(p); } } });

  /* ===== tc – Potenzen: p = { b, n, v: 'k' (Klammer) | 'o' (ohne) | 'q' (Quadratzahl rückwärts) } ===== */
  function hoch(b, n) { var s = 1; for (var i = 0; i < n; i++) s *= b; return s; }
  function tc(p) {
    if (p.v === 'q') return A1({ frage: 'Welche natürliche Zahl ergibt hoch 2 den Wert ' + p.b * p.b + '?', soll: p.b, vor: '', satz: true, tipp: 'Die Quadratzahlen bis 20² = 400 auswendig wissen.', fall: [[p.b * p.b / 2, 'Hoch 2 bedeutet: mal sich selbst, nicht mal 2.']], weg: [p.b + ' · ' + p.b + ' = ' + p.b * p.b], sig: sig('tc', p), daten: p });
    var neg = p.b < 0, B = Math.abs(p.b), W = hoch(B, p.n), s = p.v === 'o' && neg ? -W : hoch(p.b, p.n);
    return A1({ frage: 'Berechnen:', term: (neg ? (p.v === 'k' ? '(' + z(p.b) + ')' : z(p.b)) : p.b) + '<sup>' + p.n + '</sup>', soll: s, tipp: 'Die Hochzahl gibt an, wie oft die Grundzahl als Faktor steht. Ohne Klammer gehört das Minus nicht zur Grundzahl.',
      fall: [[p.b * p.n, 'Potenz heißt nicht ' + z(p.b) + ' · ' + p.n + ', sondern: ' + p.n + ' gleiche Faktoren.'], [-B * p.n, 'Potenz heißt nicht mal ' + p.n + ', sondern: ' + p.n + ' gleiche Faktoren.'], [-s, neg ? (p.v === 'o' ? 'Ohne Klammer gilt die Hochzahl nur für ' + B + '. Das Minus bleibt davor stehen.' : 'In der Klammer steht ' + z(p.b) + ': ' + p.n + ' negative Faktoren ergeben ' + (p.n % 2 ? 'minus.' : 'plus.')) : 'Alle Faktoren sind positiv.'], [hoch(p.n, B), 'Grundzahl und Hochzahl sind vertauscht.']],
      weg: [neg && p.v === 'o' ? '= ' + M + '(' + Array(p.n).fill(B).join(' · ') + ')' : '= ' + Array(p.n).fill(kl(p.b)).join(' · '), '= ' + z(s)], sig: sig('tc', p), daten: p });
  }
  t3({ id: 'tc', nr: 422, titel: 'Potenzen und Quadratzahlen', op: 'berechnen', afb: 'I', k: ['K5'], make: tc,
    fehler: ['Grundzahl mal Hochzahl gerechnet', '(−2)⁴ und −2⁴ verwechselt', 'Quadratzahlen nicht auswendig gewusst'],
    gen: function (r) { for (;;) { var v = r.pick(['k', 'k', 'o', 'q', 'p']); if (v === 'q') return tc({ v: v, b: r.int(6, 20), n: 2 }); var b = v === 'p' ? r.int(2, 20) : -r.int(1, 10), n = Math.abs(b) > 10 ? 2 : Math.abs(b) === 10 ? r.int(2, 6) : Math.abs(b) > 5 ? r.int(2, 3) : Math.abs(b) > 3 ? r.int(2, 4) : r.int(3, 7); if (Math.pow(Math.abs(b), n) > 1000 && Math.abs(b) !== 10) continue; return tc({ v: v === 'p' ? 'k' : v, b: b, n: n }); } } });

  /* ===== td – Primfaktorzerlegung: p = { n } ===== */
  function prim(n) { var l = []; for (var d = 2; n > 1; d++) while (n % d === 0) { l.push(d); n /= d; } return l; }
  function pfText(l) { var o = [], i = 0; while (i < l.length) { var j = i; while (l[j] === l[i]) j++; o.push(l[i] + (j - i > 1 ? '<sup>' + (j - i) + '</sup>' : '')); i = j; } return o.join(' · '); }
  function faktoren(ast) {   // Produkt aus Zahlen/Potenzen → Liste, sonst Fehlertext
    if (ast.k === 'par') return faktoren(ast.e);
    if (ast.k === 'n') return ast.q.isInt() && ast.q.n > 0 ? [ast.q.n] : null;
    if (ast.k === 'pow' && ast.b.k === 'n' && ast.b.q.isInt() && ast.b.q.n > 0 && ast.p > 0) return Array(ast.p).fill(ast.b.q.n);
    if (ast.k === 'mul') return ast.it.reduce(function (t, x) { var f = x.div || !t ? null : faktoren(x.e); return f ? t.concat(f) : null; }, []);
    return null;
  }
  function td(p) {
    var l = prim(p.n);
    return {
      frage: 'In Primfaktoren zerlegen:', term: z(p.n), felder: [{ id: 'a', art: 'term', vor: '=', vars: [] }], tipp: 'Der Reihe nach durch 2, 3, 5, 7, … teilen, solange es geht.',
      pruefe: function (w) {
        if (!GW.norm(w.a)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' }; var r = GW.versuchParse(w.a, []); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' };
        var f = faktoren(r.ast); if (!f) return { ungueltig: true, tipp: 'Nur ein Produkt aus natürlichen Zahlen eingeben, z. B. 2² · 3.' };
        var prod = f.reduce(function (a, b) { return a * b; }, 1); if (prod !== p.n) return { ok: false, tipp: 'Das Produkt ergibt ' + z(prod) + ', nicht ' + z(p.n) + '.' };
        if (f.indexOf(1) >= 0) return { ok: false, tipp: '1 ist keine Primzahl und wird weggelassen.' }; var np = f.filter(function (x) { return prim(x).length > 1; })[0];
        return np ? { ok: false, tipp: 'Das Produkt stimmt, aber ' + np + ' ist keine Primzahl und lässt sich weiter zerlegen.' } : { ok: true };
      },
      loesung: z(p.n) + ' = ' + pfText(l), weg: ['= ' + l.slice(1).map(function (x, i) { return l.slice(0, i + 1).join(' · ') + ' · ' + l.slice(i + 1).reduce(function (a, b) { return a * b; }, 1); }).join(' = ')], muster: { a: pfText(l).replace(/<sup>(\d+)<\/sup>/g, '^$1') }, stoer: { a: String(p.n) }, sig: 'td|' + p.n, daten: p
    };
  }
  t3({ id: 'td', nr: 423, titel: 'Primfaktorzerlegung', op: 'zerlegen', afb: 'I', k: ['K5'], make: td,
    fehler: ['Zerlegung zu früh beendet', '1 als Primfaktor angegeben', 'Teilbarkeitsregeln nicht genutzt'],
    gen: function (r) { for (;;) { var n = 1, k = r.int(3, 6); while (k--) n *= r.pick([2, 2, 2, 3, 3, 5, 7, 11]); if (n < 20 || n > 700 || new Set(prim(n)).size < 2) continue; return td({ n: n }); } } });

  /* ===== tg – Teilbarkeit: p = { v: 'ziffer', s: Text mit _, t: Teiler } | { v: 'teiler', n } ===== */
  function tg(p) {
    var REG = { 2: 'Letzte Ziffer 0, 2, 4, 6 oder 8.', 3: 'Die Quersumme muss durch 3 teilbar sein.', 5: 'Letzte Ziffer 0 oder 5.', 10: 'Letzte Ziffer 0.', 9: 'Die Quersumme muss durch 9 teilbar sein.', 6: 'Durch 2 und durch 3 teilbar: gerade letzte Ziffer und Quersumme durch 3 teilbar.', 15: 'Durch 3 und durch 5 teilbar.' };
    var l = [], frage, weg;
    if (p.v === 'ziffer') { for (var i = 0; i < 10; i++) if (Number(p.s.replace('_', i)) % p.t === 0) l.push(i); var q = p.s.replace('_', '').split('').reduce(function (a, b) { return a + Number(b); }, 0);
      frage = 'Welche Ziffern passen in die Lücke, damit die Zahl durch ' + p.t + ' teilbar ist? Alle angeben:'; weg = [REG[p.t]].concat([3, 6, 9, 15].indexOf(p.t) >= 0 ? ['Quersumme ohne Lücke: ' + q] : []).concat(['Passend: ' + l.join('; ')]); }
    else { [2, 3, 5, 10].forEach(function (t) { if (p.n % t === 0) l.push(t); }); frage = 'Durch welche der Zahlen 2, 3, 5 und 10 ist diese Zahl teilbar? Alle angeben:'; weg = ['Letzte Ziffer: ' + p.n % 10, 'Quersumme: ' + String(p.n).split('').join(' + ') + ' = ' + String(p.n).split('').reduce(function (a, b) { return a + Number(b); }, 0)]; }
    var tipp = p.v === 'ziffer' ? REG[p.t] : 'Für 2, 5 und 10 entscheidet die letzte Ziffer, für 3 die Quersumme.';
    return {
      frage: frage, term: p.v === 'ziffer' ? p.s.replace('_', '<span class="nw">▢</span>') : z(p.n), felder: [{ id: 'a', art: 'menge', vor: p.v === 'ziffer' ? 'Ziffern:' : 'teilbar durch:', mehr: true, liste: '1; 4' }], tipp: tipp,
      pruefe: function (w) {
        var m = GW.leseMenge(String(w.a || '')); if (!String(w.a || '').trim()) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben: alle passenden Zahlen eintragen, mit ; getrennt.' }; if (m.fehler) return { ungueltig: true, tipp: 'Nur Zahlen eintragen, mit ; getrennt, z. B. 2; 5.' };
        var u = m.werte.map(function (x) { return x.val ? x.val() : NaN; }); if (u.some(function (x, i) { return u.indexOf(x) !== i; })) return { ungueltig: true, tipp: 'Jede Zahl nur einmal eintragen.' };
        var fa = u.filter(function (x) { return l.indexOf(x) < 0; }); if (fa.length) return { ok: false, tipp: z(fa[0]) + ' passt nicht. ' + tipp }; if (u.length === l.length) return { ok: true };
        return { ok: false, tipp: l.indexOf(0) >= 0 && u.indexOf(0) < 0 && u.length === l.length - 1 ? 'Fast. Auch die Ziffer 0 prüfen.' : 'Richtig, aber es fehlt noch ' + (l.length - u.length === 1 ? 'eine Zahl. ' : 'mehr. ') + tipp };
      },
      loesung: l.join('; '), weg: weg, muster: { a: l.join('; ') }, stoer: { a: l.length > 1 ? l.slice(1).join('; ') : l[0] === 7 ? '1' : '7' }, sig: sig('tg', p), daten: p
    };
  }
  t3({ id: 'tg', nr: 424, titel: 'Teilbarkeit durch 2, 3, 5 und 10', op: 'bestimmen', afb: 'II', k: ['K1', 'K5'], make: tg,
    fehler: ['Bei 3 auf die letzte Ziffer statt auf die Quersumme geschaut', 'Nur eine passende Ziffer angegeben', 'Ziffer 0 vergessen'],
    gen: function (r) { for (;;) { if (r.chance(0.35)) { var n = r.int(20, 999) * r.pick([1, 2, 3, 5, 10]); if (![2, 3, 5].some(function (t) { return n % t === 0; })) continue; return tg({ v: 'teiler', n: n }); } var t = r.pick([3, 3, 3, 2, 5, 6]), a = r.int(1, 9), b = r.int(0, 9), c = r.int(0, 9), l = r.pick([2, 3]), s = t === 2 || t === 5 || t === 10 || t === 6 ? '' + a + (l === 3 ? b : '') + '_' : r.pick(['' + a + b + '_', '' + a + '_' + c, '' + a + b + '_' + c, '' + a + b + c + '_']); return tg({ v: 'ziffer', s: s, t: t }); } } });

  /* ===== th – Zählprinzip ===== */
  var ZP = [
    ['Im Schrank liegen {a} T-Shirts, {b} Hosen und {c} Paar Schuhe. Wie viele verschiedene Zusammenstellungen aus je einem Teil gibt es?', 3],
    ['Ein Menü besteht aus einer von {a} Vorspeisen, einem von {b} Hauptgerichten und einem von {c} Desserts. Wie viele Menüs sind möglich?', 3],
    ['Ein Eisbecher hat eine von {a} Sorten, eine von {b} Soßen und eine von {c} Streuselarten. Wie viele verschiedene Becher gibt es?', 3],
    ['Von A nach B führen {a} Wege, von B nach C {b} Wege. Wie viele Möglichkeiten gibt es, von A über B nach C zu gehen?', 2],
    ['Ein Fahrrad gibt es in {a} Farben, {b} Größen und mit {c} Sattelarten. Wie viele verschiedene Ausführungen sind möglich?', 3]
  ];
  function th(p) {
    var f = [p.a, p.b].concat(p.v < 5 && ZP[p.v][1] === 3 ? [p.c] : []), frage, tipp = 'Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten im nächsten: multiplizieren.';
    if (p.v < 5) frage = ZP[p.v][0].replace('{a}', p.a).replace('{b}', p.b).replace('{c}', p.c);
    else if (p.v === 5) { f = [p.a, p.a - 1, p.a - 2]; frage = p.a + ' Kinder laufen um die Wette. Wie viele Möglichkeiten gibt es für die Plätze 1, 2 und 3?'; tipp = 'Für Platz 1 kommen alle in Frage, für Platz 2 ein Kind weniger, für Platz 3 noch eines weniger.'; }
    else if (p.v === 6) { f = Array(p.c).fill(p.a); frage = 'Ein Zahlenschloss hat ' + p.c + ' Ringe mit je ' + p.a + ' Ziffern. Wie viele Einstellungen gibt es?'; }
    else { f = []; for (var i = p.b; i > 0; i--) f.push(i); frage = 'Auf wie viele Arten lassen sich ' + p.b + ' verschiedene Bücher nebeneinander ins Regal stellen?'; tipp = 'Für den ersten Platz gibt es ' + p.b + ' Möglichkeiten, für den nächsten eine weniger.'; }
    var s = f.reduce(function (a, b) { return a * b; }, 1), su = f.reduce(function (a, b) { return a + b; }, 0);
    return A1({ frage: frage, satz: true, vor: '', nach: 'Möglichkeiten', soll: s, tipp: tipp, fall: [[su, 'Hier wurde addiert. Jede Wahl lässt sich mit jeder anderen kombinieren, also multiplizieren.'], [p.v === 5 ? p.a * p.a * p.a : null, 'Ein Kind kann nicht zwei Plätze belegen. Für Platz 2 bleibt ein Kind weniger übrig.'], [p.v === 7 ? hoch(p.b, p.b) : p.v === 6 ? p.a * p.c : null, p.v === 7 ? 'Jedes Buch gibt es nur einmal. Nach jedem Platz bleibt eines weniger übrig.' : 'Jeder weitere Ring vervielfacht die Möglichkeiten mit ' + p.a + '.']], weg: [f.join(' · ') + ' = ' + z(s)], sig: sig('th', p), daten: p });
  }
  t3({ id: 'th', nr: 425, titel: 'Zählprinzip', op: 'berechnen', afb: 'II', k: ['K2', 'K3'], make: th,
    fehler: ['Möglichkeiten addiert statt multipliziert', 'Nicht beachtet, dass nach jeder Wahl weniger übrig bleibt', 'Eine Stufe vergessen'],
    gen: function (r) { var v = r.int(0, 7), p = { v: v, a: r.int(3, 7), b: r.int(2, 6), c: r.int(2, 5) }; if (v === 3) p.c = 0; if (v === 5) { p.a = r.int(4, 9); p.b = p.c = 0; } if (v === 6) { p.a = r.pick([5, 6, 8, 10]); p.b = 0; p.c = r.int(2, 3); } if (v === 7) { p.a = p.c = 0; p.b = r.int(3, 6); } return th(p); } });

  /* ===== ti – Punkt vor Strich, Klammern: Formen als Baum ===== */
  function wert(t) { return typeof t === 'number' ? t : t[0] === '+' ? wert(t[1]) + wert(t[2]) : t[0] === M ? wert(t[1]) - wert(t[2]) : t[0] === '·' ? wert(t[1]) * wert(t[2]) : wert(t[1]) / wert(t[2]); }
  function txt(t, tief) {   // tief: umgebende Rechenart, für Klammern
    if (typeof t === 'number') return tief && t < 0 ? '(' + z(t) + ')' : z(t);
    var st = t[0] === '+' || t[0] === M, a = txt(t[1], t[0] === '·' || t[0] === ':' ? 'L' : 0), b = txt(t[2], st ? 'S' : 'P'); if (typeof t[2] === 'object' && !st && (t[2][0] === '·' || t[2][0] === ':')) b = '(' + b + ')';
    if (typeof t[2] === 'object' && st && (t[2][0] === '+' || t[2][0] === M) && b.charAt(0) !== '(') b = '(' + b + ')';
    var s = a + ' ' + t[0] + ' ' + b; return st && (tief === 'L' || tief === 'P') ? '(' + s + ')' : st && tief === 'S' ? '(' + s + ')' : s;
  }
  function schritt(t) {   // Klammern zuerst, dann Punkt, dann Strich: einen Schritt ausrechnen (alle innersten der höchsten Stufe)
    if (typeof t[1] === 'object' || typeof t[2] === 'object') return [t[0], typeof t[1] === 'object' ? schritt(t[1]) : t[1], typeof t[2] === 'object' ? schritt(t[2]) : t[2]]; return wert(t);
  }
  function ti(p) {
    var a = p.a, b = p.b, c = p.c, d = p.d, F = { 1: [M, a, ['·', b, [M, c, d]]], 2: ['+', a, ['·', b, c]], 3: ['·', [M, a, b], [M, c, d]], 4: [M, ['·', a, b], ['·', c, d]], 5: ['+', [':', b * c, c], ['·', a, d]], 6: [M, a, [':', ['+', b * c - d, d], c]] }[p.f];
    var s = wert(F), T = txt(F), weg = [], t = F, fall = []; while (typeof t !== 'number') { t = schritt(t); weg.push('= ' + txt(t)); }
    if (p.f === 1) fall = [[(a - b) * (c - d), 'Punkt vor Strich: Erst die Klammer, dann mal ' + b + ', zuletzt subtrahieren.'], [a - b * c - d, 'Die Klammer zuerst berechnen: Sie wird als Ganzes mit ' + b + ' multipliziert.'], [a + b * (c - d), 'Minus mal Minus ergibt Plus. Vorzeichen prüfen.']];
    if (p.f === 2) fall = [[(a + b) * c, 'Punkt vor Strich: Zuerst multiplizieren.']]; if (p.f === 3) fall = [[a - b * c - d, 'Beide Klammern zuerst berechnen, dann multiplizieren.']];
    if (p.f === 4) fall = [[(a * b - c) * d, 'Punkt vor Strich: Zuerst beide Produkte berechnen, dann subtrahieren.']]; if (p.f === 5) fall = [[(b + a) * d, 'Punkt vor Strich: Zuerst Quotient und Produkt berechnen, dann addieren.']];
    if (p.f === 6) fall = [[(a - b * c) / c, 'Erst die Klammer, dann geteilt durch ' + c + ', zuletzt subtrahieren.']]; fall.push([-s, 'Der Betrag stimmt, das Vorzeichen nicht.']);
    return A1({ frage: 'Berechnen:', term: T, soll: s, tipp: 'Reihenfolge: Klammern, dann Punkt (· und :), dann Strich (+ und −).', fall: fall, weg: weg, sig: sig('ti', p), daten: p });
  }
  t3({ id: 'ti', nr: 426, titel: 'Punkt vor Strich mit Klammern', op: 'berechnen', afb: 'II', k: ['K5'], make: ti,
    fehler: ['Von links nach rechts gerechnet', 'Klammer nicht zuerst berechnet', 'Minus vor einem negativen Produkt falsch behandelt'],
    gen: function (r) { for (;;) { var p = { f: r.int(1, 6), a: r.intNZ(-15, 30), b: r.int(2, 9), c: r.int(2, 9), d: r.int(2, 12) }; if (p.f === 2 && r.chance(0.5)) p.b = -p.b; if (p.f === 4 && Math.abs(p.a) > 12) continue; if (p.f === 3 && (p.a === p.b || p.c === p.d)) continue; if (p.f === 1 && p.c === p.d) continue; if (p.f === 5 && Math.abs(p.a) > 12) continue; if (p.f === 6 && p.b * p.c - p.d < 2) continue; return ti(p); } } });

  /* ===== tj – Distributivgesetz: p = { v: 'nahe', a, b (nahe Zehner/Hunderter) } | { v: 'aus', a, b, c, o } ===== */
  function tj(p) {
    if (p.v === 'nahe') {
      var R = Math.round(p.b / (p.b > 60 ? 100 : 10)) * (p.b > 60 ? 100 : 10), d = p.b - R, o = d < 0 ? M : '+', e = Math.abs(d), s = p.a * p.b;
      return A1({ frage: 'Geschickt im Kopf berechnen:', term: p.a + ' · ' + p.b, soll: s, tipp: p.b + ' als ' + R + ' ' + o + ' ' + e + ' schreiben und beide Teile mit ' + p.a + ' multiplizieren.', fall: [[p.a * R + d, 'Auch die ' + e + ' muss mit ' + p.a + ' multipliziert werden.'], [p.a * R - p.a * d, 'Hier wurde in die falsche Richtung ausgeglichen: ' + p.b + ' = ' + R + ' ' + o + ' ' + e + '.'], [p.a * R, 'Das ist erst ' + p.a + ' · ' + R + '. Die ' + e + ' fehlt noch.']], weg: ['= ' + p.a + ' · (' + R + ' ' + o + ' ' + e + ')', '= ' + z(p.a * R) + ' ' + o + ' ' + p.a * e, '= ' + z(s)], sig: sig('tj', p), daten: p });
    }
    var k = p.o === '+' ? p.b + p.c : p.b - p.c, s2 = p.a * k;
    return A1({ frage: 'Geschickt berechnen (gemeinsamen Faktor ausklammern):', term: p.a + ' · ' + p.b + ' ' + p.o + ' ' + p.a + ' · ' + p.c, soll: s2, tipp: 'Beide Produkte enthalten den Faktor ' + p.a + '. Was bleibt in der Klammer?', fall: [[2 * p.a * k, 'Der gemeinsame Faktor ' + p.a + ' steht nur einmal vor der Klammer.'], [p.a * (p.o === '+' ? p.b - p.c : p.b + p.c), 'Das Rechenzeichen in der Klammer ist ' + p.o + '.'], [k, 'Das ist der Wert der Klammer. Noch mit ' + p.a + ' multiplizieren.']], weg: ['= ' + p.a + ' · (' + p.b + ' ' + p.o + ' ' + p.c + ')', '= ' + p.a + ' · ' + k, '= ' + z(s2)], sig: sig('tj', p), daten: p });
  }
  t3({ id: 'tj', nr: 427, titel: 'Geschickt rechnen mit dem Distributivgesetz', op: 'geschickt berechnen', afb: 'II', k: ['K1', 'K5'], make: tj,
    fehler: ['Nur einen Teil der Zerlegung multipliziert', 'In die falsche Richtung ausgeglichen', 'Gemeinsamen Faktor nicht erkannt'],
    gen: function (r) { if (r.chance(0.5)) return tj({ v: 'nahe', a: r.int(4, 25), b: r.pick([19, 21, 29, 31, 39, 49, 51, 97, 98, 99, 101, 102, 103, 198, 199, 201, 299]) }); for (;;) { var o = r.pick(['+', M]), k = 10 * r.pick([2, 3, 5, 10, 10]), c = r.int(3, 60), b = o === '+' ? k - c : k + c; if (b < 3 || b % 10 === 0 || b === c) continue; return tj({ v: 'aus', a: r.int(6, 39), b: b, c: c, o: o }); } } });

  function tk(p) { return glA('tk', p, 'Die Umkehraufgabe bilden. Zur Probe einsetzen und auch das Vorzeichen prüfen.', p.v === 'adurch' ? 'Hier wurde multipliziert. Bei ' + z(p.a) + ' : <i>x</i> ist <i>x</i> der Teiler: noch einmal dividieren.' : 'Hier wurde multipliziert. Die Umkehrung von mal ist geteilt.'); }
  t3({ id: 'tk', nr: 428, titel: 'Gleichungen mit mal und geteilt', op: 'lösen', afb: 'I', k: ['K2', 'K5'], make: tk,
    fehler: ['Bei a : x = b multipliziert statt dividiert', 'Vorzeichen nicht beachtet', 'Probe nicht gemacht'],
    gen: function (r) { for (;;) { var v = r.pick(['amalx', 'xdurch', 'adurch', 'adurch']), x = r.intNZ(-12, 12), a = r.intNZ(-12, 12); if (Math.abs(x) < 2 || Math.abs(a) < 2 || (a > 0 && x > 0)) continue; if (v === 'adurch') { if (Math.abs(a) === Math.abs(x)) continue; a = a * x; } return tk({ v: v, a: a, x: x }); } } });

  /* ===== tl – rückwärts rechnen: p = { x, s: [[op, Zahl], …] } ===== */
  function wo(s, i) { var e = i ? ' das Ergebnis' : ''; return s[0] === '+' ? 'addiert ' + (i ? 'dann ' : '') + s[1] : s[0] === M ? 'subtrahiert ' + (i ? 'dann ' : '') + s[1] : s[0] === '·' ? 'multipliziert' + e + ' mit ' + s[1] : 'dividiert' + e + ' durch ' + s[1]; }
  var UM = { '+': M, '−': '+', '·': ':', ':': '·' };
  function an(v, s) { return s[0] === '+' ? v + s[1] : s[0] === M ? v - s[1] : s[0] === '·' ? v * s[1] : v / s[1]; }
  function tl(p) {
    var e = p.s.reduce(an, p.x), v = e, weg = [], fal = p.s.reduce(function (a, s) { return an(a, [UM[s[0]], s[1]]); }, e);
    p.s.slice().reverse().forEach(function (s) { var u = an(v, [UM[s[0]], s[1]]); weg.push(z(v) + ' ' + UM[s[0]] + ' ' + s[1] + ' = ' + z(u)); v = u; });
    return A1({ frage: 'Lena denkt sich eine Zahl. Sie ' + p.s.map(function (s, i) { return (i ? (i === p.s.length - 1 ? ' und ' : ', ') : '') + wo(s, i); }).join('') + '. Am Ende hat sie ' + z(e) + '. Welche Zahl hat sie sich gedacht?', satz: true, vor: '', soll: p.x, tipp: 'Beim Ergebnis anfangen und jeden Schritt rückgängig machen, den letzten zuerst.', fall: [[p.s.reduce(an, e), 'Hier wurde vorwärts gerechnet. Vom Ergebnis aus alles umkehren.'], [fal, 'Beim Rückwärtsrechnen zuerst den letzten Schritt umkehren.']], weg: weg, sig: sig('tl', p), daten: p });
  }
  t3({ id: 'tl', nr: 429, titel: 'Rückwärts rechnen', op: 'bestimmen', afb: 'II', k: ['K2', 'K3'], make: tl,
    fehler: ['Schritte in der falschen Reihenfolge umgekehrt', 'Vorwärts statt rückwärts gerechnet', 'Umkehrung von mal und geteilt verwechselt'],
    gen: function (r) { for (;;) { var x = r.int(-6, 20), s = [[r.pick(['·', '+', M]), r.int(2, 9)], [r.pick(['·', '+', M, ':']), r.int(2, 9)]]; if (r.chance(0.4)) s.push([r.pick(['·', '+', M, ':']), r.int(2, 9)]); var v = x, ok = x !== 0; s.forEach(function (q, i) { v = an(v, q); if (v !== Math.floor(v) || Math.abs(v) > 200) ok = false; if (i && ('+−'.indexOf(q[0]) >= 0) === ('+−'.indexOf(s[i - 1][0]) >= 0)) ok = false; }); var f = s.reduce(function (a, q) { return an(a, [UM[q[0]], q[1]]); }, v); if (!ok || f === x) continue; return tl({ x: x, s: s }); } } });

  /* ===== tm – Fehler finden: Term a − b · (c − d) mit c < d ===== */
  function tm(p) {
    var a = p.a, b = p.b, c = p.c, d = p.d, k = c - d, pr = b * k, ri = ['= ' + z(a) + ' ' + M + ' ' + b + ' · ' + kl(k), '= ' + z(a) + ' ' + M + ' ' + kl(pr), '= ' + z(a) + ' + ' + -pr, '= ' + z(a - pr)], st = ri.slice(), nr;
    if (p.err === 'klammer') { nr = 1; st[0] = '= ' + z(a) + ' ' + M + ' ' + b + ' · ' + -k; st[1] = '= ' + z(a) + ' ' + M + ' ' + -pr; st[2] = '= ' + z(a + pr); st.length = 3; }
    if (p.err === 'strich') { nr = 2; st[1] = '= ' + z(a - b) + ' · ' + kl(k); st[2] = '= ' + z((a - b) * k); st.length = 3; }
    if (p.err === 'malvz') { nr = 2; st[1] = '= ' + z(a) + ' ' + M + ' ' + -pr; st[2] = '= ' + z(a + pr); st.length = 3; }
    if (p.err === 'minus') { nr = 3; st[2] = '= ' + z(a) + ' ' + M + ' ' + -pr; st[3] = '= ' + z(a + pr); }
    return GW.fehlerAufgabe({ term: z(a) + ' ' + M + ' ' + b + ' · (' + c + ' ' + M + ' ' + d + ')', schritte: st, k: nr, art: p.err, arten: [{ w: 'klammer', h: 'Vorzeichen des Klammerwerts falsch' }, { w: 'strich', h: 'Strich vor Punkt gerechnet' }, { w: 'malvz', h: 'Vorzeichen beim Multiplizieren falsch' }, { w: 'minus', h: 'Minus vor einer negativen Zahl falsch aufgelöst' }], richtig: ri, sig: sig('tm', p), daten: p });
  }
  t3({ id: 'tm', nr: 430, titel: 'Fehler finden: mal und geteilt', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: tm,
    fehler: ['Strich vor Punkt gerechnet', 'Vorzeichen beim Multiplizieren falsch', 'Minus vor einer negativen Zahl falsch aufgelöst'],
    gen: function (r) { for (;;) { var p = { a: r.int(4, 40), b: r.int(2, 9), c: r.int(1, 9), d: r.int(3, 15), err: r.pick(['klammer', 'strich', 'malvz', 'minus']) }; if (p.d - p.c < 2 || p.a === p.b || p.a - p.b === 1) continue; return tm(p); } } });

  /* ===== tn – Klammern setzen: p = { t: Term ohne Klammern (Liste), w: Zielwert, l: Musterlösung } ===== */
  function astWert(e) { var P = GW.polyOder(e); if (!P) return null; var q = P['']; return Object.keys(P).some(function (k) { return k !== ''; }) ? null : q ? q.val() : 0; }
  function tn(p) {
    var T = p.t.join(' '), kern = function (s) { return GW.norm(s).replace(/[()\s]/g, ''); };
    return {
      frage: 'Klammern so setzen, dass der Term den Wert ' + z(p.w) + ' hat. Den ganzen Term mit Klammern eingeben:', term: T, felder: [{ id: 'a', art: 'term', vor: '', vars: [], nach: '= ' + z(p.w) }], tipp: 'Verschiedene Stellen ausprobieren. Klammern wirken nur, wenn sie die Reihenfolge ändern.',
      pruefe: function (w) {
        if (!GW.norm(w.a)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' }; if (kern(w.a) !== kern(T)) return { ungueltig: true, tipp: 'Zahlen und Rechenzeichen müssen gleich bleiben: ' + T + '. Nur Klammern ergänzen.' };
        var r = GW.versuchParse(w.a, []); if (r.fehler) return { ungueltig: true, tipp: r.fehler + '.' }; var v = astWert(r.ast); if (v === p.w) return { ok: true };
        return { ok: false, tipp: 'Dieser Term hat den Wert ' + z(v) + '. ' + (/\(/.test(w.a) ? 'Die Klammern an eine andere Stelle setzen.' : 'Ohne Klammern gilt Punkt vor Strich.') };
      },
      loesung: p.l + ' = ' + z(p.w), weg: ['zuerst die Klammer, dann Punkt vor Strich'], muster: { a: p.l }, stoer: { a: T }, sig: sig('tn', p), daten: p
    };
  }
  t3({ id: 'tn', nr: 431, titel: 'Umkehraufgabe: Klammern setzen', op: 'ergänzen', afb: 'III', k: ['K2', 'K5'], make: tn,
    fehler: ['Klammern gesetzt, die nichts ändern', 'Punkt vor Strich beim Überprüfen vergessen', 'Nur eine Stelle ausprobiert'],
    gen: function (r) {
      for (;;) {
        var a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), d = r.int(2, 9), o = r.pick([['+', '·', M], [M, '·', '+'], ['·', '+', '·'], ['·', M, '+'], [M, '+', '·'], [M, M, '·']]), t = [a, o[0], b, o[1], c, o[2], d];
        var L = [['(', 0, 2], ['(', 2, 4], ['(', 4, 6], ['(', 0, 4], ['(', 2, 6]].map(function (k) { return t.map(function (x, i) { return (i === k[1] ? '(' : '') + x + (i === k[2] ? ')' : ''); }).join(' '); }), roh = astWert(GW.parse(t.join(' '), []));
        var l = r.pick(L), w = astWert(GW.parse(l, [])); if (w === roh || Math.abs(w) > 150) continue; return tn({ t: t, w: w, l: l });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
