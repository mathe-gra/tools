/* Grundwissen-Trainer – Proportionalität (Themen-Ausbau Paket 3).
   LehrplanPLUS: direkte Proportionalität als Spezialfall y = k · x der linearen Funktion (M8 LB 2),
   indirekte Proportionalität als Spezialfall y = a/x der gebrochen-rationalen Funktion (M8 LB 3).
   Typen nr 45–49: r1 (direkt, Tabelle), re (Entscheiden: direkt proportional?), r2 (indirekt, Tabelle oder Sachaufgabe),
   rz (Zuordnen: Wertetabelle ↔ Vorschrift), ru (Umkehraufgabe: y = a/x mit Bedingungen).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, z = GW.zahl;

  /* Wertetabelle; Lücken als { l: 'A' } */
  function zelle(v) { return v && v.l ? '<td class="lk">' + v.l + '</td>' : '<td>' + z(v) + '</td>'; }
  function tabelle(xs, ys) {
    return '<div class="wtw"><table class="wt"><tr><th>x</th>' + xs.map(zelle).join('') + '</tr><tr><th>y</th>' + ys.map(zelle).join('') + '</tr></table></div>';
  }
  function qT(q) { return q.isInt() ? z(q) : GW.frac(z(Q(q.n)), z(Q(q.d))); }   // Quotient exakt (Bruch statt 3,666…)
  function paare(ps) { return ps.map(function (p) { return '(' + z(p[0]) + ' | ' + z(p[1]) + ')'; }).join(', '); }
  /* mehrere Zahlfelder prüfen: f = [{ id, soll (Q), fallen(u) → Tipp oder '' , tipp }] */
  function mehrere(w, f) {
    var r = f.map(function (x) { return GW.pruefZahl(w[x.id], x.soll); });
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
  function mischXs(r, menge, n) { return r.shuffle(menge).slice(0, n).sort(function (a, b) { return a - b; }); }
  function teiler(c) { var t = []; for (var i = 1; i <= c; i++) if (c % i === 0) t.push(i); return t; }

  /* ===== r1 – direkt proportional: k und fehlende Werte (M8 LB 2) =====
     p = { k: [Zähler, Nenner], x: [4 x-Werte], iA: Spalte mit fehlendem y, iB: Spalte mit fehlendem x } */
  function r1(p) {
    var k = Q(p.k[0], p.k[1]), xs = p.x, ys = xs.map(function (x) { return k.mul(Q(x)); });
    var voll = [0, 1, 2, 3].filter(function (i) { return i !== p.iA && i !== p.iB; }), f0 = voll[0];
    var zx = xs.map(function (x, i) { return i === p.iB ? { l: 'B' } : Q(x); }), zy = ys.map(function (y, i) { return i === p.iA ? { l: 'A' } : y; });
    var xA = Q(xs[p.iA]), yB = ys[p.iB], X0 = Q(xs[f0]), Y0 = ys[f0];
    var additiv = 'Nicht einfach dazuzählen: Bei direkter Proportionalität wird y mit demselben Faktor vervielfacht wie x. Es gilt y = k · x.';
    return {
      frage: 'Die Zuordnung x ↦ y ist <b>direkt proportional</b>. Den Proportionalitätsfaktor k (y = k · x) und die fehlenden Werte A und B bestimmen:',
      term: '', bild: tabelle(zx, zy),
      felder: [{ id: 'k', art: 'zahl', vor: 'k =' }, { id: 'a', art: 'zahl', vor: 'A =' }, { id: 'b', art: 'zahl', vor: 'B =' }],
      tipp: 'Bei direkter Proportionalität ist der Quotient y : x in jeder Spalte gleich – das ist k.',
      pruefe: function (w) {
        return mehrere(w, [
          { id: 'k', soll: k, tipp: 'k = y : x aus einer vollständigen Spalte, z. B. ' + z(Y0) + ' : ' + z(X0) + '.',
            fallen: function (u) { return u.eq(Q(p.k[1], p.k[0])) ? 'Verkehrt herum: k = y : x, also y-Wert durch x-Wert.' : ''; } },
          { id: 'a', soll: k.mul(xA), tipp: 'A = k · ' + z(xA) + '.',
            fallen: function (u) {
              for (var j = 0; j < voll.length; j++) if (u.eq(ys[voll[j]].add(xA).sub(Q(xs[voll[j]])))) return additiv;
              if (u.eq(xA.div(k))) return 'Zum x-Wert gehört y = k · x – mit k multiplizieren, nicht teilen.';
              return '';
            } },
          { id: 'b', soll: yB.div(k), tipp: 'B = ' + z(yB) + ' : k.',
            fallen: function (u) {
              for (var j = 0; j < voll.length; j++) if (u.eq(Q(xs[voll[j]]).add(yB).sub(ys[voll[j]]))) return additiv;
              if (u.eq(yB.mul(k))) return 'Gesucht ist x: Aus y = k · x folgt x = y : k – durch k teilen.';
              return '';
            } }
        ]);
      },
      loesung: 'k = ' + z(k) + ', A = ' + z(k.mul(xA)) + ', B = ' + z(yB.div(k)),
      weg: ['k = y : x = ' + z(Y0) + ' : ' + z(X0) + ' = ' + z(k), 'A = k · x = ' + z(k) + ' · ' + z(xA) + ' = ' + z(k.mul(xA)),
        'B = y : k = ' + z(yB) + ' : ' + z(k) + ' = ' + z(yB.div(k))],
      muster: { k: z(k), a: z(k.mul(xA)), b: z(yB.div(k)) }, sig: 'r1|' + JSON.stringify(p), daten: p
    };
  }
  var KD = [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [12, 1], [15, 1], [1, 2], [3, 2], [5, 2], [1, 4], [3, 4]];
  GW.typ({ id: 'r1', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['k als x : y statt y : x berechnet', 'Additiv gedacht: y um gleich viel vergrößert wie x', 'Fehlendes x mit k multipliziert statt durch k geteilt'],
    nr: 45, titel: 'Direkt proportional: Tabelle ergänzen', jg: 8, lb: '2', thema: 'Proportionalität', make: r1,
    gen: function (r) {
      var kk = r.pick(KD), d = kk[1], menge = [];
      for (var i = 1; i <= 12; i++) if (kk[0] * i <= 150) menge.push(i * d);
      for (;;) {   // A und B verschieden (sonst abschreibbar)
        var xs = mischXs(r, menge, 4), sp = r.shuffle([0, 1, 2, 3]);
        if (kk[0] * xs[sp[0]] !== xs[sp[1]] * kk[1]) return r1({ k: kk, x: xs, iA: sp[0], iB: sp[1] });
      }
    } });

  /* ===== re – Entscheiden und begründen: direkte Proportionalität (M8 LB 2) ===== */
  function re(p) {
    var o = { sig: 're|' + JSON.stringify(p), daten: p };
    if (p.t === 'tab') {
      var ps = p.x.map(function (x) { return [x, p.m * x + p.c]; }), q0 = Q(ps[0][1], ps[0][0]), q1 = Q(ps[1][1], ps[1][0]);
      o.aussage = 'Die Wertepaare ' + paare(ps) + ' gehören zu einer direkt proportionalen Zuordnung.';
      o.wahr = p.c === 0;
      if (o.wahr) {
        o.R = 'In jedem Paar ist y : x = ' + p.m + ' – der Quotient ist immer gleich, also y = ' + p.m + ' · x.';
        o.G = 'Die y-Werte nehmen nicht immer um gleich viel zu (' + (ps[1][1] - ps[0][1]) + ', dann ' + (ps[2][1] - ps[1][1]) + ').';
        o.S = 'Je größer x, desto größer y.';
        o.warumS = 'Das gilt auch für y = x + 1, und die ist nicht proportional. Entscheidend ist, dass y : x immer gleich ist.';
      } else {
        o.R = ps[0][1] + ' : ' + ps[0][0] + ' = ' + qT(q0) + ', aber ' + ps[1][1] + ' : ' + ps[1][0] + ' = ' + qT(q1) + ' – der Quotient y : x ist nicht immer gleich.';
        o.G = 'Je größer x, desto größer y – also direkt proportional.';
        o.S = 'Die y-Werte nehmen immer um ' + (ps[1][1] - ps[0][1]) + ' zu.';
        o.warumS = 'Das gilt auch für y = ' + p.m + ' · x (direkt proportional), wenn x immer um 1 wächst. Entscheidend ist, ob y : x immer gleich ist.';
      }
    } else if (p.t === 'verv') {
      var y = p.k * p.x0, n = p.n, VW = { 2: 'doppelten', 3: 'dreifachen', 4: 'vierfachen', 5: 'fünffachen' }[n];
      var wert = p.wahr ? n * y : y + (n - 1) * p.x0;
      o.aussage = 'Eine Zuordnung ist direkt proportional, und zu x = ' + p.x0 + ' gehört y = ' + y + '. Dann gehört zu x = ' + n * p.x0 + ' der Wert y = ' + wert + '.';
      o.wahr = p.wahr;
      o.R = 'Zum ' + VW + ' x-Wert gehört der ' + VW.replace(/n$/, '') + ' y-Wert: ' + n + ' · ' + y + ' = ' + n * y + '.';
      o.G = p.wahr ? 'x wird um ' + (n - 1) * p.x0 + ' größer, also wird auch y um ' + (n - 1) * p.x0 + ' größer: ' + (y + (n - 1) * p.x0) + '.' : 'x wird um ' + (n - 1) * p.x0 + ' größer, also wird auch y um ' + (n - 1) * p.x0 + ' größer.';
      o.S = p.wahr ? 'Zum größeren x-Wert gehört ein größerer y-Wert.' : 'Bei proportionalen Zuordnungen darf man x nicht vervielfachen.';
      o.warumS = p.wahr ? 'Das gilt für viele y-Werte – es zeigt nicht, dass es genau ' + n * y + ' ist.' : 'Doch, x darf beliebig vervielfacht werden. Entscheidend ist, dass y sich mit demselben Faktor ändert.';
    } else if (p.t === 'gerade') {
      o.aussage = 'Jede Zuordnung, deren Graph eine Gerade ist, ist direkt proportional.';
      o.wahr = false;
      o.R = 'Nur Geraden durch den Ursprung (0 | 0) gehören zu direkt proportionalen Zuordnungen. Gegenbeispiel: y = ' + p.m + ' · x + ' + p.c + ' mit (1 | ' + (p.m + p.c) + ') und (2 | ' + (2 * p.m + p.c) + ').';
      o.G = 'Der Graph einer direkt proportionalen Zuordnung ist immer eine Gerade.';
      o.S = 'Eine Gerade kann auch fallen.';
      o.warumS = 'Auch y = −' + p.m + ' · x ist eine fallende Gerade – und trotzdem direkt proportional. Entscheidend ist, ob die Gerade durch (0 | 0) geht.';
    } else {   // je mehr, desto mehr
      o.aussage = 'Wenn y immer größer wird, sobald x größer wird, dann ist die Zuordnung direkt proportional.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: y = x + ' + p.c + '. Zu x = 1 gehört ' + (1 + p.c) + ', zu x = 2 gehört ' + (2 + p.c) + ' – doppeltes x, aber nicht doppeltes y.';
      o.G = 'Bei direkt proportionalen Zuordnungen mit positivem k wird y größer, wenn x größer wird.';
      o.S = 'Bei manchen Zuordnungen wird y kleiner, wenn x größer wird.';
      o.warumS = 'Das stimmt, sagt aber nichts über Zuordnungen, bei denen y wächst. Ein Gegenbeispiel mit wachsendem y widerlegt die Aussage.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 're', op: 'entscheiden und begründen', afb: 'II', k: ['K1', 'K4'], fehler: ['„Je mehr, desto mehr“ schon für direkt proportional gehalten', 'Jede Gerade für eine Proportionalität gehalten (Ursprung vergessen)', 'Additiv statt multiplikativ gedacht'],
    nr: 48, titel: 'Entscheiden und begründen: direkt proportional?', jg: 8, lb: '2', thema: 'Proportionalität', make: re,
    gen: function (r) {
      var t = r.pick(['tab', 'tab', 'tab', 'verv', 'verv', 'gerade', 'jmdm']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'tab') {
        p.m = r.int(2, 9);
        if (r.chance(0.5)) { p.c = 0; p.x = r.pick([[1, 2, 4], [1, 3, 4], [2, 3, 5], [1, 2, 5], [2, 5, 6], [1, 4, 6]]); }   // ungleiche Schritte
        else { p.c = r.int(1, 6); var s = r.int(1, 4); p.x = [s, s + 1, s + 2]; }
      } else if (t === 'verv') { p.k = r.int(2, 9); p.x0 = r.int(2, 6); p.n = r.int(2, 5); p.wahr = r.chance(0.5); }
      else if (t === 'gerade') { p.m = r.int(2, 5); p.c = r.int(1, 5); }
      else p.c = r.int(1, 9);
      return re(p);
    } });

  /* ===== r2 – indirekt proportional: Tabelle oder Sachaufgabe (M8 LB 3) ===== */
  var KTX = [
    { w: '%a% gleich starke Pumpen leeren ein Becken in %A% h. Wie lange brauchen %b% solche Pumpen?', e1: 'Pumpe', en: 'Pumpen', u: 'h', jm: 'Mehr Pumpen brauchen weniger Zeit', a: [2, 6], A: [2, 12] },
    { w: '%a% Maler streichen eine Halle in %A% Tagen. Wie viele Tage brauchen %b% Maler, die genauso schnell arbeiten?', e1: 'Maler', en: 'Maler', u: 'Tage', jm: 'Mehr Maler brauchen weniger Tage', a: [2, 6], A: [3, 12] },
    { w: 'Ein Futtervorrat reicht für %a% Hühner %A% Tage. Wie viele Tage reicht er für %b% Hühner?', e1: 'Huhn', en: 'Hühner', u: 'Tage', jm: 'Mehr Hühner fressen den Vorrat schneller auf', a: [4, 12], A: [6, 30] },
    { w: 'Saft wird gleichmäßig auf %a% Gläser verteilt, jedes bekommt %A% ml. Wie viel ml bekommt jedes Glas, wenn der Saft auf %b% Gläser verteilt wird?', e1: 'Glas', en: 'Gläser', u: 'ml', jm: 'Auf mehr Gläser verteilt, kommt in jedes weniger', a: [4, 12], A: [100, 300], schritt: 50 }
  ];
  function r2(p) {
    var c, f0, rr;
    if (p.f === 'tab') {
      c = p.c; var xs = p.x, ys = xs.map(function (x) { return c / x; });
      var voll = [0, 1, 2, 3].filter(function (i) { return i !== p.iA && i !== p.iB; }); f0 = voll[0];
      var zx = xs.map(function (x, i) { return i === p.iB ? { l: 'B' } : Q(x); }), zy = ys.map(function (y, i) { return i === p.iA ? { l: 'A' } : Q(y); });
      var xA = xs[p.iA], yB = ys[p.iB], X0 = xs[f0], Y0 = ys[f0];
      var direkt = 'Bei indirekter Proportionalität gehört zum doppelten x der <b>halbe</b> y-Wert. Das Produkt x · y bleibt gleich.';
      return {
        frage: 'Die Zuordnung x ↦ y ist <b>indirekt proportional</b>. Das Produkt x · y und die fehlenden Werte A und B bestimmen:',
        term: '', bild: tabelle(zx, zy),
        felder: [{ id: 'c', art: 'zahl', vor: 'x · y =' }, { id: 'a', art: 'zahl', vor: 'A =' }, { id: 'b', art: 'zahl', vor: 'B =' }],
        tipp: 'Bei indirekter Proportionalität ist das Produkt x · y in jeder Spalte gleich.',
        pruefe: function (w) {
          return mehrere(w, [
            { id: 'c', soll: Q(c), tipp: 'x · y aus einer vollständigen Spalte: ' + X0 + ' · ' + Y0 + '.',
              fallen: function (u) {
                if (u.eq(Q(Y0, X0)) || u.eq(Q(X0, Y0))) return 'Bei indirekter Proportionalität ist das <b>Produkt</b> x · y gleich, nicht der Quotient.';
                if (u.eq(Q(X0 + Y0))) return 'Gesucht ist das Produkt x · y, nicht die Summe.';
                return '';
              } },
            { id: 'a', soll: Q(c, xA), tipp: 'A = (x · y) : ' + xA + '.',
              fallen: function (u) {
                for (var j = 0; j < voll.length; j++) {
                  if (u.eq(Q(ys[voll[j]] * xA, xs[voll[j]]))) return direkt;
                  if (u.eq(Q(ys[voll[j]] - (xA - xs[voll[j]])))) return 'Nicht um gleich viel kleiner: Das Produkt x · y bleibt gleich, also y = (x · y) : x.';
                }
                return '';
              } },
            { id: 'b', soll: Q(c, yB), tipp: 'B = (x · y) : ' + yB + '.',
              fallen: function (u) {
                for (var j = 0; j < voll.length; j++) if (u.eq(Q(xs[voll[j]] * yB, ys[voll[j]]))) return direkt;
                return '';
              } }
          ]);
        },
        loesung: 'x · y = ' + c + ', A = ' + z(Q(c, xA)) + ', B = ' + z(Q(c, yB)),
        weg: ['x · y = ' + X0 + ' · ' + Y0 + ' = ' + c, 'A = ' + c + ' : ' + xA + ' = ' + z(Q(c, xA)), 'B = ' + c + ' : ' + yB + ' = ' + z(Q(c, yB))],
        muster: { c: String(c), a: z(Q(c, xA)), b: z(Q(c, yB)) }, sig: 'r2|' + JSON.stringify(p), daten: p
      };
    }
    var K = KTX[p.k], ges = p.a * p.A, soll = Q(ges, p.b);
    var st = function (n) { return n + ' ' + (n === 1 ? K.e1 : K.en); };
    return {
      frage: K.w.replace('%a%', p.a).replace('%A%', p.A).replace('%b%', p.b), term: '',
      felder: [{ id: 'a', art: 'zahl', vor: st(p.b) + ':', nach: K.u }],
      tipp: K.jm + ': Das Produkt bleibt gleich. Erst auf 1 schließen, dann teilen.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (u.eq(Q(p.A * p.b, p.a))) return { ok: false, tipp: K.jm + ' – hier gilt „je mehr, desto weniger“. Nicht wie beim normalen Dreisatz rechnen: Das Produkt ' + st(p.a) + ' · ' + p.A + ' ' + K.u + ' bleibt gleich.' };
        if (u.eq(Q(ges))) return { ok: false, tipp: 'Das ist der Wert für ' + st(1) + '. Jetzt noch durch ' + p.b + ' teilen.' };
        if (u.eq(Q(p.A - (p.b - p.a))) || u.eq(Q(p.A + (p.a - p.b)))) return { ok: false, tipp: 'Nicht einfach um ' + Math.abs(p.b - p.a) + ' verändern: Das Produkt bleibt gleich. Erst auf 1 schließen.' };
        if (u.eq(Q(p.A, p.b))) return { ok: false, tipp: p.A + ' ' + K.u + ' gehören zu ' + st(p.a) + ', nicht zu ' + st(1) + '. Erst mal ' + p.a + ' rechnen.' };
        return { ok: false, tipp: st(1) + ': ' + p.a + ' · ' + p.A + ' = ' + ges + ' ' + K.u + '. Dann durch ' + p.b + ' teilen.' };
      },
      loesung: st(p.b) + ': ' + z(soll) + ' ' + K.u,
      weg: [st(p.a) + ' → ' + p.A + ' ' + K.u, st(1) + ' → ' + p.a + ' · ' + p.A + ' = ' + ges + ' ' + K.u, st(p.b) + ' → ' + ges + ' : ' + p.b + ' = ' + z(soll) + ' ' + K.u],
      muster: { a: z(soll) }, sig: 'r2|' + JSON.stringify(p), daten: { f: 'text', k: p.k, a: p.a, A: p.A, b: p.b }
    };
  }
  GW.typ({ id: 'r2', op: 'berechnen', afb: 'I', k: ['K3', 'K5'], fehler: ['Wie direkt proportional gerechnet (doppelt so viele → doppelt so lang)', 'Quotient statt Produkt gebildet', 'Additiv gedacht (um gleich viel kleiner)'],
    nr: 46, titel: 'Indirekt proportional: Tabelle und Sachaufgabe', jg: 8, lb: '3', thema: 'Proportionalität', make: r2,
    gen: function (r) {
      if (r.chance(0.5)) {
        var c = r.pick([12, 18, 24, 30, 36, 48, 60, 72, 120]), t = teiler(c).filter(function (x) { return x < c; });
        for (;;) {   // A und B verschieden
          var xs = mischXs(r, t, 4), sp = r.shuffle([0, 1, 2, 3]);
          if (c / xs[sp[0]] !== xs[sp[1]]) return r2({ f: 'tab', c: c, x: xs, iA: sp[0], iB: sp[1] });
        }
      }
      for (;;) {
        var k = r.int(0, KTX.length - 1), K = KTX[k], a = r.int(K.a[0], K.a[1]), b = r.int(K.a[0], K.a[1] + 2);
        var A = K.schritt ? K.schritt * r.int(K.A[0] / K.schritt, K.A[1] / K.schritt) : r.int(K.A[0], K.A[1]);
        if (a === b || (a * A) % b || a * A / b === A) continue;
        if (a * A / b === A * b / a || a * A / b === a * A || a * A / b === A - (b - a)) continue;   // Fehler sonst nicht unterscheidbar
        return r2({ f: 'text', k: k, a: a, b: b, A: A });
      }
    } });

  /* ===== rz – Zuordnen: Wertetabelle ↔ Zuordnungsvorschrift (M8 LB 3) ===== */
  function passt(v, ps) {
    return ps.every(function (pq) {
      var x = Q(pq[0]), y = Q(pq[1]);
      if (v.t === 'd') return Q(v.k).mul(x).eq(y);
      if (v.t === 'i') return pq[0] !== 0 && Q(v.c).div(x).eq(y);
      return Q(v.m).mul(x).add(Q(v.b)).eq(y);
    });
  }
  function vorschrift(v) {
    if (v.t === 'd') return 'y = ' + v.k + ' · x';
    if (v.t === 'i') return 'y = ' + GW.frac(v.c, 'x');
    return 'y = ' + v.m + ' · x + ' + v.b;
  }
  function art(v) { return v.t === 'd' ? 'direkt proportional' : v.t === 'i' ? 'indirekt proportional' : 'linear, aber nicht proportional'; }
  function rz(p) {
    var V = [{ t: 'd', k: p.k }, { t: 'i', c: p.c }, { t: 'l', m: p.m, b: p.b }];
    var T = { d: p.xd.map(function (x) { return [x, p.k * x]; }), i: p.xi.map(function (x) { return [x, p.c / x]; }), l: p.xl.map(function (x) { return [x, p.m * x + p.b]; }) };
    var ord = p.ord, links = ord.map(function (j) { return paare(T[V[j].t]); });
    var rechts = ord.map(function (j, i) { return { h: vorschrift(V[j]), zu: i }; }).concat([{ h: vorschrift(p.st), zu: -1 }]);
    var weg = ord.map(function (j, i) {
      var v = V[j], ps = T[v.t];
      return '(' + (i + 1) + ') ' + (v.t === 'd' ? 'y : x = ' + v.k + ' immer gleich' : v.t === 'i' ? 'x · y = ' + v.c + ' immer gleich' : 'wächst x um 1, wächst y um ' + v.m + '; zu x = 0 gehört y = ' + v.b + ' ≠ 0') + ' → ' + vorschrift(v) + ' (' + art(v) + ')';
    });
    weg.push(vorschrift(p.st) + ' passt zu keiner Tabelle.');
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jeder Wertetabelle die passende Zuordnungsvorschrift zuordnen (eine Vorschrift bleibt übrig):', links: links, rechts: rechts,
      tipp: 'Für jede Tabelle prüfen: Ist y : x immer gleich (direkt proportional)? Ist x · y immer gleich (indirekt proportional)? Oder wächst y um immer gleich viel?',
      weg: weg, sig: 'rz|' + JSON.stringify([p.k, p.c, p.m, p.b, p.st]), daten: p });
  }
  GW.typ({ id: 'rz', op: 'zuordnen', afb: 'II', k: ['K4', 'K5'], fehler: ['Indirekt proportional mit y = c · x verwechselt', 'Lineare Zuordnung mit Achsenabschnitt für direkt proportional gehalten', 'Nur ein Wertepaar geprüft'],
    nr: 47, titel: 'Zuordnen: Wertetabelle und Vorschrift', jg: 8, lb: '3', thema: 'Proportionalität', make: rz,
    gen: function (r) {
      for (;;) {
        var p = { k: r.int(2, 9), c: r.pick([12, 18, 24, 30, 36, 48, 60]), m: r.int(2, 5), b: r.int(1, 6), mix: r.int(0, 1e9) };
        p.xd = mischXs(r, [1, 2, 3, 4, 5, 6, 8, 10], 3);
        p.xi = mischXs(r, teiler(p.c).filter(function (x) { return x < p.c && x <= 12; }), 3);
        var s = r.int(0, 3); p.xl = r.chance(0.5) ? [s, s + 1, s + 2] : mischXs(r, [0, 1, 2, 3, 4, 5], 3);
        p.st = r.pick([{ t: 'd', k: p.c }, { t: 'i', c: p.k }, { t: 'd', k: p.m }, { t: 'l', m: p.k, b: p.b }, { t: 'i', c: 2 * p.c }]);
        p.ord = r.shuffle([0, 1, 2]);
        var V = [{ t: 'd', k: p.k }, { t: 'i', c: p.c }, { t: 'l', m: p.m, b: p.b }];
        var Ts = [p.xd.map(function (x) { return [x, p.k * x]; }), p.xi.map(function (x) { return [x, p.c / x]; }), p.xl.map(function (x) { return [x, p.m * x + p.b]; })];
        var ok = true;
        for (var i = 0; i < 3 && ok; i++) for (var j = 0; j < 3; j++) if ((i === j) !== passt(V[j], Ts[i])) ok = false;
        for (i = 0; i < 3 && ok; i++) if (passt(p.st, Ts[i])) ok = false;
        if (ok && vorschrift(p.st) !== vorschrift(V[0]) && vorschrift(p.st) !== vorschrift(V[1]) && vorschrift(p.st) !== vorschrift(V[2])) return rz(p);
      }
    } });

  /* ===== ru – Umkehraufgabe: indirekt proportionale Zuordnung y = a/x mit Bedingung (M8 LB 3) ===== */
  function ru(p) {
    var lo, hi, frage, probe;
    if (p.v === 'ber') {
      lo = p.X * p.L; hi = p.X * p.H;
      frage = 'Eine indirekt proportionale Zuordnung y = ' + GW.frac('<i>a</i>', 'x') + ' angeben (<i>a</i> eine natürliche Zahl), bei der zu x = ' + p.X + ' ein y-Wert <b>zwischen ' + p.L + ' und ' + p.H + '</b> gehört:';
      probe = function (a) { return 'Probe: Zu x = ' + p.X + ' gehört y = ' + z(a) + ' : ' + p.X + ' = ' + z(a.div(Q(p.X))); };
    } else {
      lo = p.P * p.P; hi = p.R * p.R;
      frage = 'Eine indirekt proportionale Zuordnung y = ' + GW.frac('<i>a</i>', 'x') + ' angeben (<i>a</i> eine natürliche Zahl), bei der für x = ' + p.P + ' der y-Wert <b>größer</b> als x ist, für x = ' + p.R + ' aber <b>kleiner</b> als x:';
      probe = function (a) { return 'Probe: x = ' + p.P + ' → y = ' + z(a.div(Q(p.P))) + ', x = ' + p.R + ' → y = ' + z(a.div(Q(p.R))); };
    }
    var mu = lo + 1;
    return {
      frage: frage, term: '', felder: [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }],
      tipp: 'Bei y = a/x ist a = x · y. Die Bedingung in eine Bedingung für a = x · y übersetzen.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(mu)); if (r.ungueltig) return r; var a = r.z.q;
        if (!a.isInt() || a.n < 1) return { ok: false, tipp: 'a soll eine natürliche Zahl sein (1, 2, 3, …).' };
        if (a.cmp(Q(lo)) > 0 && a.cmp(Q(hi)) < 0) return { ok: true };
        if (a.eq(Q(lo)) || a.eq(Q(hi))) return { ok: false, tipp: probe(a) + ' – genau auf der Grenze. Gesucht ist ein Wert, der die Bedingung echt erfüllt.' };
        if (p.v === 'ber' && a.cmp(Q(p.L)) > 0 && a.cmp(Q(p.H)) < 0) return { ok: false, tipp: probe(a) + '. a ist nicht der y-Wert, sondern das Produkt x · y.' };
        return { ok: false, tipp: probe(a) + (a.cmp(Q(lo)) < 0 ? ' – a ist zu klein.' : ' – a ist zu groß.') };
      },
      loesung: 'z. B. a = ' + mu + ', also y = ' + mu + '/x (jede natürliche Zahl zwischen ' + lo + ' und ' + hi + ' zählt)',
      weg: p.v === 'ber' ? ['a = x · y. Für x = ' + p.X + ' und ' + p.L + ' < y < ' + p.H + ': ' + p.X + ' · ' + p.L + ' < a < ' + p.X + ' · ' + p.H + ', also ' + lo + ' < a < ' + hi + '.', 'z. B. a = ' + mu + ': y = ' + mu + ' : ' + p.X + ' = ' + z(Q(mu, p.X)) + ' ✓']
        : ['y > x bei x = ' + p.P + ': a : ' + p.P + ' > ' + p.P + ', also a > ' + lo + '.', 'y < x bei x = ' + p.R + ': a : ' + p.R + ' < ' + p.R + ', also a < ' + hi + '.', 'z. B. a = ' + mu + ' ✓'],
      muster: { a: String(mu) }, stoer: { a: String(lo) }, sig: 'ru|' + JSON.stringify(p), daten: { v: p.v, lo: lo, hi: hi, X: p.X, L: p.L, H: p.H, P: p.P, R: p.R }
    };
  }
  GW.typ({ id: 'ru', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['a mit dem y-Wert verwechselt (a ist das Produkt x · y)', 'Bedingung an der Grenze nicht beachtet (zwischen = echt dazwischen)'],
    nr: 49, titel: 'Umkehraufgabe: indirekt proportional mit Bedingung', jg: 8, lb: '3', thema: 'Proportionalität', make: ru,
    gen: function (r) {
      if (r.chance(0.6)) { var L = r.int(2, 9); return ru({ v: 'ber', X: r.int(2, 6), L: L, H: L + r.int(1, 3) }); }
      var P = r.int(2, 4); return ru({ v: 'xy', P: P, R: P + r.int(1, 3) });
    } });
})(typeof window !== 'undefined' ? window : globalThis);
