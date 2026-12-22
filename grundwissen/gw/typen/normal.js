/* Grundwissen-Trainer – Jgst. 13 LB 2 Normalverteilung (Paket 22, 12/2026)
   nj diskret oder stetig, nk μ und σ aus dem Term, nl Sigma-Regeln, nm Symmetrie, no Intervall mit Tabelle, np Standardisieren mit Φ-Tabelle,
   nq symmetrisches Intervall, ns Dichtefunktion (Gesamtfläche 1), nt Glockenkurve zuordnen, nv Fehler finden, nw Entscheiden, nx Umkehraufgabe.
   Ohne Taschenrechner: Sigma-Regeln oder Werte aus einem Tabellenauszug in der Aufgabe (selbst berechnet, 4 Nachkommastellen, kein Tafelwerk).
   Anrede „Sie“. Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';

  /* ---------- Hilfen ---------- */
  function I(t) { return '<i>' + t + '</i>'; }
  var X = I('X'), P = I('P'), x_ = I('x'), Z_ = I('z');
  function d(q) { return GW.zahl(GW.istQ(q) ? q : Q(q)); }              // Dezimalzahl zur Anzeige
  function dk(q) { return (GW.istQ(q) ? q : Q(q)).cmp(Q(0)) < 0 ? '(' + d(q) + ')' : d(q); }
  function t(q) { return d(q).replace(M, '-').replace(/\s/g, ''); }     // Dezimalzahl als Eingabe
  function PX(op, k) { return '<span class="nw">' + P + '(' + X + ' ' + op + ' ' + k + ')</span>'; }
  function PZ(a, b) { return '<span class="nw">' + P + '(' + a + ' ≤ ' + X + ' ≤ ' + b + ')</span>'; }
  function nowr(t) { return '<span class="nw">' + t + '</span>'; }
  function Ph(z) { return 'Φ(' + d(z) + ')'; }
  /* Verteilungsfunktion der Standardnormalverteilung (Reihe, für |z| ≤ 6 auf 12 Stellen genau) */
  function phi(z) { var s = z, a = z; for (var n = 1; n < 200; n++) { a *= z * z / (2 * n + 1); s += a; if (Math.abs(a) < 1e-17) break; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  function F4(zq) { return Math.round(phi(zq.val()) * 10000); }         // in Zehntausendsteln
  function d4(i) { var s = String(Math.abs(i)); while (s.length < 5) s = '0' + s; return (i < 0 ? M : '') + s.slice(0, -4) + ',' + s.slice(-4); }
  function q4(i) { return Q(i, 10000); }
  function tab(kopf1, kopf2, zeilen) {
    return '<div class="wtw vfw"><table class="wt bt"><tr><th>' + kopf1 + '</th><th>' + kopf2 + '</th></tr>' + zeilen.map(function (z) { return '<tr><td>' + z[0] + '</td><td>' + z[1] + '</td></tr>'; }).join('') + '</table></div>';
  }
  var SR = [null, Q(683, 10), Q(954, 10), Q(997, 10)];                  // Sigma-Regeln in %
  var SRT = 'Sigma-Regeln: Zwischen μ ' + M + ' σ und μ + σ liegen etwa 68,3 %, zwischen μ ' + M + ' 2σ und μ + 2σ etwa 95,4 %, zwischen μ ' + M + ' 3σ und μ + 3σ etwa 99,7 % der Werte.';
  function ks(k) { return k === 1 ? 'σ' : k + 'σ'; }
  var TH = 'Normalverteilung';
  GW.mehr = GW.mehr || {};

  /* Sachzusammenhänge (Werte erfunden): m = mögliche μ, s = mögliche σ, e = Einheit */
  var KT = [
    { t: 'Eine Maschine füllt Mehl ab. Die Füllmenge ' + X + ' (in g) ist normalverteilt', m: [500, 505, 1000, 1005], s: [Q(2), Q(4), Q(5), Q(10)], v: 'Packungen' },
    { t: 'Eine Maschine stellt Schrauben her. Die Länge ' + X + ' (in mm) ist normalverteilt', m: [30, 40, 50, 60], s: [Q(1, 5), Q(1, 2), Q(2, 5), Q(1)], v: 'Schrauben' },
    { t: 'Die Körpergröße ' + X + ' (in cm) in einer Gruppe von Erwachsenen ist annähernd normalverteilt', m: [168, 170, 176, 180], s: [Q(5), Q(6), Q(7), Q(8)], v: 'Personen' },
    { t: 'Die Brenndauer ' + X + ' (in h) einer Lampensorte ist annähernd normalverteilt', m: [800, 1000, 1200, 1500], s: [Q(20), Q(40), Q(50), Q(100)], v: 'Lampen' },
    { t: 'Die Fahrzeit ' + X + ' (in min) auf einer Strecke ist annähernd normalverteilt', m: [24, 30, 36, 45], s: [Q(2), Q(3), Q(4), Q(5, 2)], v: 'Fahrten' },
    { t: 'Die Punktzahl ' + X + ' in einem Test ist annähernd normalverteilt', m: [50, 60, 100], s: [Q(5), Q(8), Q(10), Q(15)], v: 'Personen' }
  ];
  function kon(r) { var i = r.int(0, KT.length - 1), s = r.pick(KT[i].s); return { i: i, mu: r.pick(KT[i].m), s: [s.n, s.d] }; }
  function sQ(p) { return Q(p.s[0], p.s[1]); }
  function kText(p) { return KT[p.i].t + ' mit ' + nowr('μ = ' + d(Q(p.mu))) + ' und ' + nowr('σ = ' + d(sQ(p))) + '.'; }
  function xk(p, k) { return Q(p.mu).add(sQ(p).mul(GW.istQ(k) ? k : Q(k))); }   // μ + kσ

  /* Prozentangabe prüfen: soll exakt aus der Sigma-Regel, gerundete Werte (Tabelle, Rechner) gelten auch */
  function pruefP(e, soll, fallen, tipp) {
    var r = GW.pruefZahl(e, soll); if (r.ok || r.ungueltig) return r;
    var v = r.z.q.val(), s = soll.val();
    if (Math.abs(v - s) <= 0.0601) return { ok: true };
    if (Math.abs(v * 100 - s) <= 0.0601) return { ok: false, tipp: 'Bitte in Prozent angeben: ' + d(r.z.q) + ' = ' + d(r.z.q.mul(Q(100))) + ' %.' };
    var f = fallen.filter(function (x) { return Math.abs(x[0].val() - v) <= 0.0601; })[0];
    return { ok: false, tipp: f ? f[1] : tipp };
  }

  /* ===== nj – diskret oder stetig? =====  p = { w: [i, j, k] } */
  var ZG = [
    ['Anzahl der Sechser bei 20 Würfen eines Würfels', 'd'], ['Augensumme beim Wurf mit zwei Würfeln', 'd'], ['Anzahl der Tore in einem Fußballspiel', 'd'], ['Anzahl defekter Lampen in einer Lieferung', 'd'],
    ['Anzahl der Anrufe in einem Büro pro Stunde', 'd'], ['Anzahl der Geschwister einer zufällig gewählten Person', 'd'], ['Anzahl der Regentage in einem Monat', 'd'], ['Zahl beim Drehen eines Glücksrads mit den Feldern 1 bis 8', 'd'],
    ['Körpergröße einer zufällig gewählten Person', 's'], ['Exakte Wartezeit auf den nächsten Bus', 's'], ['Exakte Masse eines Apfels', 's'], ['Temperatur um 12 Uhr an einer Messstation', 's'],
    ['Exakte Länge eines Nagels aus einer Produktion', 's'], ['Brenndauer einer Kerze', 's'], ['Füllvolumen einer Flasche', 's'], ['Laufzeit beim 100-m-Lauf (beliebig genau gemessen)', 's']
  ];
  function nj(p) {
    var opt = [{ w: 'd', h: 'diskret' }, { w: 's', h: 'stetig' }], soll = {};
    var felder = p.w.map(function (i, k) { soll['a' + k] = ZG[i][1]; return GW.wahl('a' + k, (k + 1) + ') ' + ZG[i][0], opt, { klein: true, beamer: false }); });
    var tipp = 'Diskret: Die möglichen Werte lassen sich abzählen (z. B. 0, 1, 2, …). Stetig: Jeder Zwischenwert in einem Intervall ist möglich.';
    return {
      frage: 'Ist die Zufallsgröße diskret oder stetig? Entscheiden Sie jeweils.', term: '',
      bild: '<ol class="zgl">' + p.w.map(function (i) { return '<li>' + ZG[i][0] + '</li>'; }).join('') + '</ol>', felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, soll, function (f) { var i = p.w[+f[0].slice(1)]; return '„' + ZG[i][0] + '“: ' + (ZG[i][1] === 'd' ? 'Hier wird gezählt, Zwischenwerte wie 2,5 oder 3,71 kommen nicht alle vor.' : 'Hier wird gemessen, zwischen zwei Werten ist jeder Zwischenwert möglich.'); }); },
      loesung: p.w.map(function (i, k) { return (k + 1) + ') ' + (ZG[i][1] === 'd' ? 'diskret' : 'stetig'); }).join(', '),
      weg: p.w.map(function (i, k) { return (k + 1) + ') ' + (ZG[i][1] === 'd' ? 'diskret: abzählbare Werte' : 'stetig: jeder Wert in einem Intervall ist möglich'); }),
      muster: soll, sig: 'nj|' + p.w.join(','), daten: p
    };
  }
  GW.typ({ id: 'nj', op: 'entscheiden', afb: 'I', k: ['K3'], fehler: ['Gemessene Größen als diskret eingestuft, weil gerundet wird', 'Zählgrößen als stetig eingestuft'],
    nr: 278, titel: 'Diskret oder stetig?', jg: 13, lb: '2', thema: TH, make: nj,
    gen: function (r) { for (;;) { var a = r.shuffle(ZG.map(function (_, i) { return i; })).slice(0, 3), n = a.filter(function (i) { return ZG[i][1] === 'd'; }).length; if (n === 1 || n === 2) return nj({ w: a }); } } });

  /* ===== nk – μ und σ aus dem Term der Dichtefunktion =====  p = { v: 'halb'|'zwei', mu, s: [z, n] } */
  function dichteT(v, mu, s) {   // Term der Dichtefunktion
    var u = mu === 0 ? x_ : x_ + ' ' + (mu > 0 ? M : '+') + ' ' + d(Q(Math.abs(mu))), ein = s.eq(Q(1)), ex;
    if (v === 'halb') ex = M + GW.frac('1', '2') + (ein ? (mu === 0 ? x_ : '(' + u + ')') : '(' + GW.frac(u, d(s)) + ')') + '²';
    else ex = M + GW.frac(mu === 0 ? x_ + '²' : '(' + u + ')²', d(s.mul(s).mul(Q(2))));
    return '<span class="nw dicht">' + I('f') + '(' + x_ + ') = ' + GW.frac('1', (ein ? '' : d(s) + ' · ') + GW.wurzel('2π')) + ' · ' + I('e') + '<span class="exh">' + ex + '</span></span>';
  }
  function nk(p) {
    var s = Q(p.s[0], p.s[1]), V = s.mul(s), felder = [{ id: 'm', art: 'zahl', vor: 'μ =' }, { id: 's', art: 'zahl', vor: 'σ =' }];
    var tipp = 'Vergleichen Sie mit ' + dichteAllg() + '. In der Klammer steht ' + x_ + ' ' + M + ' μ.';
    return {
      frage: X + ' ist normalverteilt mit der Dichtefunktion ' + I('f') + '. Geben Sie Erwartungswert und Standardabweichung an.', term: dichteT(p.v, p.mu, s), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var a = GW.pruefZahl(w.m, Q(p.mu)), b = GW.pruefZahl(w.s, s); if (a.ungueltig) return a; if (b.ungueltig) return b;
        if (a.ok && b.ok) return { ok: true };
        var f = [a.ok ? null : 'm', b.ok ? null : 's'].filter(Boolean);
        if (!a.ok) return { ok: false, falsch: f, tipp: a.z.q.eq(Q(-p.mu)) ? 'Vorzeichen: In der Klammer steht ' + x_ + ' ' + M + ' μ. Aus ' + x_ + ' ' + (p.mu < 0 ? '+ ' + (-p.mu) : M + ' ' + p.mu) + ' folgt μ = ' + dk(Q(p.mu)).replace(/[()]/g, '') + '.' : 'μ ist die Stelle, an der die Klammer (' + x_ + ' ' + M + ' μ) 0 wird.' };
        if (b.z.q.eq(V)) return { ok: false, falsch: f, tipp: 'Das ist σ². Gefragt ist σ, der Faktor vor der Wurzel im Nenner.' };
        if (b.z.q.eq(V.mul(Q(2)))) return { ok: false, falsch: f, tipp: 'Im Nenner der Hochzahl steht 2σ². Daraus erst σ², dann σ bestimmen.' };
        return { ok: false, falsch: f, tipp: 'σ steht im Nenner vor der Wurzel ' + GW.wurzel('2π') + ' (steht dort nur die Wurzel, ist σ = 1).' };
      },
      loesung: 'μ = ' + d(Q(p.mu)) + ', σ = ' + d(s),
      weg: [p.mu === 0 ? 'In der Hochzahl steht nur ' + x_ + ' ohne Verschiebung ⇒ μ = 0' : 'Die Klammer (' + x_ + ' ' + (p.mu > 0 ? M + ' ' + p.mu : '+ ' + (-p.mu)) + ') wird 0 für ' + x_ + ' = ' + d(Q(p.mu)) + ' ⇒ μ = ' + d(Q(p.mu)),
        s.eq(Q(1)) ? 'Vor der Wurzel steht kein Faktor ⇒ σ = 1' : 'Faktor vor der Wurzel: σ = ' + d(s)].concat(p.v === 'zwei' ? ['Kontrolle an der Hochzahl: 2σ² = 2 · ' + d(s) + '² = ' + d(V.mul(Q(2)))] : []),
      muster: { m: t(Q(p.mu)), s: t(s) }, sig: 'nk|' + JSON.stringify(p), daten: p
    };
  }
  function dichteAllg() { return '<span class="nw">' + GW.frac('1', 'σ · ' + GW.wurzel('2π')) + ' · ' + I('e') + '<span class="exh">' + M + GW.frac('1', '2') + '(' + GW.frac(x_ + ' ' + M + ' μ', 'σ') + ')²</span></span>'; }
  GW.typ({ id: 'nk', op: 'angeben', afb: 'I', k: ['K4', 'K5'], fehler: ['σ² statt σ abgelesen', 'Vorzeichen von μ', '2σ² als σ abgelesen'],
    nr: 279, titel: 'μ und σ aus dem Term ablesen', jg: 13, lb: '2', thema: TH, make: nk,
    gen: function (r) { var s = r.pick([Q(1), Q(2), Q(2), Q(3), Q(4), Q(5), Q(6), Q(8), Q(10), Q(1, 2), Q(3, 2), Q(5, 2)]); return nk({ v: r.pick(['halb', 'zwei']), mu: r.pick([0, r.int(1, 12), r.int(1, 12), r.pick([20, 50, 100]), -r.int(1, 9), -r.int(1, 9)]), s: [s.n, s.d] }); } });

  /* ===== nl – Sigma-Regeln anwenden =====  p = { v: 'p'|'anz', i, mu, s, k, N } */
  function nl(p) {
    var a = xk(p, -p.k), b = xk(p, p.k), sP = SR[p.k], anz = p.v === 'anz', soll = anz ? sP.mul(Q(p.N, 100)) : sP;
    var tipp = 'Wie viele σ liegen die Grenzen von μ entfernt? ' + SRT;
    var fallen = [1, 2, 3].filter(function (k) { return k !== p.k; }).map(function (k) { return [anz ? SR[k].mul(Q(p.N, 100)) : SR[k], 'Das gehört zu μ ± ' + ks(k) + '. Hier ist der Abstand zu μ: ' + d(b.sub(Q(p.mu))) + ' = ' + (p.k === 1 ? 'σ' : p.k + ' · ' + d(sQ(p))) + '.']; });
    return {
      frage: kText(p) + (anz ? ' Wie viele von ' + d(Q(p.N)) + ' ' + KT[p.i].v + ' liegen ungefähr zwischen ' + d(a) + ' und ' + d(b) + '? Nutzen Sie die Sigma-Regeln.' : ' Geben Sie die Wahrscheinlichkeit mit den Sigma-Regeln an.'),
      term: anz ? '' : PZ(d(a), d(b)), felder: [anz ? { id: 'a', art: 'zahl', vor: 'ungefähr' } : { id: 'a', art: 'zahl', vor: '≈', nach: '%' }], tipp: tipp,
      pruefe: function (w) {
        if (!anz) return pruefP(w.a, soll, fallen, tipp);
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        if (Math.abs(r.z.q.val() - soll.val()) <= p.N * 0.0006) return { ok: true };
        var f = fallen.filter(function (x) { return r.z.q.eq(x[0]); })[0];
        return { ok: false, tipp: f ? f[1] : r.z.q.eq(sP) ? 'Das ist der Anteil in Prozent. Gefragt ist die Anzahl.' : tipp };
      },
      loesung: anz ? 'ungefähr ' + d(soll) : PZ(d(a), d(b)) + ' ≈ ' + d(sP) + ' %',
      weg: [d(a) + ' = ' + d(Q(p.mu)) + ' ' + M + ' ' + (p.k === 1 ? '' : p.k + ' · ') + d(sQ(p)) + ' und ' + d(b) + ' = ' + d(Q(p.mu)) + ' + ' + (p.k === 1 ? '' : p.k + ' · ') + d(sQ(p)),
        'Also ' + P + '(μ ' + M + ' ' + ks(p.k) + ' ≤ ' + X + ' ≤ μ + ' + ks(p.k) + ') ≈ ' + d(sP) + ' %'].concat(anz ? [d(sP) + ' % von ' + d(Q(p.N)) + ' = ' + d(soll)] : []),
      muster: { a: t(soll) }, stoer: { a: t(soll.add(Q(anz ? p.N / 100 : 1))) }, sig: 'nl|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'nl', op: 'angeben', afb: 'I', k: ['K3', 'K5'], fehler: ['Falsche Sigma-Regel gewählt', 'Breite des Intervalls statt Abstand zu μ benutzt'],
    nr: 280, titel: 'Sigma-Regeln anwenden', jg: 13, lb: '2', thema: TH, make: nl,
    gen: function (r) { var p = kon(r); p.v = r.pick(['p', 'p', 'anz']); p.k = r.pick([1, 1, 2, 2, 3]); if (p.v === 'anz') p.N = r.pick([1000, 2000, 5000]); return nl(p); } });

  /* ===== nm – Symmetrie der Glockenkurve =====  p = { v: 'ge'|'le'|'leg'|'geg'|'halb'|'asym', i, mu, s, k, j } */
  function nm(p) {
    var h = function (k) { return SR[k].mul(Q(1, 2)); }, r50 = Q(50), a = xk(p, -p.k), b = xk(p, p.k), soll, term, weg, fallen = [], rest = Q(100).sub(SR[p.k]);
    var sr = P + '(' + d(a) + ' ≤ ' + X + ' ≤ ' + d(b) + ') ≈ ' + d(SR[p.k]) + ' % (μ ± ' + ks(p.k) + ')';
    if (p.v === 'ge' || p.v === 'le') {
      soll = rest.mul(Q(1, 2)); term = p.v === 'ge' ? PX('≥', d(b)) : PX('≤', d(a));
      weg = [sr, 'Außerhalb liegen 100 % ' + M + ' ' + d(SR[p.k]) + ' % = ' + d(rest) + ' %, wegen der Symmetrie auf jeder Seite die Hälfte.', term + ' ≈ ' + d(rest) + ' % : 2 = ' + d(soll) + ' %'];
      fallen = [[rest, 'Das ist der Anteil auf beiden Seiten zusammen. Gefragt ist nur eine Seite: halbieren.'], [SR[p.k], 'Das ist die Wahrscheinlichkeit für das ganze Intervall um μ. Gefragt ist der Rand außerhalb.'], [Q(100).sub(soll), 'Das ist die Wahrscheinlichkeit für das Gegenereignis.']];
    } else if (p.v === 'leg' || p.v === 'geg') {
      soll = Q(100).sub(rest.mul(Q(1, 2))); term = p.v === 'leg' ? PX('≤', d(b)) : PX('≥', d(a));
      weg = [sr, 'Halbes Intervall: ' + d(SR[p.k]) + ' % : 2 = ' + d(h(p.k)) + ' %', 'Dazu die ganze andere Hälfte: 50 % + ' + d(h(p.k)) + ' % = ' + d(soll) + ' %'];
      fallen = [[SR[p.k], 'Das ist nur die Wahrscheinlichkeit für ' + d(a) + ' ≤ ' + X + ' ≤ ' + d(b) + '. ' + (p.v === 'leg' ? 'Werte unter ' + d(a) : 'Werte über ' + d(b)) + ' gehören auch dazu.'], [Q(100).sub(soll), 'Das ist die Wahrscheinlichkeit für das Gegenereignis.'], [Q(100).sub(rest), 'Nur der Rand auf einer Seite fällt weg.']];
    } else if (p.v === 'halb') {
      soll = h(p.k); term = p.li ? PZ(d(a), d(Q(p.mu))) : PZ(d(Q(p.mu)), d(b));
      weg = [sr, 'Die Glockenkurve ist symmetrisch zu μ = ' + d(Q(p.mu)) + ': ' + d(SR[p.k]) + ' % : 2 = ' + d(soll) + ' %'];
      fallen = [[SR[p.k], 'Das gilt für das ganze Intervall von ' + d(a) + ' bis ' + d(b) + '. Hier ist nur eine Hälfte gefragt.']];
    } else {
      var li = p.li ? p.j : p.k, re = p.li ? p.k : p.j, a2 = xk(p, -li), b2 = xk(p, re);
      soll = h(li).add(h(re)); term = PZ(d(a2), d(b2));
      weg = ['Bei μ = ' + d(Q(p.mu)) + ' aufteilen: links ' + ks(li) + ', rechts ' + ks(re) + '.', PZ(d(a2), d(Q(p.mu))) + ' ≈ ' + d(SR[li]) + ' % : 2 = ' + d(h(li)) + ' % und ' + PZ(d(Q(p.mu)), d(b2)) + ' ≈ ' + d(SR[re]) + ' % : 2 = ' + d(h(re)) + ' %', 'Zusammen ' + d(soll) + ' %'];
      fallen = [[SR[li].add(SR[re]), 'Jede Sigma-Regel gilt für ein Intervall auf beiden Seiten von μ. Hier zählt von jeder nur die Hälfte.'], [SR[li], 'Das Intervall liegt nicht symmetrisch um μ. Bei μ aufteilen.'], [SR[re], 'Das Intervall liegt nicht symmetrisch um μ. Bei μ aufteilen.']];
    }
    var tipp = 'Skizzieren Sie die Glockenkurve. Sie ist symmetrisch zu μ, auf jeder Seite liegen 50 %. ' + SRT;
    return {
      frage: kText(p) + ' Bestimmen Sie die Wahrscheinlichkeit mit den Sigma-Regeln und der Symmetrie der Glockenkurve.', term: term, felder: [{ id: 'a', art: 'zahl', vor: '≈', nach: '%' }], tipp: tipp,
      pruefe: function (w) { return pruefP(w.a, soll, fallen, tipp); },
      loesung: term + ' ≈ ' + d(soll) + ' %', weg: weg, muster: { a: t(soll) }, sig: 'nm|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'nm', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Rand nicht halbiert', 'Gegenereignis angegeben', 'Nur das Intervall um μ gezählt'],
    nr: 281, titel: 'Symmetrie der Glockenkurve nutzen', jg: 13, lb: '2', thema: TH, make: nm,
    gen: function (r) { var p = kon(r); p.v = r.pick(['ge', 'le', 'leg', 'geg', 'halb', 'asym', 'asym']); p.k = r.pick([1, 1, 2, 2, 3]); if (p.v === 'halb') p.li = r.int(0, 1); if (p.v === 'asym') { p.k = r.pick([1, 1, 2]); p.j = p.k === 1 ? r.pick([2, 2, 3]) : 3; p.li = r.int(0, 1); } return nm(p); } });

  /* ===== no – Wahrscheinlichkeit für ein Intervall (Tabellenauszug) =====  p = { v: 'zw'|'ge'|'gt', i, mu, s, z: [z-Zehntel …], a, b (Index) } */
  function no(p) {
    var xs = p.z.map(function (z) { return xk(p, Q(z, 10)); }), Fz = p.z.map(function (z) { return F4(Q(z, 10)); });
    var soll = p.v === 'zw' ? Fz[p.b] - Fz[p.a] : 10000 - Fz[p.a], A = d(xs[p.a]), B = p.v === 'zw' ? d(xs[p.b]) : '';
    var term = p.v === 'zw' ? PZ(A, B) : PX(p.v === 'ge' ? '≥' : '&gt;', A);
    var tipp = p.v === 'zw' ? PZ('<i>a</i>', '<i>b</i>') + ' = ' + PX('≤', '<i>b</i>') + ' ' + M + ' ' + PX('≤', '<i>a</i>') + '.' : 'Gegenereignis: ' + term + ' = 1 ' + M + ' ' + PX('≤', A) + '.';
    return {
      frage: kText(p) + ' Bestimmen Sie die Wahrscheinlichkeit mit dem Tabellenauszug.', term: term, bild: tab(x_, PX('≤', x_), xs.map(function (x, i) { return [d(x), d4(Fz[i])]; })),
      felder: [{ id: 'a', art: 'zahl', vor: '≈' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, q4(soll)); if (r.ok || r.ungueltig) return r;
        var v = r.z.q;
        if (v.eq(Q(soll, 100))) return { ok: false, tipp: 'Bitte als Dezimalzahl angeben, nicht in Prozent.' };
        if (p.v === 'zw' && v.eq(q4(Fz[p.b] + Fz[p.a]))) return { ok: false, tipp: 'Nicht addieren: Der Teil links von ' + A + ' gehört nicht zum Intervall und wird abgezogen.' };
        if (p.v === 'zw' && v.eq(q4(-soll))) return { ok: false, tipp: 'Eine Wahrscheinlichkeit ist nie negativ: obere Grenze minus untere Grenze.' };
        if (v.eq(q4(Fz[p.a]))) return { ok: false, tipp: 'Das ist ' + PX('≤', A) + (p.v === 'zw' ? ', also nur der Teil links vom Intervall.' : '. Gefragt ist das Gegenereignis.') };
        if (p.v === 'zw' && v.eq(q4(Fz[p.b]))) return { ok: false, tipp: 'Das ist ' + PX('≤', B) + '. Der Teil links von ' + A + ' muss noch weg.' };
        if (p.a > 0 && v.eq(q4((p.v === 'zw' ? Fz[p.b] : 10000) - Fz[p.a - 1]))) return { ok: false, tipp: X + ' ist stetig: Einzelne Werte haben die Wahrscheinlichkeit 0. Es wird keine Zeile verschoben wie bei der Binomialverteilung.' };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' ≈ ' + d4(soll),
      weg: p.v === 'zw' ? [term + ' = ' + PX('≤', B) + ' ' + M + ' ' + PX('≤', A), '≈ ' + d4(Fz[p.b]) + ' ' + M + ' ' + d4(Fz[p.a]) + ' = ' + d4(soll)] : [term + ' = 1 ' + M + ' ' + PX('≤', A) + ' (stetig: ' + PX('=', A) + ' = 0)', '≈ 1 ' + M + ' ' + d4(Fz[p.a]) + ' = ' + d4(soll)],
      muster: { a: d4(soll) }, sig: 'no|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'no', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], fehler: ['P(X ≤ a) statt P(X ≥ a)', 'Teil links vom Intervall nicht abgezogen', 'Um eine Zeile verschoben wie bei der Binomialverteilung'],
    nr: 282, titel: 'Wahrscheinlichkeit für ein Intervall', jg: 13, lb: '2', thema: TH, make: no,
    gen: function (r) {
      var p = kon(r), st = r.pick([5, 10]), n = 5, o = r.pick(st === 5 ? [-15, -10, -5] : [-20, -20, -30]);
      p.v = r.pick(['zw', 'zw', 'ge', 'gt']); p.z = []; for (var i = 0; i < n; i++) p.z.push(o + i * st);
      p.a = r.int(p.v === 'zw' ? 0 : 1, 3); if (p.v === 'zw') p.b = r.int(p.a + 1, 4);
      return no(p);
    } });

  /* ===== np – Standardisieren und Φ-Tabelle =====  p = { v: 'le'|'ge', i, mu, s, z (Zehntel, ± ), r: [z-Zeilen] } */
  function np(p) {
    var zq = Q(p.z, 10), za = Q(Math.abs(p.z), 10), c = xk(p, zq), f = F4(za), gegen = (p.v === 'le') === (p.z < 0), soll = gegen ? 10000 - f : f, s = sQ(p);
    var term = PX(p.v === 'le' ? '≤' : '≥', d(c)), felder = [{ id: 'z', art: 'zahl', vor: Z_ + ' =' }, { id: 'a', art: 'zahl', vor: term + ' ≈' }];
    var tipp = 'Standardisieren: ' + Z_ + ' = (' + x_ + ' ' + M + ' μ) : σ. Dann ' + PX('≤', x_) + ' = Φ(' + Z_ + '). Für negative Werte gilt Φ(' + M + Z_ + ') = 1 ' + M + ' Φ(' + Z_ + ').';
    var diff = c.sub(Q(p.mu)), zF = '(' + d(c) + ' ' + M + ' ' + d(Q(p.mu)) + ') : ' + d(s);
    return {
      frage: kText(p) + ' Standardisieren Sie und bestimmen Sie die Wahrscheinlichkeit mit der Φ-Tabelle.', term: term,
      bild: tab(Z_, 'Φ(' + Z_ + ')', p.r.map(function (z) { return [d(Q(z, 10)), d4(F4(Q(z, 10)))]; })), felder: felder, tipp: tipp,
      pruefe: function (w) {
        var a = GW.pruefZahl(w.z, zq), b = GW.pruefZahl(w.a, q4(soll)); if (a.ungueltig) return a; if (b.ungueltig) return b;
        if (a.ok && b.ok) return { ok: true };
        var fa = [a.ok ? null : 'z', b.ok ? null : 'a'].filter(Boolean);
        if (!a.ok) {
          if (a.z.q.eq(zq.neg())) return { ok: false, falsch: fa, tipp: 'Vorzeichen: ' + Z_ + ' = (' + x_ + ' ' + M + ' μ) : σ. Werte unter μ haben ein negatives ' + Z_ + '.' };
          if (a.z.q.eq(diff)) return { ok: false, falsch: fa, tipp: 'Die Abweichung von μ muss noch durch σ geteilt werden.' };
          if (a.z.q.eq(diff.div(s.mul(s)))) return { ok: false, falsch: fa, tipp: 'Durch σ teilen, nicht durch σ².' };
          return { ok: false, falsch: fa, tipp: tipp };
        }
        if (b.z.q.eq(q4(10000 - soll))) return { ok: false, falsch: fa, tipp: p.v === 'ge' ? 'Φ(' + Z_ + ') gehört zu „≤“. Für „≥“ gilt ' + term + ' = 1 ' + M + ' Φ(' + d(zq) + ').' : 'Für negative Werte gilt Φ(' + M + Z_ + ') = 1 ' + M + ' Φ(' + Z_ + ').' };
        if (b.z.q.eq(Q(soll, 100))) return { ok: false, falsch: fa, tipp: 'Bitte als Dezimalzahl angeben, nicht in Prozent.' };
        return { ok: false, falsch: fa, tipp: tipp };
      },
      loesung: Z_ + ' = ' + d(zq) + ', ' + term + ' ≈ ' + d4(soll),
      weg: [Z_ + ' = ' + zF + ' = ' + d(diff) + ' : ' + d(s) + ' = ' + d(zq)].concat(p.v === 'le'
        ? [p.z < 0 ? term + ' = ' + Ph(zq) + ' = 1 ' + M + ' ' + Ph(za) : term + ' = ' + Ph(zq)]
        : [p.z < 0 ? term + ' = 1 ' + M + ' ' + Ph(zq) + ' = ' + Ph(za) : term + ' = 1 ' + M + ' ' + Ph(zq)]).concat([gegen ? '≈ 1 ' + M + ' ' + d4(f) + ' = ' + d4(soll) : '≈ ' + d4(soll)]),
      muster: { z: t(zq), a: d4(soll) }, sig: 'np|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'np', op: 'bestimmen', afb: 'II', k: ['K4', 'K5'], fehler: ['Nicht durch σ geteilt (oder durch σ²)', 'Φ(−z) = Φ(z) gesetzt', '„≥“ ohne Gegenereignis'],
    nr: 283, titel: 'Standardisieren mit der Φ-Tabelle', jg: 13, lb: '2', thema: TH, make: np,
    gen: function (r) {
      var p = kon(r), pool = [2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25], n = r.int(0, pool.length - 1), z = pool[n], a = Math.max(0, Math.min(pool.length - 5, n - r.int(0, 4)));
      p.v = r.pick(['le', 'ge']); p.z = r.chance(0.5) ? z : -z; p.r = pool.slice(a, a + 5); return np(p);
    } });

  /* ===== nq – symmetrisches Intervall zu gegebener Wahrscheinlichkeit =====  p = { v: 'sig'|'phi', i, mu, s, k | w } */
  var ZT = [[128, 80], [164, 90], [196, 95], [258, 99]];   // z in Hundertsteln, Wahrscheinlichkeit in %
  function nq(p) {
    var phiT = p.v === 'phi', z = phiT ? Q(ZT[p.w][0], 100) : Q(p.k), s = sQ(p), a = xk(p, z.neg()), b = xk(p, z), pr = phiT ? ZT[p.w][1] + ' %' : d(SR[p.k]) + ' %', ab = z.mul(s);
    var felder = [{ id: 'a', art: 'zahl', vor: 'untere Grenze:' }, { id: 'b', art: 'zahl', vor: 'obere Grenze:' }];
    var tipp = phiT ? 'Außerhalb bleiben ' + (100 - ZT[p.w][1]) + ' %, auf jeder Seite die Hälfte. Gesucht ist also ' + Z_ + ' mit Φ(' + Z_ + ') ≈ ' + d(Q(200 - (100 - ZT[p.w][1]), 200)) + '. Grenzen: μ ± ' + Z_ + ' · σ.' : SRT;
    var weg = phiT ? ['Links und rechts bleiben je ' + d(Q(100 - ZT[p.w][1], 2)) + ' %: Φ(' + Z_ + ') ≈ ' + d(Q(100 + ZT[p.w][1], 200)) + ' ⇒ ' + Z_ + ' ≈ ' + d(z)] : [pr + ' gehört zu μ ± ' + ks(p.k) + '.'];
    weg.push('Abstand zu μ: ' + (phiT || p.k > 1 ? d(z) + ' · ' + d(s) + ' = ' : '') + d(ab), 'Grenzen: ' + d(Q(p.mu)) + ' ' + M + ' ' + d(ab) + ' = ' + d(a) + ' und ' + d(Q(p.mu)) + ' + ' + d(ab) + ' = ' + d(b));
    return {
      frage: kText(p) + ' Bestimmen Sie das zu μ symmetrische Intervall, in dem ' + X + ' mit einer Wahrscheinlichkeit von ungefähr ' + pr + ' liegt.' + (phiT ? ' Nutzen Sie den Auszug aus der Φ-Tabelle.' : ''), term: '',
      bild: phiT ? tab(Z_, 'Φ(' + Z_ + ')', ZT.map(function (x) { return [d(Q(x[0], 100)), d4(F4(Q(x[0], 100)))]; })) : '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var ra = GW.pruefZahl(w.a, a), rb = GW.pruefZahl(w.b, b); if (ra.ungueltig) return ra; if (rb.ungueltig) return rb;
        if (ra.ok && rb.ok) return { ok: true };
        var f = [ra.ok ? null : 'a', rb.ok ? null : 'b'].filter(Boolean), A = ra.z.q, B = rb.z.q, u = Q(p.mu);
        if (A.eq(b) && B.eq(a)) return { ok: false, falsch: f, tipp: 'Grenzen vertauscht: Die untere Grenze ist die kleinere Zahl.' };
        if (A.eq(ab.neg()) && B.eq(ab) || A.eq(ab) && B.eq(ab)) return { ok: false, falsch: f, tipp: 'Das ist der Abstand zu μ. Die Grenzen sind μ ± ' + d(ab) + '.' };
        if (!A.add(B).eq(u.add(u))) return { ok: false, falsch: f, tipp: 'Das Intervall soll symmetrisch zu μ = ' + d(u) + ' liegen: Beide Grenzen haben denselben Abstand zu μ.' };
        if (phiT && p.w > 0 && B.eq(xk(p, Q(ZT[p.w - 1][0], 100)))) return { ok: false, falsch: f, tipp: 'So liegen nur links und rechts zusammen zu viele Werte außerhalb. ' + tipp };
        return { ok: false, falsch: f, tipp: tipp };
      },
      loesung: '[' + d(a) + ';\u00A0' + d(b) + ']', weg: weg, muster: { a: t(a), b: t(b) }, sig: 'nq|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'nq', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Wahrscheinlichkeit außerhalb nicht auf beide Seiten verteilt', 'Abstand zu μ statt der Grenzen angegeben'],
    nr: 284, titel: 'Symmetrisches Intervall zu gegebener Wahrscheinlichkeit', jg: 13, lb: '2', thema: TH, make: nq,
    gen: function (r) { var p = kon(r); p.v = r.pick(['sig', 'phi']); if (p.v === 'sig') p.k = r.int(1, 3); else p.w = r.int(0, 3); return nq(p); } });

  /* ===== ns – Dichtefunktion: Gesamtfläche 1 =====  p = { v: 'konst'|'lin'|'fall'|'quad'|'par', u, b } */
  function ns(p) {
    var a = I('a'), b = p.b, T, F, soll, wert, iv = '[' + p.u + ';\u00A0' + b + ']';
    if (p.v === 'konst') { T = a; F = a + x_; wert = Q(b - p.u); }
    else if (p.v === 'lin') { T = a + x_; F = GW.frac(a, 2) + x_ + '²'; wert = Q(b * b, 2); }
    else if (p.v === 'fall') { T = a + '(' + b + ' ' + M + ' ' + x_ + ')'; F = a + '(' + b + x_ + ' ' + M + ' ' + GW.frac(1, 2) + x_ + '²)'; wert = Q(b * b, 2); }
    else if (p.v === 'quad') { T = a + x_ + '²'; F = GW.frac(a, 3) + x_ + '³'; wert = Q(b * b * b, 3); }
    else { T = a + x_ + '(' + b + ' ' + M + ' ' + x_ + ')'; F = a + '(' + (b === 2 ? '' : GW.q(Q(b, 2))) + x_ + '² ' + M + ' ' + GW.frac(1, 3) + x_ + '³)'; wert = Q(b * b * b, 6); }
    soll = Q(1).div(wert);
    var tipp = 'Bei einer Dichtefunktion ist die Gesamtfläche unter dem Graphen 1: ' + GW.integral(String(p.u), String(b), I('f') + '(' + x_ + ')') + ' = 1.', wa = wert.eq(Q(1)) ? a : wert.isInt() ? GW.q(wert) + a : GW.q(wert) + ' · ' + a;
    return {
      frage: 'Bestimmen Sie ' + a + ' so, dass ' + I('f') + ' eine Dichtefunktion ist. Außerhalb von ' + iv + ' ist ' + nowr(I('f') + '(' + x_ + ') = 0') + '.', term: '<span class="nw">' + I('f') + '(' + x_ + ') = ' + T + '</span> <span class="nw">für ' + p.u + ' ≤ ' + x_ + ' ≤ ' + b + '</span>',
      felder: [{ id: 'a', art: 'zahl', vor: a + ' =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r;
        if (r.z.q.eq(wert)) return { ok: false, tipp: 'Das ist der Faktor vor ' + a + '. Aus ' + wa + ' = 1 folgt der Kehrwert.' };
        if (r.z.q.eq(Q(1)) || r.z.q.eq(Q(1, b))) return { ok: false, tipp: 'Nicht die Funktionswerte ergeben 1, sondern die Fläche unter dem Graphen.' };
        return { ok: false, tipp: tipp };
      },
      loesung: a + ' = ' + GW.q(soll),
      weg: ['Bedingung: ' + GW.integral(String(p.u), String(b), T) + ' = 1', GW.stammGrenzen(F, String(p.u), String(b)) + ' = ' + wa, wa + ' = 1 ⇒ ' + a + ' = ' + GW.q(soll)],
      muster: { a: GW.qText(soll).replace(M, '-') }, sig: 'ns|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'ns', op: 'bestimmen', afb: 'II', k: ['K2', 'K5'], fehler: ['Funktionswert statt Fläche gleich 1 gesetzt', 'Kehrwert vergessen'],
    nr: 285, titel: 'Dichtefunktion: Gesamtfläche 1', jg: 13, lb: '2', thema: TH, make: ns,
    gen: function (r) { var v = r.pick(['konst', 'lin', 'lin', 'fall', 'quad', 'quad', 'par']), u = v === 'konst' ? r.int(0, 6) : 0, b = v === 'konst' ? u + r.int(2, 9) : v === 'lin' || v === 'fall' ? r.int(2, 10) : r.int(2, 6); return ns({ v: v, u: u, b: b }); } });

  /* ===== nt – Glockenkurve zuordnen =====  p = { ks: [[μ, σ·2] × 4] (0 = richtig), mix } */
  function svgNV(mu, s, ymax, label) {
    var W = 230, H = 150, L = 26, R = 8, T = 10, B = 24, g = '', pts = [];
    function xp(x) { return L + (W - L - R) * x / 20; } function yp(v) { return T + (H - T - B) * (1 - v / ymax); }
    for (var y = 1; y <= Math.round(ymax * 10); y++) g += '<line class="gl" x1="' + L + '" y1="' + yp(y / 10).toFixed(1) + '" x2="' + (W - R) + '" y2="' + yp(y / 10).toFixed(1) + '"/><text class="ht" x="' + (L - 3) + '" y="' + (yp(y / 10) + 4).toFixed(1) + '" text-anchor="end">' + GW.zahl(Q(y, 10)) + '</text>';
    for (var x = 2; x <= 20; x += 2) g += '<line class="gl" x1="' + xp(x).toFixed(1) + '" y1="' + T + '" x2="' + xp(x).toFixed(1) + '" y2="' + yp(0) + '"/>';
    for (var i = 0; i <= 200; i++) { var u = i / 10; pts.push(xp(u).toFixed(2) + ',' + yp(Math.exp(-(u - mu) * (u - mu) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI))).toFixed(2)); }
    g += '<line class="ax" x1="' + L + '" y1="' + yp(0) + '" x2="' + (W - R) + '" y2="' + yp(0) + '"/><polyline class="nvk" data-ymax="' + ymax + '" points="' + pts.join(' ') + '"/>';
    for (x = 0; x <= 20; x += 4) g += '<text class="ht" x="' + xp(x).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + x + '</text>';
    return '<svg class="fg hist" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '">' + g + '</svg>';
  }
  function nt(p) {
    var ord = GW.rng(p.mix).shuffle([0, 1, 2, 3]), smin = Math.min.apply(null, p.ks.map(function (c) { return c[1] / 2; })), ymax = Math.ceil(0.4 / smin * 10) / 10, mu = p.ks[0][0], s = Q(p.ks[0][1], 2);
    var karten = ord.map(function (j, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + svgNV(p.ks[j][0], p.ks[j][1] / 2, ymax, 'Glockenkurve ' + GW.buchst(i)) + '</div>'; }).join(''), richtig = GW.buchst(ord.indexOf(0));
    var felder = [GW.wahl('a', 'Passender Graph:', ord.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), { klein: true, beamer: false })];
    var tipp = 'Der Hochpunkt liegt bei μ, die Wendestellen bei μ ' + M + ' σ und μ + σ. Je größer σ, desto breiter und flacher die Kurve.';
    return {
      frage: X + ' ist normalverteilt mit ' + nowr('μ = ' + mu) + ' und ' + nowr('σ = ' + d(s)) + '. Welcher Graph gehört zur Dichtefunktion?', term: '', bild: '<div class="zuord"><div class="zr bk">' + karten + '</div></div>', felder: felder, tipp: tipp,
      pruefe: function (w) { return GW.pruefWahl(w, felder, { a: richtig }, function () { var c = p.ks[ord[GW_IDX(w.a)]]; return !c ? tipp : c[0] !== mu ? 'Bei Graph ' + w.a + ' liegt der Hochpunkt nicht bei μ = ' + mu + '.' : 'Der Hochpunkt passt, aber die Breite nicht: ' + tipp; }); },
      loesung: 'Graph ' + richtig,
      weg: ['Hochpunkt bei μ = ' + mu + ', Wendestellen bei μ ' + M + ' σ = ' + d(Q(mu).sub(s)) + ' und μ + σ = ' + d(Q(mu).add(s)) + '.', 'Höhe ungefähr 0,4 : σ ≈ ' + d(Q(Math.round(40 / s.val()), 100)) + '. Alles zusammen passt nur bei Graph ' + richtig + '.'],
      muster: { a: richtig }, sig: 'nt|' + JSON.stringify(p.ks), daten: p
    };
  }
  function GW_IDX(b) { return 'ABCDEFGH'.indexOf(b); }
  GW.typ({ id: 'nt', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['Größeres σ mit höherer Kurve verwechselt', 'Nur auf die Lage geachtet'],
    nr: 286, titel: 'Glockenkurve zuordnen', jg: 13, lb: '2', thema: TH, make: nt,
    gen: function (r) {
      for (;;) {
        var mu = r.int(5, 15), s = r.pick([2, 3, 4, 6]), m2 = r.pick([mu - 4, mu + 4, mu - 3, mu + 3]), s2 = r.pick([2, 3, 4, 6]);
        if (m2 < 4 || m2 > 16 || Math.max(s, s2) / Math.min(s, s2) < 1.5) continue;
        return nt({ ks: [[mu, s], [mu, s2], [m2, s], [m2, s2]], mix: r.int(0, 1e9) });
      }
    } });

  /* ===== nv – Fehler finden =====  p = { v: 'quad'|'gegen'|'sym'|'vz', mu, s, m }   c = μ ± m·σ (z = m in Zehnteln) */
  var ARTEN = [{ w: 'quad', h: 'Varianz σ² statt Standardabweichung σ benutzt' }, { w: 'gegen', h: 'Gegenereignis vergessen' }, { w: 'sym', h: 'Φ(' + M + Z_ + ') falsch berechnet' }, { w: 'vz', h: 'Vorzeichen beim Standardisieren falsch' }];
  function nv(p) {
    var s = Q(p.s), mu = Q(p.mu), z = Q(p.m, 10), c, st, ri, k, ges, werte, br = function (c, mu, n) { return '(' + c + ' ' + M + ' ' + mu + ') : ' + n; };
    if (p.v === 'quad') {
      c = mu.add(z.mul(s)); var zf = z.div(s), V = s.mul(s); k = 1; ges = PX('≤', d(c));
      st = ['σ = ' + d(V), Z_ + ' = ' + br(d(c), d(mu), d(V)) + ' = ' + d(zf), ges + ' = ' + Ph(zf) + ' ≈ ' + d4(F4(zf))];
      ri = ['σ = ' + GW.wurzel(d(V)) + ' = ' + d(s), Z_ + ' = ' + br(d(c), d(mu), d(s)) + ' = ' + d(z), ges + ' = ' + Ph(z) + ' ≈ ' + d4(F4(z))]; werte = [zf, z];
    } else if (p.v === 'gegen') {
      c = mu.add(z.mul(s)); k = 2; ges = PX('≥', d(c)); var z1 = Z_ + ' = ' + br(d(c), d(mu), d(s)) + ' = ' + d(z);
      st = [z1, ges + ' = ' + Ph(z), ges + ' ≈ ' + d4(F4(z))]; ri = [z1, ges + ' = 1 ' + M + ' ' + Ph(z), ges + ' ≈ 1 ' + M + ' ' + d4(F4(z)) + ' = ' + d4(10000 - F4(z))]; werte = [z];
    } else {
      c = mu.sub(z.mul(s)); ges = PX('≤', d(c)); var zn = Z_ + ' = ' + br(d(c), d(mu), d(s)) + ' = ' + d(z.neg()); werte = [z];
      ri = [zn, ges + ' = ' + Ph(z.neg()) + ' = 1 ' + M + ' ' + Ph(z), ges + ' ≈ 1 ' + M + ' ' + d4(F4(z)) + ' = ' + d4(10000 - F4(z))];
      if (p.v === 'sym') { k = 2; st = [zn, ges + ' = ' + Ph(z.neg()) + ' = ' + Ph(z), ges + ' ≈ ' + d4(F4(z))]; }
      else { k = 1; st = [Z_ + ' = ' + br(d(mu), d(c), d(s)) + ' = ' + d(z), ges + ' = ' + Ph(z), ges + ' ≈ ' + d4(F4(z))]; }
    }
    var term = X + ' ist normalverteilt mit ' + nowr('μ = ' + d(mu)) + ' und ' + (p.v === 'quad' ? 'Varianz ' + nowr('σ² = ' + d(s.mul(s))) : nowr('σ = ' + d(s))) + '. Gesucht: ' + ges.replace(/<\/span>$/, '.</span>') + ' Tabelle: ' + werte.map(function (q, i) { return nowr(Ph(q) + ' ≈ ' + d4(F4(q)) + (i < werte.length - 1 ? ',' : '.')); }).join(' ');
    return GW.fehlerAufgabe({ term: term, schritte: st, k: k, art: p.v, arten: ARTEN, richtig: ri, sig: 'nv|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'nv', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['σ² statt σ', 'P(X ≥ a) mit P(X ≤ a) verwechselt', 'Φ(−z) = Φ(z)', 'Vorzeichen beim Standardisieren'],
    nr: 287, titel: 'Fehler finden: Normalverteilung', jg: 13, lb: '2', thema: TH, make: nv,
    gen: function (r) {
      var v = r.pick(['quad', 'gegen', 'sym', 'vz']), mu = r.pick([20, 30, 40, 50, 60, 80, 100]);
      if (v === 'quad') { var c = r.pick([[2, 10], [2, 20], [4, 20], [5, 10], [5, 20], [4, 10], [2, 16]]); return nv({ v: v, mu: mu, s: c[0], m: c[1] }); }
      return nv({ v: v, mu: mu, s: r.pick([2, 4, 5, 10]), m: r.pick([5, 10, 15, 20, 25]) });
    } });

  /* ===== nw – Entscheiden und begründen ===== */
  function nw(p) {
    var o = { sig: 'nw|' + p.t + '|' + p.mu + '|' + p.s + '|' + (p.s2 || ''), daten: p, sie: true }, mu = d(Q(p.mu)), s = d(Q(p.s)), f = I('f');
    if (p.t === 'hoch') {
      o.aussage = 'Zwei normalverteilte Zufallsgrößen haben μ = ' + mu + ', die erste σ = ' + s + ', die zweite σ = ' + d(Q(p.s2)) + '. Dann hat die Glockenkurve der zweiten den höheren Hochpunkt.'; o.wahr = false;
      o.R = 'Die Fläche unter beiden Kurven ist 1. Bei größerem σ ist die Kurve breiter und muss deshalb flacher sein.';
      o.G = 'Größeres σ bedeutet mehr Streuung, also größere Werte der Dichtefunktion.';
      o.S = 'Beide Kurven haben denselben Hochpunkt, weil μ gleich ist.'; o.warumS = 'Nur die Stelle des Hochpunkts ist gleich, nicht die Höhe.';
    } else if (p.t === 'punkt') {
      o.aussage = 'Ist ' + X + ' normalverteilt mit μ = ' + mu + ' und σ = ' + s + ', so gilt ' + PX('=', mu) + ' &gt; 0.'; o.wahr = false;
      o.R = X + ' ist stetig. Wahrscheinlichkeiten sind Flächen, und über einer einzelnen Stelle ist die Fläche 0.';
      o.G = 'Die Dichtefunktion hat bei μ ihren größten Wert, also ist die Wahrscheinlichkeit dort am größten.';
      o.S = 'Der Erwartungswert ist nur ein Mittelwert und kommt deshalb als Wert nicht vor.'; o.warumS = 'Jeder Wert ist möglich, auch μ. Entscheidend ist, dass ' + X + ' stetig ist.';
    } else if (p.t === 'halb') {
      o.aussage = 'Ist ' + X + ' normalverteilt mit μ = ' + mu + ' und σ = ' + s + ', so gilt ' + PX('≤', mu) + ' = 0,5.'; o.wahr = true;
      o.R = 'Die Glockenkurve ist symmetrisch zu μ und die Gesamtfläche ist 1. Links von μ liegt also die Hälfte.';
      o.G = 'Das hängt von σ ab: Je größer σ, desto mehr Fläche liegt links von μ.';
      o.S = 'Die Glockenkurve hat bei μ ihren Hochpunkt.'; o.warumS = 'Ein Hochpunkt allein sagt nichts über die Fläche links und rechts davon.';
    } else if (p.t === 'dichte') {
      o.aussage = 'Die Dichtefunktion ' + f + ' einer normalverteilten Zufallsgröße kann Werte über 1 annehmen.'; o.wahr = true;
      o.R = 'Nur die Fläche unter dem Graphen ist 1. Für σ = 0,2 ist ' + f + '(μ) ≈ 0,4 : 0,2 = 2.';
      o.G = 'Wahrscheinlichkeiten sind höchstens 1, also ist auch ' + f + '(' + x_ + ') höchstens 1.';
      o.S = 'Die Dichtefunktion ist nirgends negativ.'; o.warumS = 'Das stimmt, begrenzt die Werte aber nicht nach oben und zeigt auch nicht, dass sie über 1 liegen können.';
    } else if (p.t === 'gleich') {
      o.aussage = 'Für eine normalverteilte Zufallsgröße ' + X + ' mit μ = ' + mu + ' und σ = ' + s + ' gilt ' + PX('&lt;', d(Q(p.mu + p.s))) + ' = ' + PX('≤', d(Q(p.mu + p.s))) + '.'; o.wahr = true;
      o.R = X + ' ist stetig, also ' + PX('=', d(Q(p.mu + p.s))) + ' = 0. Die Grenze ändert die Wahrscheinlichkeit nicht.';
      o.G = 'Bei „≤“ gehört die Grenze dazu, also ist die Wahrscheinlichkeit größer als bei „&lt;“.';
      o.S = 'Die Glockenkurve ist symmetrisch zu μ.'; o.warumS = 'Das stimmt, hat aber nichts mit der Grenze zu tun.';
    } else {
      o.aussage = 'Eine normalverteilte Zufallsgröße hat σ = ' + s + ', eine andere σ = ' + d(Q(p.s2)) + '. Dann ist ' + P + '(μ ' + M + ' σ ≤ ' + X + ' ≤ μ + σ) bei der zweiten größer.'; o.wahr = false;
      o.R = 'Nach der Sigma-Regel sind es bei jeder Normalverteilung etwa 68,3 %. Das Intervall wächst mit σ mit.';
      o.G = 'Bei größerem σ ist das Intervall breiter, also ist die Wahrscheinlichkeit größer.';
      o.S = 'Bei größerem σ ist die Kurve flacher, also ist die Wahrscheinlichkeit kleiner.'; o.warumS = 'Flacher stimmt, aber das Intervall ist auch breiter. Beides gleicht sich genau aus.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'nw', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Größeres σ macht die Glocke höher', 'Dichte mit Wahrscheinlichkeit verwechselt', 'Einzelwerten eine Wahrscheinlichkeit über 0 gegeben'],
    nr: 288, titel: 'Entscheiden und begründen: Normalverteilung', jg: 13, lb: '2', thema: TH, make: nw,
    gen: function (r) { var tt = r.pick(['hoch', 'hoch', 'punkt', 'punkt', 'halb', 'gleich', 'dichte', 'regel', 'regel']), p = { t: tt, mu: r.pick([10, 20, 50, 100]), s: r.int(1, 5), mix: r.int(0, 1e9) }; if (tt === 'hoch' || tt === 'regel') p.s2 = p.s + r.int(1, 4); if (tt === 'dichte') { p.mu = 0; p.s = 0; } return nw(p); } });

  /* ===== nx – Umkehraufgabe: μ und σ angeben =====  p = { v: 'lk'|'rk'|'lg'|'rg', k, c } */
  var NXP = { lk: ['≤', [null, '15,9', '2,3'], 1], rk: ['≥', [null, '15,9', '2,3'], -1], lg: ['≤', [null, '84,1', '97,7'], -1], rg: ['≥', [null, '84,1', '97,7'], 1] };
  function nx(p) {
    var n = NXP[p.v], vz = n[2], ges = PX(n[0], p.c), pr = n[1][p.k], felder = [{ id: 'm', art: 'zahl', vor: 'μ =' }, { id: 's', art: 'zahl', vor: 'σ =' }];   // c = μ − vz·k·σ
    var bed = 'μ ' + (vz > 0 ? M : '+') + ' ' + ks(p.k) + ' = ' + p.c, tipp = 'Sigma-Regeln und Symmetrie: ' + (p.k === 1 ? 'Unter μ ' + M + ' σ und über μ + σ liegen je etwa 15,9 %' : 'Unter μ ' + M + ' 2σ und über μ + 2σ liegen je etwa 2,3 %') + '. Hier muss also ' + bed + ' sein.';
    var bs = p.k === 1 ? 4 : 2, bm = p.c + vz * p.k * bs;
    return {
      frage: X + ' soll normalverteilt sein. Geben Sie μ und σ so an, dass gilt: ' + ges + ' ≈ ' + pr + ' %.', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var a = GW.pruefZahl(w.m, Q(0)), b = GW.pruefZahl(w.s, Q(1)); if (a.ungueltig) return a; if (b.ungueltig) return b;
        var m = a.z.q, s = b.z.q, c = Q(p.c), ab = m.sub(c).mul(Q(vz));
        if (s.cmp(Q(0)) <= 0) return { ok: false, falsch: ['s'], tipp: 'Die Standardabweichung σ ist immer positiv.' };
        if (ab.eq(s.mul(Q(p.k)))) return { ok: true };
        if (ab.cmp(Q(0)) === 0) return { ok: false, tipp: 'Für μ = ' + p.c + ' wäre die Wahrscheinlichkeit 50 %.' };
        if (ab.cmp(Q(0)) < 0) return { ok: false, tipp: 'μ liegt auf der falschen Seite von ' + p.c + '. ' + ges + ' ist ' + (pr.length > 3 && pr[0] !== '1' ? 'größer' : 'kleiner') + ' als 50 %, also muss μ ' + (vz > 0 ? 'größer' : 'kleiner') + ' als ' + p.c + ' sein.' };
        if (ab.eq(s.mul(Q(3 - p.k)))) return { ok: false, tipp: 'Hier ist ' + p.c + ' von μ ' + (p.k === 1 ? '2σ' : 'nur σ') + ' entfernt. ' + tipp };
        return { ok: false, tipp: tipp };
      },
      loesung: 'zum Beispiel μ = ' + bm + ', σ = ' + bs + ' (viele Lösungen sind möglich)',
      weg: [pr + ' % gehört zu ' + P + '(' + X + ' ' + n[0] + ' μ ' + (vz > 0 ? M : '+') + ' ' + ks(p.k) + ') (Sigma-Regel und Symmetrie).', 'Also muss gelten: ' + bed, 'σ frei wählen, zum Beispiel σ = ' + bs + ' ⇒ μ = ' + p.c + ' ' + (vz > 0 ? '+' : M) + ' ' + p.k * bs + ' = ' + bm],
      muster: { m: String(bm), s: String(bs) }, stoer: { m: String(bm), s: String(bs + 1) }, sig: 'nx|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'nx', op: 'angeben', afb: 'III', k: ['K2', 'K5'], fehler: ['μ auf der falschen Seite', 'Sigma-Regel nicht halbiert', 'σ und 2σ verwechselt'],
    nr: 289, titel: 'Umkehraufgabe: μ und σ angeben', jg: 13, lb: '2', thema: TH, make: nx,
    gen: function (r) { return nx({ v: r.pick(['lk', 'rk', 'lg', 'rg']), k: r.int(1, 2), c: r.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 200]) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
