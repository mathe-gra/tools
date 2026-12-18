/* Grundwissen-Trainer – Daten und Zufall (Themen-Ausbau Paket 5).
   LehrplanPLUS: M7 LB 4 Kenngrößen von Daten (Mittelwert, Median, Spannweite, Quartile, Boxplot; vergleichende Aussagen),
   M8 LB 5 Laplace-Experimente (Laplace-Wahrscheinlichkeit, Zählprinzip, Abgrenzung von Nicht-Laplace-Experimenten).
   Typen nr 59–64 (M7 LB 4): d1 Kenngrößen, d2 Quartile/Boxplot, df Fehler finden, de Entscheiden, dz Zuordnen Liste ↔ Boxplot, du Umkehraufgabe.
   Typen nr 65–70 (M8 LB 5): w1 Laplace-Wahrscheinlichkeit, w2 Zählprinzip, wf Fehler finden, we Entscheiden, wz Zuordnen, wu Umkehraufgabe.
   Quartile wie im Lambacher Schweizer Bayern 7 (Kap. VI, Entscheidung Luca 15.12.2026): Der Median zerlegt die geordnete Liste in einen
   unteren und einen oberen Block und gehört zu keinem der beiden; q₁ = Median des unteren, q₃ = Median des oberen Blocks.
   Andere Festlegungen (Median zu beiden Blöcken, „mindestens 25 %“-Regel) erscheinen nur als typischer Fehler mit Tipp.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, z = GW.zahl;
  function r1(x) { return Math.round(x * 10) / 10; }
  function summe(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s; }
  function sortiert(a) { return a.slice().sort(function (u, v) { return u - v; }); }
  function medianS(s) { var n = s.length; return n % 2 ? Q(s[(n - 1) / 2]) : Q(s[n / 2 - 1] + s[n / 2], 2); }
  function median(a) { return medianS(sortiert(a)); }
  function mittel(a) { return Q(summe(a), a.length); }
  function liste(a) { return a.map(function (v) { return z(v); }).join('; '); }
  function nett(q) { return (q.n * 100) % q.d === 0; }   // höchstens zwei Nachkommastellen
  /* Quartile nach vier gängigen Festlegungen; eindeutig, wenn alle gleich */
  function quartilAlle(s, oben) {
    var n = s.length, h = Math.floor(n / 2), c = Math.ceil(n / 2), out = [];
    out.push(medianS(oben ? s.slice(c) : s.slice(0, h)));          // Hälften ohne Median
    out.push(medianS(oben ? s.slice(h) : s.slice(0, c)));          // Hälften mit Median
    var p = oben ? 0.75 : 0.25, np = n * p;
    out.push(np % 1 === 0 ? Q(s[np - 1] + s[np], 2) : Q(s[Math.ceil(np) - 1]));   // empirisches Quantil
    out.push(Q(s[Math.ceil(np) - 1]));                              // „mindestens 25 % ≤ q“
    return out;
  }
  function kenn(a) { var s = sortiert(a); return { min: s[0], q1: quartilAlle(s, false)[0], med: medianS(s), q3: quartilAlle(s, true)[0], max: s[s.length - 1] }; }
  function val(v) { return GW.istQ(v) ? v.val() : v; }

  /* mehrere Zahlfelder prüfen (wie proport.js): f = [{ id, soll, fallen(u) → Tipp | '', tipp }] */
  function mehrere(w, f, pr) {
    pr = pr || GW.pruefZahl;
    var r = f.map(function (x) { return pr(w[x.id], x.soll); });
    var leer = r.filter(function (x) { return x.ungueltig; });
    if (leer.length) {
      if (leer.length === r.length && leer.every(function (x) { return x.leer; })) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
      var e = leer.filter(function (x) { return !x.leer; })[0];
      return e || { ungueltig: true, tipp: 'Bitte alle Felder ausfüllen.' };
    }
    var falsch = [];
    f.forEach(function (x, i) { if (!r[i].ok) falsch.push(i); });
    if (!falsch.length) return { ok: true };
    var i0 = falsch[0], t = f[i0].fallen ? f[i0].fallen(r[i0].z.q) : '';
    return { ok: false, falsch: falsch.map(function (i) { return f[i].id; }), tipp: t || f[i0].tipp };
  }
  function falle(L) { return function (u) { for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return L[i][1]; return ''; }; }
  function kollidiert(soll, L) { return L.some(function (x) { return x[0].eq(soll); }); }

  /* ---------- Boxplot als SVG: f = { min, q1, med, q3, max }, Achse mit Strichen je 1 und Zahlen je 2, 5 oder 10 ---------- */
  function achse(mn, mx) {
    var sp = mx - mn, lab = sp <= 14 ? 2 : sp <= 30 ? 5 : 10;
    var lo = Math.floor((mn - 1) / lab) * lab; if (mn >= 0 && lo < 0) lo = 0;   // keine negativen Achsenwerte, wenn alle Daten ≥ 0
    return { lo: lo, hi: Math.ceil((mx + 1) / lab) * lab, lab: lab };
  }
  function boxplot(f, ax, klein) {
    var W = klein ? 250 : 360, L = 16, R = 16, k = (W - L - R) / (ax.hi - ax.lo), g = '';
    function X(v) { return r1(L + (val(v) - ax.lo) * k); }
    var yA = 80;
    g += '<line class="ax" x1="' + L + '" y1="' + yA + '" x2="' + (W - R) + '" y2="' + yA + '"/>';
    for (var v = ax.lo; v <= ax.hi; v++) {
      var gr = v % ax.lab === 0;
      if (ax.lab === 10 && v % 2 && !gr) continue;
      g += '<line class="tk" x1="' + X(v) + '" y1="' + yA + '" x2="' + X(v) + '" y2="' + (yA + (gr ? 8 : 4)) + '"/>';
      if (gr) g += '<text class="nb" x="' + X(v) + '" y="' + (yA + 25) + '" text-anchor="middle">' + v + '</text>';
    }
    g += '<line class="wh" x1="' + X(f.min) + '" y1="40" x2="' + X(f.q1) + '" y2="40"/><line class="wh" x1="' + X(f.q3) + '" y1="40" x2="' + X(f.max) + '" y2="40"/>';
    g += '<line class="wh" x1="' + X(f.min) + '" y1="28" x2="' + X(f.min) + '" y2="52"/><line class="wh" x1="' + X(f.max) + '" y1="28" x2="' + X(f.max) + '" y2="52"/>';
    g += '<rect class="bx" x="' + X(f.q1) + '" y="20" width="' + r1(X(f.q3) - X(f.q1)) + '" height="40"/>';
    g += '<line class="md" x1="' + X(f.med) + '" y1="20" x2="' + X(f.med) + '" y2="60"/>';
    return '<svg class="bp" viewBox="0 12 ' + W + ' 100" role="img" aria-label="Boxplot über einer Zahlengeraden von ' + ax.lo + ' bis ' + ax.hi + '">' + g + '</svg>';
  }
  GW.svgBoxplot = boxplot;

  var CTX = [
    { t: 'Tore pro Spiel in einer Saison', lo: 0, hi: 7 }, { t: 'Punkte in einem Test (höchstens 20)', lo: 3, hi: 20 },
    { t: 'Schulweg in Minuten', lo: 4, hi: 35 }, { t: 'Weitsprung in dm', lo: 28, hi: 46 },
    { t: 'gelesene Bücher im letzten Jahr', lo: 0, hi: 15 }, { t: 'Temperatur um 7 Uhr in °C', lo: -4, hi: 9 }
  ];

  /* ===== d1 – Mittelwert, Median, Spannweite einer Urliste (M7 LB 4, Mittelwert aus M6 LB 3) ===== */
  function d1(p) {
    var a = p.a, n = a.length, s = sortiert(a), S = summe(a), M = mittel(a), Md = medianS(s), sw = Q(s[n - 1] - s[0]);
    var um = n % 2 ? Q(a[(n - 1) / 2]) : Q(a[n / 2 - 1] + a[n / 2], 2);
    var LM = [[Q(S), 'Das ist die Summe der Werte. Noch durch die Anzahl n = ' + n + ' teilen.'], [Q(S, n - 1), 'Durch die Anzahl der Werte teilen: Es sind n = ' + n + ' Werte.'],
      [Q(S, n + 1), 'Durch die Anzahl der Werte teilen: Es sind n = ' + n + ' Werte.'], [Md, 'Das ist der Median. Der Mittelwert ist Summe : Anzahl.']];
    var LZ = [[um, 'Erst die Werte der Größe nach ordnen, dann den mittleren Wert nehmen.'], [M, 'Das ist der Mittelwert. Der Median ist der Wert in der Mitte der geordneten Liste.']];
    if (n % 2 === 0) { LZ.push([Q(s[n / 2 - 1]), 'Bei gerader Anzahl gibt es zwei mittlere Werte – der Median liegt genau dazwischen: (a + b) : 2.']); LZ.push([Q(s[n / 2]), 'Bei gerader Anzahl gibt es zwei mittlere Werte – der Median liegt genau dazwischen: (a + b) : 2.']); }
    var LS = [[Q(s[n - 1]), 'Spannweite = größter Wert − kleinster Wert.'], [Q(Math.abs(a[n - 1] - a[0])), 'Nicht letzter minus erster Wert der Liste, sondern größter minus kleinster Wert.']];
    if (s[0] !== 0) LS.push([Q(s[n - 1] + s[0]), 'Die Spannweite ist eine Differenz: größter Wert − kleinster Wert.']);
    var mitte = n % 2 ? 'Median = Wert in der Mitte (' + (n + 1) / 2 + '. Stelle) = ' + z(Md) : 'Median = Mitte zwischen ' + n / 2 + '. und ' + (n / 2 + 1) + '. Wert = (' + z(s[n / 2 - 1]) + ' + ' + z(s[n / 2]) + ') : 2 = ' + z(Md);
    return {
      frage: 'Datenliste (' + CTX[p.c].t + '): Mittelwert (arithmetisches Mittel), Median und Spannweite bestimmen:', term: liste(a),
      felder: [{ id: 'm', art: 'zahl', vor: 'Mittelwert:' }, { id: 'z', art: 'zahl', vor: 'Median:' }, { id: 's', art: 'zahl', vor: 'Spannweite:' }],
      tipp: 'Mittelwert = Summe : Anzahl. Median: Liste ordnen, mittlerer Wert. Spannweite = größter − kleinster Wert.',
      pruefe: function (w) {
        return mehrere(w, [{ id: 'm', soll: M, tipp: 'Mittelwert = Summe aller Werte : Anzahl der Werte.', fallen: falle(LM) },
          { id: 'z', soll: Md, tipp: 'Median: Werte der Größe nach ordnen, dann der Wert in der Mitte.', fallen: falle(LZ) },
          { id: 's', soll: sw, tipp: 'Spannweite = größter Wert − kleinster Wert.', fallen: falle(LS) }]);
      },
      loesung: 'Mittelwert ' + z(M) + ', Median ' + z(Md) + ', Spannweite ' + z(sw),
      weg: ['Geordnet: ' + liste(s) + '  (n = ' + n + ')', 'Mittelwert = ' + z(S) + ' : ' + n + ' = ' + z(M), mitte, 'Spannweite = ' + z(s[n - 1]) + ' − ' + GW.zk(s[0]) + ' = ' + z(sw)],
      muster: { m: z(M), z: z(Md), s: z(sw) }, sig: 'd1|' + JSON.stringify(p), daten: p,
      koll: kollidiert(M, LM) || kollidiert(Md, LZ) || kollidiert(sw, LS) || M.eq(Md)
    };
  }
  GW.typ({ id: 'd1', op: 'bestimmen', afb: 'I', k: ['K5', 'K4'], fehler: ['Median aus der ungeordneten Liste abgelesen', 'Bei gerader Anzahl nur einen der beiden mittleren Werte genommen', 'Spannweite als größten Wert bzw. letzter − erster Wert angegeben', 'Durch falsche Anzahl geteilt'],
    nr: 59, titel: 'Mittelwert, Median und Spannweite', jg: 7, lb: '4', thema: 'Daten', make: d1,
    gen: function (r) {
      for (;;) {
        var c = r.int(0, CTX.length - 1), C = CTX[c], n = r.int(5, 10), a = [];
        for (var i = 0; i < n; i++) a.push(r.int(C.lo, C.hi));
        if ((summe(a) * 10) % n) continue;
        var o = d1({ c: c, a: a }); if (!o.koll) return o;
      }
    } });

  /* ===== d2 – Quartile berechnen bzw. am Boxplot ablesen (M7 LB 4) ===== */
  function d2(p) {
    if (p.v === 'liste') {
      var a = p.a, s = sortiert(a), n = s.length, K = kenn(a), h = Math.floor(n / 2), c = Math.ceil(n / 2);
      var un = s.slice(0, h), ob = s.slice(c);
      var uq1 = medianS(a.slice(0, h)), uq3 = medianS(a.slice(c)), vq1 = median(a.slice(0, h)), vq3 = median(a.slice(c));
      var L1 = [[K.q3, 'Vertauscht: q₁ ist das untere Quartil – es liegt unter dem Median.'], [uq1, 'Erst die ganze Liste der Größe nach ordnen, dann den unteren Block betrachten.'], [vq1, 'Erst die ganze Liste der Größe nach ordnen, dann den unteren Block betrachten.'], [Q(s[0]), 'q₁ ist nicht der kleinste Wert, sondern der Median des unteren Blocks.']];
      var L3 = [[K.q1, 'Vertauscht: q₃ ist das obere Quartil – es liegt über dem Median.'], [uq3, 'Erst die ganze Liste der Größe nach ordnen, dann den oberen Block betrachten.'], [vq3, 'Erst die ganze Liste der Größe nach ordnen, dann den oberen Block betrachten.'], [Q(s[n - 1]), 'q₃ ist nicht der größte Wert, sondern der Median des oberen Blocks.']];
      var ohneMed = 'Der Median gehört zu keinem der beiden Blöcke: Der untere Block sind nur die Werte links vom Median, der obere nur die rechts davon.';
      quartilAlle(s, false).slice(1).forEach(function (q) { if (!q.eq(K.q1)) L1.push([q, ohneMed]); });
      quartilAlle(s, true).slice(1).forEach(function (q) { if (!q.eq(K.q3)) L3.push([q, ohneMed]); });
      var LZ = [[medianS(a), 'Erst die Werte der Größe nach ordnen, dann den mittleren Wert nehmen.'], [mittel(a), 'Das ist der Mittelwert. Gesucht ist der Median (Wert in der Mitte der geordneten Liste).']];
      return {
        frage: 'Datenliste: unteres Quartil q₁, Median und oberes Quartil q₃ bestimmen:', term: liste(a),
        felder: [{ id: 'a', art: 'zahl', vor: 'q₁ =' }, { id: 'z', art: 'zahl', vor: 'Median:' }, { id: 'b', art: 'zahl', vor: 'q₃ =' }],
        tipp: 'Liste ordnen. Der Median zerlegt sie in einen unteren und einen oberen Block (er selbst gehört zu keinem). q₁ = Median des unteren Blocks, q₃ = Median des oberen Blocks.',
        pruefe: function (w) {
          return mehrere(w, [{ id: 'a', soll: K.q1, tipp: 'q₁ = Median des unteren Blocks der geordneten Liste.', fallen: falle(L1) },
            { id: 'z', soll: K.med, tipp: 'Median = Wert in der Mitte der geordneten Liste.', fallen: falle(LZ) },
            { id: 'b', soll: K.q3, tipp: 'q₃ = Median des oberen Blocks der geordneten Liste.', fallen: falle(L3) }]);
        },
        loesung: 'q₁ = ' + z(K.q1) + ', Median ' + z(K.med) + ', q₃ = ' + z(K.q3),
        weg: ['Geordnet: ' + liste(s) + '  (n = ' + n + ')', 'Median = ' + z(K.med), 'unterer Block (links vom Median, ohne ihn): ' + liste(un) + ' ⇒ q₁ = ' + z(K.q1), 'oberer Block (rechts vom Median, ohne ihn): ' + liste(ob) + ' ⇒ q₃ = ' + z(K.q3)],
        muster: { a: z(K.q1), z: z(K.med), b: z(K.q3) }, sig: 'd2|' + JSON.stringify(p), daten: p,
        koll: kollidiert(K.q1, L1) || kollidiert(K.q3, L3) || kollidiert(K.med, LZ)
      };
    }
    var f = p.f, ax = achse(f.min, f.max), oben = p.o, qq = oben ? f.q3 : f.q1, qn = oben ? 'q₃' : 'q₁', sw = f.max - f.min;
    var LZ2 = [[Q(f.q1 + f.q3, 2), 'Der Median ist der Strich im Kasten – nicht unbedingt die Mitte des Kastens.']];
    var LQ = [[Q(oben ? f.q1 : f.q3), 'Vertauscht: ' + (oben ? 'q₃ ist der rechte Rand des Kastens.' : 'q₁ ist der linke Rand des Kastens.')], [Q(oben ? f.max : f.min), 'Die Antennen enden beim ' + (oben ? 'größten' : 'kleinsten') + ' Wert. ' + qn + ' ist der ' + (oben ? 'rechte' : 'linke') + ' Rand des Kastens.'], [Q(f.med), 'Das ist der Median (Strich im Kasten).']];
    var LS = [[Q(f.q3 - f.q1), 'Das ist die Breite des Kastens. Spannweite = größter − kleinster Wert (Enden der Antennen).'], [Q(f.max), 'Spannweite = größter Wert − kleinster Wert.']];
    return {
      frage: 'Am Boxplot ablesen: Median, ' + (oben ? 'oberes Quartil q₃' : 'unteres Quartil q₁') + ' und Spannweite der Daten:', term: '', bild: boxplot(f, ax),
      felder: [{ id: 'z', art: 'zahl', vor: 'Median:' }, { id: 'q', art: 'zahl', vor: qn + ' =' }, { id: 's', art: 'zahl', vor: 'Spannweite:' }],
      tipp: 'Kasten von q₁ bis q₃, Strich im Kasten = Median, Antennen bis zum kleinsten und größten Wert.',
      pruefe: function (w) {
        return mehrere(w, [{ id: 'z', soll: Q(f.med), tipp: 'Median = Strich im Kasten.', fallen: falle(LZ2) },
          { id: 'q', soll: Q(qq), tipp: qn + ' = ' + (oben ? 'rechter' : 'linker') + ' Rand des Kastens.', fallen: falle(LQ) },
          { id: 's', soll: Q(sw), tipp: 'Spannweite = größter − kleinster Wert (Enden der Antennen).', fallen: falle(LS) }]);
      },
      loesung: 'Median ' + f.med + ', ' + qn + ' = ' + qq + ', Spannweite ' + sw,
      weg: ['Kasten von q₁ = ' + f.q1 + ' bis q₃ = ' + f.q3 + ', Strich im Kasten: Median = ' + f.med, 'Antennen von ' + f.min + ' bis ' + f.max + ' ⇒ Spannweite = ' + f.max + ' − ' + f.min + ' = ' + sw],
      muster: { z: String(f.med), q: String(qq), s: String(sw) }, sig: 'd2|' + JSON.stringify(p), daten: p
    };
  }
  function genFuenf(r, mn) {   // fünf ganzzahlige Kennwerte, Median nicht in der Mitte des Kastens
    for (;;) {
      var g = [r.int(1, 8), r.int(1, 7), r.int(1, 7), r.int(1, 8)], t = summe(g);
      if (t < 10 || t > 26 || g[1] === g[2]) continue;
      var a = mn === undefined ? r.int(1, 20) : mn;
      return { min: a, q1: a + g[0], med: a + g[0] + g[1], q3: a + g[0] + g[1] + g[2], max: a + t };
    }
  }
  function genQListe(r, n, lo, hi) {
    for (;;) {
      var a = []; for (var i = 0; i < n; i++) a.push(r.int(lo, hi));
      var s = sortiert(a);
      var K = kenn(a);
      if (K.q1.cmp(K.med) < 0 && K.med.cmp(K.q3) < 0 && K.min < K.q1.val() && K.q3.val() < K.max) return a;
    }
  }
  GW.typ({ id: 'd2', op: 'bestimmen, ablesen', afb: 'I', k: ['K4', 'K5'], fehler: ['Quartile aus der ungeordneten Liste bestimmt', 'q₁ und q₃ vertauscht', 'Median als Mitte des Kastens abgelesen', 'Spannweite mit der Breite des Kastens verwechselt'],
    nr: 60, titel: 'Quartile und Boxplot', jg: 7, lb: '4', thema: 'Daten', make: d2,
    gen: function (r) {
      if (r.chance(0.5)) { for (;;) { var o = d2({ v: 'liste', a: genQListe(r, r.pick([7, 8, 9, 11, 12]), 0, 20) }); if (!o.koll) return o; } }
      return d2({ v: 'box', f: genFuenf(r), o: r.chance(0.5) });
    } });

  /* ===== df – Fehler finden: Median und Mittelwert (M7 LB 4) ===== */
  var ARTEN_D = [{ w: 'ordnen', h: 'Liste nicht richtig geordnet' }, { w: 'mitte', h: 'Falschen Wert als Mitte genommen' }, { w: 'rechnen', h: 'Rechenfehler' }, { w: 'anzahl', h: 'Durch die falsche Anzahl geteilt' }];
  function schritteD(a, o) {   // o = { swap, mitte, medPlus, sumPlus, teiler }
    var n = a.length, L = sortiert(a), S = [];
    if (o.swap !== undefined) { var t = L[o.swap]; L[o.swap] = L[o.swap + 1]; L[o.swap + 1] = t; }
    S.push('Geordnet: ' + liste(L));
    if (n % 2) {
      var k = o.mitte ? (n + 1) / 2 - 1 : (n + 1) / 2;
      S.push('Median: n = ' + n + ' (ungerade), Wert an ' + k + '. Stelle: ' + z(L[k - 1]));
    } else if (o.mitte) S.push('Median: n = ' + n + ' (gerade), Wert an ' + n / 2 + '. Stelle: ' + z(L[n / 2 - 1]));
    else S.push('Median: n = ' + n + ' (gerade), Mitte zwischen ' + n / 2 + '. und ' + (n / 2 + 1) + '. Wert: (' + z(L[n / 2 - 1]) + ' + ' + z(L[n / 2]) + ') : 2 = ' + z(Q(L[n / 2 - 1] + L[n / 2], 2).add(Q(o.medPlus || 0))));
    var Su = summe(L) + (o.sumPlus || 0);
    S.push('Summe: ' + L.map(function (v) { return z(v); }).join(' + ') + ' = ' + Su);
    var T = o.teiler || n;
    S.push('Mittelwert: ' + Su + ' : ' + T + ' = ' + z(Q(Su, T)));
    return S;
  }
  function df(p) {
    var a = p.a, n = a.length, o = {}, k;
    if (p.err === 'ordnen') { o.swap = p.i; k = 1; }
    else if (p.err === 'mitte') { o.mitte = true; k = 2; }
    else if (p.err === 'anzahl') { o.teiler = p.t; k = 4; }
    else if (p.wo === 'med') { o.medPlus = p.d; k = 2; }
    else { o.sumPlus = p.d; k = 3; }
    return GW.fehlerAufgabe({ term: 'Datenliste: ' + liste(a) + ' – Median und Mittelwert bestimmen', schritte: schritteD(a, o), k: k, art: p.err, arten: ARTEN_D, richtig: schritteD(a, {}),
      sig: 'df|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  GW.typ({ id: 'df', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Median ohne vollständiges Ordnen bestimmt', 'Bei gerader Anzahl nur einen mittleren Wert genommen', 'Beim Mittelwert durch die falsche Anzahl geteilt'],
    nr: 61, titel: 'Fehler finden: Median und Mittelwert', jg: 7, lb: '4', thema: 'Daten', make: df,
    gen: function (r) {
      for (;;) {
        var n = r.int(5, 8), a = []; for (var i = 0; i < n; i++) a.push(r.int(1, 20));
        var s = sortiert(a), S = summe(a);
        if (!nett(Q(S, n))) continue;
        var p = { a: a, err: r.pick(['ordnen', 'mitte', 'mitte', 'rechnen', 'anzahl']) };
        if (p.err === 'ordnen') {
          var j = n % 2 ? (n - 1) / 2 : n / 2;   // mittleren Wert mit dem Nachbarn tauschen → Median ändert sich
          if (s[j] === s[j + 1]) continue; p.i = j;
        } else if (p.err === 'mitte') {
          if (n % 2 ? s[(n - 1) / 2 - 1] === s[(n - 1) / 2] : s[n / 2 - 1] === s[n / 2]) continue;
        } else if (p.err === 'anzahl') {
          p.t = r.pick([n - 1, n + 1]); if (!nett(Q(S, p.t))) continue;
        } else {
          p.wo = n % 2 === 0 && r.chance(0.4) ? 'med' : 'sum';
          p.d = p.wo === 'med' ? r.pick([-1, 1, 2]) : r.pick([-10, -2, -1, 1, 2, 10]);
          if (p.wo === 'sum' && !nett(Q(S + p.d, n))) continue;
        }
        return df(p);
      }
    } });

  /* ===== de – Entscheiden und begründen: Kenngrößen und Boxplot (M7 LB 4) ===== */
  function de(p) {
    var o = { sig: 'de|' + JSON.stringify(p), daten: p }, bild = '';
    if (p.t === 'ausr') {
      var a = p.a, s = sortiert(a), mx = s[s.length - 1], b = a.map(function (v) { return v === mx ? p.neu : v; }), Md = median(a), m1 = mittel(a), m2 = mittel(b);
      o.aussage = 'In der Datenliste ' + liste(a) + ' wird der größte Wert ' + mx + ' durch ' + p.neu + ' ersetzt. Dann ändert sich ' + (p.z === 'med' ? 'der Median.' : 'der Mittelwert.');
      if (p.z === 'med') {
        o.wahr = false;
        o.R = 'Der Median ist der Wert in der Mitte der geordneten Liste. ' + p.neu + ' steht wieder am Ende – der Median bleibt ' + z(Md) + '.';
        o.G = 'Wenn ein Wert viel größer wird, werden auch alle Mittelwerte größer.';
        o.S = 'Der Mittelwert wird größer.';
        o.warumS = 'Das stimmt, sagt aber nichts über den Median. Entscheidend ist, welcher Wert in der Mitte der geordneten Liste steht.';
      } else {
        o.wahr = true;
        o.R = 'Die Summe wird um ' + (p.neu - mx) + ' größer, also auch der Mittelwert: vorher ' + z(m1) + ', nachher ' + z(m2) + '.';
        o.G = 'Der Median bleibt gleich (' + z(Md) + '), also bleibt auch der Mittelwert gleich.';
        o.S = p.neu + ' ist viel größer als die anderen Werte.';
        o.warumS = 'Das stimmt, zeigt aber noch nicht, dass sich der Mittelwert ändert. Entscheidend ist, dass sich die Summe ändert.';
      }
    } else if (p.t === 'gleich') {
      o.aussage = 'Mittelwert und Median einer Datenliste sind immer gleich.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: ' + liste(p.a) + ' hat den Median ' + z(median(p.a)) + ', aber den Mittelwert ' + z(mittel(p.a)) + '.';
      o.G = 'Beide Kenngrößen geben die Mitte der Daten an.';
      o.S = 'Median und Mittelwert werden verschieden berechnet.';
      o.warumS = 'Verschieden berechnet heißt nicht verschiedenes Ergebnis – bei 1; 2; 3 sind beide 2. Erst ein Gegenbeispiel widerlegt die Aussage.';
    } else {
      var f = p.f; bild = boxplot(f, achse(f.min, f.max));
      if (p.t === 'kasten') {
        o.aussage = 'Beim Boxplot ist der Teil des Kastens ' + (p.l ? 'links' : 'rechts') + ' vom Median länger. Also liegen zwischen ' + (p.l ? f.q1 + ' und ' + f.med : f.med + ' und ' + f.q3) + ' mehr Werte als zwischen ' + (p.l ? f.med + ' und ' + f.q3 : f.q1 + ' und ' + f.med) + '.';
        o.wahr = false;
        o.R = 'In beiden Teilen des Kastens liegt etwa ein Viertel der Werte. Ein längerer Teil heißt nur, dass die Werte dort weiter auseinanderliegen.';
        o.G = 'Im längeren Teil ist mehr Platz, also liegen dort mehr Werte.';
        o.S = 'Der Median liegt nicht in der Mitte des Kastens.';
        o.warumS = 'Das stimmt, sagt aber nichts darüber, wie viele Werte in den beiden Teilen liegen.';
      } else if (p.t === 'haelfte') {
        o.aussage = 'Nach dem Boxplot liegt etwa die Hälfte der Werte zwischen ' + f.q1 + ' und ' + f.q3 + '.';
        o.wahr = true;
        o.R = f.q1 + ' und ' + f.q3 + ' sind die Quartile q₁ und q₃. Dazwischen liegen die mittleren 50 % der Werte.';
        o.G = 'Der Kasten ist kürzer als die Hälfte des ganzen Boxplots, also liegt darin weniger als die Hälfte der Werte.';
        o.S = 'Der Median ' + f.med + ' liegt zwischen ' + f.q1 + ' und ' + f.q3 + '.';
        o.warumS = 'Das stimmt, zeigt aber nicht, wie viele Werte dort liegen. Entscheidend ist: Der Kasten reicht von q₁ bis q₃.';
      } else if (p.t === 'viertel') {
        o.aussage = 'Nach dem Boxplot ist etwa ein Viertel der Werte größer als ' + f.med + '.';
        o.wahr = false;
        o.R = f.med + ' ist der Median. Er teilt die geordnete Liste in zwei Hälften: Etwa die Hälfte der Werte ist größer als ' + f.med + '.';
        o.G = 'Größer als q₃ = ' + f.q3 + ' ist etwa ein Viertel der Werte – das gilt dann auch für ' + f.med + '.';
        o.S = 'Der größte Wert ist ' + f.max + '.';
        o.warumS = 'Das stimmt, sagt aber nichts über den Anteil der Werte über ' + f.med + '.';
      } else {   // dreiviertel
        o.aussage = 'Nach dem Boxplot sind etwa drei Viertel der Werte größer als ' + f.q1 + '.';
        o.wahr = true;
        o.R = f.q1 + ' ist das untere Quartil q₁: Darunter liegt etwa ein Viertel der Werte, darüber etwa drei Viertel.';
        o.G = 'Der Kasten beginnt bei ' + f.q1 + ' – rechts davon liegt nur die Hälfte der Werte.';
        o.S = f.q1 + ' ist kleiner als der Median.';
        o.warumS = 'Das stimmt, zeigt aber nicht, dass es drei Viertel sind. Entscheidend: Unter q₁ liegt ein Viertel der Werte.';
      }
    }
    o.weg = [o.R];
    var A = GW.entscheidAufgabe(GW.rng(p.mix), o);
    if (bild) A.bild = bild;
    return A;
  }
  GW.typ({ id: 'de', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K4'], fehler: ['Median und Mittelwert gleichgesetzt', 'Ausreißer verändern auch den Median (angenommen)', 'Länge eines Boxplot-Teils als Anzahl der Werte gedeutet'],
    nr: 62, titel: 'Entscheiden und begründen: Kenngrößen und Boxplot', jg: 7, lb: '4', thema: 'Daten', make: de,
    gen: function (r) {
      var t = r.pick(['ausr', 'ausr', 'gleich', 'kasten', 'haelfte', 'viertel', 'dreiviertel']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'ausr') {
        for (;;) {
          var n = r.int(5, 7), a = []; for (var i = 0; i < n; i++) a.push(r.int(1, 12));
          var mx = Math.max.apply(null, a); if (a.filter(function (v) { return v === mx; }).length > 1) continue;
          var neu = mx * 10; if (!nett(mittel(a)) || !nett(Q(summe(a) + neu - mx, n))) continue;
          p.a = a; p.neu = neu; p.z = r.chance(0.5) ? 'med' : 'mit'; break;
        }
      } else if (t === 'gleich') {
        for (;;) { var b = [r.int(1, 5), r.int(5, 9), r.int(10, 30)]; if (summe(b) % 3 === 0 && !median(b).eq(mittel(b))) { p.a = r.shuffle(b); break; } }
      } else {
        for (;;) {
          var f = genFuenf(r);
          if (t === 'kasten') { p.l = f.med - f.q1 > f.q3 - f.med; }
          if (t === 'haelfte' && 2 * (f.q3 - f.q1) >= f.max - f.min) continue;
          p.f = f; break;
        }
      }
      return de(p);
    } });

  /* ===== dz – Zuordnen: Datenliste ↔ Boxplot (M7 LB 4) ===== */
  function gleichK(K1, K2) { return K1.min === K2.min && K1.max === K2.max && K1.q1.eq(K2.q1) && K1.med.eq(K2.med) && K1.q3.eq(K2.q3); }
  function deutlich(K1, K2) { return Math.abs(K1.min - K2.min) >= 2 || Math.abs(K1.max - K2.max) >= 2 || Math.abs(K1.q1.val() - K2.q1.val()) >= 2 || Math.abs(K1.med.val() - K2.med.val()) >= 2 || Math.abs(K1.q3.val() - K2.q3.val()) >= 2; }
  function dz(p) {
    var Ks = p.l.map(kenn).concat([kenn(p.x)]);
    var mn = Math.min.apply(null, Ks.map(function (K) { return K.min; })), mx = Math.max.apply(null, Ks.map(function (K) { return K.max; })), ax = achse(mn, mx);
    var rechts = Ks.map(function (K, i) { return { h: boxplot(K, ax, true), zu: i < 3 ? i : -1 }; });
    var weg = p.l.map(function (a, i) { var K = Ks[i]; return '(' + (i + 1) + ') geordnet ' + liste(sortiert(a)) + ': kleinster Wert ' + K.min + ', q₁ = ' + z(K.q1) + ', Median ' + z(K.med) + ', q₃ = ' + z(K.q3) + ', größter Wert ' + K.max; });
    weg.push('Der übrige Boxplot passt zu keiner Liste.');
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jeder Datenliste den passenden Boxplot zuordnen (ein Boxplot bleibt übrig):', links: p.l.map(liste), rechts: rechts, bildKarten: true,
      tipp: 'Jede Liste ordnen: kleinster und größter Wert (Antennen), Median (Strich), q₁ und q₃ (Kasten) – und mit den Boxplots vergleichen.',
      weg: weg, sig: 'dz|' + JSON.stringify([p.l, p.x]), daten: p });
  }
  GW.typ({ id: 'dz', op: 'zuordnen', afb: 'II', k: ['K4', 'K5'], fehler: ['Nur kleinsten und größten Wert verglichen', 'Median bzw. Quartile aus der ungeordneten Liste bestimmt'],
    nr: 63, titel: 'Zuordnen: Datenliste und Boxplot', jg: 7, lb: '4', thema: 'Daten', make: dz,
    gen: function (r) {
      for (;;) {
        var l = [0, 1, 2].map(function () { return genQListe(r, r.pick([7, 8, 9]), 0, 20); }), Ks = l.map(kenn);
        var mm = Ks[0];   // übriger Boxplot: gleiche Enden wie Liste 1, aber anderer Kasten
        var x = genQListe(r, l[0].length, mm.min, mm.max), Kx = kenn(x);
        if (Kx.min !== mm.min || Kx.max !== mm.max) continue;
        var alle = Ks.concat([Kx]), ok = true;
        for (var i = 0; i < 4 && ok; i++) for (var j = i + 1; j < 4; j++) if (gleichK(alle[i], alle[j]) || !deutlich(alle[i], alle[j])) { ok = false; break; }
        if (ok) return dz({ l: l, x: x, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== du – Umkehraufgabe: Datenliste mit vorgegebenen Kenngrößen (M7 LB 4) ===== */
  var IDS5 = ['a', 'b', 'c', 'd', 'e'];
  function du(p) {
    var m = p.m, M = p.M, sw = p.s, mu = p.mu;
    var frage = 'Eine Datenliste aus <b>fünf ganzen Zahlen</b> angeben, deren Median ' + m + ' und deren Mittelwert ' + M + (sw ? ' ist und deren Spannweite ' + sw + ' beträgt:' : ' ist:');
    return {
      frage: frage, term: '', felder: IDS5.map(function (id, i) { return { id: id, art: 'zahl', vor: (i + 1) + '. Wert:' }; }),
      tipp: 'Mittelwert ' + M + ' bei 5 Werten: Die Summe muss 5 · ' + M + ' = ' + 5 * M + ' sein. Der Median ist der mittlere der fünf geordneten Werte.',
      pruefe: function (w) {
        var v = [], leer = 0;
        for (var i = 0; i < 5; i++) {
          var x = GW.pruefZahl(w[IDS5[i]], Q(0));
          if (x.ungueltig) { if (x.leer) { leer++; continue; } return x; }
          v.push(x.z.q);
        }
        if (leer === 5) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (leer) return { ungueltig: true, tipp: 'Bitte alle fünf Felder ausfüllen.' };
        if (v.some(function (q) { return !q.isInt(); })) return { ok: false, tipp: 'Bitte ganze Zahlen eingeben.' };
        var s = v.map(function (q) { return q.n; }).sort(function (a, b) { return a - b; }), S = summe(s);
        if (s[2] !== m) return { ok: false, tipp: 'Probe: Geordnet ' + liste(s) + ' – der mittlere Wert ist ' + z(s[2]) + ', nicht ' + m + '. Zwei Werte müssen höchstens ' + m + ' sein, zwei mindestens ' + m + '.' };
        if (S !== 5 * M) return { ok: false, tipp: 'Probe: Summe ' + S + ', Mittelwert ' + S + ' : 5 = ' + z(Q(S, 5)) + '. Für den Mittelwert ' + M + ' muss die Summe ' + 5 * M + ' sein.' };
        if (sw && s[4] - s[0] !== sw) return { ok: false, tipp: 'Probe: Spannweite ' + z(s[4]) + ' − ' + GW.zk(s[0]) + ' = ' + z(s[4] - s[0]) + ', nicht ' + sw + '.' };
        return { ok: true };
      },
      loesung: 'z. B. ' + liste(mu) + ' (jede passende Liste zählt)',
      weg: ['Summe = 5 · ' + M + ' = ' + 5 * M + '; der mittlere Wert der geordneten Liste ist ' + m + '.' + (sw ? ' Größter − kleinster Wert = ' + sw + '.' : ''), 'z. B. ' + liste(mu) + ': Summe ' + summe(mu) + ', Median ' + mu[2] + (sw ? ', Spannweite ' + (mu[4] - mu[0]) : '') + ' ✓'],
      muster: { a: String(mu[0]), b: String(mu[1]), c: String(mu[2]), d: String(mu[3]), e: String(mu[4]) }, stoer: { a: String(m), b: String(m), c: String(m), d: String(m), e: String(m) },
      sig: 'du|' + JSON.stringify([m, M, sw]), daten: { m: m, M: M, s: sw }
    };
  }
  GW.typ({ id: 'du', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Summe nicht als 5 · Mittelwert erkannt', 'Median als einen beliebigen Wert statt als mittleren Wert der geordneten Liste gesetzt'],
    nr: 64, titel: 'Umkehraufgabe: Datenliste zu Median und Mittelwert', jg: 7, lb: '4', thema: 'Daten', make: du,
    gen: function (r) {
      for (;;) {
        var m = r.int(3, 12), d = r.intNZ(-3, 4), M = m + d, sw = r.chance(0.5) ? r.int(8, 20) : 0, mu = null;
        if (M < 1) continue;
        if (!sw) {
          mu = d > 0 ? [m - 2, m - 1, m, m + 1, 5 * M - (4 * m - 2)] : [5 * M - (4 * m + 2), m - 1, m, m + 1, m + 2];
          if (mu[0] < 0 || mu[4] < m + 1 || mu[0] > m - 1) continue;
        } else {   // x1 ≤ x2 ≤ m ≤ x4 ≤ x5, x5 = x1 + sw, Summe 5M
          for (var x1 = Math.max(0, m - sw); x1 <= m && !mu; x1++) {
            var x5 = x1 + sw; if (x5 < m) continue;
            var rest = 5 * M - x1 - m - x5;
            for (var x2 = x1; x2 <= m; x2++) { var x4 = rest - x2; if (x4 >= m && x4 <= x5) { mu = [x1, x2, m, x4, x5]; break; } }
          }
          if (!mu) continue;
        }
        return du({ m: m, M: M, s: sw, mu: mu });
      }
    } });

  /* ===================== M8 LB 5 Laplace-Experimente ===================== */
  /* Ereignisse bei Zahlen 1 … N (Würfel: N = 6 „Augenzahl“, Glücksrad: „Zahl“) */
  var PRIM = [2, 3, 5, 7, 11];
  function ereignis(art, k, N, wort) {
    var f, t;
    if (art === 'gt') { t = 'größer als ' + k; f = function (x) { return x > k; }; }
    else if (art === 'lt') { t = 'kleiner als ' + k; f = function (x) { return x < k; }; }
    else if (art === 'le') { t = 'höchstens ' + k; f = function (x) { return x <= k; }; }
    else if (art === 'ge') { t = 'mindestens ' + k; f = function (x) { return x >= k; }; }
    else if (art === 'vf') { t = 'ein Vielfaches von ' + k; f = function (x) { return x % k === 0; }; }
    else if (art === 'prim') { t = 'eine Primzahl'; f = function (x) { return PRIM.indexOf(x) >= 0; }; }
    else if (art === 'quad') { t = 'eine Quadratzahl'; f = function (x) { return [1, 4, 9].indexOf(x) >= 0; }; }
    else if (art === 'zwei') { t = 'zweistellig'; f = function (x) { return x >= 10; }; }
    else if (art === 'ug') { t = 'ungerade'; f = function (x) { return x % 2 === 1; }; }
    else if (art === 'nicht') { t = 'nicht ' + k; f = function (x) { return x !== k; }; }
    else { t = '1 oder ' + N; f = function (x) { return x === 1 || x === N; }; }
    var g = 0; for (var x = 1; x <= N; x++) if (f(x)) g++;
    return { t: wort + ' ist ' + t, g: g, m: N, art: art, k: k };
  }
  function zufallsEreignis(r, N) {
    var wort = N === 6 ? 'Augenzahl' : 'Zahl', arten = ['gt', 'lt', 'le', 'ge', 'vf', 'prim', 'quad', 'ug', 'nicht', 'oder'];
    if (N >= 10) arten.push('zwei');
    var art = r.pick(arten), k = 0;
    if (art === 'vf') k = r.pick(N === 6 ? [3] : [3, 4, 5]);
    else if (art === 'nicht') k = r.int(1, N);
    else if (art === 'gt') k = r.int(1, N - 2);
    else if (art === 'le') k = r.int(2, N - 2);
    else if (art === 'lt') k = r.int(3, N);
    else if (art === 'ge') k = r.int(3, N - 1);
    return ereignis(art, k, N, wort);
  }
  function situation(N) { return N === 6 ? 'Ein fairer Würfel wird einmal geworfen.' : 'Ein Glücksrad hat ' + N + ' gleich große Felder mit den Zahlen 1 bis ' + N + '. Es wird einmal gedreht.'; }
  var SKAT = 'Aus einem gut gemischten Skatblatt wird eine Karte gezogen (32 Karten: Kreuz, Pik, Herz, Karo mit je 7, 8, 9, 10, Bube, Dame, König, Ass).';
  var SKATE = [['Die Karte ist ein Herz.', 8], ['Die Karte ist ein Ass.', 4], ['Die Karte ist eine Dame oder ein König.', 8], ['Die Karte ist ein Bube, eine Dame oder ein König.', 12], ['Die Karte ist die Herz-Dame.', 1], ['Die Karte ist ein rotes Ass.', 2], ['Die Karte ist kein Herz.', 24]];
  /* Wahrscheinlichkeit lesen: Bruch, Dezimalzahl oder Prozent („25 %“) */
  GW.pruefP = function (e, soll) { return pruefP(e, soll); };   // auch für Jgst. 9 (ereign.js)
  function pruefP(e, soll) {
    var s = GW.norm(e), pr = /%\s*$/.test(s), r = GW.pruefZahl(s, pr ? soll.mul(Q(100)) : soll);
    if (pr && r.z) r = { ok: r.ok, z: { q: r.z.q.div(Q(100)), art: r.z.art } };
    else if (r.ok && r.z.art === 'bruch' && GW.ggt(r.z.z, r.z.n) !== 1)   // Entscheidung Luca 15.12.: volle Punktzahl erst gekürzt
      return { ok: false, form: true, z: r.z, tipp: 'Richtiger Wert – für die volle Punktzahl noch vollständig kürzen: ' + r.z.z + ' und ' + r.z.n + ' haben den gemeinsamen Teiler ' + GW.ggt(r.z.z, r.z.n) + '.' };
    return r;
  }
  function pTxt(q) { return GW.q(q); }
  function pMuster(q) { return q.d === 1 ? String(q.n) : q.n + '/' + q.d; }

  /* ===== w1 – Laplace-Wahrscheinlichkeit P(E) = günstig : möglich (M8 LB 5) ===== */
  function w1(p) {
    var situ, ev, g, m, extra = [];
    if (p.s === 'z') { var E = ereignis(p.art, p.k, p.N, p.N === 6 ? 'Augenzahl' : 'Zahl'); situ = situation(p.N); ev = E.t; g = E.g; m = p.N; }
    else if (p.s === 'u') {
      situ = 'In einer Urne liegen ' + p.r + ' rote, ' + p.b + ' blaue und ' + p.gr + ' grüne Kugel' + (p.gr === 1 ? '' : 'n') + '. Eine Kugel wird zufällig gezogen.'; m = p.r + p.b + p.gr;
      ev = ['Die Kugel ist rot.', 'Die Kugel ist nicht blau.', 'Die Kugel ist rot oder grün.', 'Die Kugel ist grün.'][p.e];
      g = [p.r, p.r + p.gr, p.r + p.gr, p.gr][p.e];
      extra.push([Q(1, 3), 'Nicht durch die Anzahl der Farben teilen: Die Kugeln sind gleich wahrscheinlich, nicht die Farben. P = günstige Kugeln : alle Kugeln.']);
    } else { situ = SKAT; ev = SKATE[p.e][0]; g = SKATE[p.e][1]; m = 32; }
    ev = ev.replace(/\.$/, '');
    var P = Q(g, m), L = [[Q(g, m - g), 'Nicht durch die ungünstigen Ergebnisse teilen: P = günstige : <b>alle</b> möglichen Ergebnisse.'], [Q(m, g), 'Kehrwert: P = günstige : mögliche Ergebnisse (eine Wahrscheinlichkeit ist höchstens 1).'],
      [Q(m - g, m), 'Das ist die Wahrscheinlichkeit des Gegenereignisses. Gezählt werden die Ergebnisse, bei denen „' + ev + '“ eintritt.'], [Q(g), 'Das ist nur die Anzahl der günstigen Ergebnisse – noch durch die Anzahl aller möglichen (' + m + ') teilen.']].concat(extra);
    return {
      frage: situ + ' Die Wahrscheinlichkeit für das Ereignis „' + ev + '“ bestimmen:', term: '',
      felder: [{ id: 'a', art: 'zahl', vor: 'P =' }],
      tipp: 'Laplace-Experiment: P(E) = Anzahl günstige Ergebnisse : Anzahl mögliche Ergebnisse. Als Bruch, Dezimalzahl oder in % eingeben.',
      pruefe: function (w) {
        var r = pruefP(w.a, P); if (r.ungueltig || r.ok || r.form) return r; var u = r.z.q;
        for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return { ok: false, tipp: L[i][1] };
        if (u.cmp(Q(1)) > 0) return { ok: false, tipp: 'Eine Wahrscheinlichkeit liegt zwischen 0 und 1 (bzw. 0 % und 100 %). Prozent mit %-Zeichen eingeben.' };
        return { ok: false, tipp: 'Günstige Ergebnisse genau zählen: ' + g + ' von ' + m + '?' };
      },
      loesung: 'P = ' + GW.frac(g, m) + (Q(g, m).d !== m ? ' = ' + pTxt(P) : ''),
      weg: ['mögliche Ergebnisse (gleich wahrscheinlich): ' + m, 'günstig für „' + ev + '“: ' + g, 'P = ' + GW.frac(g, m) + (P.d !== m ? ' = ' + pTxt(P) : '')],
      muster: { a: pMuster(P) }, sig: 'w1|' + JSON.stringify(p), daten: p, koll: kollidiert(P, L)
    };
  }
  GW.typ({ id: 'w1', op: 'berechnen', afb: 'I', k: ['K3', 'K5'], fehler: ['Günstige durch ungünstige statt durch alle Ergebnisse geteilt', 'Gegenereignis berechnet', 'Bei der Urne durch die Anzahl der Farben geteilt'],
    nr: 65, titel: 'Laplace-Wahrscheinlichkeit berechnen', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: w1,
    gen: function (r) {
      for (;;) {
        var t = r.next(), p;
        if (t < 0.5) { var N = r.pick([6, 6, 8, 10, 12]), E = zufallsEreignis(r, N); if (E.g < 1 || E.g >= N) continue; p = { s: 'z', N: N, art: E.art, k: E.k }; }
        else if (t < 0.8) { p = { s: 'u', r: r.int(1, 9), b: r.int(1, 9), gr: r.int(1, 9), e: r.int(0, 3) }; }
        else p = { s: 'k', e: r.int(0, SKATE.length - 1) };
        var o = w1(p); if (!o.koll) return o;
      }
    } });

  /* ===== w2 – Zählprinzip und zweistufige Laplace-Experimente (M8 LB 5) ===== */
  function paare(s) { var L = []; for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) if (i + j === s) L.push('(' + i + '|' + j + ')'); return L; }
  function w2(p) {
    var frage, soll, L, weg, feld = { id: 'a', art: 'zahl', vor: 'Anzahl:' }, prob = false;
    if (p.v === 'komb') {
      var drei = p.c > 0;
      frage = p.k === 0 ? 'Mia hat ' + p.a + ' T-Shirts' + (drei ? ', ' + p.b + ' Hosen und ' + p.c + ' Paar Schuhe.' : ' und ' + p.b + ' Hosen.') + ' Wie viele verschiedene Kombinationen aus T-Shirt' + (drei ? ', Hose und Schuhen' : ' und Hose') + ' sind möglich?'
        : 'Eine Kantine bietet ' + p.a + ' Vorspeisen' + (drei ? ', ' + p.b + ' Hauptgerichte und ' + p.c + ' Nachspeisen' : ' und ' + p.b + ' Hauptgerichte') + ' an. Wie viele verschiedene Menüs aus Vorspeise' + (drei ? ', Hauptgericht und Nachspeise' : ' und Hauptgericht') + ' kann man zusammenstellen?';
      soll = Q(p.a * p.b * (drei ? p.c : 1));
      L = [[Q(p.a + p.b + (drei ? p.c : 0)), 'Nicht addieren: Zu jeder Wahl auf der ersten Stufe passt jede Wahl auf der nächsten – Zählprinzip: multiplizieren.']];
      weg = ['Zählprinzip: ' + p.a + ' · ' + p.b + (drei ? ' · ' + p.c : '') + ' = ' + z(soll)];
    } else if (p.v === 'schloss') {
      var zf = p.z === 10 ? 'den Ziffern 0 bis 9' : 'den Ziffern 1 bis ' + p.z;
      frage = 'Ein Zahlenschloss hat ' + p.n + ' Ringe mit je ' + zf + '. Wie viele verschiedene Zahlencodes gibt es?';
      soll = Q(Math.pow(p.z, p.n));
      L = [[Q(p.z * p.n), 'Nicht Ziffern mal Ringe: Für jeden Ring gibt es ' + p.z + ' Möglichkeiten, also ' + Array(p.n + 1).join(p.z + ' · ').slice(0, -3) + '.'], [Q(p.z + p.n), 'Zählprinzip: Die Möglichkeiten der Ringe werden multipliziert.']];
      weg = ['Zählprinzip: ' + Array(p.n + 1).join(p.z + ' · ').slice(0, -3) + ' = ' + z(soll)];
    } else if (p.v === 'muenzeN') {
      frage = 'Eine Münze wird ' + p.n + '-mal geworfen. Wie viele verschiedene Ergebnisse (Folgen aus Kopf und Zahl) gibt es?';
      soll = Q(Math.pow(2, p.n));
      L = [[Q(2 * p.n), 'Nicht 2 · ' + p.n + ': Bei jedem Wurf verdoppelt sich die Anzahl der Folgen – Zählprinzip: 2 · 2 · … · 2.'], [Q(p.n + 1), 'Das ist die Anzahl der möglichen „Anzahlen Kopf“. Gefragt sind alle Folgen wie KZK – Zählprinzip: 2 · 2 · … · 2.']];
      weg = ['Zählprinzip: ' + Array(p.n + 1).join('2 · ').slice(0, -3) + ' = ' + z(soll)];
    } else {
      prob = true; feld = { id: 'a', art: 'zahl', vor: 'P =' };
      if (p.v === 'pasch') {
        frage = 'Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für einen Pasch (zwei gleiche Augenzahlen)?';
        soll = Q(6, 36); L = [[Q(1, 36), 'Es gibt nicht nur einen Pasch: (1|1), (2|2), …, (6|6) – also 6 von 36 Ergebnissen.'], [Q(1, 11), 'Zählprinzip: 6 · 6 = 36 gleich wahrscheinliche Ergebnisse.']];
        weg = ['mögliche Ergebnisse: 6 · 6 = 36 Paare', 'Pasch: (1|1), (2|2), (3|3), (4|4), (5|5), (6|6) → 6', 'P = ' + GW.frac(6, 36) + ' = ' + pTxt(soll)];
      } else if (p.v === 'summe') {
        var PL = paare(p.s), un = PL.filter(function (x) { var u = x.match(/\d/g); return +u[0] <= +u[1]; }).length;
        frage = 'Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme ' + p.s + '?';
        soll = Q(PL.length, 36); L = [[Q(1, 11), 'Die Augensummen 2 bis 12 sind nicht gleich wahrscheinlich. Gleich wahrscheinlich sind die 36 Paare (1|1), (1|2), …'], [Q(un, 36), 'Reihenfolge beachten: (1|3) und (3|1) sind verschiedene Ergebnisse.'], [Q(PL.length, 11), 'Es gibt 6 · 6 = 36 gleich wahrscheinliche Paare – durch 36 teilen.']];
        weg = ['mögliche Ergebnisse: 6 · 6 = 36 Paare', 'Augensumme ' + p.s + ': ' + PL.join(', ') + ' → ' + PL.length, 'P = ' + GW.frac(PL.length, 36) + (soll.d !== 36 ? ' = ' + pTxt(soll) : '')];
      } else {   // Münze n-mal, genau k-mal Kopf
        var nn = p.n, kk = p.k, gg = [1, nn, nn * (nn - 1) / 2, 1][kk === nn ? 3 : kk];
        frage = 'Eine Münze wird ' + (nn === 2 ? 'zweimal' : 'dreimal') + ' geworfen. Wie groß ist die Wahrscheinlichkeit, dass ' + (kk === nn ? (nn === 2 ? 'beide Male' : 'alle drei Male') + ' Kopf' : 'genau ' + (kk === 1 ? 'einmal' : 'zweimal') + ' Kopf') + ' fällt?';
        soll = Q(gg, Math.pow(2, nn)); L = [[Q(1, nn + 1), 'Die Anzahlen „0-, 1-, …-mal Kopf“ sind nicht gleich wahrscheinlich. Gleich wahrscheinlich sind die ' + Math.pow(2, nn) + ' Folgen wie KZ' + (nn === 3 ? 'K' : '') + '.']].concat(gg > 1 ? [[Q(1, Math.pow(2, nn)), 'Reihenfolge beachten: Es gibt ' + gg + ' Folgen mit genau ' + kk + '-mal Kopf.']] : []);
        var folgen = nn === 2 ? ['KK', 'KZ', 'ZK', 'ZZ'] : ['KKK', 'KKZ', 'KZK', 'ZKK', 'KZZ', 'ZKZ', 'ZZK', 'ZZZ'];
        var gut = folgen.filter(function (f) { return f.split('K').length - 1 === kk; });
        weg = ['mögliche Ergebnisse: ' + Array(nn + 1).join('2 · ').slice(0, -3) + ' = ' + Math.pow(2, nn) + ' (' + folgen.join(', ') + ')', 'günstig: ' + gut.join(', ') + ' → ' + gg, 'P = ' + GW.frac(gg, Math.pow(2, nn)) + (soll.d !== Math.pow(2, nn) ? ' = ' + pTxt(soll) : '')];
      }
    }
    L = L.filter(function (x) { return x[1]; });
    return {
      frage: frage, term: '', felder: [feld],
      tipp: prob ? 'Erst alle gleich wahrscheinlichen Ergebnisse zählen (Zählprinzip), dann die günstigen. P = günstig : möglich.' : 'Zählprinzip: Die Anzahlen der Möglichkeiten auf den einzelnen Stufen werden multipliziert.',
      pruefe: function (w) {
        var r = (prob ? pruefP : GW.pruefZahl)(w.a, soll); if (r.ungueltig || r.ok || r.form) return r; var u = r.z.q;
        for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return { ok: false, tipp: L[i][1] };
        if (prob && u.cmp(Q(1)) > 0) return { ok: false, tipp: 'Eine Wahrscheinlichkeit liegt zwischen 0 und 1. Prozent mit %-Zeichen eingeben.' };
        return { ok: false, tipp: prob ? 'Alle Ergebnisse systematisch aufschreiben (z. B. als Paare), dann die günstigen zählen.' : 'Zählprinzip: multiplizieren, z. B. mit einem Baumdiagramm überlegen.' };
      },
      loesung: (prob ? 'P = ' + pTxt(soll) : 'Anzahl: ' + z(soll)), weg: weg,
      muster: { a: prob ? pMuster(soll) : String(soll.n) }, sig: 'w2|' + JSON.stringify(p), daten: p, koll: kollidiert(soll, L)
    };
  }
  GW.typ({ id: 'w2', op: 'berechnen', afb: 'I', k: ['K3', 'K5', 'K4'], fehler: ['Anzahlen addiert statt multipliziert (Zählprinzip)', 'Augensummen als gleich wahrscheinlich angenommen', 'Reihenfolge nicht beachtet ((1|3) und (3|1))'],
    nr: 66, titel: 'Zählprinzip und zweistufige Zufallsexperimente', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: w2,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['komb', 'komb', 'schloss', 'muenzeN', 'pasch', 'summe', 'summe', 'muenze']), p = { v: v };
        if (v === 'komb') { p.k = r.int(0, 1); p.a = r.int(2, 6); p.b = r.int(2, 5); p.c = r.chance(0.5) ? r.int(2, 4) : 0; }
        else if (v === 'schloss') { p.n = r.int(2, 4); p.z = r.pick([10, 4, 5, 6]); if (p.z === 10 && p.n > 3) p.n = 3; }
        else if (v === 'muenzeN') p.n = r.int(3, 5);
        else if (v === 'summe') p.s = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        else if (v === 'muenze') { p.n = r.int(2, 3); p.k = r.int(1, p.n); }
        var o = w2(p); if (!o.koll) return o;
      }
    } });

  /* ===== wf – Fehler finden: Laplace-Wahrscheinlichkeit (M8 LB 5) ===== */
  var ARTEN_W = [{ w: 'laplace', h: 'Ergebnisse sind nicht gleich wahrscheinlich' }, { w: 'zaehlen', h: 'Günstige Ergebnisse falsch gezählt' }, { w: 'formel', h: 'Falsch geteilt (nicht günstig : möglich)' }, { w: 'rechnen', h: 'Rechenfehler' }];
  function kurz(g, m) { var q = Q(g, m); return GW.frac(g, m) + (q.d !== m ? ' = ' + GW.q(q) : ''); }
  function falschKurz(g, m) {   // falsch gekürzt: Zähler und Nenner durch verschiedene Zahlen geteilt
    var t = GW.ggt(g, m), zz = g / t, nn = m / t;
    return GW.frac(g, m) + ' = ' + GW.frac(zz, nn + (nn > 2 ? -1 : 1));
  }
  function wf(p) {
    var S = [], R = [], k, term;
    if (p.v === 'summe') {
      var PL = paare(p.s), PLf = p.err === 'zaehlen' ? PL.slice(0, -1) : PL, m = p.err === 'laplace' ? 11 : 36;
      term = 'Zwei faire Würfel werden geworfen. Wahrscheinlichkeit für die Augensumme ' + p.s;
      S.push(p.err === 'laplace' ? 'Mögliche Ergebnisse: die Augensummen 2, 3, …, 12, also 11' : 'Mögliche Ergebnisse: 6 · 6 = 36 Paare');
      S.push('Günstig: ' + PLf.join(', ') + ' → ' + PLf.length);
      S.push('P = ' + (p.err === 'rechnen' ? falschKurz(PLf.length, m) : kurz(PLf.length, m)));
      R = ['Mögliche Ergebnisse: 6 · 6 = 36 Paare', 'Günstig: ' + PL.join(', ') + ' → ' + PL.length, 'P = ' + kurz(PL.length, 36)];
      k = { laplace: 1, zaehlen: 2, rechnen: 3 }[p.err];
    } else if (p.v === 'urne') {
      var N = p.r + p.b;
      term = 'In einer Urne liegen ' + p.r + ' rote und ' + p.b + ' blaue Kugeln. Wahrscheinlichkeit, eine rote Kugel zu ziehen';
      S.push('Alle Kugeln: ' + p.r + ' + ' + p.b + ' = ' + (N + (p.err === 'rechnen' ? p.d : 0)));
      S.push('Günstig: ' + p.r + ' rote Kugeln');
      S.push('P(rot) = ' + (p.err === 'formel' ? kurz(p.r, p.b) : kurz(p.r, N + (p.err === 'rechnen' ? p.d : 0))));
      R = ['Alle Kugeln: ' + p.r + ' + ' + p.b + ' = ' + N, 'Günstig: ' + p.r + ' rote Kugeln', 'P(rot) = ' + kurz(p.r, N)];
      k = { rechnen: 1, formel: 3 }[p.err];
    } else {   // ein Würfel, Augenzahl größer als / mindestens k
      var E = ereignis(p.a, p.k, 6, 'Augenzahl'), gut = [], x;
      for (x = 1; x <= 6; x++) if (p.a === 'gt' ? x > p.k : x >= p.k) gut.push(x);
      var gutF = p.err === 'zaehlen' ? (p.a === 'gt' ? [p.k].concat(gut) : gut.slice(1)) : gut;
      term = 'Ein fairer Würfel wird geworfen. Wahrscheinlichkeit für „' + E.t + '“';
      S.push('Günstig: ' + gutF.join(', ') + ' → ' + gutF.length);
      S.push('Möglich: 1, 2, 3, 4, 5, 6 → 6');
      S.push('P = ' + (p.err === 'rechnen' ? falschKurz(gutF.length, 6) : kurz(gutF.length, 6)));
      R = ['Günstig: ' + gut.join(', ') + ' → ' + gut.length, 'Möglich: 1, 2, 3, 4, 5, 6 → 6', 'P = ' + kurz(gut.length, 6)];
      k = { zaehlen: 1, rechnen: 3 }[p.err];
    }
    return GW.fehlerAufgabe({ term: term, schritte: S, k: k, art: p.err, arten: ARTEN_W, richtig: R, sig: 'wf|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  GW.typ({ id: 'wf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Augensummen als gleich wahrscheinliche Ergebnisse gezählt', 'Reihenfolge bzw. Grenze beim Zählen nicht beachtet', 'Günstige durch ungünstige statt durch alle geteilt'],
    nr: 67, titel: 'Fehler finden: Laplace-Wahrscheinlichkeit', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: wf,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['summe', 'summe', 'urne', 'wuerfel']), p = { v: v };
        if (v === 'summe') {
          p.s = r.pick([3, 4, 5, 6, 8, 9, 10, 11]); p.err = r.pick(['laplace', 'zaehlen', 'rechnen']);
          var g = paare(p.s).length - (p.err === 'zaehlen' ? 1 : 0), m = p.err === 'laplace' ? 11 : 36;
          if (p.err === 'rechnen' && GW.ggt(g, m) === 1) continue;
        } else if (v === 'urne') {
          p.r = r.int(2, 9); p.b = r.int(2, 9); p.err = r.pick(['rechnen', 'formel']); p.d = r.pick([-1, 1, 2]);
          if (p.r === p.b || (p.err === 'formel' && p.r > p.b)) continue;
        } else {
          p.a = r.pick(['gt', 'ge']); p.k = r.int(2, 5); p.err = r.pick(['zaehlen', 'zaehlen', 'rechnen']);
          var g2 = p.a === 'gt' ? 6 - p.k : 7 - p.k;
          if (p.err === 'rechnen' && GW.ggt(g2, 6) === 1) continue;
          if (p.err === 'zaehlen' && p.a === 'ge' && g2 < 2) continue;
        }
        return wf(p);
      }
    } });

  /* ===== we – Entscheiden und begründen: Laplace-Experimente (M8 LB 5) ===== */
  var FORM = [['Ein Reißnagel wird geworfen. Er landet entweder auf dem Kopf oder auf der Seite, also ist P(„Kopf“) = ½.', 'Reißnagel', 'Kopf und Seite', 2],
    ['Ein Kronkorken wird geworfen. Er landet mit der offenen Seite nach oben oder nach unten, also ist P(„offen nach oben“) = ½.', 'Kronkorken', 'die beiden Seiten', 2],
    ['Ein Legostein mit 8 Noppen wird geworfen. Er hat 6 Seiten, also landet er mit der Wahrscheinlichkeit ' + '1/6 auf der Seite mit den Noppen.', 'Legostein', 'die 6 Seiten', 6]];
  function we(p) {
    var o = { sig: 'we|' + JSON.stringify(p), daten: p };
    if (p.t === 'form') {
      if (p.i < FORM.length) {
        var F = FORM[p.i];
        o.aussage = F[0]; o.wahr = false;
        o.R = 'Wegen seiner Form sind ' + F[2] + ' beim ' + F[1] + ' nicht gleich wahrscheinlich – kein Laplace-Experiment. Die Wahrscheinlichkeit lässt sich nur über die relative Häufigkeit vieler Würfe schätzen.';
        o.G = 'Es gibt genau ' + F[3] + ' mögliche Ergebnisse, also hat jedes die Wahrscheinlichkeit 1/' + F[3] + '.';
        o.S = 'Ein ' + F[1] + ' ist kein Würfel.';
        o.warumS = 'Das allein entscheidet nichts – auch eine Münze ist kein Würfel und trotzdem ein Laplace-Experiment. Entscheidend ist, ob alle Ergebnisse gleich wahrscheinlich sind.';
      } else {
        o.aussage = 'Ein Glücksrad hat ' + p.N + ' gleich große Felder mit den Zahlen 1 bis ' + p.N + '. Dann ist die Wahrscheinlichkeit für die Zahl ' + p.k + ' genau 1/' + p.N + '.';
        o.wahr = true;
        o.R = 'Die Felder sind gleich groß, also sind alle ' + p.N + ' Zahlen gleich wahrscheinlich (Laplace-Experiment): P = 1/' + p.N + '.';
        o.G = 'Beim Glücksrad hängt das Ergebnis davon ab, wie kräftig man dreht – eine Wahrscheinlichkeit kann man nicht angeben.';
        o.S = 'Es gibt ' + p.N + ' verschiedene Zahlen.';
        o.warumS = 'Die Anzahl allein reicht nicht. Erst weil die Felder gleich groß sind, sind alle Ergebnisse gleich wahrscheinlich.';
      }
    } else if (p.t === 'summe') {
      var c1 = paare(p.a).length, c2 = paare(p.b).length;
      o.aussage = 'Beim Werfen zweier fairer Würfel ist die Augensumme ' + p.a + ' genauso wahrscheinlich wie die Augensumme ' + p.b + '.';
      o.wahr = c1 === c2;
      o.R = 'Augensumme ' + p.a + ': ' + paare(p.a).join(', ') + ' (' + c1 + ' von 36); Augensumme ' + p.b + ': ' + paare(p.b).join(', ') + ' (' + c2 + ' von 36)' + (o.wahr ? ' – gleich wahrscheinlich.' : ' – verschieden wahrscheinlich.');
      o.G = o.wahr ? 'Die Augensumme ' + Math.max(p.a, p.b) + ' ist größer und deshalb schwerer zu würfeln.' : 'Jede Augensumme von 2 bis 12 ist ein mögliches Ergebnis, also sind alle gleich wahrscheinlich.';
      o.S = o.wahr ? 'Beide Augensummen sind möglich.' : 'Die Augensummen ' + p.a + ' und ' + p.b + ' sind verschieden.';
      o.warumS = o.wahr ? 'Möglich ist auch die 2 – und die ist seltener. Entscheidend ist, wie viele der 36 Paare jeweils günstig sind.' : 'Verschiedene Summen können trotzdem gleich wahrscheinlich sein (z. B. 4 und 10). Entscheidend ist die Anzahl der günstigen Paare.';
    } else if (p.t === 'serie') {
      o.aussage = 'Mit einem fairen Würfel kam ' + p.n + '-mal hintereinander keine Sechs. Beim nächsten Wurf ist eine Sechs deshalb wahrscheinlicher als 1/6.';
      o.wahr = false;
      o.R = 'Der Würfel „merkt“ sich nichts: Jeder Wurf hat wieder 6 gleich wahrscheinliche Ergebnisse, P(6) bleibt 1/6.';
      o.G = 'Auf lange Sicht kommt jede Augenzahl etwa gleich oft – die Sechs muss also bald kommen.';
      o.S = 'Eine Sechs ist immer schwer zu würfeln.';
      o.warumS = 'Eine Sechs ist genauso wahrscheinlich wie jede andere Augenzahl. Entscheidend: Die vorigen Würfe ändern die Wahrscheinlichkeit nicht.';
    } else {   // urne
      var pA = Q(p.ra, p.ra + p.ba), pB = Q(p.rb, p.rb + p.bb);
      o.aussage = 'In Urne A liegen ' + p.ra + ' rote und ' + p.ba + ' blaue Kugeln, in Urne B ' + p.rb + ' rote und ' + p.bb + ' blaue. Aus Urne B zieht man mit größerer Wahrscheinlichkeit eine rote Kugel als aus Urne A.';
      o.wahr = pB.cmp(pA) > 0;
      o.R = 'P(rot) = ' + GW.frac(p.ra, p.ra + p.ba) + ' bei A und ' + GW.frac(p.rb, p.rb + p.bb) + ' bei B – ' + (o.wahr ? 'bei B größer.' : pB.eq(pA) ? 'gleich groß.' : 'bei A größer.');
      o.G = o.wahr ? 'In Urne B liegen auch mehr blaue Kugeln – das gleicht sich aus.' : 'In Urne B liegen mehr rote Kugeln als in Urne A.';
      o.S = o.wahr ? 'In Urne B liegen mehr rote Kugeln als in Urne A.' : 'In Urne B liegen auch mehr blaue Kugeln als in Urne A.';
      o.warumS = 'Entscheidend ist nicht die Anzahl, sondern der Anteil der roten Kugeln an allen Kugeln.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'we', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K3'], fehler: ['Jedes Zufallsexperiment für ein Laplace-Experiment gehalten (Reißnagel)', 'Augensummen für gleich wahrscheinlich gehalten', 'Anzahl statt Anteil verglichen', '„Der Würfel muss aufholen“'],
    nr: 68, titel: 'Entscheiden und begründen: Laplace-Experiment?', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: we,
    gen: function (r) {
      var t = r.pick(['form', 'form', 'summe', 'summe', 'serie', 'urne', 'urne']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'form') { p.i = r.int(0, FORM.length); if (p.i === FORM.length) { p.N = r.pick([5, 8, 10, 12]); p.k = r.int(1, p.N); } }
      else if (t === 'summe') {
        for (;;) { p.a = r.int(2, 12); p.b = r.int(2, 12); var gl = paare(p.a).length === paare(p.b).length; if (p.a !== p.b && (r.chance(0.4) ? gl : !gl)) break; }
      } else if (t === 'serie') p.n = r.int(4, 9);
      else {
        for (;;) {
          p.ra = r.int(1, 5); p.ba = r.int(1, 6); var f = r.int(2, 3), w = r.int(0, 2);
          p.rb = p.ra * f + (w === 2 ? 1 : 0); p.bb = p.ba * f + (w === 1 ? 1 : 0);   // w = 0: gleicher Anteil, 1: B kleiner, 2: B größer
          if (p.rb > p.ra) break;
        }
      }
      return we(p);
    } });

  /* ===== wz – Zuordnen: Ereignis ↔ Wahrscheinlichkeit (M8 LB 5) ===== */
  function wz(p) {
    var E = p.e.map(function (x) { return ereignis(x[0], x[1], p.N, p.N === 6 ? 'Augenzahl' : 'Zahl'); });
    var P = E.map(function (e) { return Q(e.g, e.m); });
    var rechts = P.map(function (q, i) { return { h: GW.q(q), zu: i }; }).concat([{ h: GW.q(Q(p.x[0], p.x[1])), zu: -1 }]);
    var weg = E.map(function (e, i) { return '(' + (i + 1) + ') ' + e.g + ' von ' + e.m + ' Ergebnissen günstig: P = ' + GW.frac(e.g, e.m) + (P[i].d !== e.m ? ' = ' + GW.q(P[i]) : ''); });
    weg.push(GW.q(Q(p.x[0], p.x[1])) + ' passt zu keinem Ereignis.');
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: situation(p.N) + ' Jedem Ereignis die passende Wahrscheinlichkeit zuordnen (eine bleibt übrig):', links: E.map(function (e) { return e.t; }), rechts: rechts,
      tipp: 'Für jedes Ereignis die günstigen Ergebnisse zählen: P = günstig : ' + p.N + ' – dann kürzen.', weg: weg, sig: 'wz|' + JSON.stringify([p.N, p.e, p.x]), daten: p });
  }
  GW.typ({ id: 'wz', op: 'zuordnen', afb: 'II', k: ['K4', 'K5'], fehler: ['Grenzen falsch gezählt (größer als / mindestens)', 'Gekürzte Brüche nicht wiedererkannt'],
    nr: 69, titel: 'Zuordnen: Ereignis und Wahrscheinlichkeit', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: wz,
    gen: function (r) {
      for (;;) {
        var N = r.pick([6, 6, 8, 10, 12]), E = [], ok = true;
        while (E.length < 3) {
          var e = zufallsEreignis(r, N);
          if (e.g < 1 || e.g >= N) continue;
          if (E.some(function (x) { return Q(x.g, x.m).eq(Q(e.g, e.m)); })) { ok = false; break; }
          E.push(e);
        }
        if (!ok) continue;
        var P = E.map(function (e) { return Q(e.g, e.m); }), kand = [];
        E.forEach(function (e) { kand.push(Q(e.m - e.g, e.m)); if (e.m - e.g) kand.push(Q(e.g, e.m - e.g)); kand.push(Q(e.g + 1, e.m)); });
        kand = kand.filter(function (q) { return q.cmp(Q(1)) < 0 && q.n > 0 && !P.some(function (x) { return x.eq(q); }); });
        if (!kand.length) continue;
        var x = r.pick(kand);
        return wz({ N: N, e: E.map(function (e) { return [e.art, e.k]; }), x: [x.n, x.d], mix: r.int(0, 1e9) });
      }
    } });

  /* ===== wu – Umkehraufgabe: Urne zusammenstellen (M8 LB 5) ===== */
  function wu(p) {
    var frage, felder, mu, stoer, test, weg, loes, tipp;
    if (p.v === 'zwei') {
      var Pr = Q(p.a, p.b);
      frage = 'Eine Urne mit roten und blauen Kugeln so füllen, dass P(rot) = ' + GW.frac(p.a, p.b) + ' ist und <b>mehr als ' + p.T + ' Kugeln</b> darin liegen:';
      felder = [{ id: 'r', art: 'zahl', vor: 'rote Kugeln:' }, { id: 'b', art: 'zahl', vor: 'blaue Kugeln:' }];
      var k0 = Math.floor(p.T / p.b) + 1; mu = { r: String(p.a * k0), b: String((p.b - p.a) * k0) }; stoer = { r: String(p.a), b: String(p.b - p.a) };
      tipp = 'P(rot) = rote : alle Kugeln. Zähler und Nenner von ' + p.a + '/' + p.b + ' mit derselben Zahl erweitern, bis es mehr als ' + p.T + ' Kugeln sind.';
      test = function (v) {
        var N = v.r + v.b;
        if (!N) return { ok: false, tipp: 'In der Urne muss mindestens eine Kugel liegen.' };
        var P = Q(v.r, N);
        if (!P.eq(Pr)) {
          if (v.b && Q(v.r, v.b).eq(Pr)) return { ok: false, tipp: 'P(rot) = rote : <b>alle</b> Kugeln, nicht rote : blaue. Probe: ' + v.r + ' : ' + N + ' = ' + GW.q(P) + '.' };
          return { ok: false, tipp: 'Probe: P(rot) = ' + v.r + ' : ' + N + ' = ' + GW.q(P) + ', nicht ' + GW.frac(p.a, p.b) + '.' };
        }
        if (N <= p.T) return { ok: false, tipp: 'P(rot) stimmt – aber es sind nur ' + N + ' Kugeln. Es sollen mehr als ' + p.T + ' sein: weiter erweitern.' };
        return { ok: true };
      };
      weg = ['P(rot) = ' + GW.frac(p.a, p.b) + ' = ' + GW.frac(p.a * k0, p.b * k0) + ' (erweitert mit ' + k0 + ', damit mehr als ' + p.T + ' Kugeln)', mu.r + ' rote und ' + mu.b + ' blaue Kugeln ✓'];
      loes = 'z. B. ' + mu.r + ' rote und ' + mu.b + ' blaue Kugeln (jedes Vielfache von ' + p.a + ' rot : ' + (p.b - p.a) + ' blau mit mehr als ' + p.T + ' Kugeln zählt)';
    } else {
      var n = GW.kgv(p.b1, p.b2), pr = Q(p.a1, p.b1), pb = Q(p.a2, p.b2);
      frage = 'Eine Urne mit roten, blauen und grünen Kugeln (von jeder Farbe mindestens eine) so füllen, dass P(rot) = ' + GW.frac(p.a1, p.b1) + ' und P(blau) = ' + GW.frac(p.a2, p.b2) + ' ist:';
      felder = [{ id: 'r', art: 'zahl', vor: 'rote Kugeln:' }, { id: 'b', art: 'zahl', vor: 'blaue Kugeln:' }, { id: 'g', art: 'zahl', vor: 'grüne Kugeln:' }];
      mu = { r: String(n * p.a1 / p.b1), b: String(n * p.a2 / p.b2), g: String(n - n * p.a1 / p.b1 - n * p.a2 / p.b2) };
      stoer = { r: String(p.a1), b: String(p.a2), g: '1' };
      tipp = 'Gesamtzahl so wählen, dass sie durch ' + p.b1 + ' und ' + p.b2 + ' teilbar ist (z. B. ' + n + '). Dann rote und blaue Kugeln ausrechnen, der Rest ist grün.';
      test = function (v) {
        if (!v.r || !v.b || !v.g) return { ok: false, tipp: 'Von jeder Farbe soll mindestens eine Kugel in der Urne liegen.' };
        var N = v.r + v.b + v.g, Pr2 = Q(v.r, N), Pb2 = Q(v.b, N);
        if (!Pr2.eq(pr)) return { ok: false, tipp: 'Probe: P(rot) = ' + v.r + ' : ' + N + ' = ' + GW.q(Pr2) + ', nicht ' + GW.frac(p.a1, p.b1) + '. Grüne Kugeln zählen bei „alle Kugeln“ mit.' };
        if (!Pb2.eq(pb)) return { ok: false, tipp: 'Probe: P(blau) = ' + v.b + ' : ' + N + ' = ' + GW.q(Pb2) + ', nicht ' + GW.frac(p.a2, p.b2) + '.' };
        return { ok: true };
      };
      weg = ['Gesamtzahl z. B. ' + n + ' (durch ' + p.b1 + ' und ' + p.b2 + ' teilbar)', 'rot: ' + GW.frac(p.a1, p.b1) + ' · ' + n + ' = ' + mu.r + ', blau: ' + GW.frac(p.a2, p.b2) + ' · ' + n + ' = ' + mu.b + ', grün: ' + n + ' − ' + mu.r + ' − ' + mu.b + ' = ' + mu.g + ' ✓'];
      loes = 'z. B. ' + mu.r + ' rote, ' + mu.b + ' blaue und ' + mu.g + ' grüne Kugeln (auch jedes Vielfache davon zählt)';
    }
    var ids = felder.map(function (f) { return f.id; });
    return {
      frage: frage, term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var v = {}, leer = 0;
        for (var i = 0; i < ids.length; i++) {
          var x = GW.pruefZahl(w[ids[i]], Q(0));
          if (x.ungueltig) { if (x.leer) { leer++; continue; } return x; }
          if (!x.z.q.isInt() || x.z.q.n < 0) return { ok: false, tipp: 'Anzahlen von Kugeln sind natürliche Zahlen (0, 1, 2, …).' };
          v[ids[i]] = x.z.q.n;
        }
        if (leer === ids.length) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
        if (leer) return { ungueltig: true, tipp: 'Bitte alle Felder ausfüllen.' };
        return test(v);
      },
      loesung: loes, weg: weg, muster: mu, stoer: stoer, sig: 'wu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'wu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K3'], fehler: ['P(rot) als rote : blaue statt rote : alle Kugeln gedeutet', 'Bedingung an die Gesamtzahl übersehen', 'Dritte Farbe bei „alle Kugeln“ nicht mitgezählt'],
    nr: 70, titel: 'Umkehraufgabe: Urne zu einer Wahrscheinlichkeit', jg: 8, lb: '5', thema: 'Wahrscheinlichkeit', make: wu,
    gen: function (r) {
      if (r.chance(0.6)) {
        for (;;) { var b = r.int(3, 8), a = r.int(1, b - 1); if (GW.ggt(a, b) !== 1) continue; return wu({ v: 'zwei', a: a, b: b, T: r.int(b, 3 * b) }); }
      }
      var P = [[[1, 2], [1, 3]], [[1, 2], [1, 4]], [[1, 3], [1, 4]], [[1, 3], [1, 2]], [[1, 4], [1, 2]], [[2, 5], [1, 4]], [[1, 4], [1, 3]], [[1, 5], [1, 2]], [[1, 6], [1, 3]], [[1, 3], [1, 6]], [[3, 8], [1, 4]], [[1, 2], [1, 5]]][r.int(0, 11)];
      return wu({ v: 'drei', a1: P[0][0], b1: P[0][1], a2: P[1][0], b2: P[1][1] });
    } });

  /* ===================== Paket 7: Boxplot interaktiv (OFFEN O-12, Wunsch Luca 15.12.2026) =====================
     Eigene Eingabearten (art 'eigen', app.js ruft GW.eingaben[w].html/init auf; Wert landet als Text in WA):
     bpZiehen – fünf Griffe (Min, q₁, Median, q₃, Max) auf der Zahlengeraden ziehen, Wert "min;q1;med;q3;max";
     stapeln  – Punkte über ganzen Zahlen stapeln (Mengendarstellung), Wert "2;3;3;5" (sortiert), optional Boxplot live.
     Ziehen am iPhone/iPad: touchstart/touchmove mit passive:false, preventDefault nur auf der Zeichenfläche (ANLEITUNG). */
  var NS = 'http://www.w3.org/2000/svg', BW = 360, BL = 16, BR = 16;
  function achsenTeil(ax, yA) {
    var k = (BW - BL - BR) / (ax.hi - ax.lo), g = '<line class="ax" x1="' + BL + '" y1="' + yA + '" x2="' + (BW - BR) + '" y2="' + yA + '"/>';
    for (var v = ax.lo; v <= ax.hi; v++) {
      var gr = v % ax.lab === 0, x = r1(BL + (v - ax.lo) * k);
      g += '<line class="tk" x1="' + x + '" y1="' + yA + '" x2="' + x + '" y2="' + (yA + (gr ? 8 : 4)) + '"/>';
      if (gr) g += '<text class="nb" x="' + x + '" y="' + (yA + 25) + '" text-anchor="middle">' + v + '</text>';
    }
    return g;
  }
  function kastenTeil(f, X, y0) {   // Boxplot-Zeichnung (Kasten y0 … y0+36); f mit Zahlen
    var m = y0 + 18;
    return '<line class="wh" x1="' + X(f[0]) + '" y1="' + m + '" x2="' + X(f[1]) + '" y2="' + m + '"/><line class="wh" x1="' + X(f[3]) + '" y1="' + m + '" x2="' + X(f[4]) + '" y2="' + m + '"/>' +
      '<line class="wh" x1="' + X(f[0]) + '" y1="' + (m - 10) + '" x2="' + X(f[0]) + '" y2="' + (m + 10) + '"/><line class="wh" x1="' + X(f[4]) + '" y1="' + (m - 10) + '" x2="' + X(f[4]) + '" y2="' + (m + 10) + '"/>' +
      '<rect class="bx" x="' + X(f[1]) + '" y="' + y0 + '" width="' + r1(Math.max(0, X(f[3]) - X(f[1]))) + '" height="36"/><line class="md" x1="' + X(f[2]) + '" y1="' + y0 + '" x2="' + X(f[2]) + '" y2="' + (y0 + 36) + '"/>';
  }
  function fuenf(a) { var K = kenn(a); return [K.min, K.q1.val(), K.med.val(), K.q3.val(), K.max]; }
  function zahlTxt(v) { return z(v); }
  function liesListe(t) {   // "2;3;3,5" → Zahlen oder null
    if (!t) return null;
    var out = String(t).split(';').map(function (x) { return parseFloat(x.replace(',', '.')); });
    return out.some(function (x) { return !isFinite(x); }) ? null : out;
  }
  /* Datensatz als Punktestapel über der Zahlengeraden (Mengendarstellung) */
  function punkteSVG(a, ax) {
    var k = (BW - BL - BR) / (ax.hi - ax.lo), yA = 128, anz = {}, g = achsenTeil(ax, yA), hoch = 0;
    sortiert(a).forEach(function (v) { var i = anz[v] = (anz[v] || 0) + 1; hoch = Math.max(hoch, i); g += '<circle class="pt" cx="' + r1(BL + (v - ax.lo) * k) + '" cy="' + (yA - 10 - 15 * (i - 1)) + '" r="6.5"/>'; });
    var top = r1(yA - 10 - 15 * (hoch - 1) - 14);   // nur so hoch wie der höchste Stapel
    return '<svg class="bp" viewBox="0 ' + top + ' ' + BW + ' ' + (160 - top) + '" role="img" aria-label="Punktestapel: ' + a.length + ' Werte über einer Zahlengeraden von ' + ax.lo + ' bis ' + ax.hi + '">' + g + '</svg>';
  }
  function svgPunkt(svg, e) { var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
  function sperreTouch(svg, aktiv) {   // Safari: Seite darf beim Ziehen auf der Zeichenfläche nicht scrollen
    svg.addEventListener('touchstart', function (e) { if (aktiv(e)) e.preventDefault(); }, { passive: false });
    svg.addEventListener('touchmove', function (e) { if (aktiv(e)) e.preventDefault(); }, { passive: false });
  }
  GW.eingaben = GW.eingaben || {};
  var KURZ = ['min', 'q₁', 'Me', 'q₃', 'max'], LANG = ['Minimum', 'unteres Quartil', 'Median', 'oberes Quartil', 'Maximum'];
  GW.eingaben.bpZiehen = {
    html: function (f) {
      return '<div class="bpw"><svg class="bp bpz" viewBox="0 0 ' + BW + ' 160" role="group" aria-label="Boxplot zeichnen: fünf Griffe auf der Zahlengeraden">' + achsenTeil(f.ax, 128) + '<g class="bild"></g><g class="griffe"></g></svg>' +
        '<div class="bpk"><button type="button" class="kn bpL" aria-label="Griff nach links">◀</button><span class="bpSel" aria-live="polite"></span><button type="button" class="kn bpR" aria-label="Griff nach rechts">▶</button></div>' +
        '<p class="bph">Die fünf Griffe ziehen – oder einen Griff antippen und mit ◀ ▶ verschieben.</p></div>';
    },
    init: function (el, f, set) {
      var svg = el.querySelector('svg'), ax = f.ax, k = (BW - BL - BR) / (ax.hi - ax.lo), v = f.start.slice(), sel = 2, zieht = false;
      var X = function (x) { return r1(BL + (x - ax.lo) * k); }, Y = [104, 86, 104, 86, 104];
      function zeichne() {
        el.querySelector('.bild').innerHTML = kastenTeil(v, X, 24);
        el.querySelector('.griffe').innerHTML = v.map(function (x, i) {
          return '<g class="gr' + (i === sel ? ' sel' : '') + '" data-i="' + i + '" tabindex="0" role="slider" aria-label="' + LANG[i] + '" aria-valuemin="' + ax.lo + '" aria-valuemax="' + ax.hi + '" aria-valuenow="' + x + '">' +
            '<line class="fu" x1="' + X(x) + '" y1="62" x2="' + X(x) + '" y2="' + (Y[i] - 11) + '"/><circle class="hit" cx="' + X(x) + '" cy="' + Y[i] + '" r="20"/><circle class="knopf" cx="' + X(x) + '" cy="' + Y[i] + '" r="12"/>' +
            '<text class="gl" x="' + X(x) + '" y="' + (Y[i] + 3.5) + '" text-anchor="middle">' + KURZ[i] + '</text></g>';
        }).join('');
        el.querySelector('.bpSel').textContent = LANG[sel] + ': ' + zahlTxt(v[sel]);
      }
      function setze(i, t) {
        t = Math.round(t * 2) / 2;
        var lo = i ? v[i - 1] : ax.lo, hi = i < 4 ? v[i + 1] : ax.hi;
        t = Math.max(lo, Math.min(hi, t));
        if (t === v[i] && !zieht) return;
        if (el.classList.contains('aus')) return;
        v[i] = t; zeichne(); set(v.join(';'));
      }
      function nimm(e) {
        if (el.classList.contains('aus')) return;
        var p = svgPunkt(svg, e), wert = ax.lo + (p.x - BL) / k, best = -1, bd = 1e9;
        v.forEach(function (x, i) { var d = Math.pow(X(x) - p.x, 2) + Math.pow(Y[i] - p.y, 2); if (d < bd) { bd = d; best = i; } });
        zieht = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {}
        if (bd <= 24 * 24) { sel = best; zeichne(); }   // Griff angetippt: nur auswählen (bei eng liegenden Griffen gewinnt der nächste), bewegt wird erst beim Ziehen
        else {   // Tipp auf die Fläche: Griff mit dem nächsten Wert dorthin setzen
          best = 0; v.forEach(function (x, i) { if (Math.abs(x - wert) < Math.abs(v[best] - wert)) best = i; }); sel = best; setze(sel, wert); zeichne();
        }
        e.preventDefault();
      }
      svg.addEventListener('pointerdown', nimm);
      svg.addEventListener('pointermove', function (e) { if (zieht) { var p = svgPunkt(svg, e); setze(sel, ax.lo + (p.x - BL) / k); } });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { svg.addEventListener(n, function () { zieht = false; }); });
      sperreTouch(svg, function () { return !el.classList.contains('aus'); });
      svg.addEventListener('focusin', function (e) { var g = e.target.closest('.gr'); if (g) { sel = +g.dataset.i; el.querySelector('.bpSel').textContent = LANG[sel] + ': ' + zahlTxt(v[sel]); } });
      svg.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setze(sel, v[sel] - 0.5); e.preventDefault(); refocus(); }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setze(sel, v[sel] + 0.5); e.preventDefault(); refocus(); }
        else if (e.key === 'Enter') e.stopPropagation();
      });
      function refocus() { var g = el.querySelector('.gr[data-i="' + sel + '"]'); if (g) g.focus(); }
      el.querySelector('.bpL').addEventListener('click', function () { setze(sel, v[sel] - 0.5); });
      el.querySelector('.bpR').addEventListener('click', function () { setze(sel, v[sel] + 0.5); });
      zeichne();
    }
  };
  GW.eingaben.stapeln = {
    html: function (f) {
      var H = f.live ? 230 : 170;
      return '<div class="bpw"><svg class="bp stk" viewBox="0 0 ' + BW + ' ' + H + '" role="group" aria-label="Punkte stapeln: auf eine Zahl tippen legt einen Punkt dorthin">' + achsenTeil(f.ax, H - 32) + '<g class="bild"></g><g class="spalten"></g></svg>' +
        '<div class="bpk"><span class="stN" aria-live="polite"></span><button type="button" class="kn stMinus" aria-pressed="false">Punkte entfernen</button><button type="button" class="kn stLeer">Alle löschen</button></div>' +
        '<p class="bph">Auf eine Zahl tippen legt dort einen Punkt ab' + (f.live ? '; der Boxplot oben zeigt sofort, was herauskommt' : '') + '.</p></div>';
    },
    init: function (el, f, set) {
      var svg = el.querySelector('svg'), ax = f.ax, k = (BW - BL - BR) / (ax.hi - ax.lo), H = f.live ? 230 : 170, yA = H - 32, anz = {}, weg = false;
      var X = function (x) { return r1(BL + (x - ax.lo) * k); }, werte = [];
      for (var x = Math.max(ax.lo, f.min); x <= Math.min(ax.hi, f.max); x++) werte.push(x);
      function liste() { var a = []; werte.forEach(function (x) { for (var i = 0; i < (anz[x] || 0); i++) a.push(x); }); return a; }
      function zeichne() {
        var a = liste();
        el.querySelector('.spalten').innerHTML = werte.map(function (x) {
          var n = anz[x] || 0, g = '<g class="sp" data-v="' + x + '" tabindex="0" role="button" aria-label="Wert ' + x + ': ' + n + (n === 1 ? ' Punkt' : ' Punkte') + '"><rect class="hit" x="' + r1(X(x) - k / 2) + '" y="' + (f.live ? 70 : 8) + '" width="' + r1(k) + '" height="' + (yA - (f.live ? 70 : 8) + 14) + '"/>';
          for (var i = 0; i < n; i++) g += '<circle class="pt" cx="' + X(x) + '" cy="' + (yA - 10 - 15 * i) + '" r="6.5"/>';
          return g + '</g>';
        }).join('');
        el.querySelector('.bild').innerHTML = f.live && a.length >= 4 ? kastenTeil(fuenf(a), X, 14) : f.live ? '<text class="bph" x="' + BW / 2 + '" y="38" text-anchor="middle">Boxplot erscheint ab 4 Punkten</text>' : '';
        el.querySelector('.stN').textContent = a.length + (f.n ? ' von ' + f.n : '') + ' Punkten';
      }
      function tippe(x, minus) {
        if (el.classList.contains('aus')) return;
        var n = anz[x] || 0;
        if (minus || weg) { if (!n) return; anz[x] = n - 1; } else { if (n >= 8) return; anz[x] = n + 1; }
        zeichne(); var a = liste(); set(a.length ? a.join(';') : '');
      }
      svg.addEventListener('pointerdown', function (e) {
        var g = e.target.closest && e.target.closest('.sp');
        if (!g) { var p = svgPunkt(svg, e), wert = Math.round(ax.lo + (p.x - BL) / k); if (werte.indexOf(wert) < 0 || p.y < (f.live ? 60 : 0)) return; tippe(wert); }
        else tippe(+g.dataset.v);
        e.preventDefault();
      });
      sperreTouch(svg, function (e) { return !el.classList.contains('aus') && e.target.closest && !!e.target.closest('.sp'); });
      svg.addEventListener('keydown', function (e) {
        var g = e.target.closest('.sp'); if (!g) return;
        if (e.key === 'Enter' || e.key === ' ' || e.key === '+') { tippe(+g.dataset.v); e.preventDefault(); e.stopPropagation(); fokus(g.dataset.v); }
        else if (e.key === '-' || e.key === 'Backspace' || e.key === 'Delete') { tippe(+g.dataset.v, true); e.preventDefault(); fokus(g.dataset.v); }
      });
      function fokus(v) { var g = el.querySelector('.sp[data-v="' + v + '"]'); if (g) g.focus(); }
      el.querySelector('.stMinus').addEventListener('click', function () { weg = !weg; this.setAttribute('aria-pressed', weg ? 'true' : 'false'); svg.classList.toggle('weg', weg); });
      el.querySelector('.stLeer').addEventListener('click', function () { if (el.classList.contains('aus')) return; anz = {}; zeichne(); set(''); });
      zeichne();
    }
  };

  /* Vergleich eines Boxplots mit dem Ziel → Tipp für die erste Abweichung */
  function bpTipp(ist, soll, a, istListe) {
    var ohne = 'Der Median gehört zu keinem der beiden Blöcke: q₁ ist der Median des unteren Blocks, q₃ der des oberen.';
    if (ist[0] !== soll[0] || ist[4] !== soll[4]) return 'Minimum und Maximum stimmen nicht – die Antennen reichen vom kleinsten bis zum größten Wert.';
    if (ist[2] !== soll[2]) return 'Der Median stimmt nicht – Wert in der Mitte der geordneten Liste (bei gerader Anzahl: Mittelwert der beiden mittleren).';
    if (a) { var s = sortiert(a), q1a = quartilAlle(s, false).map(function (q) { return q.val(); }), q3a = quartilAlle(s, true).map(function (q) { return q.val(); });
      if ((ist[1] !== soll[1] && q1a.indexOf(ist[1]) > 0) || (ist[3] !== soll[3] && q3a.indexOf(ist[3]) > 0)) return ohne; }
    return 'Die Quartile stimmen noch nicht. ' + ohne;
  }
  function fuenfTxt(f) { return 'Min ' + z(f[0]) + ', q₁ ' + z(f[1]) + ', Median ' + z(f[2]) + ', q₃ ' + z(f[3]) + ', Max ' + z(f[4]); }
  function startGriffe(ax, soll) {
    var s = [0.1, 0.3, 0.5, 0.7, 0.9].map(function (t) { return Math.round((ax.lo + t * (ax.hi - ax.lo)) * 2) / 2; });
    if (s.every(function (x, i) { return x === soll[i]; })) s[2] += 0.5;
    return s;
  }

  /* ===== bz – Boxplot zeichnen: Daten → Boxplot (Level 1, M7 LB 4) ===== */
  function bz(p) {
    var a = p.a, K = fuenf(a), ax = achse(Math.min.apply(null, a), Math.max.apply(null, a)), s = sortiert(a), n = a.length;
    var un = s.slice(0, Math.floor(n / 2)), ob = s.slice(Math.ceil(n / 2));
    var feld = { id: 'b', art: 'eigen', w: 'bpZiehen', ax: ax, start: startGriffe(ax, K) };
    return {
      frage: p.v === 'stapel' ? 'Zum Datensatz (Punktestapel) den Boxplot zeichnen: die fünf Griffe auf Minimum, q₁, Median, q₃ und Maximum ziehen.' : 'Zur Datenliste den Boxplot zeichnen: die fünf Griffe auf Minimum, q₁, Median, q₃ und Maximum ziehen.',
      term: p.v === 'stapel' ? '' : liste(a), bild: p.v === 'stapel' ? punkteSVG(a, ax) : '', felder: [feld],
      tipp: 'Erst ordnen (beim Punktestapel: von links nach rechts zählen). Median in der Mitte; der Median zerlegt die Liste in einen unteren und oberen Block – deren Mediane sind q₁ und q₃.',
      pruefe: function (w) {
        var ist = liesListe(w.b);
        if (!ist) return { ungueltig: true, leer: true, tipp: 'Die fünf Griffe auf die richtigen Werte ziehen.' };
        if (ist.every(function (x, i) { return x === K[i]; })) return { ok: true };
        var t = bpTipp(ist, K, a);
        if (p.v === 'liste' && ist[2] !== K[2] && ist[2] === medianS(a).val()) t = 'Erst die Liste der Größe nach ordnen, dann den Wert in der Mitte nehmen.';
        return { ok: false, falsch: ['b'], tipp: t };
      },
      loesung: fuenfTxt(K) + boxplot({ min: K[0], q1: K[1], med: K[2], q3: K[3], max: K[4] }, ax),
      weg: ['Geordnet: ' + liste(s) + '  (n = ' + n + ')', 'Minimum ' + z(K[0]) + ', Maximum ' + z(K[4]) + ', Median ' + z(K[2]),
        'unterer Block ' + liste(un) + ' ⇒ q₁ = ' + z(K[1]) + '; oberer Block ' + liste(ob) + ' ⇒ q₃ = ' + z(K[3])],
      muster: { b: K.join(';') }, stoer: { b: feld.start.join(';') }, sig: 'bz|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bz', op: 'Boxplot erstellen', afb: 'I', k: ['K4', 'K5'], fehler: ['Median aus der ungeordneten Liste', 'Median zu einem Block gezählt (Quartile falsch)', 'Antennen nicht bis zum kleinsten bzw. größten Wert'],
    nr: 79, titel: 'Boxplot zeichnen (Daten → Boxplot)', jg: 7, lb: '4', thema: 'Daten', make: bz,
    gen: function (r) {
      for (;;) {
        var n = r.pick([7, 8, 9, 10, 11]), a = genQListe(r, n, 1, 12), anz = {};
        if (a.some(function (x) { anz[x] = (anz[x] || 0) + 1; return anz[x] > 5; })) continue;
        return bz({ v: r.chance(0.6) ? 'stapel' : 'liste', a: a });
      }
    } });

  /* ===== bd – Daten zum Boxplot legen: Boxplot → Daten (Level 2, M7 LB 4) ===== */
  var AX12 = { lo: 0, hi: 14, lab: 2 };
  function bd(p) {
    var a = p.a, n = a.length, K = fuenf(a), ax = AX12;
    var feld = { id: 'b', art: 'eigen', w: 'stapeln', ax: ax, n: n, min: 1, max: 13, live: false };
    return {
      frage: 'Zu diesem Boxplot einen Datensatz aus <b>genau ' + n + ' ganzen Zahlen</b> legen: Punkte über die Zahlen tippen.', term: '',
      bild: boxplot({ min: K[0], q1: K[1], med: K[2], q3: K[3], max: K[4] }, ax), felder: [feld],
      tipp: 'Kleinster und größter Wert sind die Enden der Antennen. Bei ' + n + ' Werten steht der Median ' + (n % 2 ? 'an Stelle ' + (n + 1) / 2 : 'zwischen Stelle ' + n / 2 + ' und ' + (n / 2 + 1)) + '; q₁ und q₃ sind die Mediane des unteren und oberen Blocks.',
      pruefe: function (w) {
        var ist = liesListe(w.b);
        if (!ist) return { ungueltig: true, leer: true, tipp: 'Noch keine Punkte gelegt.' };
        if (ist.length !== n) return { ungueltig: true, tipp: 'Es liegen ' + ist.length + ' Punkte – gesucht sind genau ' + n + '.' };
        var F2 = fuenf(ist);
        if (F2.every(function (x, i) { return x === K[i]; })) return { ok: true };
        return { ok: false, falsch: ['b'], tipp: 'Dein Datensatz ergibt: ' + fuenfTxt(F2) + '. ' + bpTipp(F2, K, ist) };
      },
      loesung: 'z. B. ' + liste(sortiert(a)) + ' (jeder Datensatz mit genau diesem Boxplot zählt)',
      weg: ['Am Boxplot ablesen: ' + fuenfTxt(K) + '.', 'z. B. ' + liste(sortiert(a)) + ': unterer Block ' + liste(sortiert(a).slice(0, Math.floor(n / 2))) + ', oberer Block ' + liste(sortiert(a).slice(Math.ceil(n / 2))) + ' ✓'],
      muster: { b: sortiert(a).join(';') }, stoer: { b: Array(n + 1).join(K[0] + ';').slice(0, -1) }, sig: 'bd|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'bd', op: 'Datensatz zum Boxplot angeben', afb: 'II', k: ['K4', 'K1'], fehler: ['Median an der falschen Stelle (Anzahl nicht beachtet)', 'Quartile mit dem Median im Block bestimmt', 'Anzahl der Werte nicht eingehalten'],
    nr: 80, titel: 'Daten zum Boxplot legen (Boxplot → Daten)', jg: 7, lb: '4', thema: 'Daten', make: bd,
    gen: function (r) {
      for (;;) {
        var a = genQListe(r, r.pick([7, 8, 9, 10]), 1, 13), anz = {};
        if (a.some(function (x) { anz[x] = (anz[x] || 0) + 1; return anz[x] > 4; })) continue;
        return bd({ a: a });
      }
    } });

  /* ===== bk – Knobeln: Punkte so legen, dass der Boxplot eine Bedingung erfüllt (Level 3, M7 LB 4) ===== */
  var BED = {
    sym: { t: 'der Boxplot <b>symmetrisch</b> ist: Median genau in der Mitte des Kastens, beide Antennen gleich lang. Kasten und Antennen sollen sichtbar sein (keine Länge 0).',
      gilt: function (f) { return f[0] < f[1] && f[1] < f[2] && f[2] < f[3] && f[3] < f[4] && f[2] - f[1] === f[3] - f[2] && f[1] - f[0] === f[4] - f[3]; },
      warum: function (f) { return f[2] - f[1] !== f[3] - f[2] ? 'Der Median liegt nicht in der Mitte des Kastens (' + z(f[2] - f[1]) + ' links, ' + z(f[3] - f[2]) + ' rechts).' : f[1] - f[0] !== f[4] - f[3] ? 'Die Antennen sind verschieden lang (' + z(f[1] - f[0]) + ' und ' + z(f[4] - f[3]) + ').' : 'Kasten und Antennen müssen sichtbar sein – keine Länge 0.'; } },
    medq3: { t: '<b>Median und oberes Quartil zusammenfallen</b>. Beide Antennen und der linke Teil des Kastens sollen sichtbar sein.',
      gilt: function (f) { return f[2] === f[3] && f[0] < f[1] && f[1] < f[2] && f[3] < f[4]; },
      warum: function (f) { return f[2] !== f[3] ? 'Median (' + z(f[2]) + ') und q₃ (' + z(f[3]) + ') sind verschieden. Tipp: Im oberen Block müssen die mittleren Werte gleich dem Median sein.' : 'Median = q₃ stimmt – aber eine Antenne oder der linke Kastenteil hat die Länge 0.'; } },
    antenne: { t: 'die <b>linke Antenne verschwindet</b> (Minimum = unteres Quartil), der Kasten (q₁ < Median < q₃) und die rechte Antenne aber sichtbar sind.',
      gilt: function (f) { return f[0] === f[1] && f[1] < f[2] && f[2] < f[3] && f[3] < f[4]; },
      warum: function (f) { return f[0] !== f[1] ? 'Minimum (' + z(f[0]) + ') und q₁ (' + z(f[1]) + ') sind verschieden – die linke Antenne ist noch da. Tipp: Im unteren Block müssen die kleinsten Werte gleich sein.' : 'Die linke Antenne ist weg – aber der Kasten oder die rechte Antenne hat die Länge 0.'; } }
  };
  function bk(p) {
    var B = BED[p.c], n = p.n;
    var feld = { id: 'b', art: 'eigen', w: 'stapeln', ax: AX12, n: n, min: 1, max: 13, live: true };
    return {
      frage: 'Genau <b>' + n + ' ganze Zahlen</b> als Punkte so legen, dass ' + B.t, term: '', felder: [feld],
      tipp: 'Punkte legen und am Boxplot oben beobachten, was sich ändert. Überlegen: Welche Werte bestimmen Median, q₁ und q₃?',
      pruefe: function (w) {
        var ist = liesListe(w.b);
        if (!ist) return { ungueltig: true, leer: true, tipp: 'Noch keine Punkte gelegt.' };
        if (ist.length !== n) return { ungueltig: true, tipp: 'Es liegen ' + ist.length + ' Punkte – gesucht sind genau ' + n + '.' };
        var f = fuenf(ist);
        return B.gilt(f) ? { ok: true } : { ok: false, falsch: ['b'], tipp: 'Dein Boxplot: ' + fuenfTxt(f) + '. ' + B.warum(f) };
      },
      loesung: 'z. B. ' + liste(p.mu) + ' (' + fuenfTxt(fuenf(p.mu)) + ')',
      weg: ['z. B. ' + liste(p.mu) + ': ' + fuenfTxt(fuenf(p.mu)) + ' ✓'],
      muster: { b: p.mu.join(';') }, stoer: { b: Array(n + 1).join('5;').slice(0, -1) }, sig: 'bk|' + p.c + '|' + n, daten: p
    };
  }
  GW.typ({ id: 'bk', op: 'Datensatz mit Bedingung angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K4'], fehler: ['Lage von Median und Quartilen nicht aus der Anzahl der Werte überlegt', 'Gleiche Werte als Hilfe (Länge 0) nicht genutzt'],
    nr: 81, titel: 'Knobeln: Boxplot mit Bedingung', jg: 7, lb: '4', thema: 'Daten', make: bk,
    gen: function (r) {
      var c = r.pick(['sym', 'medq3', 'antenne']), n = r.int(7, 10);
      for (var v = 0; ; v++) {
        var a = []; for (var i = 0; i < n; i++) a.push(r.int(1, 10));
        a = sortiert(a);
        if (BED[c].gilt(fuenf(a))) return bk({ c: c, n: n, mu: a });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
