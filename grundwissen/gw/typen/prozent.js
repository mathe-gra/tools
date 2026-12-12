/* Grundwissen-Trainer – Prozentrechnung (M6 LB 3, M7 LB 3). Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', z = GW.zahl;
  var PS = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80];
  function grund(r, p, min, max) { var st = 100 / GW.ggt(p, 100), m; do { m = r.int(1, 40); } while (st * m < min || st * m > max); return st * m; }
  function pz(p) { return z(p) + ' %'; }
  function erg(u, soll) { return GW.pruefZahl(u, soll); }

  var KTX = [
    { w: 'Von %G% Kindern einer Schule kommen %p% mit dem Rad. Wie viele Kinder sind das?', e: 'Kinder', g: 'Kinder' },
    { w: 'Ein Rad kostet %G% €. Im Angebot gibt es %p% Rabatt. Wie viel Euro spart man?', e: '€', g: '€' },
    { w: 'Eine Wanderung ist %G% km lang. %p% davon sind schon geschafft. Wie viele Kilometer sind das?', e: 'km', g: 'km' },
    { w: null, e: '', g: '' }
  ];

  /* p1 – Prozentwert */
  function p1(p) {
    var W = Q(p.G * p.p, 100), k = KTX[p.k];
    return {
      frage: k.w ? k.w.replace('%G%', z(p.G)).replace('%p%', pz(p.p)) : 'Prozentwert berechnen:',
      term: k.w ? '' : pz(p.p) + ' von ' + z(p.G),
      felder: [{ id: 'a', art: 'zahl', vor: 'W =', nach: k.e }],
      tipp: '1 % ist der hundertste Teil des Grundwerts: W = G · p : 100.',
      pruefe: function (w) {
        var r = erg(w.a, W); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(Q(p.G * p.p))) return { ok: false, tipp: 'Noch durch 100 teilen: p % bedeutet p Hundertstel.' };
        if (u.eq(Q(p.G * 100, p.p))) return { ok: false, tipp: 'Das wäre der Grundwert. Gesucht ist ein <b>Teil</b> von ' + z(p.G) + ' – also weniger als ' + z(p.G) + '.' };
        if (u.eq(Q(p.G).sub(W))) return { ok: false, tipp: 'Das ist der Rest. Gefragt sind die ' + pz(p.p) + ' selbst.' };
        return { ok: false, tipp: 'Erst 1 % berechnen (' + z(p.G) + ' : 100), dann mal ' + p.p + '.' };
      },
      loesung: 'W = ' + z(W) + (k.e ? ' ' + k.e : ''),
      weg: ['W = G · p % = ' + z(p.G) + ' · ' + GW.frac(p.p, 100) + ' = ' + z(W) + (k.e ? ' ' + k.e : '')],
      muster: { a: W.toString() }, sig: 'p1|' + p.G + '|' + p.p + '|' + p.k, daten: p
    };
  }
  GW.typ({ id: 'p1', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Nicht durch 100 geteilt', 'Grundwert und Prozentwert verwechselt'], nr: 5, titel: 'Prozentwert berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p1,
    gen: function (r) { var p = r.pick(PS); return p1({ p: p, G: grund(r, p, 20, 600), k: r.int(0, KTX.length - 1) }); } });

  /* p2 – Grundwert */
  function p2(p) {
    var W = Q(p.G * p.p, 100), sollG = Q(p.G), txt = p.k === 0 ? pz(p.p) + ' einer Strecke sind ' + z(W) + ' km. Wie lang ist die ganze Strecke?'
      : p.k === 1 ? 'Bei einer Umfrage antworten ' + z(W) + ' Personen mit „Ja“. Das sind ' + pz(p.p) + ' aller Befragten. Wie viele Personen wurden befragt?' : null;
    var e = p.k === 0 ? 'km' : p.k === 1 ? 'Personen' : '';
    return {
      frage: txt || 'Grundwert berechnen:', term: txt ? '' : pz(p.p) + ' von G sind ' + z(W),
      felder: [{ id: 'a', art: 'zahl', vor: 'G =', nach: e }],
      tipp: 'Gesucht ist das Ganze (100 %). Erst 1 % berechnen: ' + z(W) + ' : ' + p.p + ', dann mal 100.',
      pruefe: function (w) {
        var r = erg(w.a, sollG); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(W.mul(Q(p.p, 100)))) return { ok: false, tipp: z(W) + ' ist schon der Prozentwert. Gesucht ist der Grundwert – er ist ' + (p.p < 100 ? 'größer' : 'kleiner') + ' als ' + z(W) + '.' };
        if (u.eq(W.mul(Q(p.p)))) return { ok: false, tipp: 'Nicht mit ' + p.p + ' multiplizieren: ' + z(W) + ' entsprechen ' + pz(p.p) + ', also 1 % = ' + z(W) + ' : ' + p.p + '.' };
        return { ok: false, tipp: 'G = W : p % = ' + z(W) + ' · ' + GW.frac(100, p.p) + '.' };
      },
      loesung: 'G = ' + z(sollG) + (e ? ' ' + e : ''),
      weg: [pz(p.p) + ' ≙ ' + z(W) + ' · 1 % ≙ ' + z(W.div(Q(p.p))) + ' · 100 % ≙ ' + z(sollG),
        'oder: G = W : p % = ' + z(W) + ' : ' + GW.frac(p.p, 100) + ' = ' + z(sollG)],
      muster: { a: sollG.toString() }, sig: 'p2|' + p.G + '|' + p.p + '|' + p.k, daten: p
    };
  }
  GW.typ({ id: 'p2', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Prozentwert statt Grundwert berechnet (mit p % multipliziert)'], nr: 6, titel: 'Grundwert berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p2,
    gen: function (r) { var p = r.pick(PS); return p2({ p: p, G: grund(r, p, 20, 800), k: r.int(0, 2) }); } });

  /* p3 – Prozentsatz */
  function p3(p) {
    var W = Q(p.G * p.p, 100), soll = Q(p.p), txt = p.k === 0 ? 'In einer Klasse mit ' + p.G + ' Kindern haben ' + z(W) + ' ein Haustier. Wie viel Prozent sind das?' : null;
    return {
      frage: txt || 'Prozentsatz berechnen:', term: txt ? '' : z(W) + ' von ' + z(p.G),
      felder: [{ id: 'a', art: 'zahl', vor: 'p =', nach: '%' }],
      tipp: 'Anteil = Prozentwert : Grundwert, dann in Prozent umrechnen (mal 100).',
      pruefe: function (w) {
        var r = erg(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(Q(p.p, 100))) return { ok: false, tipp: 'Das ist der Anteil als Dezimalzahl. In Prozent: mal 100.' };
        if (u.eq(Q(p.G * 100).div(W))) return { ok: false, tipp: 'Umgekehrt: Prozentwert durch Grundwert, also ' + z(W) + ' : ' + z(p.G) + '.' };
        return { ok: false, tipp: 'p % = W : G = ' + z(W) + ' : ' + z(p.G) + ' – als Bruch mit Nenner 100 schreiben.' };
      },
      loesung: 'p = ' + pz(soll.val()),
      weg: [GW.frac(z(W), z(p.G)) + ' = ' + GW.frac(p.p, 100) + ' = ' + pz(p.p)],
      muster: { a: String(p.p) }, sig: 'p3|' + p.G + '|' + p.p + '|' + p.k, daten: p
    };
  }
  GW.typ({ id: 'p3', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Anteil als Dezimalzahl statt in Prozent', 'Grundwert durch Prozentwert geteilt'], nr: 7, titel: 'Prozentsatz berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p3,
    gen: function (r) { var p = r.pick(PS), G0, k = r.int(0, 1); do { G0 = grund(r, p, 20, k ? 500 : 32); } while (k === 0 && G0 < 20); return p3({ p: p, G: G0, k: k }); } });

  /* p4 – Prozentpunkte und Prozent */
  var PP = [];
  [4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60].forEach(function (a) {
    for (var b = 2; b <= 90; b++) if (b !== a && ((b - a) * 100) % a === 0 && Math.abs((b - a) * 100 / a) !== Math.abs(b - a) && Math.abs(b - a) >= 2 && Math.abs((b - a) * 100 / a) <= 200) PP.push([a, b]);
  });
  var DINGE = ['Der Anteil der Kinder, die mit dem Rad zur Schule fahren,', 'Der Anteil der Lernenden mit Ganztagsangebot', 'Der Stimmenanteil einer Partei', 'Der Anteil der richtigen Antworten'];
  function p4(p) {
    var a = p.a, b = p.b, auf = b > a, diff = Math.abs(b - a), rel = Math.abs((b - a) * 100 / a), soll = Q(p.frage === 'pp' ? diff : rel);
    var verb = auf ? 'gestiegen' : 'gesunken';
    return {
      frage: DINGE[p.d] + ' ' + (auf ? 'stieg' : 'sank') + ' von ' + pz(a) + ' auf ' + pz(b) + '. ' + (p.frage === 'pp' ? 'Um wie viele <b>Prozentpunkte</b> ist er ' + verb + '?' : 'Um wie viel <b>Prozent</b> ist er ' + verb + '?'),
      term: '', felder: [{ id: 'a', art: 'zahl', vor: 'um', nach: p.frage === 'pp' ? 'Prozentpunkte' : '%' }],
      tipp: p.frage === 'pp' ? 'Prozentpunkte = Unterschied der beiden Prozentsätze.' : 'Prozent: Änderung bezogen auf den Ausgangswert ' + pz(a) + ' (der Ausgangswert ist 100 %).',
      pruefe: function (w) {
        var r = erg(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(soll.neg())) return { ok: false, tipp: 'Ohne Minus eingeben – „um … ' + verb + '“ enthält die Richtung schon.' };
        if (p.frage === 'pp' && (u.eq(Q(rel)) || u.eq(Q(-rel)))) return { ok: false, tipp: 'Das ist die Änderung in <b>Prozent</b>. Gefragt sind Prozentpunkte: einfach die Differenz ' + b + ' ' + M + ' ' + a + '.' };
        if (p.frage === 'proz' && (u.eq(Q(diff)) || u.eq(Q(-diff)))) return { ok: false, tipp: 'Das sind die <b>Prozentpunkte</b>. In Prozent: die Änderung ' + diff + ' auf den Ausgangswert ' + a + ' beziehen.' };
        return { ok: false, tipp: p.frage === 'pp' ? 'Differenz der Prozentsätze bilden.' : 'Änderung (in Prozentpunkten) durch den Ausgangswert ' + a + ' teilen, mal 100.' };
      },
      loesung: 'um ' + z(soll) + (p.frage === 'pp' ? ' Prozentpunkte' : ' %'),
      weg: p.frage === 'pp' ? [Math.max(a, b) + ' ' + M + ' ' + Math.min(a, b) + ' = ' + diff + ' Prozentpunkte']
        : ['Änderung: ' + diff + ' Prozentpunkte', GW.frac(diff, a) + ' = ' + GW.q(Q(diff, a)) + ' = ' + pz(rel) + ' (bezogen auf ' + pz(a) + ')'],
      muster: { a: soll.toString() }, sig: 'p4|' + a + '|' + b + '|' + p.frage, daten: p
    };
  }
  GW.typ({ id: 'p4', op: 'berechnen, unterscheiden', afb: 'II', k: ['K5', 'K6'], fehler: ['Prozentpunkte und Prozent verwechselt', 'Änderung nicht auf den Ausgangswert bezogen'], nr: 8, titel: 'Prozentpunkte und Prozent', jg: 6, lb: '3', thema: 'Prozent', make: p4,
    gen: function (r) { var ab = r.pick(PP); return p4({ a: ab[0], b: ab[1], frage: r.chance(0.5) ? 'pp' : 'proz', d: r.int(0, DINGE.length - 1) }); } });

  /* p5 – Vermehrter und verminderter Grundwert (M7 LB 3) */
  function p5(p) {
    var f = Q(100 + (p.auf ? p.p : -p.p), 100), X = Q(p.G).mul(f), gesAlt = p.ges === 'alt', soll = gesAlt ? Q(p.G) : X;
    var text = gesAlt ? 'Nach einer Preis' + (p.auf ? 'erhöhung' : 'senkung') + ' um ' + pz(p.p) + ' kostet ein Fahrrad ' + z(X) + ' €. Wie viel kostete es vorher?'
      : 'Ein Fahrrad kostet ' + z(p.G) + ' €. Der Preis wird um ' + pz(p.p) + ' ' + (p.auf ? 'erhöht' : 'gesenkt') + '. Wie viel kostet es danach?';
    var proz = 100 + (p.auf ? p.p : -p.p);
    return {
      frage: text, term: '', felder: [{ id: 'a', art: 'zahl', vor: gesAlt ? 'vorher:' : 'danach:', nach: '€' }],
      tipp: gesAlt ? 'Der neue Preis entspricht ' + pz(proz) + ' des alten Preises. Gesucht sind die 100 %.' : 'Neuer Preis = ' + pz(proz) + ' des alten Preises.',
      pruefe: function (w) {
        var r = erg(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (gesAlt && u.eq(X.mul(Q(100 + (p.auf ? -p.p : p.p), 100)))) return { ok: false, tipp: 'Die ' + pz(p.p) + ' beziehen sich auf den <b>alten</b> Preis, nicht auf ' + z(X) + ' €. ' + z(X) + ' € entsprechen ' + pz(proz) + '.' };
        if (!gesAlt && u.eq(Q(p.G * p.p, 100))) return { ok: false, tipp: 'Das ist nur die Änderung. Der neue Preis ist der alte Preis ' + (p.auf ? 'plus' : 'minus') + ' diese Änderung.' };
        if (!gesAlt && u.eq(Q(p.G).mul(Q(100 + (p.auf ? -p.p : p.p), 100)))) return { ok: false, tipp: 'Richtung beachten: Der Preis wird ' + (p.auf ? 'erhöht' : 'gesenkt') + '.' };
        return { ok: false, tipp: gesAlt ? z(X) + ' € ≙ ' + pz(proz) + '. Erst 1 % berechnen, dann 100 %.' : 'Mit dem Faktor ' + GW.zahl(f) + ' multiplizieren.' };
      },
      loesung: (gesAlt ? 'vorher: ' : 'danach: ') + z(soll) + ' €',
      weg: gesAlt ? [z(X) + ' € ≙ ' + pz(proz), 'G = ' + z(X) + ' : ' + z(f) + ' = ' + z(soll) + ' €']
        : ['Neuer Preis ≙ 100 % ' + (p.auf ? '+' : M) + ' ' + pz(p.p) + ' = ' + pz(proz), z(p.G) + ' · ' + z(f) + ' = ' + z(soll) + ' €'],
      muster: { a: soll.toString() }, sig: 'p5|' + p.G + '|' + p.p + '|' + p.auf + '|' + p.ges, daten: p
    };
  }
  GW.typ({ id: 'p5', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Prozentsatz auf den neuen statt auf den alten Preis bezogen', 'Nur die Änderung statt des neuen Werts angegeben'], nr: 9, titel: 'Erhöhter und verminderter Grundwert', jg: 7, lb: '3', thema: 'Prozent', make: p5,
    gen: function (r) {
      var p = r.pick([5, 10, 20, 25, 40, 50, 15, 30]), auf = r.chance(0.5), G0;
      if (!auf && p === 50 && r.chance(0.5)) p = 20;
      do { G0 = grund(r, p, 40, 900); } while ((G0 * (100 + (auf ? p : -p))) % 100 !== 0);
      return p5({ G: G0, p: p, auf: auf, ges: r.chance(0.5) ? 'alt' : 'neu' });
    } });

  /* ===== Ausbau 2: AFB II/III ===== */
  /* pe – Entscheiden und begründen: Prozent */
  function pe(p) {
    var o = { sig: 'pe|' + JSON.stringify(p), daten: p };
    if (p.t === 'pp') {
      var a = p.a, b = p.b, d = b - a, rel = d * 100 / a;
      o.aussage = 'Der Anteil der richtigen Antworten stieg von ' + pz(a) + ' auf ' + pz(b) + '. Er ist also um ' + d + (p.form === 'proz' ? ' %' : ' Prozentpunkte') + ' gestiegen.';
      o.wahr = p.form === 'pp';
      o.R = o.wahr ? 'Prozentpunkte sind die Differenz der Prozentsätze: ' + b + ' ' + M + ' ' + a + ' = ' + d + '.'
        : 'Die Differenz ' + d + ' sind Prozentpunkte. In Prozent – bezogen auf den Ausgangswert ' + pz(a) + ' – ist er um ' + z(rel) + ' % gestiegen.';
      o.G = o.wahr ? 'Die Änderung muss auf den Ausgangswert ' + pz(a) + ' bezogen werden – es sind ' + z(rel) + ' Prozentpunkte.' : 'Prozent und Prozentpunkte bedeuten dasselbe: die Differenz der Prozentsätze.';
      o.S = 'Der Anteil ist größer geworden.';
      o.warumS = 'Dass er gestiegen ist, sagt noch nichts darüber, um wie viel.';
    } else if (p.t === 'tausch') {
      var W = Q(p.x * p.y, 100);
      o.aussage = pz(p.x) + ' von ' + p.y + ' ist ' + (p.mehr ? 'mehr als' : 'genauso viel wie') + ' ' + pz(p.y) + ' von ' + p.x + '.';
      o.wahr = !p.mehr;
      o.R = 'Beides ist ' + p.x + ' · ' + p.y + ' : 100 = ' + z(W) + '.';
      o.G = p.y > p.x ? 'Der Grundwert ' + p.y + ' ist größer, also ist auch ' + pz(p.x) + ' davon mehr.' : 'Der Grundwert ist verschieden, also kommt auch etwas anderes heraus.';
      o.S = o.wahr ? 'Beide Zahlen sind durch 10 teilbar.' : 'Ein Prozentsatz über 50 % ergibt immer mehr.';
      o.warumS = 'Das hat mit der Rechnung nichts zu tun: Es gilt immer x % von y = x · y : 100 = y % von x.';
    } else { // jeder n-te
      var richtigP = 100 / p.n;
      o.aussage = 'Jeder ' + p.n + '. Teilnehmer gewinnt. Das sind ' + pz(p.wahr ? richtigP : p.n) + ' der Teilnehmer.';
      o.wahr = p.wahr;
      o.R = 'Jeder ' + p.n + '. ist der Anteil ' + GW.frac(1, p.n) + ' = ' + GW.frac(richtigP, 100) + ' = ' + pz(richtigP) + '.';
      o.G = 'Jeder ' + p.n + '. bedeutet ' + pz(p.n) + '.';
      o.S = o.wahr ? 'Je größer n, desto größer der Prozentsatz.' : 'Prozentsätze müssen immer durch 5 teilbar sein.';
      o.warumS = 'Das stimmt so nicht. Den Anteil ' + GW.frac(1, p.n) + ' auf Hundertstel erweitern.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'pe', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K6'], fehler: ['Prozent und Prozentpunkte verwechselt', '„Jeder n-te = n %“', 'Glaube, x % von y und y % von x seien verschieden'],
    nr: 24, titel: 'Entscheiden und begründen: Prozent', jg: 6, lb: '3', thema: 'Prozent', make: pe,
    gen: function (r) {
      var t = r.pick(['pp', 'pp', 'tausch', 'nte']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'pp') { var ab; do { ab = r.pick(PP); } while (ab[1] < ab[0]); p.a = ab[0]; p.b = ab[1]; p.form = r.chance(0.5) ? 'proz' : 'pp'; }
      else if (t === 'tausch') { do { p.x = r.pick([4, 5, 10, 20, 25, 40, 50]); p.y = r.pick([8, 12, 20, 30, 40, 60, 80]); } while (p.x === p.y || (p.x * p.y) % 100 && (p.x * p.y) % 10); p.mehr = r.chance(0.4); if (p.mehr && p.y < p.x) { var t2 = p.x; p.x = p.y; p.y = t2; } }
      else { p.n = r.pick([2, 4, 5, 10, 20, 25, 50]); p.wahr = p.n === 10 ? true : r.chance(0.5); }
      return pe(p);
    } });

  /* pz – Zuordnen: Situation ↔ Rechnung */
  function pzu(p) {
    var G = p.G, q = z(Q(p.p, 100)), W = Q(G * p.p, 100), e = p.e;
    var links = [pz(p.p) + ' von ' + G + ' ' + e + ' berechnen.',
      G + ' ' + e + ' sind ' + pz(p.p) + ' eines Betrags. Wie groß ist der ganze Betrag?',
      'Wie viel Prozent sind ' + z(W) + ' ' + e + ' von ' + G + ' ' + e + '?'];
    var rechts = [{ h: G + ' · ' + q, zu: 0 }, { h: G + ' : ' + q, zu: 1 }, { h: z(W) + ' : ' + G, zu: 2 }, { h: G + ' : ' + z(W), zu: -1 }];
    var a = GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jeder Situation die passende Rechnung zuordnen (eine Rechnung bleibt übrig):', links: links, rechts: rechts,
      tipp: 'Zuerst klären: Was ist gegeben – Grundwert, Prozentwert oder Prozentsatz – und was ist gesucht?',
      weg: ['(1) Prozentwert: W = G · p % = ' + G + ' · ' + q + ' = ' + z(W) + ' ' + e,
        '(2) Grundwert: G = W : p % = ' + G + ' : ' + q + ' = ' + z(Q(G * 100, p.p)) + ' ' + e,
        '(3) Prozentsatz: p % = W : G = ' + z(W) + ' : ' + G + ' = ' + z(Q(p.p, 100)) + ' = ' + pz(p.p),
        G + ' : ' + z(W) + ' passt zu keiner Situation.'],
      sig: 'pz|' + G + '|' + p.p, daten: p });
    return a;
  }
  GW.typ({ id: 'pz', op: 'zuordnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Grundwert und Prozentwert verwechselt', 'Beim Grundwert mit p % multipliziert statt geteilt'],
    nr: 25, titel: 'Zuordnen: Situation und Rechnung', jg: 6, lb: '3', thema: 'Prozent', make: pzu,
    gen: function (r) {
      for (;;) {
        var p = r.pick([5, 10, 20, 25, 40, 50, 75]), G = grund(r, p, 20, 400);
        var Wv = G * p / 100, rest = 100 / p;   // übrige Karte G : W = 100 : p darf keinem gesuchten Wert gleichen
        if ((G * 100) % p || Wv === p || G === Wv || rest === Wv || rest === G * 100 / p || rest === p / 100) continue;
        return pzu({ p: p, G: G, e: r.pick(['€', 'kg', 'm']), mix: r.int(0, 1e9) });
      }
    } });

  /* pu – Umkehraufgabe: Grundwert und Prozentsatz zu einem Prozentwert */
  function pu(p) {
    var W = p.W, unter = p.unter;
    return {
      frage: 'Einen Grundwert G und einen Prozentsatz p angeben, sodass der Prozentwert <b>' + W + '</b> ist. Bedingung: p ' + (unter ? 'kleiner' : 'größer') + ' als 100 %. (Es gibt viele richtige Antworten.)',
      term: '', felder: [{ id: 'G', art: 'zahl', vor: 'G =' }, { id: 'p', art: 'zahl', vor: 'p =', nach: '%' }],
      tipp: 'p frei wählen (' + (unter ? 'z. B. 50 %' : 'z. B. 200 %') + '), dann G so bestimmen, dass p % von G = ' + W + ' ist: G = ' + W + ' : p %.',
      pruefe: function (w) {
        var g = GW.leseZahl(w.G), q = GW.leseZahl(w.p);
        if (!GW.norm(w.G) || !GW.norm(w.p)) return { ungueltig: true, leer: !GW.norm(w.G) && !GW.norm(w.p), tipp: 'Beide Felder ausfüllen: G und p.' };
        if (!g || !q || g.fehler || q.fehler) return { ungueltig: true, tipp: 'Nur Zahlen eintragen, z. B. 40 oder 12,5.' };
        if (g.q.cmp(Q(0)) <= 0 || q.q.cmp(Q(0)) <= 0) return { ok: false, tipp: 'G und p sollen positiv sein.' };
        if (unter ? q.q.cmp(Q(100)) >= 0 : q.q.cmp(Q(100)) <= 0) return { ok: false, falsch: ['p'], tipp: 'Bedingung beachten: p soll ' + (unter ? 'kleiner' : 'größer') + ' als 100 sein.' };
        var e = g.q.mul(q.q).div(Q(100));
        if (!e.eq(Q(W))) return { ok: false, tipp: 'Probe: ' + pz(q.q.val()) + ' von ' + z(g.q) + ' = ' + z(e) + ' – gesucht ist ' + W + '.' };
        return { ok: true };
      },
      loesung: 'z. B. G = ' + (unter ? 2 * W : W / 2) + ', p = ' + (unter ? 50 : 200) + ' %',
      weg: ['p wählen, z. B. ' + (unter ? '50 %' : '200 %') + '.', 'G = W : p % = ' + W + ' : ' + (unter ? '0,5' : '2') + ' = ' + (unter ? 2 * W : W / 2), 'Probe: ' + (unter ? '50 % von ' + 2 * W : '200 % von ' + W / 2) + ' = ' + W + ' ✓',
        unter ? 'Bei p < 100 % ist G immer größer als W.' : 'Bei p > 100 % ist G immer kleiner als W.'],
      muster: { G: String(unter ? 2 * W : W / 2), p: unter ? '50' : '200' }, stoer: { G: String((unter ? 2 * W : W / 2) + 1), p: unter ? '50' : '200' },
      sig: 'pu|' + W + '|' + unter, daten: p
    };
  }
  GW.typ({ id: 'pu', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Bedingung p < 100 % bzw. p > 100 % nicht beachtet', 'Prozentwert und Grundwert verwechselt'],
    nr: 26, titel: 'Umkehraufgabe: Grundwert und Prozentsatz finden', jg: 6, lb: '3', thema: 'Prozent', make: pu,
    gen: function (r) { return pu({ W: 2 * r.int(3, 40), unter: r.chance(0.6) }); } });
})(typeof window !== 'undefined' ? window : globalThis);
