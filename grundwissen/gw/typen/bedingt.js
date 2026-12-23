/* Grundwissen-Trainer – Jgst. 11 LB 3 Bedingte Wahrscheinlichkeit und stochastische Unabhängigkeit (Paket 28, 12/2026)
   ua Vierfeldertafel → bedingte Wahrscheinlichkeit, ub Baumdiagramm, uc Text ↔ P_A(B)/P_B(A)/P(A ∩ B), ud Baum umkehren, ug Test mit absoluten
   Häufigkeiten, uh Unabhängigkeit prüfen, ui Tafel für unabhängige Ereignisse, uj Zufallszahl, uk Teilgruppen und Gesamtheit, ul Daten kritisch
   lesen, um Fehler finden, un Entscheiden, uo Umkehraufgabe. Alle Zahlen und Zusammenhänge frei erfunden. Texte neutral (Jgst. 11 „du“).
   Vierfeldertafel: Zeilen A, Ā, gesamt; Spalten B, B̄, gesamt; intern ganze Zahlen (Hundertstel oder Anzahlen).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', TH = 'Bedingte Wahrscheinlichkeit';
  var nA = '<span class="ov">A</span>', nB = '<span class="ov">B</span>', EA = ['A', nA], EB = ['B', nB];

  /* ---------- Hilfen ---------- */
  function z(q) { return GW.q(q); }
  function d(q) { return GW.zahl(q); }   // Dezimalzahl
  function h(n) { return d(Q(n, 100)); }   // Hundertstel → Dezimalzahl
  function cP(bed, e) { return '<span class="nw"><i>P</i><sub>' + bed + '</sub>(' + e + ')</span>'; }
  function P(e) { return '<span class="nw"><i>P</i>(' + e + ')</span>'; }
  function und(a, b) { return a + ' ∩ ' + b; }
  function voll(t) { var v = [[t[0], t[1], t[0] + t[1]], [t[2], t[3], t[2] + t[3]]]; v[2] = [t[0] + t[2], t[1] + t[3], t[0] + t[1] + t[2] + t[3]]; return v; }
  function tafel(zelle) {
    var o = '<div class="wtw vfw"><table class="wt"><tr><th></th><th>B</th><th>' + nB + '</th><th>gesamt</th></tr>';
    for (var i = 0; i < 3; i++) { o += '<tr><th>' + ['A', nA, 'gesamt'][i] + '</th>'; for (var j = 0; j < 3; j++) o += '<td' + (i === 2 || j === 2 ? ' class="sm"' : '') + '>' + zelle(i, j) + '</td>'; o += '</tr>'; }
    return o + '</table></div>';
  }
  function lk(n) { return '<b class="lk">(' + n + ')</b>'; }
  function mz(q) { return q.toString(); }
  function pruefMix(w, felder, soll, tipps) {   // Zahl- und Auswahlfelder gemeinsam
    var falsch = [], zn = {}, leer = 0, un = null;
    for (var i = 0; i < felder.length; i++) {
      var f = felder[i], r, o = {}; o[f.id] = soll[f.id];
      if (f.art === 'wahl') r = GW.pruefWahl(w, [f], o); else { r = GW.pruefZahl(w[f.id], soll[f.id]); if (r.z) zn[f.id] = r.z.q; }
      if (r.ungueltig) { if (r.leer) leer++; un = un || r; continue; }
      if (!r.ok) falsch.push(f.id);
    }
    if (un) return { ungueltig: true, leer: leer === felder.length, tipp: leer && leer < felder.length && un.leer ? 'Bitte alle Felder ausfüllen.' : un.tipp };
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipps(falsch, w, zn) } : { ok: true };
  }
  /* Baum: P(A), P_A(B), P_Ā(B) in Zehnteln */
  function baum(a, b1, b2, luecke) {
    var as = function (n) { return { dez: true, q: Q(n, 10) }; };
    return GW.svgBaum({ l: ['A', '<tspan class="ovl">A</tspan>'], l2: ['B', '<tspan class="ovl">B</tspan>'], p: [as(a), as(10 - a)], q: [[as(b1), as(10 - b1)], [as(b2), as(10 - b2)]], luecke: luecke, label: 'Baumdiagramm: erst A oder nicht A, dann B oder nicht B' });
  }

  /* ===== ua – bedingte Wahrscheinlichkeit aus der Vierfeldertafel =====  p = { t: [4 Zellen], abs, r: 'A'|'B' (Bedingung), i, j } */
  function ua(p) {
    var v = voll(p.t), nach = p.r === 'A', bed = nach ? EA[p.i] : EB[p.j], e = nach ? EB[p.j] : EA[p.i], n = nach ? v[p.i][2] : v[2][p.j], g = nach ? v[2][p.j] : v[p.i][2], k = v[p.i][p.j], soll = Q(k, n), f = p.abs ? String : h;
    var schn = und(EA[p.i], EB[p.j]);
    return {
      frage: cP(bed, e) + ' mithilfe der Vierfeldertafel ' + (p.abs ? '(Anzahlen) ' : '') + 'berechnen:', term: '', bild: tafel(function (i, j) { return f(v[i][j]); }), felder: [{ id: 'a', art: 'zahl', vor: cP(bed, e) + ' =' }],
      tipp: 'Nur die ' + (nach ? 'Zeile' : 'Spalte') + ' ' + bed + ' zählt. Ihre Summe steht im Nenner.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var q = r.z.q;
        if (q.eq(Q(k, v[2][2]))) return { ok: false, tipp: 'Das ist ' + P(schn) + '. Hier ist aber ' + bed + ' schon bekannt, also durch ' + P(bed) + ' statt durch die Gesamtzahl teilen.' };
        if (q.eq(Q(k, g))) return { ok: false, tipp: 'Das ist ' + cP(e, bed) + '. Unten am <i>P</i> steht, was schon bekannt ist: ' + bed + '.' };
        if (q.eq(Q(g, v[2][2]))) return { ok: false, tipp: 'Das ist ' + P(e) + ' ohne die Bedingung ' + bed + '.' };
        return { ok: false, tipp: cP(bed, e) + ' ist der Anteil von ' + e + ' innerhalb von ' + bed + '.' };
      },
      loesung: cP(bed, e) + ' = ' + z(soll), weg: ['Bekannt ist ' + bed + ': ' + (nach ? 'Zeile' : 'Spalte') + ' ' + bed + ' mit der Summe ' + f(n), cP(bed, e) + ' = ' + f(k) + ' : ' + f(n) + ' = ' + z(soll)],
      muster: { a: mz(soll) }, sig: 'ua|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ua', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['Durch die Gesamtzahl statt durch die Zeilen- oder Spaltensumme geteilt', 'P_A(B) und P_B(A) vertauscht'],
    nr: 356, titel: 'Bedingte Wahrscheinlichkeit aus der Vierfeldertafel', jg: 11, lb: '3', thema: TH, make: ua,
    gen: function (r) {
      for (;;) {
        var abs = r.chance(0.5), n = abs ? r.pick([40, 50, 60, 80, 120, 200]) : 100, a = r.int(1, 9) * n / 10, b = r.int(2, 18) * n / 20;
        if (a !== Math.floor(a) || b !== Math.floor(b)) continue; var lo = Math.max(1, a + b - n + 1), hi = Math.min(a, b) - 1; if (lo > hi) continue; var c = r.int(lo, hi), t = [c, a - c, b - c, n - a - b + c];
        var p = { t: t, abs: abs, r: r.pick(['A', 'B']), i: r.int(0, 1), j: r.int(0, 1) }, v = voll(t), q = Q(v[p.i][p.j], p.r === 'A' ? v[p.i][2] : v[2][p.j]);
        if (q.d > 10 || v[p.i][2] === v[2][p.j] || q.d === 7 || q.d === 9) continue;
        return ua(p);
      }
    } });

  /* ===== ub – Baumdiagramm lesen =====  p = { a, b1, b2 (Zehntel), c: [i, j], s: [i, j] } */
  function ub(p) {
    var pa = [p.a, 10 - p.a], q = [[p.b1, 10 - p.b1], [p.b2, 10 - p.b2]], c = p.c, s = p.s, sc = Q(q[c[0]][c[1]], 10), ss = Q(pa[s[0]] * q[s[0]][s[1]], 100);
    var cT = cP(EA[c[0]], EB[c[1]]), sT = P(und(EA[s[0]], EB[s[1]])), felder = [{ id: 'a', art: 'zahl', vor: cT + ' =' }, { id: 'b', art: 'zahl', vor: sT + ' =' }];
    return {
      frage: 'Beide Wahrscheinlichkeiten mithilfe des Baumdiagramms bestimmen:', term: '', bild: baum(p.a, p.b1, p.b2), felder: felder,
      tipp: 'Bedingte Wahrscheinlichkeiten stehen an den Ästen der zweiten Stufe. Für ∩ entlang des Pfads multiplizieren.',
      pruefe: function (w) {
        return pruefMix(w, felder, { a: sc, b: ss }, function (f, w, zn) {
          if (f[0] === 'a') return zn.a.eq(Q(pa[c[0]] * q[c[0]][c[1]], 100)) ? 'Das ist das Produkt entlang des Pfads. Bei ' + cT + ' ist ' + EA[c[0]] + ' schon bekannt, es zählt nur der zweite Ast.' : cT + ': Nach ' + EA[c[0]] + ' den Ast zu ' + EB[c[1]] + ' suchen.';
          return zn.b.eq(Q(q[s[0]][s[1]], 10)) ? sT + ': Das ist nur der zweite Ast. Beide Äste des Pfads multiplizieren.' : sT + ': Die Wahrscheinlichkeiten entlang des Pfads multiplizieren.';
        });
      },
      loesung: cT + ' = ' + d(sc) + ', ' + sT + ' = ' + d(ss),
      weg: [cT + ' = ' + d(sc) + ' (Ast von ' + EA[c[0]] + ' nach ' + EB[c[1]] + ')', sT + ' = ' + d(Q(pa[s[0]], 10)) + ' · ' + d(Q(q[s[0]][s[1]], 10)) + ' = ' + d(ss)], muster: { a: d(sc), b: d(ss) }, sig: 'ub|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ub', op: 'bestimmen', afb: 'I', k: ['K4', 'K5'], fehler: ['P_A(B) und P(A ∩ B) verwechselt', 'Wahrscheinlichkeiten entlang des Pfads addiert'],
    nr: 357, titel: 'Bedingte Wahrscheinlichkeit im Baumdiagramm', jg: 11, lb: '3', thema: TH, make: ub,
    gen: function (r) { for (;;) { var p = { a: r.int(1, 9), b1: r.int(1, 9), b2: r.int(1, 9), c: [r.int(0, 1), r.int(0, 1)], s: [r.int(0, 1), r.int(0, 1)] }; if (p.a === 5 || p.b1 === p.b2 || p.b1 + p.b2 === 10) continue; return ub(p); } } });

  /* ===== uc – Zuordnen: Text und Wahrscheinlichkeit =====  p = { k (Kontext), e: 4 Formen (letzte bleibt übrig), pz, mix } */
  var CTX = [
    { wer: 'Befragten', a: ['spielen', 'ein Instrument'], an: 'kein Instrument spielen', aj: 'ein Instrument spielen', b: ['sind', 'in einem Sportverein'], bj: 'in einem Sportverein sind', bn: 'in keinem Sportverein sind', A: 'spielt ein Instrument', B: 'ist in einem Sportverein' },
    { wer: 'Befragten', a: ['haben', 'ein Haustier'], an: 'kein Haustier haben', aj: 'ein Haustier haben', b: ['fahren', 'mit dem Rad zur Schule'], bj: 'mit dem Rad zur Schule fahren', bn: 'nicht mit dem Rad zur Schule fahren', A: 'hat ein Haustier', B: 'fährt mit dem Rad zur Schule' },
    { wer: 'Gäste', a: ['trinken', 'Kaffee'], an: 'keinen Kaffee trinken', aj: 'Kaffee trinken', b: ['essen', 'Kuchen'], bj: 'Kuchen essen', bn: 'keinen Kuchen essen', A: 'trinkt Kaffee', B: 'isst Kuchen' },
    { wer: 'Fahrgäste', a: ['haben', 'eine Monatskarte'], an: 'keine Monatskarte haben', aj: 'eine Monatskarte haben', b: ['steigen', 'am Bahnhof um'], bj: 'am Bahnhof umsteigen', bn: 'nicht am Bahnhof umsteigen', A: 'hat eine Monatskarte', B: 'steigt am Bahnhof um' }
  ];
  function ucT(c, e, pz) {
    var pr = pz + ' %', ha = c.a[0] + ' ' + pr + ' ' + c.a[1], hb = c.b[0] + ' ' + pr + ' ' + c.b[1];
    return { AB: ['Von allen, die ' + c.aj + ', ' + hb + '.', cP('A', 'B')], BA: ['Von allen, die ' + c.bj + ', ' + ha + '.', cP('B', 'A')], und: [pr + ' aller ' + c.wer + ' ' + c.a.join(' ') + ' und ' + c.b.join(' ') + '.', P('A ∩ B')],
      nAB: ['Von allen, die ' + c.an + ', ' + hb + '.', cP(nA, 'B')], nBA: ['Von allen, die ' + c.bn + ', ' + ha + '.', cP(nB, 'A')] }[e];
  }
  function uc(p) {
    var c = CTX[p.k], T = p.e.map(function (e, i) { return ucT(c, e, p.pz[i]); });
    return GW.zuordAufgabe(GW.rng(p.mix), {
      lang: true, frage: '<i>A</i>: Die Person ' + c.A + '. <i>B</i>: Die Person ' + c.B + '. Jeder Aussage die passende Wahrscheinlichkeit zuordnen (eine bleibt übrig):',
      links: T.slice(0, 3).map(function (x) { return x[0]; }), rechts: T.map(function (x, i) { return { h: x[1], zu: i < 3 ? i : -1 }; }), tipp: 'Auf welche Gruppe bezieht sich der Prozentsatz? Auf alle oder nur auf einen Teil („Von allen, die …“)? Diese Gruppe ist die Bedingung.',
      weg: p.e.slice(0, 3).map(function (e, i) { return '(' + (i + 1) + ') Bezug: ' + (e === 'und' ? 'alle' : 'nur ' + { AB: 'A', BA: 'B', nAB: nA, nBA: nB }[e]) + ', also ' + T[i][1]; }), sig: 'uc|' + JSON.stringify([p.k, p.e, p.pz]), daten: p });
  }
  GW.typ({ id: 'uc', op: 'zuordnen', afb: 'I', k: ['K6', 'K3'], fehler: ['Bedingung und Ereignis vertauscht', '„und“ als bedingte Wahrscheinlichkeit gelesen'],
    nr: 358, titel: 'Zuordnen: Aussage und Wahrscheinlichkeit', jg: 11, lb: '3', thema: TH, make: uc,
    gen: function (r) { var e = r.shuffle(['AB', 'BA', 'und', r.pick(['nAB', 'nBA'])]); return uc({ k: r.int(0, CTX.length - 1), e: e, pz: r.shuffle([5, 10, 15, 20, 25, 30, 35, 40, 45, 60]).slice(0, 4), mix: r.int(0, 1e9) }); } });

  /* ===== ud – Baumdiagramm umkehren =====  p = { a, b1, b2 (Zehntel), j } */
  function ud(p) {
    var pa = [p.a, 10 - p.a], q = [[p.b1, 10 - p.b1], [p.b2, 10 - p.b2]], j = p.j, x = pa[0] * q[0][j], y = pa[1] * q[1][j], pb = Q(x + y, 100), soll = Q(x, x + y), B = EB[j];
    var felder = [{ id: 'b', art: 'zahl', vor: P(B) + ' =' }, { id: 'a', art: 'zahl', vor: cP(B, 'A') + ' =' }];
    return {
      frage: 'Zuerst ' + P(B) + ' und damit ' + cP(B, 'A') + ' berechnen:', term: '', bild: baum(p.a, p.b1, p.b2), felder: felder, tipp: P(B) + ' setzt sich aus zwei Pfaden zusammen. Dann ' + P('A ∩ ' + B) + ' durch ' + P(B) + ' teilen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { b: pb, a: soll }, function (f, w, zn) {
          if (f[0] === 'b') return zn.b.eq(Q(x, 100)) ? P(B) + ': Es gibt noch einen zweiten Pfad, der zu ' + B + ' führt.' : zn.b.eq(Q(q[0][j] + q[1][j], 10)) ? 'Die beiden Äste zu ' + B + ' zuerst mit der ersten Stufe multiplizieren, dann addieren.' : P(B) + ': beide Pfade zu ' + B + ' berechnen und addieren.';
          if (zn.a.eq(Q(q[0][j], 10))) return P(B) + ' stimmt. Aber das ist ' + cP('A', B) + ', gefragt ist ' + cP(B, 'A') + '.';
          return zn.a.eq(Q(x, 100)) ? P(B) + ' stimmt. Das ist erst ' + P('A ∩ ' + B) + ', jetzt noch durch ' + P(B) + ' teilen.' : P(B) + ' stimmt. ' + cP(B, 'A') + ' ist der Anteil des Pfads über A an ' + P(B) + '.';
        });
      },
      loesung: P(B) + ' = ' + d(pb) + ', ' + cP(B, 'A') + ' = ' + z(soll),
      weg: [P(B) + ' = ' + d(Q(pa[0], 10)) + ' · ' + d(Q(q[0][j], 10)) + ' + ' + d(Q(pa[1], 10)) + ' · ' + d(Q(q[1][j], 10)) + ' = ' + h(x) + ' + ' + h(y) + ' = ' + d(pb), cP(B, 'A') + ' = ' + h(x) + ' : ' + d(pb) + ' = ' + z(soll)],
      muster: { b: d(pb), a: mz(soll) }, sig: 'ud|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ud', op: 'berechnen', afb: 'II', k: ['K4', 'K5'], fehler: ['P_A(B) als P_B(A) angegeben', 'Nur einen Pfad zu B berücksichtigt', 'Am Ende nicht durch P(B) geteilt'],
    nr: 359, titel: 'Baumdiagramm umkehren', jg: 11, lb: '3', thema: TH, make: ud,
    gen: function (r) {
      for (;;) {
        var p = { a: r.int(1, 9), b1: r.int(1, 9), b2: r.int(1, 9), j: r.int(0, 1) }, x = p.a * (p.j ? 10 - p.b1 : p.b1), y = (10 - p.a) * (p.j ? 10 - p.b2 : p.b2), q = Q(x, x + y);
        if (p.b1 === p.b2 || q.d > 12 || q.eq(Q(p.j ? 10 - p.b1 : p.b1, 10))) continue;
        return ud(p);
      }
    } });

  /* ===== ug – Test mit absoluten Häufigkeiten =====  p = { N, k (krank %), s (positiv bei krank %), f (positiv bei gesund %), v: 'pos'|'neg' } */
  function ug(p) {
    var K = p.N * p.k / 100, Ge = p.N - K, kp = K * p.s / 100, gp = Ge * p.f / 100, kn = K - kp, gn = Ge - gp, po = p.v === 'pos', n = po ? kp + gp : kn + gn, g = po ? kp : gn, soll = Q(g, n);
    var felder = [{ id: 'n', art: 'zahl', vor: 'Anzahl ' + (po ? 'positiv' : 'negativ') + ' =' }, { id: 'a', art: 'zahl', vor: 'Wahrscheinlichkeit =' }], N = GW.zahl;
    return {
      frage: 'Von ' + N(p.N) + ' Personen haben ' + N(p.k) + ' % eine Krankheit. Ein Test ist bei ' + p.s + ' % der Kranken positiv, aber auch bei ' + p.f + ' % der Gesunden. Wie viele Tests sind ' + (po ? 'positiv' : 'negativ') + '? Mit welcher Wahrscheinlichkeit ist eine ' + (po ? 'positiv getestete Person krank' : 'negativ getestete Person gesund') + ' (als Bruch)?',
      term: '', felder: felder, tipp: 'Mit Anzahlen rechnen: Wie viele sind krank, wie viele gesund? Wie viele davon werden jeweils ' + (po ? 'positiv' : 'negativ') + ' getestet?',
      pruefe: function (w) {
        return pruefMix(w, felder, { n: Q(n), a: soll }, function (f, w, zn) {
          if (f[0] === 'n') return zn.n.eq(Q(g)) ? 'Es werden auch ' + (po ? 'Gesunde positiv' : 'Kranke negativ') + ' getestet. Beide Gruppen addieren.' : 'Kranke: ' + N(K) + ', Gesunde: ' + N(Ge) + '. Jetzt in jeder Gruppe die ' + (po ? 'positiven' : 'negativen') + ' Ergebnisse berechnen und addieren.';
          if (zn.a.eq(Q(po ? p.s : 100 - p.f, 100))) return 'Die Anzahl stimmt. Aber das ist der Anteil ' + (po ? 'der Positiven unter den Kranken' : 'der Negativen unter den Gesunden') + ', gefragt ist es umgekehrt.';
          return 'Die Anzahl stimmt. Jetzt zählen nur die ' + N(n) + ' ' + (po ? 'positiv' : 'negativ') + ' Getesteten: Wie viele davon sind ' + (po ? 'krank' : 'gesund') + '?';
        });
      },
      loesung: N(n) + ' Personen ' + (po ? 'positiv' : 'negativ') + ', Wahrscheinlichkeit ' + z(soll),
      weg: ['Krank: ' + N(K) + ', davon ' + N(po ? kp : kn) + ' ' + (po ? 'positiv' : 'negativ'), 'Gesund: ' + N(Ge) + ', davon ' + N(po ? gp : gn) + ' ' + (po ? 'positiv' : 'negativ'), 'Zusammen ' + N(n) + ' ' + (po ? 'positiv' : 'negativ') + ', also ' + GW.frac(N(g), N(n)) + (soll.n === g ? '' : ' = ' + z(soll)) + (po ? (100 * g % n ? ' ≈ ' : ' = ') + Math.round(100 * g / n) + ' %' : '')],
      muster: { n: String(n), a: mz(soll) }, sig: 'ug|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ug', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Anteil der Positiven unter den Kranken als Antwort genommen', 'Falsch positive Ergebnisse vergessen', 'Durch alle Personen statt durch die positiv Getesteten geteilt'],
    nr: 360, titel: 'Test mit absoluten Häufigkeiten', jg: 11, lb: '3', thema: TH, make: ug,
    gen: function (r) {
      for (;;) {
        var p = { N: r.pick([1000, 1000, 2000, 5000, 10000]), k: r.pick([1, 2, 5, 10, 20]), s: r.pick([80, 90, 95]), f: r.pick([1, 2, 5, 10, 20]), v: r.chance(0.75) ? 'pos' : 'neg' }, K = p.N * p.k / 100;
        if ([K * p.s / 100, (p.N - K) * p.f / 100].some(function (x) { return Math.abs(x - Math.round(x)) > 1e-9; })) continue;
        return ug(p);
      }
    } });

  /* ===== uh – Unabhängigkeit rechnerisch prüfen =====  p = { t: [4 Zellen in Hundertsteln], f: 'tafel'|'text' } */
  var UNAB = [{ w: 'u', h: 'unabhängig' }, { w: 'a', h: 'abhängig' }];
  function uh(p) {
    var v = voll(p.t), pr = Q(v[0][2] * v[2][0], 10000), s = Q(v[0][0], 100), un = pr.eq(s), ta = p.f === 'tafel';
    var felder = [{ id: 'p', art: 'zahl', vor: P('A') + ' · ' + P('B') + ' =' }, GW.wahl('s', 'A und B sind', UNAB, { klein: true, beamer: false })];
    return {
      frage: 'Rechnerisch prüfen, ob die Ereignisse A und B stochastisch unabhängig sind:', term: ta ? '' : P('A') + ' = ' + h(v[0][2]) + '; ' + P('B') + ' = ' + h(v[2][0]) + '; ' + P('A ∩ B') + ' = ' + h(v[0][0]), bild: ta ? tafel(function (i, j) { return d(Q(v[i][j], 100)); }) : undefined, felder: felder,
      tipp: 'Unabhängig heißt: ' + P('A') + ' · ' + P('B') + ' = ' + P('A ∩ B') + '.',
      pruefe: function (w) {
        return pruefMix(w, felder, { p: pr, s: un ? 'u' : 'a' }, function (f, w, zn) {
          if (f[0] === 'p') return zn.p.eq(s) ? 'Das ist ' + P('A ∩ B') + '. Gesucht ist zuerst das Produkt der beiden Randwerte.' : zn.p.eq(Q(v[0][2] + v[2][0], 100)) ? 'Multiplizieren, nicht addieren.' : 'Produkt noch einmal rechnen: ' + h(v[0][2]) + ' · ' + h(v[2][0]) + '. Auf die Kommastellen achten.';
          return 'Das Produkt stimmt. Jetzt mit ' + P('A ∩ B') + ' = ' + d(s) + ' vergleichen.';
        });
      },
      loesung: P('A') + ' · ' + P('B') + ' = ' + d(pr) + ', A und B sind ' + (un ? 'unabhängig' : 'abhängig'), weg: [P('A') + ' · ' + P('B') + ' = ' + h(v[0][2]) + ' · ' + h(v[2][0]) + ' = ' + d(pr), P('A ∩ B') + ' = ' + d(s) + (un ? ' ist gleich groß, also unabhängig.' : ' ist ein anderer Wert, also abhängig.')],
      muster: { p: d(pr), s: un ? 'u' : 'a' }, sig: 'uh|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'uh', op: 'prüfen', afb: 'I', k: ['K5', 'K1'], fehler: ['P(A) und P(B) addiert statt multipliziert', '0,3 · 0,4 = 1,2 gerechnet', 'Unabhängig mit unvereinbar verwechselt'],
    nr: 361, titel: 'Unabhängigkeit rechnerisch prüfen', jg: 11, lb: '3', thema: TH, make: uh,
    gen: function (r) {
      for (;;) {
        var a = r.int(1, 9) * 10, b = r.chance(0.8) ? r.int(1, 9) * 10 : r.pick([25, 75, 15, 35]), c = a * b / 100;
        if (r.chance(0.5)) c = Math.round(c) + r.pick([-5, -4, -2, 2, 4, 5]);
        var t = [c, a - c, b - c, 100 - a - b + c]; if (t.some(function (x) { return x < 1 || x !== Math.round(x); })) continue;
        return uh({ t: t, f: r.pick(['tafel', 'text']) });
      }
    } });

  /* ===== ui – Tafel ergänzen, damit A und B unabhängig sind =====  p = { a, b (Zehntel), v: 'rand'|'zelle' } */
  function ui(p) {
    var a = p.a, b = p.b, v = voll([a * b, a * (10 - b), (10 - a) * b, (10 - a) * (10 - b)]), ra = p.v === 'rand', L = ra ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[2, 0], [1, 1]], nr = {}, soll = {}, muster = {}, zeig = ra ? ['02', '20', '22'] : ['00', '02', '22'];
    var felder = L.map(function (c, i) { nr[c[0] + '' + c[1]] = i + 1; soll['f' + (i + 1)] = Q(v[c[0]][c[1]], 100); muster['f' + (i + 1)] = h(v[c[0]][c[1]]); return { id: 'f' + (i + 1), art: 'zahl', vor: '(' + (i + 1) + ') =' }; });
    return {
      frage: 'A und B sollen stochastisch unabhängig sein. ' + (ra ? 'Die Vierfeldertafel passend ausfüllen:' : 'Die Werte (1) und (2) bestimmen:'), term: '', bild: tafel(function (i, j) { var k = i + '' + j; return nr[k] ? lk(nr[k]) : zeig.indexOf(k) >= 0 ? h(v[i][j]) : ''; }), felder: felder,
      tipp: ra ? 'Bei Unabhängigkeit ist jedes innere Feld das Produkt der beiden Randwerte.' : P('A ∩ B') + ' = ' + P('A') + ' · ' + P('B') + ' nach ' + P('B') + ' auflösen.',
      pruefe: function (w) {
        return pruefMix(w, felder, soll, function (f, w, zn) {
          if (ra) return f[0] === 'f1' ? '(1): ' + P('A') + ' · ' + P('B') + ' berechnen. Auf die Kommastellen achten.' : '(' + f[0][1] + '): Die Summe in der Zeile oder Spalte muss zum Randwert passen.';
          return f[0] === 'f1' ? zn.f1.eq(Q(a * b * a, 1000)) ? 'Nicht multiplizieren: ' + P('B') + ' ist der fehlende Faktor in ' + h(a * 10) + ' · ' + P('B') + ' = ' + h(a * b) + '.' : '(1): Welche Zahl mal ' + h(a * 10) + ' ergibt ' + h(a * b) + '?' : '(1) stimmt. Für (2) die übrigen Felder der Tafel ergänzen.';
        });
      },
      loesung: felder.map(function (f, i) { return '(' + (i + 1) + ') = ' + d(soll[f.id]); }).join(', '),
      weg: ra ? ['(1) ' + P('A') + ' · ' + P('B') + ' = ' + h(a * 10) + ' · ' + h(b * 10) + ' = ' + h(a * b), 'Rest über die Summen: (2) = ' + h(a * 10) + ' ' + M + ' ' + h(a * b) + ', (3) = ' + h(b * 10) + ' ' + M + ' ' + h(a * b) + ', (4) = ' + h((10 - a) * 10) + ' ' + M + ' ' + h((10 - a) * b)]
        : ['(1) ' + P('B') + ' = ' + h(a * b) + ' : ' + h(a * 10) + ' = ' + h(b * 10), '(2) ' + P(nA + ' ∩ ' + nB) + ' = ' + h((10 - a) * 10) + ' · ' + h((10 - b) * 10) + ' = ' + h((10 - a) * (10 - b))],
      muster: muster, sig: 'ui|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ui', op: 'ergänzen', afb: 'II', k: ['K4', 'K5'], fehler: ['0,4 · 0,3 = 1,2 gerechnet', 'P(B) durch Multiplizieren statt Teilen bestimmt'],
    nr: 362, titel: 'Vierfeldertafel für unabhängige Ereignisse', jg: 11, lb: '3', thema: TH, make: ui,
    gen: function (r) { return ui({ a: r.int(1, 9), b: r.int(1, 9), v: r.pick(['rand', 'zelle']) }); } });

  /* ===== uj – Unabhängig bei einer zufälligen Zahl? =====  p = { n, A: [art, k], B: [art, k] } */
  var ER = {
    ger: function () { return { t: 'Die Zahl ist gerade.', f: function (x) { return x % 2 === 0; } }; }, ung: function () { return { t: 'Die Zahl ist ungerade.', f: function (x) { return x % 2 === 1; } }; },
    min: function (k) { return { t: 'Die Zahl ist mindestens ' + k + '.', f: function (x) { return x >= k; } }; }, hoe: function (k) { return { t: 'Die Zahl ist höchstens ' + k + '.', f: function (x) { return x <= k; } }; },
    tei: function (k) { return { t: 'Die Zahl ist durch ' + k + ' teilbar.', f: function (x) { return x % k === 0; } }; }, prim: function () { return { t: 'Die Zahl ist eine Primzahl.', f: function (x) { return [2, 3, 5, 7, 11, 13, 17, 19].indexOf(x) >= 0; } }; }
  };
  function mengeN(n, f) { var l = []; for (var x = 1; x <= n; x++) if (f(x)) l.push(x); return l; }
  function mH(l) { return '{' + l.join('; ') + '}'; }
  function uj(p) {
    var A = ER[p.A[0]](p.A[1]), B = ER[p.B[0]](p.B[1]), a = mengeN(p.n, A.f), b = mengeN(p.n, B.f), s = a.filter(B.f), pr = Q(a.length * b.length, p.n * p.n), ps = Q(s.length, p.n), un = pr.eq(ps);
    var felder = [{ id: 'p', art: 'zahl', vor: P('A') + ' · ' + P('B') + ' =' }, { id: 'c', art: 'zahl', vor: P('A ∩ B') + ' =' }, GW.wahl('s', 'A und B sind', UNAB, { klein: true, beamer: false })];
    return {
      frage: p.n === 6 ? 'Ein normaler Würfel wird einmal geworfen. Sind A und B stochastisch unabhängig?' : 'Aus den Zahlen 1 bis ' + p.n + ' wird eine zufällig gezogen. Sind A und B stochastisch unabhängig?', term: '<i>A</i>: ' + A.t + '<br><i>B</i>: ' + B.t, satz: true, felder: felder,
      tipp: 'Zuerst A, B und A ∩ B als Mengen aufschreiben und die Zahlen zählen.',
      pruefe: function (w) {
        return pruefMix(w, felder, { p: pr, c: ps, s: un ? 'u' : 'a' }, function (f) {
          if (f[0] === 'p') return P('A') + ' = ' + GW.frac(a.length, p.n) + ' und ' + P('B') + ' = ' + GW.frac(b.length, p.n) + ' multiplizieren.';
          return f[0] === 'c' ? 'Das Produkt stimmt. A ∩ B: Welche Zahlen gehören zu beiden Ereignissen? Abzählen, nicht multiplizieren.' : 'Beide Werte stimmen. Sind sie gleich, dann sind A und B unabhängig.';
        });
      },
      loesung: P('A') + ' · ' + P('B') + ' = ' + z(pr) + ', ' + P('A ∩ B') + ' = ' + z(ps) + ', also ' + (un ? 'unabhängig' : 'abhängig'),
      weg: ['A = ' + mH(a) + ', B = ' + mH(b) + ', A ∩ B = ' + mH(s), P('A') + ' · ' + P('B') + ' = ' + z(Q(a.length, p.n)) + ' · ' + z(Q(b.length, p.n)) + ' = ' + z(pr), P('A ∩ B') + ' = ' + z(ps) + ', also ' + (un ? 'unabhängig' : 'abhängig')],
      muster: { p: mz(pr), c: mz(ps), s: un ? 'u' : 'a' }, sig: 'uj|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'uj', op: 'prüfen', afb: 'II', k: ['K3', 'K5'], fehler: ['Aus gemeinsamen Zahlen auf „abhängig“ geschlossen', 'P(A ∩ B) aus dem Produkt übernommen statt gezählt'],
    nr: 363, titel: 'Unabhängig beim Würfeln?', jg: 11, lb: '3', thema: TH, make: uj,
    gen: function (r) {
      for (;;) {
        var n = r.pick([6, 6, 8, 10, 12, 12]), ev = function () { var a = r.pick(['ger', 'ung', 'min', 'hoe', 'tei', 'prim']); return a === 'min' || a === 'hoe' ? [a, r.int(2, n - 1)] : a === 'tei' ? [a, r.pick([3, 4, 5])] : [a]; }, p = { n: n, A: ev(), B: ev() };
        var a = mengeN(n, ER[p.A[0]](p.A[1]).f), b = mengeN(n, ER[p.B[0]](p.B[1]).f), s = a.filter(function (x) { return b.indexOf(x) >= 0; });
        if (!s.length || a.length === s.length || b.length === s.length || a.length < 2 || b.length < 2) continue;
        if (a.length * b.length !== n * s.length && r.chance(0.6)) continue;
        return uj(p);
      }
    } });

  /* ===== uk – Teilgruppen und Gesamtheit vergleichen =====  p = { k, r: [[Treffer, Versuche] nah, weit], b: … } */
  var KU = [{ wer: ['Team Rot', 'Team Blau'], g: ['nahe Würfe', 'weite Würfe'], was: 'Zwei Teams werfen auf einen Korb.', e: 'Trefferquote' }, { wer: ['Methode 1', 'Methode 2'], g: ['leichte Aufgaben', 'schwere Aufgaben'], was: 'Mit zwei Lernmethoden werden Aufgaben gelöst.', e: 'Erfolgsquote' }, { wer: ['Gerät 1', 'Gerät 2'], g: ['kleine Teile', 'große Teile'], was: 'Zwei Geräte sortieren Teile. Gezählt werden richtig sortierte Teile.', e: 'Erfolgsquote' }];
  function uk(p) {
    var K = KU[p.k], D = [p.r, p.b], ges = D.map(function (x) { return [x[0][0] + x[1][0], x[0][1] + x[1][1]]; }), qu = function (x) { return Q(x[0], x[1]); }, bes = function (a, b) { return qu(a).val() > qu(b).val() ? '0' : '1'; };
    var opt = K.wer.map(function (n, i) { return { w: String(i), h: n }; }), soll = { g0: bes(D[0][0], D[1][0]), g1: bes(D[0][1], D[1][1]), ges: bes(ges[0], ges[1]) }, um = soll.g0 === soll.g1 && soll.g0 !== soll.ges;
    var felder = [GW.wahl('g0', K.g[0], opt, { klein: true, beamer: false }), GW.wahl('g1', K.g[1], opt, { klein: true, beamer: false }), GW.wahl('ges', 'insgesamt', opt, { klein: true, beamer: false })];
    var pz = function (x) { var q = qu(x).mul(Q(100)); return (q.isInt() ? '' : '≈ ') + Math.round(q.val()) + ' %'; };
    return {
      frage: K.was + ' Wo ist die ' + K.e + ' jeweils höher?', term: '',
      bild: '<div class="wtw tg"><table class="wt"><tr><th></th><th>' + K.wer.join('</th><th>') + '</th></tr>' + [0, 1].map(function (i) { return '<tr><th>' + K.g[i] + '</th><td>' + D[0][i].join(' von ') + '</td><td>' + D[1][i].join(' von ') + '</td></tr>'; }).join('') + '</table></div>', felder: felder,
      tipp: 'Für „insgesamt“ zuerst Erfolge und Versuche getrennt addieren, dann den Anteil berechnen. Die Quoten der Gruppen dürfen nicht einfach gemittelt werden.',
      pruefe: function (w) { return GW.pruefWahl(w, felder, soll, function (f) { return f[0] === 'ges' ? 'Die Gruppen stimmen. Insgesamt: ' + K.wer[0] + ' ' + ges[0].join(' von ') + ', ' + K.wer[1] + ' ' + ges[1].join(' von ') + '. Vergleichen.' : K.g[f[0] === 'g0' ? 0 : 1] + ': Anteile vergleichen, nicht die Anzahlen.'; }); },
      loesung: K.g[0] + ': ' + K.wer[soll.g0] + ', ' + K.g[1] + ': ' + K.wer[soll.g1] + ', insgesamt: ' + K.wer[soll.ges],
      weg: [0, 1].map(function (i) { return K.g[i] + ': ' + pz(D[0][i]) + ' und ' + pz(D[1][i]); }).concat(['insgesamt: ' + ges[0].join(' von ') + ' (' + pz(ges[0]) + ') und ' + ges[1].join(' von ') + ' (' + pz(ges[1]) + ')', um ? 'In beiden Gruppen besser und trotzdem insgesamt schlechter: Die Gruppen sind unterschiedlich groß.' : 'Hier passt das Gesamtergebnis zu mindestens einer Gruppe.']),
      muster: soll, sig: 'uk|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'uk', op: 'vergleichen', afb: 'II', k: ['K3', 'K1'], fehler: ['Anzahlen statt Anteile verglichen', 'Quoten der Gruppen gemittelt', 'Aus den Teilgruppen auf die Gesamtheit geschlossen'],
    nr: 364, titel: 'Teilgruppen und Gesamtheit vergleichen', jg: 11, lb: '3', thema: TH, make: uk,
    gen: function (r) {
      for (;;) {
        var gr = function () { var n = r.pick([10, 20, 40, 50, 80, 100]), q = r.int(1, 9); return [n * q / 10, n]; }, p = { k: r.int(0, 2), r: [gr(), gr()], b: [gr(), gr()] };
        var q = function (x) { return x[0] / x[1]; }, su = function (x) { return [x[0][0] + x[1][0], x[0][1] + x[1][1]]; }, R = q(su(p.r)), B = q(su(p.b));
        if (q(p.r[0]) <= q(p.r[1]) || q(p.b[0]) <= q(p.b[1])) continue;   // nah/leicht geht besser
        if (Math.abs(q(p.r[0]) - q(p.b[0])) < 0.05 || Math.abs(q(p.r[1]) - q(p.b[1])) < 0.05 || Math.abs(R - B) < 0.05) continue;
        var g0 = q(p.r[0]) > q(p.b[0]), g1 = q(p.r[1]) > q(p.b[1]), um = g0 === g1 && g0 !== R > B;
        if (!um && r.chance(0.97)) continue;
        return uk(p);
      }
    } });

  /* ===== ul – Daten kritisch lesen =====  p = { f (Fall), n, mix } */
  var EINW = {
    dritt: 'Ein dritter Umstand beeinflusst beides.', umg: 'Ursache und Wirkung sind vertauscht.', stich: 'Die Befragten sind keine passende Auswahl.', klein: 'Es wurden viel zu wenige untersucht.', bezug: 'Es fehlt der Anteil: Die Gruppen sind verschieden groß.'
  };
  var FALL = [
    ['dritt', function (n) { return 'An ' + n + ' Tagen gezählt: Je mehr Eis verkauft wird, desto mehr Menschen gehen ins Freibad. „Eis macht Lust auf Schwimmen.“'; }, 'An heißen Tagen passiert beides häufiger.'],
    ['dritt', function (n) { return 'Von ' + n + ' Schulkindern haben die mit größeren Schuhen im Schnitt den größeren Wortschatz. „Große Füße helfen beim Lernen.“'; }, 'Ältere Kinder haben größere Füße und einen größeren Wortschatz.'],
    ['dritt', function (n) { return 'In ' + n + ' Orten gezählt: Wo mehr Bäckereien sind, gibt es auch mehr Zahnarztpraxen. „Bäckereien locken Zahnärzte an.“'; }, 'In größeren Orten gibt es von beidem mehr.'],
    ['umg', function (n) { return 'Bei ' + n + ' Bränden ausgewertet: Je mehr Feuerwehrleute im Einsatz sind, desto größer ist das Feuer. „Viele Feuerwehrleute vergrößern das Feuer.“'; }, 'Bei großen Feuern werden mehr Feuerwehrleute gerufen.'],
    ['umg', function (n) { return n + ' Personen befragt: Wer Nachhilfe bekommt, hat im Schnitt schlechtere Noten. „Nachhilfe verschlechtert die Noten.“'; }, 'Wer schlechtere Noten hat, nimmt eher Nachhilfe.'],
    ['umg', function (n) { return 'An ' + n + ' Tagen beobachtet: Wenn viele Schirme aufgespannt sind, regnet es öfter. „Aufgespannte Schirme bringen Regen.“'; }, 'Weil es regnet, werden Schirme aufgespannt.'],
    ['stich', function (n) { return n + ' Personen wurden in einem Fitnessstudio gefragt, ob sie Sport treiben. „Fast alle Menschen treiben Sport.“'; }, 'Im Fitnessstudio trifft man vor allem Menschen, die Sport treiben.'],
    ['stich', function (n) { return 'An einer Online-Umfrage nahmen ' + n + ' Personen teil. „Fast alle Menschen nutzen täglich das Internet.“'; }, 'Wer kein Internet nutzt, konnte gar nicht teilnehmen.'],
    ['stich', function (n) { return n + ' Fans wurden vor dem Heimspiel am Stadion gefragt. „Der Verein ist der beliebteste im ganzen Land.“'; }, 'Am Stadion stehen vor allem Fans dieses Vereins.'],
    ['klein', function (n) { return 'Von ' + (3 + n % 3) + ' getesteten Personen fanden alle den neuen Saft gut. „Der Saft schmeckt jedem.“'; }, 'Bei so wenigen Personen kann das leicht Zufall sein.'],
    ['klein', function (n) { return 'Eine Münze zeigt bei ' + (3 + n % 3) + ' Würfen jedes Mal Zahl. „Die Münze ist gefälscht.“'; }, 'So eine kurze Serie kommt auch bei normalen Münzen oft vor.'],
    ['bezug', function (n) { return 'Bei Regen passierten in einem Jahr ' + n + ' Unfälle, bei trockenem Wetter ' + 3 * n + '. „Regen macht das Fahren sicherer.“'; }, 'Es ist viel öfter trocken. Man muss Unfälle je Fahrt vergleichen.'],
    ['bezug', function (n) { return 'Klasse 7a und der ganze Jahrgang 8 sammeln Altpapier: ' + n + ' kg und ' + 2 * n + ' kg. „Im Jahrgang 8 sammelt jeder mehr.“'; }, 'Im Jahrgang 8 sind viel mehr Personen. Man muss je Person vergleichen.']
  ];
  function ul(p) {
    var F = FALL[p.f], r = GW.rng(p.mix), l = r.shuffle([F[0]].concat(r.shuffle(Object.keys(EINW).filter(function (k) { return k !== F[0] && !(F[0] === 'stich' && k === 'klein'); })).slice(0, 3))), felder = [GW.wahl('a', 'Der wichtigste Einwand', l.map(function (k) { return { w: k, h: EINW[k] }; }))];
    return {
      frage: 'Der Schluss am Ende ist nicht zulässig. Welcher Einwand passt am besten?', term: F[1](p.n), satz: true, felder: felder, tipp: 'Nachfragen: Wer wurde untersucht und wie viele? Bezieht sich die Zahl auf gleich große Gruppen? Könnte es auch andersherum sein oder einen gemeinsamen Grund geben?',
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: F[0] }, function (f, w) { return { dritt: 'Welcher dritte Umstand sollte das sein? Hier gibt es einen näherliegenden Einwand.', umg: 'Ergibt der Satz umgekehrt gelesen Sinn? Hier nicht.', stich: 'Die Auswahl ist hier nicht das Hauptproblem.', klein: 'Die Anzahl ist hier nicht das Hauptproblem.', bezug: 'Um verschieden große Gruppen geht es hier nicht.' }[w.a]; }); },
      loesung: EINW[F[0]] + ' ' + F[2], weg: [F[2], F[0] === 'dritt' || F[0] === 'umg' ? 'Zwei Größen können zusammenhängen (Korrelation), ohne dass die eine die andere verursacht (Kausalität).' : F[0] === 'bezug' ? 'Bei verschieden großen Gruppen immer Anteile vergleichen, nicht Anzahlen.' : 'Eine Stichprobe muss groß genug und zufällig ausgewählt sein.'],
      muster: { a: F[0] }, sig: 'ul|' + p.f + '|' + p.n, daten: p
    };
  }
  GW.typ({ id: 'ul', op: 'beurteilen', afb: 'II', k: ['K1', 'K6'], fehler: ['Korrelation mit Kausalität verwechselt', 'Anzahlen verschieden großer Gruppen verglichen', 'Auswahl der Befragten nicht hinterfragt'],
    nr: 365, titel: 'Daten kritisch lesen', jg: 11, lb: '3', thema: TH, make: ul,
    gen: function (r) { return ul({ f: r.int(0, FALL.length - 1), n: r.int(8, 60) * 5, mix: r.int(0, 1e9) }); } });

  /* ===== um – Fehler finden =====  p = { v: 'tausch'|'bezug'|'gegen'|'summe', t | a, b1, b2 } */
  var ARTEN = [{ w: 'tausch', h: 'Bedingung und Ereignis vertauscht' }, { w: 'bezug', h: 'Durch die Gesamtzahl statt durch die Teilgruppe geteilt' }, { w: 'gegen', h: 'Falsches Gegenereignis im Baumdiagramm' }, { w: 'summe', h: 'Entlang des Pfads addiert statt multipliziert' }];
  function umZ(p, f) {
    if (p.t) {
      var v = voll(p.t), k = v[0][0], a = v[0][2], b = v[2][0], n = v[2][2], x = p.v === 'tausch';
      return { term: 'Von ' + n + ' Personen haben ' + a + ' ein Fahrrad (A) und ' + b + ' einen Roller (B), ' + k + ' davon haben beides. Gesucht: Welcher Anteil der Personen mit Fahrrad hat auch einen Roller?',
        z: ['Gesucht ist ' + (x && f ? cP('B', 'A') : cP('A', 'B')) + '.', 'Beides haben ' + k + ' Personen.', 'Die Bezugsgröße ist ' + (x ? (f ? b : a) : f ? n : a) + '.', 'Ergebnis: ' + GW.frac(k, x ? (f ? b : a) : f ? n : a) + (function () { var q = Q(k, x ? (f ? b : a) : f ? n : a); return q.n === k ? '' : ' = ' + z(q); })()] };
    }
    var A = p.a, B1 = p.b1, B2 = p.b2, D = function (n) { return d(Q(n, 10)); }, g = p.v === 'gegen';
    if (g) { var b2 = f ? 10 - B1 : B2; return { term: P('A') + ' = ' + D(A) + ', ' + cP('A', 'B') + ' = ' + D(B1) + ', ' + cP(nA, 'B') + ' = ' + D(B2) + '. Gesucht ist ' + P('B') + '.', z: [P(nA) + ' = 1 ' + M + ' ' + D(A) + ' = ' + D(10 - A), P('A ∩ B') + ' = ' + D(A) + ' · ' + D(B1) + ' = ' + h(A * B1), P(nA + ' ∩ B') + ' = ' + D(10 - A) + ' · ' + D(b2) + ' = ' + h((10 - A) * b2), P('B') + ' = ' + h(A * B1) + ' + ' + h((10 - A) * b2) + ' = ' + h(A * B1 + (10 - A) * b2)] }; }
    var s = f ? (A + 10 - B1) * 10 : A * (10 - B1);
    return { term: P('A') + ' = ' + D(A) + ' und ' + cP('A', 'B') + ' = ' + D(B1) + '. Gesucht ist ' + P('A ∩ ' + nB) + '.', z: ['Erster Ast: ' + P('A') + ' = ' + D(A), 'Zweiter Ast: ' + cP('A', nB) + ' = 1 ' + M + ' ' + D(B1) + ' = ' + D(10 - B1), P('A ∩ ' + nB) + ' = ' + D(A) + (f ? ' + ' : ' · ') + D(10 - B1), P('A ∩ ' + nB) + ' = ' + h(s)] };
  }
  function um(p) { var x = umZ(p, 1); return GW.fehlerAufgabe({ term: x.term, schritte: x.z, k: { tausch: 1, bezug: 3, gegen: 3, summe: 3 }[p.v], art: p.v, arten: ARTEN, richtig: umZ(p, 0).z, sig: 'um|' + JSON.stringify(p), daten: p }); }
  GW.typ({ id: 'um', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['P_A(B) und P_B(A) vertauscht', 'Falsche Bezugsgröße', '1 − P_A(B) als Wahrscheinlichkeit nach dem Ast „nicht A“ verwendet', 'Pfad addiert statt multipliziert'],
    nr: 366, titel: 'Fehler finden: bedingte Wahrscheinlichkeit', jg: 11, lb: '3', thema: TH, make: um,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['tausch', 'bezug', 'gegen', 'summe']);
        if (v === 'tausch' || v === 'bezug') { var n = r.pick([50, 80, 100, 120, 200]), k = r.int(4, 24), a = k + r.int(3, 40), b = k + r.int(3, 40); if (a === b || a + b - k >= n - 2) continue; return um({ v: v, t: [k, a - k, b - k, n - a - b + k] }); }
        var p = { v: v, a: r.int(1, 9), b1: r.int(1, 9), b2: r.int(1, 9) };
        if (v === 'gegen') { if (p.b2 === 10 - p.b1 || p.b1 === p.b2) continue; return um(p); }
        if (p.a + 10 - p.b1 >= 10) continue; return um({ v: v, a: p.a, b1: p.b1 });
      }
    } });

  /* ===== un – Entscheiden und begründen =====  p = { t, c (1…4), mix } */
  function un(p) {
    var c = p.c, x = d(Q(c, 10)), o = { sig: 'un|' + p.t + '|' + c, daten: p };
    if (p.t === 'unv') {
      o.aussage = 'Zwei Ereignisse mit ' + P('A') + ' = ' + x + ' und ' + P('B') + ' = 0,5, die nie gleichzeitig eintreten, sind stochastisch unabhängig.'; o.wahr = false;
      o.R = 'Es ist ' + P('A ∩ B') + ' = 0, aber ' + P('A') + ' · ' + P('B') + ' = ' + d(Q(c, 20)) + '.'; o.G = 'Die Ereignisse haben nichts gemeinsam, also beeinflussen sie sich nicht.';
      o.S = 'Unabhängig sind nur Ereignisse mit gleicher Wahrscheinlichkeit.'; o.warumS = 'Gleiche Wahrscheinlichkeiten sind für die Unabhängigkeit nicht nötig.';
    } else if (p.t === 'sym') {
      o.aussage = cP('A', 'B') + ' und ' + cP('B', 'A') + ' haben immer denselben Wert.'; o.wahr = false;
      o.R = 'Im Zähler steht beide Male ' + P('A ∩ B') + ', geteilt wird aber einmal durch ' + P('A') + ' und einmal durch ' + P('B') + '.'; o.G = 'Es ist egal, ob man A ∩ B oder B ∩ A schreibt.';
      o.S = 'Bedingte Wahrscheinlichkeiten sind immer größer als ' + x + '.'; o.warumS = 'Diese Behauptung stimmt nicht und hat mit dem Vergleich nichts zu tun.';
    } else if (p.t === 'geg') {
      o.aussage = 'Ist ' + cP('A', 'B') + ' = ' + x + ', dann ist ' + cP('A', nB) + ' = ' + d(Q(10 - c, 10)) + '.'; o.wahr = true;
      o.R = 'Wenn A eingetreten ist, tritt entweder B oder ' + nB + ' ein. Beide Äste nach A ergeben zusammen 1.'; o.G = 'Dafür müsste man zuerst ' + P('A') + ' kennen.';
      o.S = 'Alle Äste der zweiten Stufe ergeben zusammen 1.'; o.warumS = 'Alle vier Äste zusammen ergeben 2, nur die beiden Äste nach A ergeben 1.';
    } else if (p.t === 'geg2') {
      o.aussage = 'Ist ' + cP('A', 'B') + ' = ' + x + ', dann ist ' + cP(nA, 'B') + ' = ' + d(Q(10 - c, 10)) + '.'; o.wahr = false;
      o.R = 'Die beiden Werte gehören zu verschiedenen Teilgruppen (A und ' + nA + ') und müssen zusammen nicht 1 ergeben.'; o.G = 'A und ' + nA + ' sind Gegenereignisse, also ergeben die Werte zusammen 1.';
      o.S = cP(nA, 'B') + ' ist immer genauso groß wie ' + cP('A', 'B') + '.'; o.warumS = 'Das gilt nur, wenn A und B unabhängig sind.';
    } else if (p.t === 'unab') {
      o.aussage = 'Sind A und B unabhängig mit ' + P('A') + ' = ' + x + ' und ' + P('B') + ' = 0,5, dann sind auch A und ' + nB + ' unabhängig.'; o.wahr = true;
      o.R = P('A ∩ ' + nB) + ' = ' + x + ' ' + M + ' ' + d(Q(c, 20)) + ' = ' + d(Q(c, 20)) + ' und das ist gleich ' + P('A') + ' · ' + P(nB) + '.'; o.G = 'Das Gegenereignis ' + nB + ' hängt immer von B ab, also auch von A.';
      o.S = 'A und ' + nB + ' können nicht gleichzeitig eintreten.'; o.warumS = 'A und ' + nB + ' können sehr wohl gleichzeitig eintreten.';
    } else if (p.t === 'kl') {
      o.aussage = 'Ist ' + P('A ∩ B') + ' = ' + x + ', dann ist ' + cP('A', 'B') + ' mindestens ' + x + '.'; o.wahr = true;
      o.R = P('A ∩ B') + ' wird durch ' + P('A') + ' geteilt, und ' + P('A') + ' ist höchstens 1.'; o.G = 'Durch die zusätzliche Bedingung wird die Wahrscheinlichkeit immer kleiner.';
      o.S = 'Bei ' + P('A') + ' = 0,5 ergibt sich ' + d(Q(c, 5)) + '.'; o.warumS = 'Ein Zahlenbeispiel beweist keine allgemeine Aussage.';
    } else {
      o.aussage = 'In einer Umfrage hängen zwei Merkmale zusammen: ' + cP('A', 'B') + ' = ' + d(Q(c + 4, 10)) + ', aber ' + cP(nA, 'B') + ' = ' + x + '. Also ist A die Ursache für B.'; o.wahr = false;
      o.R = 'Die Zahlen zeigen nur einen Zusammenhang. Es kann auch umgekehrt sein oder einen gemeinsamen Grund geben.'; o.G = 'Weil B unter der Bedingung A häufiger ist, muss A die Ursache sein.';
      o.S = 'A und B sind stochastisch unabhängig.'; o.warumS = 'Die beiden Werte sind verschieden, A und B sind also abhängig.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'un', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Unvereinbar und unabhängig verwechselt', 'P_A(B) und P_Ā(B) als Gegenwahrscheinlichkeiten angesehen', 'Zusammenhang als Ursache gedeutet'],
    nr: 367, titel: 'Entscheiden und begründen: bedingt und unabhängig', jg: 11, lb: '3', thema: TH, make: un,
    gen: function (r) { return un({ t: r.pick(['unv', 'sym', 'geg', 'geg2', 'unab', 'kl', 'kaus']), c: r.int(1, 4), mix: r.int(0, 1e9) }); } });

  /* ===== uo – Umkehraufgabe: Vierfeldertafel angeben =====  p = { q (Zehntel), r: 'A'|'B' } */
  function uo(p) {
    var A = p.r === 'A', cT = A ? cP('A', 'B') : cP('B', 'A'), soll = Q(p.q, 10), felder = [1, 2, 3, 4].map(function (i) { return { id: 'f' + i, art: 'zahl', vor: '(' + i + ') =' }; });
    var k = 5 * p.q, re = 50 - k, w3 = k === 25 ? 10 : 25, t = A ? [k, re, w3, 50 - w3] : [k, w3, re, 50 - w3], tu = A ? [k, re, k, re] : [k, k, re, re];
    if (Math.abs(t[0] * t[3] - t[1] * t[2]) < 1e-9) { t[A ? 2 : 1] += 5; t[3] -= 5; }
    var m = function (t) { return { f1: h(t[0]), f2: h(t[1]), f3: h(t[2]), f4: h(t[3]) }; };
    return {
      frage: 'Eine Vierfeldertafel mit Wahrscheinlichkeiten angeben, in der ' + cT + ' = ' + d(soll) + ' ist und A und B <b>abhängig</b> sind:', term: '', bild: tafel(function (i, j) { return i < 2 && j < 2 ? lk(2 * i + j + 1) : i === 2 && j === 2 ? '1' : ''; }), felder: felder,
      tipp: 'Zuerst ' + P(p.r) + ' festlegen, zum Beispiel 0,5. Dann ' + P('A ∩ B') + ' passend berechnen und den Rest so verteilen, dass die Summe 1 ist.',
      pruefe: function (w) {
        var v = [], leer = 0;
        for (var i = 1; i <= 4; i++) { var r = GW.pruefZahl(w['f' + i], Q(0)); if (r.ungueltig) { if (r.leer) { leer++; continue; } return r; } v.push(r.z.q); }
        if (leer) return { ungueltig: true, leer: leer === 4, tipp: leer === 4 ? 'Noch nichts eingegeben.' : 'Bitte alle vier Felder ausfüllen.' };
        if (v.some(function (x) { return x.n < 0; })) return { ok: false, tipp: 'Wahrscheinlichkeiten sind nie negativ.' };
        var s = v[0].add(v[1]).add(v[2]).add(v[3]); if (!s.eq(Q(1))) return { ok: false, tipp: 'Die vier inneren Felder müssen zusammen 1 ergeben, hier ist die Summe ' + z(s) + '.' };
        var a = v[0].add(v[1]), b = v[0].add(v[2]), g = A ? a : b, an = A ? b : a;
        if (g.isZero()) return { ok: false, tipp: P(p.r) + ' darf nicht 0 sein.' };
        if (!v[0].div(g).eq(soll)) return { ok: false, tipp: !an.isZero() && v[0].div(an).eq(soll) ? 'Das passt zu ' + (A ? cP('B', 'A') : cP('A', 'B')) + '. Gefragt ist aber ' + cT + '.' : 'Hier ist ' + cT + ' = ' + z(v[0].div(g)) + ' statt ' + d(soll) + '.' };
        return a.mul(b).eq(v[0]) ? { ok: false, tipp: cT + ' stimmt. Aber ' + P('A') + ' · ' + P('B') + ' = ' + P('A ∩ B') + ', die Ereignisse sind also unabhängig. Die Werte in ' + (A ? 'Zeile ' + nA : 'Spalte ' + nB) + ' anders verteilen.' } : { ok: true };
      },
      loesung: 'z. B. (1) = ' + h(t[0]) + ', (2) = ' + h(t[1]) + ', (3) = ' + h(t[2]) + ', (4) = ' + h(t[3]),
      weg: [P(p.r) + ' = 0,5 wählen: ' + P('A ∩ B') + ' = ' + d(soll) + ' · 0,5 = ' + h(k), 'Die andere ' + (A ? 'Zeile' : 'Spalte') + ' mit der Summe 0,5 so füllen, dass dort ein anderer Anteil entsteht.', P('A') + ' · ' + P('B') + ' = ' + h(t[0] + t[1]) + ' · ' + h(t[0] + t[2]) + ' ≠ ' + h(t[0]) + ', also abhängig'],
      muster: m(t), stoer: m(tu), sig: 'uo|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'uo', op: 'angeben', afb: 'III', k: ['K2', 'K4'], fehler: ['Summe der vier Felder ist nicht 1', 'P_A(B) und P_B(A) vertauscht', 'Beide Zeilen mit demselben Anteil gefüllt (unabhängig)'],
    nr: 368, titel: 'Umkehraufgabe: Vierfeldertafel angeben', jg: 11, lb: '3', thema: TH, make: uo,
    gen: function (r) { return uo({ q: r.int(1, 9), r: r.pick(['A', 'B']) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
