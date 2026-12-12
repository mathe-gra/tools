/* Grundwissen-Trainer – Größen (M5 LB 4.1: Geld, Länge, Masse, Zeit; Kommaschreibweise; Schlussrechnung).
   Alle Größen werden intern exakt in der kleineren Einheit gerechnet (ganze Zahlen), Anzeige mit Dezimalkomma.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, z = GW.zahl, M = '−';

  /* Einheitenpaare: [größere Einheit, kleinere Einheit, Umrechnungszahl]; dez = Kommaschreibweise üblich */
  var PAARE = {
    L: [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10], ['m', 'mm', 1000]],
    M: [['t', 'kg', 1000], ['kg', 'g', 1000], ['g', 'mg', 1000]],
    G: [['€', 'ct', 100]],
    Z: [['min', 's', 60], ['h', 'min', 60], ['d', 'h', 24]]
  };
  var NAME = { km: 'Kilometer', m: 'Meter', dm: 'Dezimeter', cm: 'Zentimeter', mm: 'Millimeter', t: 'Tonne', kg: 'Kilogramm', g: 'Gramm', mg: 'Milligramm',
    '€': 'Euro', ct: 'Cent', d: 'Tag', h: 'Stunde', min: 'Minute', s: 'Sekunde' };
  function dez(art) { return art !== 'Z'; }
  function stellen(F) { return Math.round(Math.log(F) / Math.LN10); }
  /* Maßzahl in der größeren Einheit als Text (Geld immer mit zwei Nachkommastellen) */
  function gr(s, P) { var q = Q(s, P[2]); return P[0] === '€' && !q.isInt() ? q.val().toFixed(2).replace('.', ',') : z(q); }
  function mix(s, P) { var g = Math.floor(s / P[2]), r = s % P[2]; return (g ? g + ' ' + P[0] : '') + (g && r ? ' ' : '') + (r || !g ? r + ' ' + P[1] : ''); }
  function grossT(s, P) { return gr(s, P) + ' ' + P[0]; }
  function kleinT(s, P) { return z(s) + ' ' + P[1]; }
  /* Rest (kleine Einheit) wählen: gern „runde“ Werte, damit Kopfrechnen reicht */
  function rest(r, F, mitNull) {
    if (mitNull && r.chance(0.15)) return 0;
    var k = stellen(F), x;
    if (F === 60) return r.chance(0.6) ? 5 * r.int(1, 11) : r.int(1, 59);
    if (F === 24) return r.int(1, 23);
    var w = r.next();
    if (k >= 2 && w < 0.4) x = (F / 10) * r.int(1, 9);
    else if (k >= 3 && w < 0.7) x = (F / 100) * r.int(1, 99);
    else x = r.int(1, F - 1);
    return x;
  }

  var ARTEN_E = [{ w: 'faktor', h: 'Falsche Umrechnungszahl' }, { w: 'komma', h: 'Kommaschreibweise falsch (Stellen nicht mit Nullen aufgefüllt)' },
    { w: 'einheit', h: 'Maßzahlen mit verschiedenen Einheiten verrechnet' }, { w: 'rechnen', h: 'Rechenfehler beim Addieren oder Subtrahieren' }];

  /* ===== e1 – Einheiten umrechnen =====
     p = { art: 'L'|'M'|'G'|'Z', i: Paar-Index, v: 'gk' (groß→klein) | 'kg' (klein→groß) | 'mk' (gemischt→klein) | 'mg' (gemischt→groß) | 'km' (klein→gemischt, Zeit), s: Wert in kleiner Einheit } */
  function e1(p) {
    var P = PAARE[p.art][p.i], F = P[2], s = p.s, gross = Q(s, F), zeit = p.art === 'Z', k = stellen(F);
    var gegeben, ziel, felder, soll, muster = {}, weg, loesung;
    if (p.v === 'gk') { gegeben = grossT(s, P); ziel = P[1]; soll = Q(s); }
    else if (p.v === 'kg') { gegeben = kleinT(s, P); ziel = P[0]; soll = gross; }
    else if (p.v === 'mk') { gegeben = mix(s, P); ziel = P[1]; soll = Q(s); }
    else if (p.v === 'mg') { gegeben = mix(s, P); ziel = P[0]; soll = gross; }
    else { gegeben = kleinT(s, P); ziel = P[0] + ' und ' + P[1]; }
    if (p.v === 'km') {
      var gg = Math.floor(s / F), rr = s % F;
      felder = [{ id: 'a', art: 'zahl', vor: '=', nach: P[0] }, { id: 'b', art: 'zahl', nach: P[1] }];
      muster = { a: String(gg), b: String(rr) };
      loesung = gegeben + ' = ' + gg + ' ' + P[0] + ' ' + rr + ' ' + P[1];
      weg = [z(s) + ' : ' + F + ' = ' + gg + ' Rest ' + rr, gegeben + ' = ' + gg + ' ' + P[0] + ' ' + rr + ' ' + P[1] + '  (1 ' + P[0] + ' = ' + F + ' ' + P[1] + ')'];
    } else {
      felder = [{ id: 'a', art: 'zahl', vor: '=', nach: ziel }];
      muster = { a: ziel === '€' ? gr(s, P) : z(soll) };
      loesung = gegeben + ' = ' + (ziel === P[0] ? grossT(s, P) : kleinT(s, P));
      if (p.v === 'gk') weg = ['1 ' + P[0] + ' = ' + F + ' ' + P[1] + ' – in die kleinere Einheit: Maßzahl mal ' + F, gegeben + ' = (' + gr(s, P) + ' · ' + F + ') ' + P[1] + ' = ' + kleinT(s, P)];
      else if (p.v === 'kg') weg = ['1 ' + P[0] + ' = ' + F + ' ' + P[1] + ' – in die größere Einheit: Maßzahl durch ' + F, gegeben + ' = (' + z(s) + ' : ' + F + ') ' + P[0] + ' = ' + grossT(s, P)];
      else if (p.v === 'mk') weg = [Math.floor(s / F) + ' ' + P[0] + ' = ' + kleinT(Math.floor(s / F) * F, P), kleinT(Math.floor(s / F) * F, P) + ' + ' + kleinT(s % F, P) + ' = ' + kleinT(s, P)];
      else weg = [kleinT(s % F, P) + ' = ' + grossT(s % F, P) + '  (' + k + (k === 1 ? ' Stelle' : ' Stellen') + ' nach dem Komma, da 1 ' + P[0] + ' = ' + F + ' ' + P[1] + ')', gegeben + ' = ' + grossT(s, P)];
    }
    var tippF = '1 ' + P[0] + ' = ' + F + ' ' + P[1] + '. ' + (zeit ? 'Bei Zeiten ist die Umrechnungszahl nicht 10, 100 oder 1000.' : 'Mit der Einheitentafel umrechnen.');
    return {
      frage: 'In <b>' + ziel + '</b> umrechnen:', term: gegeben, felder: felder, tipp: tippF,
      pruefe: function (w) {
        if (p.v === 'km') {
          var ra = GW.pruefZahl(w.a, Q(Math.floor(s / F))), rb = GW.pruefZahl(w.b, Q(s % F));
          if (ra.ungueltig || rb.ungueltig) return ra.ungueltig ? (rb.ungueltig && ra.leer && rb.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : ra) : rb;
          if (ra.ok && rb.ok) return { ok: true };
          var ua = ra.z.q, ub = rb.z.q;
          if (ua.eq(Q(Math.floor(s / 100))) && ub.eq(Q(s % 100))) return { ok: false, tipp: '1 ' + P[0] + ' hat ' + F + ' ' + P[1] + ', nicht 100. Wie oft passen ' + F + ' ' + P[1] + ' in ' + z(s) + ' ' + P[1] + '?' };
          if (ub.cmp(Q(F)) >= 0) return { ok: false, falsch: ['b'], tipp: 'Bei ' + P[1] + ' bleibt höchstens ' + (F - 1) + ' übrig – ' + F + ' ' + P[1] + ' sind schon 1 ' + P[0] + '.' };
          if (!ua.mul(Q(F)).add(ub).eq(Q(s))) return { ok: false, tipp: 'Probe: ' + z(ua) + ' · ' + F + ' + ' + z(ub) + ' muss ' + z(s) + ' ergeben.' };
          return { ok: false, tipp: tippF };
        }
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (zeit) {
          var g = Math.floor(s / F), re = s % F;
          if (p.v === 'mk' && u.eq(Q(g * 100 + re))) return { ok: false, tipp: '1 ' + P[0] + ' hat ' + F + ' ' + P[1] + ', nicht 100: ' + g + ' ' + P[0] + ' = ' + g * F + ' ' + P[1] + '.' };
          if (p.v === 'gk' && u.eq(Q(g * 100))) return { ok: false, tipp: '1 ' + P[0] + ' hat ' + F + ' ' + P[1] + ', nicht 100.' };
          if (p.v === 'kg' && u.eq(Q(s, 100))) return { ok: false, tipp: '1 ' + P[0] + ' hat ' + F + ' ' + P[1] + ' – also durch ' + F + ' teilen, nicht durch 100.' };
        }
        if ((p.v === 'gk' || p.v === 'kg') && u.eq(p.v === 'gk' ? gross.div(Q(F)) : Q(s * F))) return { ok: false, tipp: 'Falsche Richtung: ' + (p.v === 'gk' ? 'In die kleinere Einheit wird die Maßzahl <b>größer</b> – mal ' + F + '.' : 'In die größere Einheit wird die Maßzahl <b>kleiner</b> – durch ' + F + '.') };
        if (!zeit) {
          for (var j = -6; j <= 6; j++) if (j && u.eq(soll.mul(j > 0 ? Q(Math.pow(10, j)) : Q(1, Math.pow(10, -j))))) return { ok: false, tipp: 'Die Ziffern stimmen, aber das Komma steht an der falschen Stelle. ' + tippF };
          var g2 = Math.floor(s / F), re2 = s % F, dzTxt = String(re2);
          if (p.v === 'mg' && re2 && dzTxt.length < k && u.eq(GW.dezQ(g2 + ',' + dzTxt))) return { ok: false, tipp: re2 + ' ' + P[1] + ' = ' + grossT(re2, P) + ' – hinter dem Komma braucht ' + P[0] + ' ' + k + ' Stellen, also mit Nullen auffüllen.' };
          if (p.v === 'gk') {   // 3,4 km → 3004 m: Nachkommaziffern als kleine Einheit gelesen
            var t2 = gr(s, P), m2 = /,(\d+)$/.exec(t2);
            if (m2 && m2[1].length < k && u.eq(Q(Math.floor(s / F) * F + +m2[1]))) return { ok: false, tipp: gegeben + ' = ' + t2 + new Array(k - m2[1].length + 1).join('0') + ' ' + P[0] + ' – fehlende Stellen hinter dem Komma mit Nullen auffüllen.' };
          }
          if (p.v === 'mk' && u.eq(Q(Math.floor(s / F) + s % F))) return { ok: false, tipp: 'Erst die ' + P[0] + ' in ' + P[1] + ' umrechnen, dann addieren.' };
        }
        return { ok: false, tipp: tippF };
      },
      loesung: loesung, weg: weg, muster: muster, sig: 'e1|' + p.art + '|' + p.i + '|' + p.v + '|' + s, daten: p
    };
  }
  GW.typ({ id: 'e1', op: 'umrechnen', afb: 'I', k: ['K5'], fehler: ['Falsche Umrechnungszahl (z. B. 1 m = 1000 cm, 1 h = 100 min)', 'Kommaschreibweise: 3 m 7 cm als 3,7 m geschrieben', 'In die falsche Richtung umgerechnet'],
    nr: 35, titel: 'Einheiten umrechnen', jg: 5, lb: '4.1', thema: 'Größen', make: e1,
    gen: function (r) {
      var art = r.pick(['L', 'L', 'M', 'G', 'Z']), i = r.int(0, PAARE[art].length - 1), F = PAARE[art][i][2], v, s, g;
      if (art === 'Z') {
        v = r.pick(['gk', 'kg', 'mk', 'km']);
        g = art === 'Z' && F === 24 ? r.int(1, 6) : r.int(1, 12);
        s = g * F + (v === 'gk' || v === 'kg' ? 0 : rest(r, F));
      } else {
        v = r.pick(['gk', 'gk', 'kg', 'kg', 'mk', 'mg']);
        g = r.int(v === 'mk' || v === 'mg' ? 1 : 0, F >= 1000 ? 15 : 30);
        var re = rest(r, F, v === 'gk' || v === 'kg');
        if (!g && !re) re = rest(r, F);
        s = g * F + re;
      }
      return e1({ art: art, i: i, v: v, s: s });
    } });

  /* ===== e2 – Schlussrechnung (Dreisatz) ===== */
  var KTX2 = [
    { d: 'G', w: '%a% Hefte kosten zusammen %A%. Wie viel kosten %b% Hefte?', e1: 'Heft', en: 'Hefte', es: [35, 45, 50, 60, 75, 80, 90, 120, 125, 150] },
    { d: 'G', w: '%a% Kugeln Eis kosten %A%. Wie viel kosten %b% Kugeln?', e1: 'Kugel', en: 'Kugeln', es: [90, 110, 120, 130, 150, 160, 180] },
    { d: 'G', w: 'Für %a% Busfahrten zahlt man %A%. Wie viel kosten %b% Fahrten zum gleichen Preis?', e1: 'Fahrt', en: 'Fahrten', es: [150, 180, 210, 250, 270, 320] },
    { d: 'M', w: '%a% gleich schwere Pakete wiegen zusammen %A%. Wie schwer sind %b% dieser Pakete?', e1: 'Paket', en: 'Pakete', es: [1500, 2500, 3000, 4500, 1200, 2400], P: ['kg', 'g', 1000] },
    { d: 'L', w: 'Ein Radfahrer fährt immer gleich schnell. In %a% min schafft er %A%. Wie weit kommt er in %b% min?', e1: 'min', en: 'min', es: [250, 300, 350, 400, 450], P: ['km', 'm', 1000], zahlwort: true },
    { d: 'Z', w: 'Ein Drucker druckt %a% Seiten in %A%. Wie lange braucht er für %b% Seiten?', e1: 'Seite', en: 'Seiten', es: [3, 4, 5, 6, 12, 15], P: ['min', 's', 60], klein: true }
  ];
  function e2(p) {
    var K = KTX2[p.k], P = K.P || ['€', 'ct', 100], A = p.a * p.e, B = p.b * p.e, klein = !!K.klein;
    var T = function (s) { return klein ? kleinT(s, P) : grossT(s, P); }, sollQ = klein ? Q(B) : Q(B, P[2]), einheit = klein ? P[1] : P[0];
    var stueck = function (n) { return K.zahlwort ? n + ' min' : n + ' ' + (n === 1 ? K.e1 : K.en); };
    return {
      frage: K.w.replace('%a%', p.a).replace('%A%', T(A)).replace('%b%', p.b), term: '',
      felder: [{ id: 'a', art: 'zahl', vor: stueck(p.b) + ':', nach: einheit }],
      tipp: 'Erst auf 1 schließen: Wie viel gehört zu ' + stueck(1) + '? Dann mit ' + p.b + ' multiplizieren.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, sollQ); if (r.ungueltig || r.ok) return r; var u = r.z.q, f = klein ? Q(1) : Q(1, P[2]);
        if (u.eq(Q(p.e).mul(f))) return { ok: false, tipp: 'Das ist der Wert für ' + stueck(1) + '. Jetzt noch mit ' + p.b + ' multiplizieren.' };
        if (u.eq(Q(A).mul(f).add(Q(p.b - p.a)))) return { ok: false, tipp: 'Nicht einfach ' + Math.abs(p.b - p.a) + ' ' + (p.b > p.a ? 'dazuzählen' : 'abziehen') + ': Bei ' + (p.b > p.a ? 'mehr' : 'weniger') + ' ' + K.en + ' ändert sich der Wert im gleichen Verhältnis. Erst auf 1 schließen.' };
        var mw = p.b > p.a ? 'mehr' : 'weniger';
        if (u.eq(Q(A * p.a, p.b).mul(f))) return { ok: false, tipp: 'Verkehrt herum: Bei ' + mw + ' ' + K.en + ' muss auch ' + mw + ' herauskommen.' };
        if (u.eq(Q(A).mul(f).mul(Q(p.b)))) return { ok: false, tipp: T(A) + ' gehört zu ' + stueck(p.a) + ', nicht zu ' + stueck(1) + '. Erst durch ' + p.a + ' teilen.' };
        return { ok: false, tipp: stueck(1) + ' ≙ ' + T(A) + ' : ' + p.a + '. Dann mal ' + p.b + '.' };
      },
      loesung: stueck(p.b) + ' ≙ ' + T(B),
      weg: [stueck(p.a) + ' ≙ ' + T(A), stueck(1) + ' ≙ ' + T(A) + ' : ' + p.a + ' = ' + T(p.e), stueck(p.b) + ' ≙ ' + p.b + ' · ' + T(p.e) + ' = ' + T(B)],
      muster: { a: klein ? String(B) : gr(B, P) }, sig: 'e2|' + p.k + '|' + p.a + '|' + p.b + '|' + p.e, daten: { k: p.k, a: p.a, b: p.b, e: p.e, F: P[2], klein: klein }
    };
  }
  GW.typ({ id: 'e2', op: 'berechnen (Schlussrechnung)', afb: 'I', k: ['K3', 'K5'], fehler: ['Additiv statt multiplikativ gedacht („2 mehr → 2 € mehr“)', 'Nicht auf 1 geschlossen bzw. mit dem Gesamtwert statt dem Wert für 1 multipliziert'],
    nr: 36, titel: 'Schlussrechnung (Dreisatz)', jg: 5, lb: '4.1', thema: 'Größen', make: e2,
    gen: function (r) {
      var k = r.int(0, KTX2.length - 1), K = KTX2[k], a = r.int(2, 8), b;
      do { b = r.int(2, 12); } while (b === a || b % a === 0 && r.chance(0.6));
      return e2({ k: k, a: a, b: b, e: r.pick(K.es) });
    } });

  /* ===== ef – Fehler finden: mit Größen rechnen ===== */
  function ef(p) {
    var P = PAARE[p.art][p.i], F = P[2], richtig, falsch, k, sA = p.sA, b = p.b, plus = p.op === '+', sS = plus ? sA + b : sA - b, opz = plus ? ' + ' : ' ' + M + ' ';
    var zeit = p.art === 'Z', gT = zeit ? function (s) { return mix(s, P); } : function (s) { return grossT(s, P); };
    var term = gT(sA) + opz + kleinT(b, P), A1, S1;
    richtig = [gT(sA) + ' = ' + kleinT(sA, P), kleinT(sA, P) + opz + kleinT(b, P) + ' = ' + kleinT(sS, P), kleinT(sS, P) + ' = ' + gT(sS)];
    if (p.err === 'faktor' && p.k === 1) {
      A1 = zeit ? Math.floor(sA / F) * 100 + sA % F : sA / 10; S1 = plus ? A1 + b : A1 - b;
      falsch = [gT(sA) + ' = ' + kleinT(A1, P), kleinT(A1, P) + opz + kleinT(b, P) + ' = ' + kleinT(S1, P), kleinT(S1, P) + ' = ' + gT(S1)]; k = 1;
    } else if (p.err === 'faktor') {
      var falschG = zeit ? Math.floor(sS / 100) + ' ' + P[0] + ' ' + sS % 100 + ' ' + P[1] : z(Q(sS, F / 10)) + ' ' + P[0];
      falsch = [richtig[0], richtig[1], kleinT(sS, P) + ' = ' + falschG]; k = 3;
    } else if (p.err === 'komma') {
      var m = /,(\d+)$/.exec(gr(sA, P)); A1 = Math.floor(sA / F) * F + +m[1]; S1 = plus ? A1 + b : A1 - b;
      falsch = [gT(sA) + ' = ' + kleinT(A1, P), kleinT(A1, P) + opz + kleinT(b, P) + ' = ' + kleinT(S1, P), kleinT(S1, P) + ' = ' + gT(S1)]; k = 1;
    } else if (p.err === 'einheit') {   // Maßzahl der größeren Einheit direkt mit der kleineren verrechnet
      var x = Q(sA, F), X = plus ? x.add(Q(b)) : x.sub(Q(b));
      falsch = [term + ' = ' + z(X) + ' ' + P[1], z(X) + ' ' + P[1] + ' = ' + z(X.div(Q(F))) + ' ' + P[0]]; k = 1;
    } else {   // Rechenfehler: Übertrag vergessen (eine Stelle um 1 daneben)
      S1 = sS + p.d;
      falsch = [richtig[0], kleinT(sA, P) + opz + kleinT(b, P) + ' = ' + kleinT(S1, P), kleinT(S1, P) + ' = ' + gT(S1)]; k = 2;
    }
    return GW.fehlerAufgabe({ term: term, schritte: falsch, k: k, art: p.err, arten: ARTEN_E, richtig: richtig,
      sig: 'ef|' + JSON.stringify(p), daten: { p: p, k: k, n: falsch.length } });
  }
  GW.typ({ id: 'ef', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Umrechnungszahl verwechselt (bei Zeit 100 statt 60)', 'Kommaschreibweise ohne Nullen (3,4 km = 3004 m)', 'Maßzahlen verschiedener Einheiten addiert'],
    nr: 37, titel: 'Fehler finden: mit Größen rechnen', jg: 5, lb: '4.1', thema: 'Größen', make: ef,
    gen: function (r) {
      for (;;) {
        var art = r.pick(['L', 'L', 'M', 'G', 'Z']), i = r.int(0, art === 'Z' ? 1 : PAARE[art].length - 1), P = PAARE[art][i], F = P[2], k = stellen(F);
        if (art !== 'Z' && F < 100) continue;   // bei 1 Stelle gibt es keinen Komma-Fehler mit Nullen
        var op = r.chance(0.6) ? '+' : '-', sA, b, err;
        if (art === 'Z') {
          sA = r.int(1, F === 24 ? 4 : 5) * F + rest(r, F); b = r.chance(0.6) ? 5 * r.int(2, 11) : r.int(5, F - 1);
          if (F === 24) b = r.int(3, 23);
          err = r.pick(['faktor', 'faktor', 'faktor', 'rechnen']);
        } else {
          sA = r.int(1, 9) * F + rest(r, F);
          b = r.chance(0.5) ? (F / 100) * r.int(5, 95) : r.int(F / 10, F - 1);
          err = r.pick(['faktor', 'faktor', 'komma', 'komma', 'einheit', 'einheit', 'rechnen']);
        }
        var sS = op === '+' ? sA + b : sA - b;
        if (sS <= 0 || b <= 0 || b >= F) continue;
        var p = { art: art, i: i, op: op, sA: sA, b: b, err: err, k: r.chance(0.5) ? 1 : 3, d: 0 };
        if (err === 'faktor' && art === 'Z') { if (p.k === 3 && sS < 100) p.k = 1; if (p.k === 1 && Math.floor(sA / F) * 100 + sA % F - (op === '+' ? 0 : b) <= 0) continue; }
        if (err === 'faktor' && art !== 'Z' && p.k === 1 && (sA % 10 || sA / 10 - (op === '+' ? 0 : b) <= 0)) p.k = 3;
        if (err === 'komma') { var m = /,(\d+)$/.exec(gr(sA, P)); if (!m || m[1].length >= k || Math.floor(sA / F) * F + +m[1] - (op === '+' ? 0 : b) <= 0) continue; }
        if (err === 'einheit' && op === '-' && Q(sA, F).cmp(Q(b)) <= 0) continue;
        if (err === 'rechnen') { var st = Math.pow(10, r.int(1, Math.max(1, String(sS).length - 1))); p.d = r.chance(0.5) || sS - st <= 0 ? st : -st; }
        return ef(p);
      }
    } });

  /* ===== ee – Entscheiden und begründen: Größen ===== */
  var NICHTPROP = [
    { t: 'Ein Ei ist in %x% min hart gekocht. Dann sind %n% Eier im selben Topf in %y% min hart gekocht.', x: [6, 7, 8, 9, 10], n: [2, 3, 4], e: 'min',
      R: 'Die Eier kochen gleichzeitig – die Kochzeit hängt nicht von der Anzahl ab. Ein Dreisatz passt hier nicht.', S: 'Eier sind verschieden groß.',
      warumS: 'Auch gleich große Eier kochen im selben Topf gleichzeitig. Entscheidend ist, dass die Zeit nicht von der Anzahl abhängt.' },
    { t: '%n0% T-Shirts trocknen auf der Leine in %x% h. Dann trocknen %n% T-Shirts in %y% h.', x: [2, 3, 4], n: [4, 6, 8], n0: 2, e: 'h',
      R: 'Die T-Shirts trocknen gleichzeitig nebeneinander – mehr T-Shirts brauchen nicht länger.', S: 'T-Shirts sind aus verschiedenem Stoff.',
      warumS: 'Auch gleiche T-Shirts trocknen gleichzeitig. Die Zeit hängt nicht von der Anzahl ab.' },
    { t: 'Ein Kind ist mit %x0% Jahren %x% m groß. Mit %y0% Jahren ist es dann %y% m groß.', alter: true,
      R: 'Die Körpergröße ist nicht proportional zum Alter – so groß wird kein Mensch.', S: 'Kinder wachsen unterschiedlich schnell.',
      warumS: 'Das stimmt, aber auch bei jedem einzelnen Kind wächst die Größe nicht im gleichen Verhältnis wie das Alter.' }
  ];
  function ee(p) {
    var o = { sig: 'ee|' + JSON.stringify(p), daten: p }, P, s1;
    if (p.t === 'vgl') {
      P = PAARE[p.art][p.i]; s1 = p.s1;
      o.aussage = grossT(s1, P) + ' ist mehr als ' + kleinT(p.q2, P) + '.';
      o.wahr = s1 > p.q2;
      o.R = grossT(s1, P) + ' = ' + kleinT(s1, P) + ', und ' + z(s1) + (o.wahr ? ' > ' : ' < ') + z(p.q2) + '.';
      o.G = o.wahr ? z(p.q2) + ' ist eine viel größere Zahl als ' + gr(s1, P) + ', also ist ' + kleinT(p.q2, P) + ' mehr.' : P[0] + ' ist die größere Einheit, also ist ' + grossT(s1, P) + ' mehr.';
      o.S = o.wahr ? P[0] + ' ist die größere Einheit als ' + P[1] + '.' : 'Verschiedene Einheiten kann man nicht vergleichen.';
      o.warumS = o.wahr ? 'Die Einheit allein entscheidet nicht – es kommt auch auf die Maßzahl an. Erst in dieselbe Einheit umrechnen.' : 'Doch: Man rechnet beide Größen in dieselbe Einheit um und vergleicht dann.';
    } else if (p.t === 'komma') {
      P = PAARE[p.art][p.i]; var F = P[2], g = Math.floor(p.s / F), re = p.s % F, falschT = g + ',' + re + ' ' + P[0];
      o.aussage = mix(p.s, P) + ' = ' + (p.wahr ? grossT(p.s, P) : falschT) + '.';
      o.wahr = p.wahr;
      o.R = re + ' ' + P[1] + ' = ' + grossT(re, P) + ', also ' + mix(p.s, P) + ' = ' + grossT(p.s, P) + '.';
      o.G = p.wahr ? 'Hinter dem Komma müssen die ' + re + ' ' + P[1] + ' stehen, also ' + falschT + '.' : 'Vor dem Komma stehen die ' + NAME[P[0]] + ', dahinter die ' + re + ' ' + P[1] + '.';
      o.S = p.wahr ? 'In beiden Angaben kommen dieselben Ziffern vor.' : NAME[P[0]] + ' schreibt man nie mit Komma.';
      o.warumS = p.wahr ? 'Gleiche Ziffern reichen nicht – es kommt darauf an, an welcher Stelle sie stehen.' : 'Kommaschreibweise ist erlaubt. Entscheidend ist, wie viele Stellen hinter dem Komma die ' + P[1] + ' brauchen.';
    } else if (p.t === 'zeit') {
      o.aussage = p.g + ',5 h = ' + p.g + ' h ' + (p.wahr ? 30 : 50) + ' min.';
      o.wahr = p.wahr;
      o.R = '0,5 h ist eine halbe Stunde, also 30 min – denn 1 h = 60 min.';
      o.G = p.wahr ? '1 h hat 100 min, also sind 0,5 h = 50 min.' : 'Die Ziffer hinter dem Komma gibt die Minuten an: 5 → 50 min.';
      o.S = p.wahr ? 'Beide Angaben sind länger als ' + p.g + ' h.' : 'Bei Zeitangaben darf man kein Komma verwenden.';
      o.warumS = p.wahr ? 'Das gilt auch für ' + p.g + ' h 50 min – es zeigt nicht, dass beide gleich lang sind.' : 'Doch, ' + p.g + ',5 h ist erlaubt. Entscheidend ist, dass eine Stunde 60 min hat.';
    } else if (p.t === 'prop') {
      var A = p.a * p.e, B = p.b * p.e, Bf = A + 100 * (p.b - p.a), gP = PAARE.G[0], mehr = p.b > p.a;
      o.aussage = p.a + ' Hefte kosten ' + grossT(A, gP) + '. Dann kosten ' + p.b + ' Hefte ' + grossT(p.wahr ? B : Bf, gP) + '.';
      o.wahr = p.wahr;
      o.R = '1 Heft kostet ' + grossT(A, gP) + ' : ' + p.a + ' = ' + grossT(p.e, gP) + ', ' + p.b + ' Hefte also ' + p.b + ' · ' + grossT(p.e, gP) + ' = ' + grossT(B, gP) + '.';
      o.G = p.wahr ? 'Es sind ' + Math.abs(p.b - p.a) + ' Hefte ' + (mehr ? 'mehr' : 'weniger') + ', also kosten sie ' + Math.abs(p.b - p.a) + ' € ' + (mehr ? 'mehr' : 'weniger') + ': ' + grossT(Bf, gP) + '.' : 'Es sind ' + Math.abs(p.b - p.a) + ' Hefte ' + (mehr ? 'mehr' : 'weniger') + ', also kosten sie ' + Math.abs(p.b - p.a) + ' € ' + (mehr ? 'mehr' : 'weniger') + '.';
      o.S = p.wahr ? p.b + ' Hefte kosten ' + (mehr ? 'mehr' : 'weniger') + ' als ' + p.a + ' Hefte.' : 'Bei mehreren Heften gibt es oft Rabatt.';
      o.warumS = p.wahr ? 'Das stimmt, zeigt aber nicht, dass es genau ' + grossT(B, gP) + ' sind. Dafür auf 1 Heft schließen.' : 'Davon steht nichts in der Aufgabe: Gerechnet wird mit gleichem Preis je Heft.';
    } else {   // nicht proportional
      var N = NICHTPROP[p.c];
      o.aussage = N.alter ? N.t.replace('%x0%', p.x0).replace('%x%', z(Q(p.x, 100))).replace('%y0%', p.y0).replace('%y%', z(Q(p.x * p.y0 / p.x0, 100)))
        : N.t.replace('%x%', p.x).replace('%n0%', N.n0 || 1).replace('%n%', p.n).replace('%y%', p.x * p.n / (N.n0 || 1));
      o.wahr = false;
      o.R = N.R;
      var v = p.n / (N.n0 || 1), VW = { 2: 'doppelt', 3: 'dreimal', 4: 'viermal' }[v];
      o.G = N.alter ? 'Doppelt so alt bedeutet doppelt so groß.' : VW.charAt(0).toUpperCase() + VW.slice(1) + ' so viele brauchen ' + VW + ' so lang – das stimmt also.';
      o.S = N.S; o.warumS = N.warumS;
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ee', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K3'], fehler: ['Nur die Maßzahlen verglichen, ohne gleiche Einheit', '1 h = 100 min bzw. Ziffern hinter dem Komma als Minuten gelesen', 'Dreisatz auch dort, wo die Größen nicht proportional sind'],
    nr: 38, titel: 'Entscheiden und begründen: Größen', jg: 5, lb: '4.1', thema: 'Größen', make: ee,
    gen: function (r) {
      var t = r.pick(['vgl', 'vgl', 'komma', 'zeit', 'prop', 'prop', 'np']), p = { t: t, mix: r.int(0, 1e9) }, P;
      if (t === 'vgl') {
        p.art = r.pick(['L', 'M', 'G']); p.i = r.int(0, PAARE[p.art].length - 1); P = PAARE[p.art][p.i];
        if (P[2] < 100) { p.art = 'L'; p.i = r.pick([0, 1, 5]); P = PAARE.L[p.i]; }
        var F = P[2], g = r.int(1, 9), d = r.int(1, 9);
        var A1 = g * F + d * F / 10, B1 = g * F + d * F / 100, fall = r.int(0, 3);   // Ziffernfallen: 3,5 kg ↔ 3050 g und 3,05 kg ↔ 3500 g
        p.s1 = fall === 3 ? B1 : A1;
        p.q2 = fall === 0 ? B1 : fall === 3 ? A1 : fall === 1 ? A1 + (F / 10) * r.int(1, 3) : A1 - (F / 100) * r.int(1, 9);
      } else if (t === 'komma') {
        p.art = r.pick(['L', 'M', 'G']); p.i = r.int(0, PAARE[p.art].length - 1); P = PAARE[p.art][p.i];
        if (P[2] < 100) { p.art = 'L'; p.i = r.pick([0, 1]); P = PAARE.L[p.i]; }
        var F2 = P[2], k = stellen(F2), re;
        do { re = r.int(1, F2 - 1); } while (String(re).length >= k);
        p.s = r.int(1, 12) * F2 + re; p.wahr = r.chance(0.4);
      } else if (t === 'zeit') { p.g = r.int(1, 4); p.wahr = r.chance(0.4); }
      else if (t === 'prop') {
        p.e = r.pick([40, 50, 60, 75, 80, 90, 120, 150]);
        do { p.a = r.int(2, 6); p.b = r.int(2, 10); } while (p.a === p.b || p.a * p.e + 100 * (p.b - p.a) <= 0);
        p.wahr = r.chance(0.5);
      } else {
        p.c = r.int(0, NICHTPROP.length - 1); var N = NICHTPROP[p.c];
        if (N.alter) { p.x0 = r.pick([8, 9, 10]); p.x = r.pick([130, 135, 140, 145]); p.y0 = 2 * p.x0; }
        else { p.x = r.pick(N.x); p.n = r.pick(N.n); }
      }
      return ee(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
