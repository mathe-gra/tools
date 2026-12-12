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
  GW.typ({ id: 'p1', nr: 5, titel: 'Prozentwert berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p1,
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
  GW.typ({ id: 'p2', nr: 6, titel: 'Grundwert berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p2,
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
  GW.typ({ id: 'p3', nr: 7, titel: 'Prozentsatz berechnen', jg: 6, lb: '3', thema: 'Prozent', make: p3,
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
  GW.typ({ id: 'p4', nr: 8, titel: 'Prozentpunkte und Prozent', jg: 6, lb: '3', thema: 'Prozent', make: p4,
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
  GW.typ({ id: 'p5', nr: 9, titel: 'Erhöhter und verminderter Grundwert', jg: 7, lb: '3', thema: 'Prozent', make: p5,
    gen: function (r) {
      var p = r.pick([5, 10, 20, 25, 40, 50, 15, 30]), auf = r.chance(0.5), G0;
      if (!auf && p === 50 && r.chance(0.5)) p = 20;
      do { G0 = grund(r, p, 40, 900); } while ((G0 * (100 + (auf ? p : -p))) % 100 !== 0);
      return p5({ G: G0, p: p, auf: auf, ges: r.chance(0.5) ? 'alt' : 'neu' });
    } });
})(typeof window !== 'undefined' ? window : globalThis);
