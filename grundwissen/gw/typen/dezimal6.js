/* Grundwissen-Trainer – Jgst. 6 LB 1.2: Dezimalbrüche (Paket 34, 12/2026)
   bp vergleichen, bq runden, br Bruch → Dezimalbruch, bs Dezimalbruch → Bruch, bt endlich oder periodisch, bv ordnen, bw Fehler finden, bx Umkehraufgabe.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, z = GW.zahl, A1 = GW.zahlA, wahlA = GW.wahlA, B = GW.frac;
  function sig(id, p) { return id + '|' + JSON.stringify(p); }
  function typ(d) { d.jg = 6; d.lb = '1.2'; d.thema = 'Dezimalbrüche'; GW.typ(d); }
  /* p-Werte als [Zähler, Stellen]: [35, 2] = 0,35; mit = fester Stellenzahl anzeigen */
  function dz(n, s) { var t = String(Math.abs(n)); while (t.length <= s) t = '0' + t; return (n < 0 ? '−' : '') + (s ? t.slice(0, -s) + ',' + t.slice(-s) : t); }
  function per(k, g) { return (g || 0) + ',<span class="ov">' + k + '</span>'; }   // rein periodisch, Periodenlänge 1
  function prim(n) { var l = []; for (var d = 2; n > 1; d++) while (n % d === 0) { l.push(d); n /= d; } return l; }
  var STN = ['Einer', 'Zehntel', 'Hundertstel', 'Tausendstel'];

  /* ===== bp – vergleichen: p = { v: 'max' | 'min', l: [[n, s], …] } ===== */
  function bp(p) {
    var w = p.l.map(function (x) { return x[0] / Math.pow(10, x[1]); }), m = p.v === 'max' ? Math.max.apply(0, w) : Math.min.apply(0, w), i = w.indexOf(m), S = Math.max.apply(0, p.l.map(function (x) { return x[1]; }));
    return wahlA({ frage: 'Welche Zahl ist die ' + (p.v === 'max' ? 'größte?' : 'kleinste?'), satz: true, opt: p.l.map(function (x, j) { return [String(j), dz(x[0], x[1])]; }), soll: String(i), tipp: 'Stelle für Stelle vergleichen: erst Einer, dann Zehntel, dann Hundertstel. Die Anzahl der Stellen sagt nichts über die Größe.',
      weg: ['Mit gleich vielen Stellen schreiben: ' + p.l.map(function (x) { return dz(x[0] * Math.pow(10, S - x[1]), S); }).join('; '), 'Dann vergleichen: ' + dz(p.l[i][0], p.l[i][1])], sig: sig('bp', p), daten: p });
  }
  typ({ id: 'bp', nr: 449, titel: 'Dezimalbrüche vergleichen', op: 'vergleichen', afb: 'I', k: ['K5'], make: bp,
    fehler: ['Mehr Stellen für die größere Zahl gehalten (0,12 > 0,8)', 'Nullen nach dem Komma übersehen (0,05 und 0,5)', 'Nachkommateil wie eine natürliche Zahl gelesen'],
    gen: function (r) { for (;;) { var e = r.int(0, 3), a = r.int(1, 8), l = r.shuffle([[a, 1], [a * 10 + r.int(1, 9), 2], [a * 100 + r.int(1, 99), 3], [a, 2], [(a + 1) * 10 + r.int(1, 9), 2], [a + 1, 1], [r.int(1, 9) * 10 + r.int(1, 9), 3]]).slice(0, 4).map(function (x) { return [x[0] + e * Math.pow(10, x[1]), x[1]]; }); if (new Set(l.map(function (x) { return x[0] / Math.pow(10, x[1]); })).size < 4 || l.some(function (x) { return x[0] % 10 === 0; })) continue; return bp({ v: r.pick(['max', 'min']), l: l }); } } });

  /* ===== bq – runden: p = { n, s (Stellen gegeben), t (Stellen Ziel) } ===== */
  function bq(p) {
    var f = Math.pow(10, p.s - p.t), zi = Math.floor(p.n / (f / 10)) % 10, ab = Math.floor(p.n / f), k = zi < 5 ? ab : ab + 1, S = Q(k, Math.pow(10, p.t)), ti = 'Die Ziffer rechts neben der ' + STN[p.t] + 'stelle entscheidet: 0 bis 4 abrunden, 5 bis 9 aufrunden.';
    return { frage: 'Auf ' + STN[p.t] + ' runden:', term: dz(p.n, p.s), felder: [{ id: 'a', art: 'zahl', vor: '≈' }], tipp: ti,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, S); if (r.ungueltig) return r; var st = (/,(\d+)\s*$/.exec(String(w.a).replace('.', ',')) || ['', ''])[1].length, u = r.z.q.val(), v = S.val(), e = Math.pow(10, -p.t);
        if (r.ok) return st === p.t ? { ok: true } : { ungueltig: true, tipp: 'Der Wert stimmt. Auf ' + STN[p.t] + ' gerundet heißt: ' + (p.t === 1 ? 'genau eine Stelle' : 'genau ' + p.t + ' Stellen') + ' nach dem Komma angeben, auch wenn dort eine 0 steht.' };
        if (Math.abs(u - (zi < 5 ? v + e : v - e)) < 1e-9) return { ok: false, tipp: 'Falsch herum gerundet: Rechts neben der ' + STN[p.t] + 'stelle steht eine ' + zi + '.' };
        return { ok: false, tipp: st !== p.t && st > 0 ? STN[p.t] + ' ist die ' + p.t + '. Stelle nach dem Komma.' : ti };
      }, loesung: '≈ ' + dz(k, p.t), weg: ['Rechts neben der ' + STN[p.t] + 'stelle steht eine ' + zi + ': ' + (zi < 5 ? 'abrunden' : 'aufrunden')], muster: { a: dz(k, p.t) }, sig: sig('bq', p), daten: p };
  }
  typ({ id: 'bq', nr: 450, titel: 'Dezimalbrüche runden', op: 'runden', afb: 'I', k: ['K5'], make: bq,
    fehler: ['Zehntel und Hundertstel verwechselt', 'Endnullen weggelassen (3,00 zeigt die Genauigkeit)', 'Beim Aufrunden den Übertrag vergessen'],
    gen: function (r) { for (;;) { var t = r.int(1, 3), s = t + r.int(1, 2), n = r.int(1, 12) * Math.pow(10, s) + r.int(1, Math.pow(10, s) - 1); if (r.chance(0.3)) n = (r.int(1, 12) * Math.pow(10, t) + Math.pow(10, t) - 1) * Math.pow(10, s - t) + r.int(5 * Math.pow(10, s - t - 1), Math.pow(10, s - t) - 1); if (n % 10 === 0) continue; return bq({ n: n, s: s, t: t }); } } });

  /* ===== br – Bruch → Dezimalbruch: p = { z, n } ===== */
  function erw(n) { for (var P = 10; P <= 1000; P *= 10) if (P % n === 0) return P; return 0; }
  function br(p) {
    var P = erw(p.n), k = P / p.n, S = Q(p.z, p.n), v = S.val(), a = A1({ frage: 'Als Dezimalbruch schreiben:', term: B(p.z, p.n), soll: S, tipp: 'Auf den Nenner 10, 100 oder 1000 erweitern. Oder den Zähler durch den Nenner teilen.',
      fall: [[Number(p.z + '.' + p.n), 'Zähler und Nenner werden nicht einfach mit Komma verbunden. Der Bruchstrich bedeutet: geteilt.'], [p.n / p.z, 'Umgekehrt geteilt: Zähler durch Nenner.'], [Number('0.' + p.n), 'Der Nenner steht nicht hinter dem Komma. Auf ' + P + ' erweitern.'], [v * 10, 'Das Komma ist um eine Stelle verrutscht.'], [v / 10, 'Das Komma ist um eine Stelle verrutscht.'], [p.z / P, 'Beim Erweitern auf den Nenner ' + P + ' auch den Zähler mit ' + k + ' multiplizieren.']],
      weg: ['Mit ' + k + ' erweitern: ' + B(p.z * k, P) + ' = ' + z(S)], sig: sig('br', p), daten: p }), alt = a.pruefe;
    a.pruefe = function (w) { return /\//.test(String(w.a)) ? { ungueltig: true, tipp: 'Gesucht ist die Schreibweise mit Komma, nicht als Bruch.' } : alt(w); }; return a;
  }
  typ({ id: 'br', nr: 451, titel: 'Brüche als Dezimalbrüche schreiben', op: 'umwandeln', afb: 'I', k: ['K5'], make: br,
    fehler: ['Zähler und Nenner mit Komma verbunden (3/8 = 3,8)', 'Nur den Nenner erweitert', 'Häufige Brüche nicht auswendig gewusst'],
    gen: function (r) { for (;;) { var n = r.pick([2, 4, 4, 5, 8, 8, 20, 25, 40, 50, 125, 200, 500]), a = r.int(1, Math.min(n * 2, 60)); if (GW.ggt(a, n) !== 1) continue; return br({ z: a, n: n }); } } });

  /* ===== bs – Dezimalbruch → Bruch: p = { n, s } | { k: Periode, g: Ganze } ===== */
  function bs(p) {
    var S = p.k ? Q(9 * p.g + p.k, 9) : Q(p.n, Math.pow(10, p.s)), P = Math.pow(10, p.s || 1), v = S.val(), ti = p.k ? 'Periode mit einer Ziffer: ' + per(1) + ' = ' + B(1, 9) + '.' : 'Die letzte Stelle gibt den Nenner an (10, 100, 1000). Dann kürzen.';
    return { frage: 'Als vollständig gekürzten Bruch schreiben:', term: p.k ? per(p.k, p.g) : dz(p.n, p.s), felder: [{ id: 'a', art: 'bruch', vor: '=' }], tipp: ti,
      pruefe: function (w) { var r = GW.pruefZahl(w.a, S, { bruch: true }); if (r.ungueltig || r.ok || r.form) return r; var u = r.z.q.val();
        if (p.k && Math.abs(u - (p.g + p.k / 10)) < 1e-9) return { ok: false, tipp: 'Das wäre ' + z(u) + ' ohne Periode. Bei der Periode ist der Nenner 9, nicht 10.' }; if (!p.k && (Math.abs(u - v * 10) < 1e-9 || Math.abs(u - v / 10) < 1e-9)) return { ok: false, tipp: 'Falscher Nenner: ' + p.s + (p.s === 1 ? ' Stelle' : ' Stellen') + ' nach dem Komma bedeuten Nenner ' + P + '.' }; return { ok: false, tipp: ti }; },
      loesung: '= ' + GW.q(S), weg: p.k ? [per(p.k, p.g) + ' = ' + (p.g ? p.g + ' + ' : '') + p.k + ' · ' + B(1, 9)].concat(p.g ? ['= ' + B(9 * p.g + p.k, 9)] : p.k % 3 === 0 ? ['= ' + B(p.k, 9)] : []) : ['= ' + B(p.n, P)].concat(GW.ggt(p.n, P) > 1 ? ['mit ' + GW.ggt(p.n, P) + ' kürzen'] : []), muster: { a: S.toString() }, sig: sig('bs', p), daten: p };
  }
  typ({ id: 'bs', nr: 452, titel: 'Dezimalbrüche als Brüche schreiben', op: 'umwandeln', afb: 'I', k: ['K5'], make: bs,
    fehler: ['Falschen Nenner gewählt (0,45 = 45/10)', 'Nicht vollständig gekürzt', 'Periode nicht beachtet (0,666… = 6/10)'],
    gen: function (r) { for (;;) { if (r.chance(0.25)) return bs({ k: r.int(1, 8), g: r.pick([0, 0, 0, 1, 2]) }); var s = r.pick([1, 2, 2, 2, 3]), n = s === 3 ? r.pick([125, 375, 625, 875, 225, 175, 45, 75, 8, 24, 36, 104, 250 + 5 * r.int(1, 40)]) : r.int(1, s === 1 ? 39 : 180); if (n % 10 === 0) continue; return bs({ n: n, s: s }); } } });

  /* ===== bt – endlich oder periodisch: p = { l: [[z, n], …] } ===== */
  function endl(q) { return prim(q[1] / GW.ggt(q[0], q[1])).every(function (x) { return x === 2 || x === 5; }); }
  function bt(p) {
    var soll = {}, fe = p.l.map(function (q, i) { soll['e' + i] = endl(q) ? 'e' : 'p'; return GW.wahl('e' + i, B(q[0], q[1]), [{ w: 'e', h: 'endlich' }, { w: 'p', h: 'periodisch' }], { klein: true, beamer: false }); });
    function gr(q) { var g = GW.ggt(q[0], q[1]), n = q[1] / g; return B(q[0], q[1]) + (g > 1 ? ' = ' + B(q[0] / g, n) : '') + ': Primfaktoren im Nenner ' + prim(n).join(' · ') + ', ' + (endl(q) ? 'endlich' : 'periodisch'); }
    return { frage: 'Ohne Rechnen entscheiden: Ist der Dezimalbruch endlich oder periodisch?', term: p.l.map(function (q) { return B(q[0], q[1]); }).join(' &nbsp; '), felder: fe, tipp: 'Zuerst vollständig kürzen. Endlich ist der Dezimalbruch nur, wenn im Nenner als Primfaktoren höchstens 2 und 5 vorkommen.',
      pruefe: function (w) { return GW.pruefWahl(w, fe, soll, function (f) { var q = p.l[+f[0].slice(1)], g = GW.ggt(q[0], q[1]); return B(q[0], q[1]) + ' noch einmal prüfen: ' + (g > 1 ? 'Zuerst kürzen.' : 'Primfaktoren des Nenners: ' + prim(q[1]).join(' · ') + '.'); }); },
      loesung: p.l.map(function (q) { return B(q[0], q[1]) + ' ' + (endl(q) ? 'endlich' : 'periodisch'); }).join(', '), weg: p.l.map(gr), muster: soll, sig: sig('bt', p), daten: p };
  }
  typ({ id: 'bt', nr: 453, titel: 'Endlich oder periodisch?', op: 'entscheiden', afb: 'II', k: ['K1', 'K5'], make: bt,
    fehler: ['Vor dem Entscheiden nicht gekürzt', 'Primfaktor 3 oder 7 im Nenner übersehen', 'Großen Nenner automatisch für periodisch gehalten'],
    gen: function (r) { for (;;) { var N = [6, 7, 9, 11, 12, 14, 15, 18, 20, 24, 25, 30, 35, 40, 45, 60, 75, 80], l = r.shuffle(N).slice(0, 3).map(function (n) { return [r.int(1, n - 1), n]; }), e = l.filter(endl).length; if (e === 0 || e === 3 || !l.some(function (q) { return GW.ggt(q[0], q[1]) > 1 && prim(q[1]).some(function (x) { return x !== 2 && x !== 5; }); })) continue; return bt({ l: l }); } } });

  /* ===== bv – ordnen: p = { l: [['d', n, s] | ['b', z, n] | ['p', k]], m } (aufsteigend) ===== */
  function wert(x) { return x[0] === 'd' ? x[1] / Math.pow(10, x[2]) : x[0] === 'b' ? x[1] / x[2] : x[1] / 9; }
  function txt(x) { return x[0] === 'd' ? dz(x[1], x[2]) : x[0] === 'b' ? B(x[1], x[2]) : per(x[1]); }
  function dez(x) { if (x[0] === 'd') return dz(x[1], x[2]); if (x[0] === 'p') return '0,' + x[1] + x[1] + x[1] + '…'; var v = x[1] / x[2]; return erw(x[2]) ? z(Q(x[1], x[2])) : dz(Math.floor(v * 1000 + 1e-9), 3) + '…'; }
  function bv(p) {
    return GW.ordnenAufgabe(GW.rng(p.m), { frage: 'Der Größe nach ordnen, die kleinste Zahl zuerst:', was: 'Platz', karten: p.l.map(txt), tipp: 'Alle Zahlen als Dezimalbrüche schreiben, dann Stelle für Stelle vergleichen.', weg: [p.l.map(function (x) { return x[0] === 'd' ? txt(x) : txt(x) + ' = ' + dez(x); }).join(' &lt; ')], sig: sig('bv', p), daten: p });
  }
  typ({ id: 'bv', nr: 454, titel: 'Brüche und Dezimalbrüche ordnen', op: 'ordnen', afb: 'II', k: ['K2', 'K5'], make: bv,
    fehler: ['Brüche nicht in Dezimalbrüche umgewandelt', 'Periodische Zahl mit der gerundeten Zahl gleichgesetzt', 'Nach der Anzahl der Stellen geordnet'],
    gen: function (r) { for (;;) { var b = r.pick([[1, 3], [2, 3], [1, 4], [3, 4], [3, 8], [5, 8], [2, 5], [3, 5], [1, 6], [5, 6], [7, 20], [1, 8], [7, 8], [4, 9]]), v = b[0] / b[1], h = Math.round(v * 100), l = [['b', b[0], b[1]], ['d', Math.floor(v * 10), 1], ['d', h + r.pick([-2, -1, 1, 2, 3]), 2], r.chance(0.5) ? ['p', r.int(Math.max(1, Math.floor(v * 9) - 1), Math.min(8, Math.floor(v * 9) + 1))] : ['d', Math.round(v * 1000) + r.pick([-4, -3, 3, 4]), 3]];
      if (l.some(function (x) { return x[0] === 'd' && (x[1] < 1 || x[1] % 10 === 0); })) continue; l.sort(function (a, c) { return wert(a) - wert(c); }); if (l.some(function (x, i) { return i && wert(x) - wert(l[i - 1]) < 0.002; })) continue; return bv({ l: l, m: r.int(1, 9999) }); } } });

  /* ===== bw – Fehler finden: Bruch umwandeln, runden, vergleichen; p = { z, n, d: [n, s], err } ===== */
  function bw(p) {
    var P = 100, k = P / p.n, H = p.z * k, ri, st, nr;
    function zeilen(H2, dezi, rd, gr) { return [B(p.z, p.n) + ' = ' + B(H2, P), B(H2, P) + ' = ' + dezi, dezi + ' ≈ ' + rd + ' (Zehntel)', dezi + ' ' + gr + ' ' + dz(p.d[0], p.d[1])]; }
    function zt(v) { return dz(Math.floor(v * 10 + 0.5 + 1e-9), 1); } function vg(v) { return v > p.d[0] / Math.pow(10, p.d[1]) ? '&gt;' : '&lt;'; }
    ri = zeilen(H, dz(H, 2), zt(H / 100), vg(H / 100)); st = ri.slice();
    if (p.err === 'erw') { nr = 1; st = zeilen(p.z, dz(p.z, 2), zt(p.z / 100), vg(p.z / 100)); }
    if (p.err === 'komma') { nr = 2; st = zeilen(H, dz(H, 3), zt(H / 1000), vg(H / 1000)); }
    if (p.err === 'rund') { nr = 3; var o = Math.floor(H / 10), q = Math.floor(H / 10 + 0.5); st[2] = dz(H, 2) + ' ≈ ' + dz(o === q ? o + 1 : o, 1) + ' (Zehntel)'; }
    if (p.err === 'vergl') { nr = 4; st[3] = dz(H, 2) + ' ' + (vg(H / 100) === '&gt;' ? '&lt;' : '&gt;') + ' ' + dz(p.d[0], p.d[1]); }
    return GW.fehlerAufgabe({ term: B(p.z, p.n) + ' umwandeln, runden und mit ' + dz(p.d[0], p.d[1]) + ' vergleichen', schritte: st, k: nr, art: p.err, arten: [{ w: 'erw', h: 'nur den Nenner erweitert' }, { w: 'komma', h: 'Komma falsch gesetzt' }, { w: 'rund', h: 'falsch gerundet' }, { w: 'vergl', h: 'nach der Anzahl der Stellen verglichen' }], richtig: ri, sig: sig('bw', p), daten: p });
  }
  typ({ id: 'bw', nr: 455, titel: 'Fehler finden: Dezimalbrüche', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], make: bw,
    fehler: ['Mehr Stellen für die größere Zahl gehalten', 'Beim Erweitern den Zähler vergessen', 'Zehntel und Hundertstel verwechselt'],
    gen: function (r) { for (;;) { var n = r.pick([4, 20, 25, 50]), a = r.int(1, n - 1), H = a * 100 / n, e = r.pick(['erw', 'komma', 'rund', 'vergl']), kurz = r.chance(0.5), d = kurz ? [r.int(1, 9), 1] : [r.int(101, 899), 3], v = d[0] / Math.pow(10, d[1]);
      if (GW.ggt(a, n) !== 1 || H % 10 === 0 || H < 11 || d[0] % 10 === 0 || Math.abs(v - H / 100) < 0.004) continue; if (e === 'vergl' && (kurz ? v < H / 100 : v > H / 100)) continue; return bw({ z: a, n: n, d: d, err: e }); } } });

  /* ===== bx – Umkehraufgabe: p = { v: 'zw' (zwischen zwei Dezimalbrüchen) | 'br' (zwischen zwei Brüchen) | 'rd' (Rundung), a, b } ===== */
  function bx(p) {
    var lo, hi, frage, m, ti, off = false;
    if (p.v === 'zw') { lo = Q(p.a, Math.pow(10, p.s)); hi = Q(p.a + 1, Math.pow(10, p.s)); frage = 'Eine Zahl angeben, die zwischen ' + dz(p.a, p.s) + ' und ' + dz(p.a + 1, p.s) + ' liegt:'; m = dz(p.a * 10 + 5, p.s + 1); ti = 'Beide Zahlen mit einer Stelle mehr schreiben: ' + dz(p.a * 10, p.s + 1) + ' und ' + dz(p.a * 10 + 10, p.s + 1) + '.'; }
    else if (p.v === 'br') { lo = Q(1, p.a + 1); hi = Q(1, p.a); frage = 'Eine Zahl angeben, die zwischen ' + B(1, p.a + 1) + ' und ' + B(1, p.a) + ' liegt:'; m = '2/' + (2 * p.a + 1); ti = 'Beide Brüche mit 2 erweitern, dann einen Nenner dazwischen wählen. Oder als Dezimalbrüche schreiben.'; }
    else { lo = p.o ? Q(p.a, 10) : Q(2 * p.a - 1, 20); hi = p.o ? Q(2 * p.a + 1, 20) : Q(p.a, 10); frage = 'Eine Zahl angeben, die auf Zehntel gerundet ' + dz(p.a, 1) + ' ergibt, aber ' + (p.o ? 'größer' : 'kleiner') + ' als ' + dz(p.a, 1) + ' ist:'; m = p.o ? dz(p.a * 10 + 3, 2) : dz(p.a * 10 - 3, 2); off = !p.o; ti = 'Alle Zahlen von ' + dz(p.a * 10 - 5, 2) + ' bis unter ' + dz(p.a * 10 + 5, 2) + ' werden auf ' + dz(p.a, 1) + ' gerundet.'; }
    return { frage: frage, term: '', satz: true, felder: [{ id: 'a', art: 'bruch', vor: '' }], tipp: ti,
      pruefe: function (w) { var r = GW.pruefZahl(w.a, lo); if (r.ungueltig) return r; var q = r.z.q, u = q.cmp(lo), o = q.cmp(hi); if ((u > 0 || off && u === 0) && o < 0) return { ok: true }; return { ok: false, tipp: (u === 0 || o === 0 ? 'Das ist genau die Grenze. ' : u < 0 ? 'Diese Zahl ist zu klein. ' : 'Diese Zahl ist zu groß. ') + ti }; },
      loesung: 'zum Beispiel ' + (p.v === 'br' ? B(2, 2 * p.a + 1) : m), weg: [ti], muster: { a: m }, stoer: { a: p.v === 'rd' ? dz(p.a, 1) : lo.toString() }, sig: sig('bx', p), daten: p };
  }
  typ({ id: 'bx', nr: 456, titel: 'Umkehraufgabe: Zahl dazwischen', op: 'angeben', afb: 'III', k: ['K2', 'K5'], make: bx,
    fehler: ['Geglaubt, dass zwischen 0,3 und 0,31 keine Zahl liegt', 'Grenze selbst angegeben', 'Rundungsregel nicht rückwärts gedacht'],
    gen: function (r) { var v = r.pick(['zw', 'zw', 'br', 'rd']); if (v === 'zw') return bx({ v: v, a: r.int(1, 98), s: r.int(1, 2) }); if (v === 'br') return bx({ v: v, a: r.int(2, 9) }); return bx({ v: v, a: r.int(2, 98), o: r.chance(0.5) ? 1 : 0 }); } });
})(typeof window !== 'undefined' ? window : globalThis);
