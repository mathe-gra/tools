/* Grundwissen-Trainer – Jgst. 9 LB 3: Wahrscheinlichkeit verknüpfter Ereignisse (Paket 10, 12/2026)
   u1 Vierfeldertafel ergänzen, u2 Wahrscheinlichkeiten aus der Tafel, u3 Additionssatz, uz Zuordnen Text ↔ Ereignis,
   uf Fehler finden, ue Entscheiden und begründen. Kontexte frei erfunden (Umfragen), Zahlen ohne Taschenrechner.
   Vierfeldertafel: Zeilen A, Ā, gesamt; Spalten B, B̄, gesamt (Zellen v[z][s], Index 2 = gesamt).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var nA = '<span class="ov">A</span>', nB = '<span class="ov">B</span>';
  var ZE = ['A', nA, 'gesamt'], SP = ['B', nB, 'gesamt'];
  var CTX = [
    { wer: 'Schülerinnen und Schülern der Jahrgangsstufe 9', a: 'spielt ein Instrument', na: 'spielt kein Instrument', b: 'ist in einem Sportverein', nb: 'ist in keinem Sportverein' },
    { wer: 'Schülerinnen und Schülern einer Schule', a: 'hat ein Haustier', na: 'hat kein Haustier', b: 'kommt mit dem Fahrrad zur Schule', nb: 'kommt nicht mit dem Fahrrad zur Schule' },
    { wer: 'Gästen eines Schulfests', a: 'trinkt Kaffee', na: 'trinkt keinen Kaffee', b: 'isst ein Stück Kuchen', nb: 'isst keinen Kuchen' },
    { wer: 'Besucherinnen und Besuchern einer Bücherei', a: 'leiht ein Buch aus', na: 'leiht kein Buch aus', b: 'nutzt einen Computer', nb: 'nutzt keinen Computer' },
    { wer: 'Mitgliedern eines Sportvereins', a: 'spielt Fußball', na: 'spielt nicht Fußball', b: 'geht schwimmen', nb: 'geht nicht schwimmen' }
  ];
  function legende(c) { return '<i>A</i>: Die Person ' + c.a + '. <i>B</i>: Die Person ' + c.b + '.'; }
  function voll(t) { var v = [[t[0], t[1]], [t[2], t[3]]]; v[0][2] = t[0] + t[1]; v[1][2] = t[2] + t[3]; v[2] = [t[0] + t[2], t[1] + t[3], t[0] + t[1] + t[2] + t[3]]; return v; }
  /* Tafel als HTML; zelle(z, s) → Inhalt oder null (Zahl) */
  function tafel(v, zelle) {
    var h = '<div class="wtw vfw"><table class="wt"><tr><th></th>' + SP.map(function (s) { return '<th>' + s + '</th>'; }).join('') + '</tr>';
    for (var z = 0; z < 3; z++) {
      h += '<tr><th>' + ZE[z] + '</th>';
      for (var s = 0; s < 3; s++) { var c = zelle ? zelle(z, s) : null; h += '<td' + (z === 2 || s === 2 ? ' class="sm"' : '') + '>' + (c == null ? v[z][s] : c) + '</td>'; }
      h += '</tr>';
    }
    return h + '</table></div>';
  }
  var NAME = [['A ∩ B', 'A ∩ ' + nB, 'A'], [nA + ' ∩ B', nA + ' ∩ ' + nB, nA], ['B', nB, 'gesamt']];

  /* ===== u1 – Vierfeldertafel ergänzen (M9 LB 3) =====
     p = { t: [ab, ab̄, āb, āb̄], sicht: [[z, s], …] (5 sichtbare Zellen), c } */
  // Linien der Tafel: drei Zellen, die dritte ist die Summe der ersten beiden
  var LIN = [[[0, 0], [0, 1], [0, 2], 'Zeile A'], [[1, 0], [1, 1], [1, 2], 'Zeile ' + nA], [[2, 0], [2, 1], [2, 2], 'Zeile gesamt'],
    [[0, 0], [1, 0], [2, 0], 'Spalte B'], [[0, 1], [1, 1], [2, 1], 'Spalte ' + nB], [[0, 2], [1, 2], [2, 2], 'Spalte gesamt']];
  function key(c) { return c[0] + '' + c[1]; }
  /* Lösungsreihenfolge wie im Heft: immer eine Linie mit genau einer Lücke → null, wenn das nicht aufgeht */
  function loesweg(v, sicht) {
    var bek = {}, schritte = [];
    sicht.forEach(function (c) { bek[key(c)] = 1; });
    for (var n = 0; n < 9; n++) {
      var neu = false;
      for (var i = 0; i < LIN.length && !neu; i++) {
        var L = LIN[i], fehlt = [0, 1, 2].filter(function (j) { return !bek[key(L[j])]; });
        if (fehlt.length !== 1) continue;
        var j = fehlt[0], c = L[j], a = L[(j + 1) % 3], b = L[(j + 2) % 3];
        bek[key(c)] = 1; neu = true;
        schritte.push({ c: c, lin: L[3], rech: j === 2 ? v[L[0][0]][L[0][1]] + ' + ' + v[L[1][0]][L[1][1]] : v[L[2][0]][L[2][1]] + ' ' + M + ' ' + v[(j === 0 ? L[1] : L[0])[0]][(j === 0 ? L[1] : L[0])[1]] });
      }
      if (!neu) break;
    }
    return Object.keys(bek).length === 9 ? schritte : null;
  }
  function u1(p) {
    var v = voll(p.t), c = CTX[p.c], sicht = {}, felder = [], muster = {}, nr = {};
    p.sicht.forEach(function (x) { sicht[key(x)] = 1; });
    var luecken = [];
    for (var z = 0; z < 3; z++) for (var s = 0; s < 3; s++) if (!sicht[z + '' + s]) luecken.push([z, s]);
    luecken.forEach(function (x, i) { nr[key(x)] = i + 1; felder.push({ id: 'f' + (i + 1), art: 'zahl', vor: '(' + (i + 1) + ') =' }); muster['f' + (i + 1)] = String(v[x[0]][x[1]]); });
    var bild = tafel(v, function (z, s) { return sicht[z + '' + s] ? null : '<b class="lk">(' + nr[z + '' + s] + ')</b>'; });
    var schritte = loesweg(v, p.sicht);
    var weg = schritte.map(function (x) { return '(' + nr[key(x.c)] + ') ' + x.lin + ': ' + x.rech + ' = ' + v[x.c[0]][x.c[1]]; });
    var tipp = 'In jeder Zeile und jeder Spalte ergeben die beiden Felder zusammen die Summe (gesamt). Mit einer Linie beginnen, in der nur eine Zahl fehlt.';
    return {
      frage: 'Umfrage unter ' + v[2][2] + ' ' + c.wer + '. ' + legende(c) + ' Die Vierfeldertafel vervollständigen:', term: '', bild: bild, felder: felder, tipp: tipp,
      pruefe: function (w) {
        var falsch = [], leer = 0;
        for (var i = 0; i < luecken.length; i++) {
          var x = luecken[i], r = GW.pruefZahl(w['f' + (i + 1)], Q(v[x[0]][x[1]]));
          if (r.ungueltig) { if (r.leer) { leer++; continue; } return r; }
          if (!r.ok) falsch.push(i);
        }
        if (leer === luecken.length) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (leer) return { ungueltig: true, tipp: 'Bitte alle Felder ausfüllen.' };
        if (!falsch.length) return { ok: true };
        var x0 = luecken[falsch[0]], hilf = '';
        for (var k = 0; k < LIN.length && !hilf; k++) {
          var L = LIN[k], j = [0, 1, 2].filter(function (q) { return key(L[q]) === key(x0); })[0];
          if (j == null || ![0, 1, 2].every(function (q) { return q === j || sicht[key(L[q])]; })) continue;
          var wv = function (c) { return v[c[0]][c[1]]; };
          hilf = ' Feld (' + nr[key(x0)] + ') über die ' + L[3] + ': ' + (j === 2 ? wv(L[0]) + ' + ' + wv(L[1]) : wv(L[2]) + ' ' + M + ' ' + wv(L[1 - j])) + '.';
        }
        return { ok: false, falsch: falsch.map(function (i) { return 'f' + (i + 1); }), tipp: (falsch.length === 1 ? 'Feld (' + nr[key(x0)] + ') stimmt nicht.' : 'Die Felder ' + falsch.map(function (i) { return '(' + (i + 1) + ')'; }).join(', ') + ' stimmen nicht.') + (hilf || ' ' + tipp) };
      },
      loesung: luecken.map(function (x, i) { return '(' + (i + 1) + ') ' + v[x[0]][x[1]]; }).join(' · '), weg: weg, muster: muster,
      stoer: (function () { var s = {}; for (var k in muster) s[k] = String(+muster[k] + 1); return s; })(),
      sig: 'u1|' + JSON.stringify(p), daten: { t: p.t, sicht: p.sicht, v: v, luecken: luecken, c: p.c }
    };
  }
  function zufallsTafel(r, max) {
    for (;;) { var t = [r.int(2, max), r.int(2, max), r.int(2, max), r.int(2, max)]; if (t[0] + t[1] + t[2] + t[3] <= 4 * max - 4 && new Set(t).size >= 3) return t; }
  }
  GW.typ({ id: 'u1', op: 'vervollständigen', afb: 'I', k: ['K4', 'K5'], fehler: ['Zeilen- und Spaltensummen verwechselt', 'Die Gesamtzahl als Summe aller sichtbaren Zahlen berechnet', 'Bei einer Linie subtrahiert statt addiert'],
    nr: 109, titel: 'Vierfeldertafel vervollständigen', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: u1,
    gen: function (r) {
      var alle = []; for (var z = 0; z < 3; z++) for (var s = 0; s < 3; s++) alle.push([z, s]);
      for (;;) {
        var t = zufallsTafel(r, 40), sicht = r.shuffle(alle).slice(0, 5);
        var innen = sicht.filter(function (c) { return c[0] < 2 && c[1] < 2; }).length;
        if (innen === 4 || innen === 0) continue;                       // nicht nur addieren bzw. nicht nur Summen
        if (!loesweg(voll(t), sicht)) continue;
        sicht.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        return u1({ t: t, sicht: sicht, c: r.int(0, CTX.length - 1) });
      }
    } });

  /* ===== u2 – Wahrscheinlichkeiten aus der Vierfeldertafel (M9 LB 3) =====
     p = { t, e (Ereignis), c } */
  var EREIG = {
    AB: { f: 'A ∩ B', z: function (v) { return v[0][0]; }, t: function (c) { return c.a + ' und ' + c.b; } },
    AnB: { f: 'A ∩ ' + nB, z: function (v) { return v[0][1]; }, t: function (c) { return c.a + ', ' + c.nb.replace(/^(\S+) /, '$1 aber '); } },
    nAnB: { f: nA + ' ∩ ' + nB, z: function (v) { return v[1][1]; }, t: function (c) { return c.na + ' und ' + c.nb; } },
    AuB: { f: 'A ∪ B', z: function (v) { return v[0][0] + v[0][1] + v[1][0]; }, t: function (c) { return c.a + ' oder ' + c.b + ' (oder beides)'; } },
    nA: { f: nA, z: function (v) { return v[1][2]; }, t: function (c) { return c.na; } },
    genau: { f: '(A ∩ ' + nB + ') ∪ (' + nA + ' ∩ B)', z: function (v) { return v[0][1] + v[1][0]; }, t: function () { return 'erfüllt genau eine der beiden Eigenschaften'; } },
    hoechst: { f: nA + ' ∪ ' + nB, z: function (v) { return v[0][1] + v[1][0] + v[1][1]; }, t: function () { return 'erfüllt höchstens eine der beiden Eigenschaften'; } }
  };
  function u2(p) {
    var v = voll(p.t), c = CTX[p.c], E = EREIG[p.e], g = E.z(v), N = v[2][2], P = Q(g, N), fallen = [];
    if (p.e === 'AuB') fallen.push([Q(v[0][2] + v[2][0], N), 'Die Personen in A ∩ B wurden doppelt gezählt: P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B).']);
    if (p.e === 'AB' || p.e === 'AnB') fallen.push([Q(g, v[0][2]), 'Nicht durch die Zeilensumme teilen: Gefragt ist der Anteil an <b>allen</b> ' + N + ' Personen.']);
    if (p.e === 'AB') fallen.push([Q(g, v[2][0]), 'Nicht durch die Spaltensumme teilen: Gefragt ist der Anteil an <b>allen</b> ' + N + ' Personen.']);
    if (p.e === 'nAnB') fallen.push([Q(N - v[0][0], N), 'Das ist „nicht beide“ (' + nA + ' ∪ ' + nB + '). Gesucht ist „keines von beiden“: das Feld ' + nA + ' ∩ ' + nB + '.']);
    if (p.e === 'hoechst') fallen.push([Q(v[1][1], N), 'Das ist nur „keine der beiden“. „Höchstens eine“ heißt: keine <b>oder</b> genau eine – alles außer A ∩ B.'], [Q(v[0][1] + v[1][0], N), 'Das ist nur „genau eine“. „Höchstens eine“ schließt „keine“ mit ein.']);
    if (p.e === 'genau') fallen.push([Q(v[0][2] + v[2][0], N), 'Für „genau eine“ zählen nur die Felder A ∩ ' + nB + ' und ' + nA + ' ∩ B.'], [Q(N - v[1][1], N), 'Das ist „mindestens eine“ – dabei ist A ∩ B mitgezählt.']);
    if (p.e === 'nA') fallen.push([Q(v[0][2], N), 'Das ist P(A). Gesucht ist das Gegenereignis ' + nA + '.']);
    fallen.push([Q(g), 'Das ist nur die Anzahl. Noch durch die Gesamtzahl ' + N + ' teilen.']);
    var tipp = 'P(Ereignis) = Anzahl der passenden Personen : Gesamtzahl ' + N + '. Als Bruch, Dezimalzahl oder in % eingeben.';
    var rechnung = p.e === 'AuB' ? v[0][0] + ' + ' + v[0][1] + ' + ' + v[1][0] + ' = ' + g : p.e === 'genau' ? v[0][1] + ' + ' + v[1][0] + ' = ' + g : p.e === 'hoechst' ? N + ' ' + M + ' ' + v[0][0] + ' = ' + g : String(g);
    return {
      frage: 'Umfrage unter ' + N + ' ' + c.wer + '. ' + legende(c) + ' Eine Person wird zufällig ausgewählt. Wahrscheinlichkeit für „Die Person ' + E.t(c) + '“?', term: 'P(' + E.f + ') = ?', bild: tafel(v),
      felder: [{ id: 'a', art: 'zahl', vor: 'P =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefP(w.a, P); if (r.ungueltig || r.ok || r.form) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        if (u.cmp(Q(1)) > 0) return { ok: false, tipp: 'Eine Wahrscheinlichkeit ist höchstens 1 (100 %). Prozent mit %-Zeichen eingeben.' };
        return { ok: false, tipp: 'Passende Felder der Tafel für „' + E.f + '“ suchen und addieren, dann durch ' + N + ' teilen.' };
      },
      loesung: 'P(' + E.f + ') = ' + GW.frac(g, N) + (P.d !== N ? ' = ' + GW.q(P) : ''),
      weg: ['passende Personen: ' + rechnung + ' von ' + N],
      muster: { a: P.d === 1 ? String(P.n) : P.n + '/' + P.d }, sig: 'u2|' + JSON.stringify(p), daten: { t: p.t, e: p.e, v: v },
      koll: fallen.some(function (f) { return f[0].eq(P); })
    };
  }
  GW.typ({ id: 'u2', op: 'bestimmen', afb: 'I', k: ['K4', 'K5'], fehler: ['P(A ∪ B) als P(A) + P(B) gerechnet (Schnitt doppelt)', 'Durch eine Zeilen- oder Spaltensumme statt durch die Gesamtzahl geteilt', '„Höchstens eine“ und „keine“ verwechselt'],
    nr: 110, titel: 'Wahrscheinlichkeiten aus der Vierfeldertafel', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: u2,
    gen: function (r) {
      for (;;) { var a = u2({ t: zufallsTafel(r, 30), e: r.pick(['AB', 'AnB', 'nAnB', 'AuB', 'AuB', 'nA', 'genau', 'hoechst']), c: r.int(0, CTX.length - 1) }); if (!a.koll) return a; }
    } });

  /* ===== u3 – Additionssatz (M9 LB 3) =====
     p = { a, b, s (alles in %: P(A), P(B), P(A ∩ B)), ges: 'u'|'a'|'b'|'s'|'k' } – u = P(A ∪ B), k = P(Ā ∩ B̄) */
  function u3(p) {
    var u = p.a + p.b - p.s, k = 100 - u, wert = { a: p.a, b: p.b, s: p.s, u: u, k: k }, nm = { a: 'P(A)', b: 'P(B)', s: 'P(A ∩ B)', u: 'P(A ∪ B)', k: 'P(' + nA + ' ∩ ' + nB + ')' };
    var geg = (p.ges === 'k' ? ['a', 'b', 's'] : ['a', 'b', 's', 'u'].filter(function (x) { return x !== p.ges; })).map(function (x) { return nm[x] + ' = ' + wert[x] + ' %'; });
    var soll = wert[p.ges], fallen = [];
    var formel = 'P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B)', rech;
    if (p.ges === 'u') { rech = p.a + ' % + ' + p.b + ' % ' + M + ' ' + p.s + ' % = ' + u + ' %'; fallen.push([p.a + p.b, 'Die Fälle in A ∩ B wurden doppelt gezählt: ' + M + ' P(A ∩ B) nicht vergessen.']); }
    if (p.ges === 's') { rech = 'P(A ∩ B) = P(A) + P(B) ' + M + ' P(A ∪ B) = ' + p.a + ' % + ' + p.b + ' % ' + M + ' ' + u + ' % = ' + p.s + ' %'; fallen.push([u - p.a - p.b, 'Nach P(A ∩ B) umstellen: P(A ∩ B) = P(A) + P(B) ' + M + ' P(A ∪ B).'], [p.a + p.b + u, 'Nach P(A ∩ B) umstellen: P(A ∩ B) = P(A) + P(B) ' + M + ' P(A ∪ B).']); }
    if (p.ges === 'a' || p.ges === 'b') { var o = p.ges === 'a' ? p.b : p.a; rech = nm[p.ges] + ' = P(A ∪ B) ' + M + ' ' + nm[p.ges === 'a' ? 'b' : 'a'] + ' + P(A ∩ B) = ' + u + ' % ' + M + ' ' + o + ' % + ' + p.s + ' % = ' + soll + ' %'; fallen.push([u - o - p.s, 'Beim Umstellen das Vorzeichen beachten: ' + nm[p.ges] + ' = P(A ∪ B) ' + M + ' ' + nm[p.ges === 'a' ? 'b' : 'a'] + ' <b>+</b> P(A ∩ B).'], [u - o, 'P(A ∩ B) nicht vergessen: ' + nm[p.ges] + ' = P(A ∪ B) ' + M + ' ' + nm[p.ges === 'a' ? 'b' : 'a'] + ' + P(A ∩ B).']); }
    if (p.ges === 'k') { rech = 'P(A ∪ B) = ' + p.a + ' % + ' + p.b + ' % ' + M + ' ' + p.s + ' % = ' + u + ' %, also P(' + nA + ' ∩ ' + nB + ') = 100 % ' + M + ' ' + u + ' % = ' + k + ' %'; fallen.push([100 - p.s, '„Keines von beiden“ ist das Gegenereignis von A ∪ B („mindestens eines“), nicht von A ∩ B.'], [100 - p.a - p.b, 'Erst P(A ∪ B) mit dem Additionssatz bestimmen (A ∩ B nicht doppelt abziehen), dann das Gegenereignis.'], [u, 'Das ist P(A ∪ B). Gesucht ist das Gegenereignis „keines von beiden“: 100 % ' + M + ' P(A ∪ B).']); }
    var tipp = 'Additionssatz: ' + formel + (p.ges === 'k' ? '. „Keines von beiden“ ist das Gegenereignis von A ∪ B.' : '. Nach der gesuchten Größe umstellen.');
    return {
      frage: 'Für zwei Ereignisse A und B gilt: ' + geg.join(', ') + '. Die gesuchte Wahrscheinlichkeit berechnen:', term: nm[p.ges] + ' = ?',
      felder: [{ id: 'a', art: 'zahl', vor: nm[p.ges] + ' =', nach: '%' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(soll)); if (r.ungueltig || r.ok) return r; var x = r.z.q;
        if (x.eq(Q(soll, 100))) return { ok: false, form: true, tipp: 'Richtiger Wert als Dezimalzahl – hier bitte in Prozent angeben: ' + soll + '.' };
        for (var i = 0; i < fallen.length; i++) if (x.eq(Q(fallen[i][0]))) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: nm[p.ges] + ' = ' + soll + ' %', weg: [formel, rech], muster: { a: String(soll) }, sig: 'u3|' + JSON.stringify(p), daten: p,
      koll: fallen.some(function (f) { return f[0] === soll; })
    };
  }
  GW.typ({ id: 'u3', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['P(A ∩ B) beim Addieren nicht abgezogen', 'Beim Umstellen das Vorzeichen von P(A ∩ B) falsch', '„Keines von beiden“ als Gegenereignis von A ∩ B genommen'],
    nr: 111, titel: 'Additionssatz', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: u3,
    gen: function (r) {
      for (;;) {
        var a = 5 * r.int(2, 16), b = 5 * r.int(2, 16), s = 5 * r.int(1, 12);
        if (s >= Math.min(a, b) || a + b - s > 95 || a === b) continue;
        var x = u3({ a: a, b: b, s: s, ges: r.pick(['u', 'u', 's', 'a', 'b', 'k', 'k']) });
        if (!x.koll) return x;
      }
    } });

  /* ===== uz – Zuordnen: Beschreibung ↔ Ereignis (M9 LB 3) =====
     p = { f: [4 Formen; die letzte bleibt übrig], c, mix } */
  var FORM = {
    AB: { f: 'A ∩ B', t: function (c) { return 'Die Person ' + c.a + ' und ' + c.b + '.'; } },
    AuB: { f: 'A ∪ B', t: function (c) { return 'Die Person ' + c.a + ' oder ' + c.b + ' (mindestens eines von beidem).'; } },
    nAnB: { f: nA + ' ∩ ' + nB, t: function (c) { return 'Die Person ' + c.na + ' und ' + c.nb + '.'; } },
    AnB: { f: 'A ∩ ' + nB, t: function (c) { return 'Die Person ' + c.a + ', ' + c.nb.replace(/^(\S+) /, '$1 aber ') + '.'; } },
    nAB: { f: nA + ' ∩ B', t: function (c) { return 'Die Person ' + c.b + ', ' + c.na.replace(/^(\S+) /, '$1 aber ') + '.'; } },
    genau: { f: '(A ∩ ' + nB + ') ∪ (' + nA + ' ∩ B)', t: function () { return 'Genau eines der beiden trifft auf die Person zu.'; } },
    hoechst: { f: nA + ' ∪ ' + nB, t: function () { return 'Höchstens eines der beiden trifft auf die Person zu.'; } }
  };
  function uz(p) {
    var c = CTX[p.c];
    return GW.zuordAufgabe(GW.rng(p.mix), {
      frage: legende(c) + ' Jeder Beschreibung das passende Ereignis zuordnen (eines bleibt übrig):',
      links: p.f.slice(0, 3).map(function (k) { return FORM[k].t(c); }),
      rechts: p.f.map(function (k, i) { return { h: FORM[k].f, zu: i < 3 ? i : -1 }; }),
      tipp: '„und“ ↔ Schnittmenge ∩, „oder (mindestens eines)“ ↔ Vereinigung ∪, „nicht“ ↔ Strich über dem Buchstaben. „Höchstens eines“ heißt „nicht beide“.',
      weg: p.f.slice(0, 3).map(function (k, i) { return '(' + (i + 1) + ') ' + FORM[k].f; }).concat([FORM[p.f[3]].f + ' passt zu keiner Beschreibung.']),
      sig: 'uz|' + JSON.stringify([p.f, p.c]), daten: p });
  }
  GW.typ({ id: 'uz', op: 'zuordnen', afb: 'II', k: ['K4', 'K6'], fehler: ['„oder“ als „entweder – oder“ verstanden', '„höchstens eines“ und „keines“ verwechselt', 'Schnitt und Vereinigung verwechselt'],
    nr: 112, titel: 'Zuordnen: Beschreibung und Ereignis', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: uz,
    gen: function (r) { return uz({ f: r.shuffle(Object.keys(FORM)).slice(0, 4), c: r.int(0, CTX.length - 1), mix: r.int(0, 1e9) }); } });

  /* ===== uf – Fehler finden: verknüpfte Ereignisse (M9 LB 3) =====
     p = { v: 'formel' (P(A), P(B), P(A ∩ B) in % → P(Ā ∩ B̄)) | 'tafel' (Anzahlen → P(A ∪ B)), a, b, s, n, err } */
  var ARTEN_U = [{ w: 'doppelt', h: 'Schnittmenge doppelt gezählt' }, { w: 'gegen', h: 'Falsches Gegenereignis gebildet' }, { w: 'nenner', h: 'Durch die falsche Gesamtzahl geteilt' }, { w: 'rechnen', h: 'Rechenfehler' }];
  function ufZ(p, err) {
    if (p.v === 'formel') {
      var u = err === 'doppelt' ? p.a + p.b : p.a + p.b - p.s, u2 = err === 'rechnen' ? u + 10 : u;
      return [err === 'doppelt' ? 'P(A ∪ B) = P(A) + P(B) = ' + p.a + ' % + ' + p.b + ' %' : 'P(A ∪ B) = P(A) + P(B) ' + M + ' P(A ∩ B) = ' + p.a + ' % + ' + p.b + ' % ' + M + ' ' + p.s + ' %',
        'P(A ∪ B) = ' + u2 + ' %',
        err === 'gegen' ? 'P(' + nA + ' ∩ ' + nB + ') = 100 % ' + M + ' P(A ∩ B)' : 'P(' + nA + ' ∩ ' + nB + ') = 100 % ' + M + ' P(A ∪ B)',
        'P(' + nA + ' ∩ ' + nB + ') = ' + (err === 'gegen' ? 100 - p.s : 100 - u2) + ' %'];
    }
    var g = err === 'doppelt' ? p.a + p.b : p.a + p.b - p.s, g2 = err === 'rechnen' ? g + 10 : g, N = err === 'nenner' ? p.a + p.b : p.n;   // typischer Fehler: durch |A| + |B| statt durch alle geteilt
    return ['Anzahl für A ∪ B: ' + (err === 'doppelt' ? p.a + ' + ' + p.b : p.a + ' + ' + p.b + ' ' + M + ' ' + p.s), '= ' + g2,
      'P(A ∪ B) = ' + GW.frac(g2, N), (g2 * 1000 % N ? '≈ ' : '= ') + GW.zahl(Math.round(g2 * 1000 / N) / 10) + ' %'];
  }
  function uf(p) {
    var term = p.v === 'formel' ? 'Gegeben: P(A) = ' + p.a + ' %, P(B) = ' + p.b + ' %, P(A ∩ B) = ' + p.s + ' %. Gesucht: P(' + nA + ' ∩ ' + nB + '), also „keines von beiden“.'
      : 'Von ' + p.n + ' Personen gehören ' + p.a + ' zu A, ' + p.b + ' zu B und ' + p.s + ' zu A ∩ B. Gesucht: P(A ∪ B) für eine zufällig gewählte Person.';
    var k = { doppelt: 1, rechnen: 2, gegen: 3, nenner: 3 }[p.err];
    return GW.fehlerAufgabe({ term: term, schritte: ufZ(p, p.err), k: k, art: p.err, arten: ARTEN_U, richtig: ufZ(p, ''), sig: 'uf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'uf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Schnittmenge doppelt gezählt', '„Keines von beiden“ als Gegenereignis von A ∩ B', 'Durch eine Teilsumme statt durch die Gesamtzahl geteilt'],
    nr: 113, titel: 'Fehler finden: verknüpfte Ereignisse', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: uf,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['formel', 'tafel']), p = { v: v };
        if (v === 'formel') { p.a = 5 * r.int(4, 12); p.b = 5 * r.int(4, 12); p.s = 5 * r.int(1, 6); p.err = r.pick(['doppelt', 'gegen', 'rechnen']); if (p.s >= Math.min(p.a, p.b) || p.a + p.b - p.s > 80 || p.a === p.b) continue; }
        else { p.n = r.pick([20, 25, 40, 50, 60, 80, 100]); p.a = r.int(4, p.n / 2); p.b = r.int(4, p.n / 2); p.s = r.int(1, Math.min(p.a, p.b) - 1); p.err = r.pick(['doppelt', 'nenner', 'rechnen']); if (p.a + p.b + 10 > p.n || p.a === p.b) continue; }
        return uf(p);
      }
    } });

  /* ===== ue – Entscheiden und begründen: verknüpfte Ereignisse (M9 LB 3) ===== */
  function ue(p) {
    var o = { sig: 'ue|' + JSON.stringify(p), daten: p };
    if (p.t === 'add') {
      o.aussage = 'Für zwei Ereignisse A und B gilt immer P(A ∪ B) = P(A) + P(B).'; o.wahr = false;
      o.R = 'Liegen Ergebnisse in A ∩ B, werden sie so doppelt gezählt. Beispiel: P(A) = ' + p.a + ' %, P(B) = ' + p.b + ' % ergäbe ' + (p.a + p.b) + ' %' + (p.a + p.b > 100 ? ' – mehr als 100 %.' : ', obwohl die Ereignisse sich überschneiden können.');
      o.G = '„oder“ bedeutet bei Wahrscheinlichkeiten immer „addieren“.';
      o.S = 'Bei unvereinbaren Ereignissen (A ∩ B leer) stimmt die Formel.';
      o.warumS = 'Das stimmt, zeigt aber nicht, dass sie <b>immer</b> gilt. Allgemein muss P(A ∩ B) abgezogen werden.';
    } else if (p.t === 'schnitt') {
      o.aussage = 'P(A ∩ B) ist nie größer als P(A).'; o.wahr = true;
      o.R = 'Jedes Ergebnis aus A ∩ B gehört auch zu A – die Schnittmenge ist ein Teil von A.';
      o.G = 'Im Schnitt kommen die Ergebnisse von A und B zusammen, er kann also größer sein.';
      o.S = 'Wahrscheinlichkeiten liegen immer zwischen 0 und 1.';
      o.warumS = 'Das stimmt, vergleicht aber nicht P(A ∩ B) mit P(A).';
    } else if (p.t === 'gegen') {
      o.aussage = 'Das Gegenereignis von „A und B“ ist „weder A noch B“.'; o.wahr = false;
      o.R = 'Das Gegenereignis von A ∩ B ist „nicht beide“ (' + nA + ' ∪ ' + nB + '). Wer nur A erfüllt, gehört weder zu A ∩ B noch zu „weder A noch B“.';
      o.G = 'Beim Gegenereignis wird jedes „A“ zu „nicht A“ – also wird aus „A und B“ „nicht A und nicht B“.';
      o.S = '„Weder A noch B“ ist das Feld ' + nA + ' ∩ ' + nB + ' der Vierfeldertafel.';
      o.warumS = 'Das stimmt, zeigt aber nicht, was alles zum Gegenereignis von A ∩ B gehört.';
    } else if (p.t === 'unv') {
      o.aussage = 'Wenn P(A) = ' + p.a + ' % und P(B) = ' + p.b + ' % ist, können A und B nicht unvereinbar sein.'; o.wahr = true;
      o.R = 'Wären sie unvereinbar, wäre P(A ∪ B) = ' + p.a + ' % + ' + p.b + ' % = ' + (p.a + p.b) + ' % – mehr als 100 %.';
      o.G = 'Unvereinbar bedeutet nur, dass A und B nicht gleichzeitig eintreten – das geht bei allen Wahrscheinlichkeiten.';
      o.S = 'Beide Ereignisse sind wahrscheinlicher als ihr Gegenereignis.';
      o.warumS = 'Das stimmt, sagt aber nichts darüber, ob A und B gleichzeitig eintreten müssen.';
    } else {   // mind
      o.aussage = '„Mindestens eines von A und B“ ist das Gegenereignis von „weder A noch B“.'; o.wahr = true;
      o.R = 'Jedes Ergebnis erfüllt entweder keines von beiden oder mindestens eines – nie beides zugleich und nie keines davon. A ∪ B und ' + nA + ' ∩ ' + nB + ' ergänzen sich zu allen Ergebnissen.';
      o.G = 'Das Gegenereignis von „mindestens eines“ ist „höchstens eines“.';
      o.S = 'P(A ∪ B) ist mindestens so groß wie P(A).';
      o.warumS = 'Das stimmt, sagt aber nichts über das Gegenereignis.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ue', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['P(A ∪ B) = P(A) + P(B) für alle Ereignisse angenommen', 'Gegenereignis von „A und B“ als „weder A noch B“', '„mindestens eines“ und „höchstens eines“ verwechselt'],
    nr: 114, titel: 'Entscheiden und begründen: verknüpfte Ereignisse', jg: 9, lb: '3', thema: 'Verknüpfte Ereignisse', make: ue,
    gen: function (r) {
      var t = r.pick(['add', 'add', 'schnitt', 'gegen', 'gegen', 'unv', 'mind']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'add') { p.a = 10 * r.int(3, 7); p.b = 10 * r.int(3, 8); }
      if (t === 'unv') { do { p.a = 5 * r.int(8, 16); p.b = 5 * r.int(6, 14); } while (p.a + p.b <= 100); }
      return ue(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
