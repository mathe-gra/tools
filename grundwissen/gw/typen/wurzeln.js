/* Grundwissen-Trainer – Quadratwurzeln (Themen-Ausbau Paket 8, M9 LB 1).
   LehrplanPLUS 9 LB 1: Wert einer Quadratwurzel im Kopf bzw. grob abschätzen, vollständig radizierbare Terme;
   Produkte, Quotienten, Summen und Differenzen von Wurzeln zusammenfassen, Potenzen von Wurzeltermen; Nenner rational
   machen, teilweise radizieren; Wurzelterme mit Variablen mit Beträgen; rationale und irrationale Zahlen.
   Typen nr 82–88: s1 Wurzeln im Kopf, s2 teilweise radizieren und zusammenfassen, s3 Nenner rational machen,
   s4 Wurzeln mit Variablen (Betrag), sf Fehler finden, se Entscheiden, su Umkehraufgabe.
   Eingabe mit Wurzeln über die Feldart „wurzel“ (Taste √, exakte Prüfung in kern.js: GW.leseWurzel/GW.pruefWurzel).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−', W = GW.W, Ws = GW.Wsqrt, wH = GW.wH, rad = GW.wurzel, z = GW.zahl;
  var QF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];   // quadratfreie Radikanden
  function sq(n) { return Math.round(Math.sqrt(n)) * Math.round(Math.sqrt(n)) === n; }
  function v(id) { return '<i>' + id + '</i>'; }
  function feldW(vor) { return { id: 'a', art: 'wurzel', vor: vor || '=' }; }
  /* Standard-Prüfung: Wert + Form, dann typische Fehler (Liste [Wurzelzahl, Tipp]) */
  function pruefW(w, soll, fallen, tipp, opt) {
    var r = GW.pruefWurzel(w, soll, opt || { einfach: true });
    if (r.ungueltig || r.ok || r.form) return r;
    for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && r.w.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
    return { ok: false, tipp: tipp };
  }
  function koll(soll, fallen) { return fallen.some(function (f) { return f[0] && f[0].eq(soll); }); }

  /* ===== s1 – Quadratwurzeln im Kopf (M9 LB 1) =====
     p = { f: 'q'|'dez'|'bruch'|'zw'|'prod'|'quot', n, m, k, a, b, s, x, y } */
  function s1(p) {
    var term, soll, felder = [{ id: 'a', art: 'zahl', vor: '=' }], fallen = [], weg, tipp = 'Welche nichtnegative Zahl ergibt mit sich selbst multipliziert die Zahl unter der Wurzel?', frage = 'Ohne Taschenrechner berechnen:';
    if (p.f === 'q') {
      term = rad(p.n * p.n); soll = Q(p.n);
      fallen = [[Q(p.n * p.n, 2), 'Die Wurzel ist nicht die Hälfte. Gesucht ist die Zahl, die mit sich selbst multipliziert ' + p.n * p.n + ' ergibt.'], [Q(-p.n), 'Eine Quadratwurzel ist nie negativ – sie ist die <b>nichtnegative</b> Zahl, deren Quadrat unter der Wurzel steht.']];
      weg = [p.n + ' · ' + p.n + ' = ' + p.n * p.n + ', also ' + term + ' = ' + p.n];
    } else if (p.f === 'dez') {
      var R = Q(p.m * p.m, Math.pow(10, 2 * p.k)); soll = Q(p.m, Math.pow(10, p.k)); term = rad(z(R));
      fallen = [[R.mul(Q(10)), ''], [Q(p.m, Math.pow(10, 2 * p.k)), 'Auf die Kommastellen achten: Das Ergebnis hat <b>halb so viele</b> Nachkommastellen wie die Zahl unter der Wurzel. Probe durch Quadrieren.'], [Q(p.m), 'Das Komma fehlt noch: Die Zahl unter der Wurzel ist kleiner als 1, also auch ihre Wurzel.']];
      fallen = fallen.filter(function (f) { return f[1]; });
      weg = [z(soll) + ' · ' + z(soll) + ' = ' + z(R) + ', also ' + term + ' = ' + z(soll), 'Probe: ' + p.k + ' Nachkommastelle' + (p.k > 1 ? 'n' : '') + ' im Ergebnis, ' + 2 * p.k + ' unter der Wurzel.'];
    } else if (p.f === 'bruch') {
      term = rad(GW.frac(p.a * p.a, p.b * p.b)); soll = Q(p.a, p.b);
      fallen = [[Q(p.a * p.a, p.b), 'Zähler <b>und</b> Nenner radizieren: ' + rad(GW.frac('a', 'b')) + ' = ' + GW.frac(rad('a'), rad('b')) + '.'], [Q(p.a, p.b * p.b), 'Zähler <b>und</b> Nenner radizieren.']];
      weg = [term + ' = ' + GW.frac(rad(p.a * p.a), rad(p.b * p.b)) + ' = ' + GW.frac(p.a, p.b)];
    } else if (p.f === 'prod' || p.f === 'quot') {
      var A = p.s * p.x * p.x, B = p.s * p.y * p.y;
      if (p.f === 'prod') { term = rad(A) + ' · ' + rad(B); soll = Q(p.s * p.x * p.y); weg = [term + ' = ' + rad(A + ' · ' + B) + ' = ' + rad(A * B) + ' = ' + p.s * p.x * p.y]; fallen = [[Q(A * B), 'Noch die Wurzel ziehen: ' + rad('a') + ' · ' + rad('b') + ' = ' + rad('a · b') + '.']]; }
      else { term = rad(A) + ' : ' + rad(B); soll = Q(p.x, p.y); weg = [term + ' = ' + rad(A + ' : ' + B) + ' = ' + rad(GW.q(Q(A, B))) + ' = ' + GW.q(soll)]; fallen = [[Q(A, B), 'Noch die Wurzel ziehen: ' + rad('a') + ' : ' + rad('b') + ' = ' + rad('a : b') + '.']]; }
      tipp = 'Erst zu einer Wurzel zusammenfassen: ' + (p.f === 'prod' ? rad('a') + ' · ' + rad('b') + ' = ' + rad('a · b') : rad('a') + ' : ' + rad('b') + ' = ' + rad('a : b')) + ', dann die Wurzel ziehen.';
    } else {   // zw: zwischen welchen ganzen Zahlen
      var u = Math.floor(Math.sqrt(p.m));
      frage = 'Zwischen welchen aufeinanderfolgenden ganzen Zahlen liegt ' + rad(p.m) + '?';
      term = '';
      felder = [{ id: 'u', art: 'zahl', vor: '', nach: '&lt; ' + rad(p.m) + ' &lt;' }, { id: 'o', art: 'zahl', vor: '' }];
      weg = [u + '² = ' + u * u + ' &lt; ' + p.m + ' &lt; ' + (u + 1) * (u + 1) + ' = ' + (u + 1) + '², also ' + u + ' &lt; ' + rad(p.m) + ' &lt; ' + (u + 1)];
      return {
        frage: frage, term: term, felder: felder, tipp: 'Die Quadratzahlen direkt unter und über ' + p.m + ' suchen.',
        pruefe: function (w) {
          var a = GW.pruefZahl(w.u, Q(u)), b = GW.pruefZahl(w.o, Q(u + 1));
          if (a.ungueltig && b.ungueltig) return a.leer && b.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : (a.leer ? b : a);
          if (a.ungueltig || b.ungueltig) return { ungueltig: true, tipp: 'Bitte beide Felder ausfüllen.' };
          if (a.ok && b.ok) return { ok: true };
          var uu = a.z.q, oo = b.z.q;
          if (!oo.sub(uu).eq(Q(1))) return { ok: false, falsch: ['u', 'o'], tipp: 'Gesucht sind <b>aufeinanderfolgende</b> ganze Zahlen (Abstand 1).' };
          if (uu.mul(uu).cmp(Q(p.m)) > 0) return { ok: false, falsch: ['u', 'o'], tipp: 'Probe: ' + z(uu) + '² = ' + z(uu.mul(uu)) + ' ist schon größer als ' + p.m + '.' };
          return { ok: false, falsch: ['u', 'o'], tipp: 'Probe: ' + z(oo) + '² = ' + z(oo.mul(oo)) + ' ist noch kleiner als ' + p.m + '.' };
        },
        loesung: u + ' &lt; ' + rad(p.m) + ' &lt; ' + (u + 1), weg: weg, muster: { u: String(u), o: String(u + 1) }, sig: 's1|' + JSON.stringify(p), daten: p
      };
    }
    return {
      frage: frage, term: term, felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r;
        for (var i = 0; i < fallen.length; i++) if (r.z.q.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: term + ' = ' + (p.f === 'dez' ? z(soll) : GW.q(soll)), weg: weg, muster: { a: p.f === 'dez' ? z(soll) : GW.qText(soll).replace(M, '-') }, sig: 's1|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 's1', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Wurzel als Hälfte gedeutet (√64 = 32)', 'Nachkommastellen nicht halbiert (√0,09 = 0,03)', 'Bei Brüchen nur den Zähler radiziert', 'Negatives Ergebnis angegeben'],
    nr: 82, titel: 'Quadratwurzeln im Kopf', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: s1,
    gen: function (r) {
      var f = r.pick(['q', 'q', 'dez', 'bruch', 'zw', 'zw', 'prod', 'quot']), p = { f: f };
      if (f === 'q') p.n = r.int(3, 20);
      else if (f === 'dez') { p.k = r.pick([1, 1, 2]); do { p.m = r.int(2, p.k === 1 ? 15 : 12); } while (p.m % 10 === 0); }
      else if (f === 'bruch') { do { p.a = r.int(1, 9); p.b = r.int(2, 12); } while (p.a >= p.b || GW.ggt(p.a, p.b) !== 1); }
      else if (f === 'zw') { do { p.m = r.int(5, 150); } while (sq(p.m)); }
      else { p.s = r.pick([2, 3, 5, 6, 7]); do { p.x = r.int(1, 5); p.y = r.int(1, 4); } while (p.x === p.y || (f === 'quot' && p.x % p.y && r.chance(0.7)) || p.s * p.x * p.y > 60); }
      return s1(p);
    } });

  /* ===== s2 – Teilweise radizieren und zusammenfassen (M9 LB 1) =====
     p = { f: 'rad'|'sum'|'mul'|'pot', … } */
  function s2(p) {
    var term, soll, fallen = [], weg, tipp;
    if (p.f === 'rad') {
      var n = p.k * p.k * p.s; term = rad(n); soll = Ws(n);
      fallen = [[Ws(p.s, p.k * p.k), 'Aus k² unter der Wurzel wird beim Radizieren k: ' + rad(p.k * p.k + ' · ' + p.s) + ' = ' + p.k + rad(p.s) + '.']];
      tipp = 'Die größte Quadratzahl suchen, die in ' + n + ' steckt, und daraus die Wurzel ziehen.';
      weg = [term + ' = ' + rad(p.k * p.k + ' · ' + p.s) + ' = ' + rad(p.k * p.k) + ' · ' + rad(p.s) + ' = ' + wH(soll)];
    } else if (p.f === 'sum') {
      var A = p.x * p.x * p.s, B = p.y * p.y * p.s, plus = p.op === '+';
      var tA = (p.a === 1 ? '' : p.a) + rad(A), tB = (p.b === 1 ? '' : p.b) + rad(B);
      term = tA + (plus ? ' + ' : ' ' + M + ' ') + tB;
      var c = p.a * p.x + (plus ? 1 : -1) * p.b * p.y; soll = Ws(p.s, c);
      fallen = [[Ws(p.a * A + (plus ? 1 : -1) * p.b * B < 0 ? 0 : p.a * A + (plus ? 1 : -1) * p.b * B), 'Wurzeln darf man nicht einfach addieren: ' + rad('a') + ' + ' + rad('b') + ' ≠ ' + rad('a + b') + '. Erst teilweise radizieren, dann gleiche Wurzeln zusammenfassen.'],
        [Ws(p.s, p.x + (plus ? 1 : -1) * p.y), 'Die Faktoren vor der Wurzel mitnehmen: ' + (p.a > 1 ? p.a + ' · ' + rad(A) + ' = ' + p.a + ' · ' + p.x + rad(p.s) : p.b + ' · ' + rad(B) + ' = ' + p.b + ' · ' + p.y + rad(p.s)) + '.'],
        [Ws(2 * p.s, c), 'Beim Zusammenfassen bleibt die Wurzel gleich – wie bei 2' + v('x') + ' + 3' + v('x') + ' = 5' + v('x') + '.']];
      if (p.a === 1 && p.b === 1) fallen.splice(1, 1);
      tipp = 'Erst jede Wurzel teilweise radizieren, dann die Vielfachen von ' + rad(p.s) + ' zusammenfassen.';
      weg = [term + ' = ' + (p.a === 1 ? '' : p.a + ' · ') + p.x + rad(p.s) + (plus ? ' + ' : ' ' + M + ' ') + (p.b === 1 ? '' : p.b + ' · ') + p.y + rad(p.s), '= ' + p.a * p.x + rad(p.s) + (plus ? ' + ' : ' ' + M + ' ') + p.b * p.y + rad(p.s) + ' = ' + wH(soll)];
    } else if (p.f === 'mul') {
      term = rad(p.m) + ' · ' + rad(p.n); soll = Ws(p.m * p.n);
      fallen = [[Ws(p.m + p.n), 'Beim Multiplizieren: ' + rad('a') + ' · ' + rad('b') + ' = ' + rad('a · b') + ' – nicht addieren.']];
      tipp = 'Zu einer Wurzel zusammenfassen und dann teilweise radizieren.';
      var ks = GW.sqf(p.m * p.n);
      weg = [term + ' = ' + rad(p.m + ' · ' + p.n) + ' = ' + rad(p.m * p.n) + ' = ' + rad(ks[0] * ks[0] + ' · ' + ks[1]) + ' = ' + wH(soll)];
    } else {   // pot: (c√s)^e
      var base = Ws(p.s, p.c); soll = base.pow(p.e);
      term = (p.c === 1 ? rad(p.s) : '(' + p.c + rad(p.s) + ')');
      term = (p.c === 1 ? '(' + rad(p.s) + ')' : term) + '<sup>' + p.e + '</sup>';
      if (p.e === 2) {
        fallen = [[W(p.c * p.s), 'Auch den Faktor ' + p.c + ' quadrieren: (' + p.c + rad(p.s) + ')² = ' + p.c + '² · (' + rad(p.s) + ')².'], [Ws(p.s, 2 * p.c), 'Quadrieren heißt mit sich selbst multiplizieren, nicht verdoppeln.'], [Ws(p.s, p.c * p.c), '(' + rad(p.s) + ')² = ' + p.s + ' – die Wurzel fällt beim Quadrieren weg.']];
        weg = [term + ' = ' + p.c + '² · (' + rad(p.s) + ')² = ' + p.c * p.c + ' · ' + p.s + ' = ' + wH(soll)];
      } else {
        fallen = [[Ws(p.s, 3 * p.c), 'Hoch 3 heißt dreimal mit sich selbst multiplizieren, nicht mal 3.'], [W(p.c * p.c * p.c * p.s), '(' + rad(p.s) + ')³ = (' + rad(p.s) + ')² · ' + rad(p.s) + ' = ' + p.s + rad(p.s) + ' – eine Wurzel bleibt übrig.'], [W(p.c * p.s), 'Auch den Faktor hoch 3 nehmen und eine Wurzel bleibt übrig: (' + rad(p.s) + ')³ = ' + p.s + rad(p.s) + '.']];
        weg = [term + ' = ' + (p.c === 1 ? '' : p.c + '³ · ') + '(' + rad(p.s) + ')² · ' + rad(p.s) + ' = ' + (p.c === 1 ? '' : p.c * p.c * p.c + ' · ') + p.s + rad(p.s) + (p.c === 1 ? '' : ' = ' + wH(soll))];
      }
      tipp = 'Jeden Faktor potenzieren: (a · b)ⁿ = aⁿ · bⁿ, und (' + rad(p.s) + ')² = ' + p.s + '.';
    }
    return {
      frage: 'Vereinfachen (teilweise radizieren, zusammenfassen):', term: term, felder: [feldW()], tipp: tipp,
      pruefe: function (w) { return pruefW(w.a, soll, fallen, tipp); },
      loesung: term + ' = ' + wH(soll), weg: weg, muster: { a: GW.wText(soll) }, sig: 's2|' + JSON.stringify(p), daten: p, fallenW: fallen
    };
  }
  GW.typ({ id: 's2', op: 'vereinfachen', afb: 'I', k: ['K5'], fehler: ['√(a + b) = √a + √b bzw. Radikanden addiert', 'Beim teilweisen Radizieren k² statt k vor die Wurzel geschrieben', '(c√s)² = c · s (Faktor nicht quadriert)', 'Ergebnis nicht vollständig vereinfacht'],
    nr: 83, titel: 'Wurzeln vereinfachen', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: s2,
    gen: function (r) {
      for (;;) {
        var f = r.pick(['rad', 'rad', 'sum', 'sum', 'mul', 'pot']), p = { f: f };
        if (f === 'rad') { p.k = r.int(2, 10); p.s = r.pick(QF); if (p.k * p.k * p.s > 500) continue; }
        else if (f === 'sum') {
          p.s = r.pick([2, 3, 5, 6, 7]); p.x = r.int(1, 5); p.y = r.int(1, 5); p.a = r.pick([1, 1, 2, 3]); p.b = r.pick([1, 1, 1, 2]); p.op = r.chance(0.65) ? '+' : '-';
          if (p.x === p.y || (p.x === 1 && p.y === 1) || p.x * p.x * p.s > 200 || p.y * p.y * p.s > 200) continue;
          var c = p.a * p.x + (p.op === '+' ? 1 : -1) * p.b * p.y; if (c === 0) continue;
        } else if (f === 'mul') {
          p.m = r.int(2, 30); p.n = r.int(2, 30); if (p.m >= p.n || sq(p.m) || sq(p.n) || p.m * p.n > 600) continue;
          var ks = GW.sqf(p.m * p.n); if (ks[0] < 2 || ks[1] === 1) continue;
        } else { p.e = r.pick([2, 2, 3]); p.c = p.e === 2 ? r.int(2, 6) : r.pick([1, 1, 2]); p.s = r.pick([2, 3, 5, 6, 7]); }
        var a = s2(p);
        if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== s3 – Nenner rational machen (M9 LB 1) =====
     p = { f: 'e1' (a/√n) | 'e2' (a/(b√n)) | 'e3' (√m/√n) | 'k' (c/(√n ± m)), … } */
  function s3(p) {
    var term, soll, fallen = [], weg, tipp, nen;
    if (p.f === 'e1' || p.f === 'e2') {
      var b = p.f === 'e2' ? p.b : 1; nen = (b === 1 ? '' : b) + rad(p.n);
      term = GW.frac(p.a, nen); soll = Ws(p.n, Q(p.a, b * p.n));
      fallen = [[Ws(p.n, Q(p.a, b)), 'Beim Erweitern mit ' + rad(p.n) + ' wird auch der Nenner mit ' + rad(p.n) + ' multipliziert: ' + rad(p.n) + ' · ' + rad(p.n) + ' = ' + p.n + '.'], [W(Q(p.a, b * p.n)), 'Im Zähler steht nach dem Erweitern ' + p.a + ' · ' + rad(p.n) + ' – die Wurzel bleibt im Zähler.']];
      tipp = 'Mit ' + rad(p.n) + ' erweitern: Zähler und Nenner mit ' + rad(p.n) + ' multiplizieren.';
      weg = [term + ' = ' + GW.frac(p.a + ' · ' + rad(p.n), nen + ' · ' + rad(p.n)) + ' = ' + GW.frac(p.a + rad(p.n), b * p.n) + ' = ' + wH(soll)];
    } else if (p.f === 'e3') {
      term = GW.frac(rad(p.m), rad(p.n)); soll = Ws(p.m * p.n, Q(1, p.n));
      fallen = [[Ws(p.m * p.n), 'Beim Erweitern mit ' + rad(p.n) + ' wird auch der Nenner mit ' + rad(p.n) + ' multipliziert: ' + rad(p.n) + ' · ' + rad(p.n) + ' = ' + p.n + '.']];
      tipp = 'Mit ' + rad(p.n) + ' erweitern.';
      weg = [term + ' = ' + GW.frac(rad(p.m) + ' · ' + rad(p.n), rad(p.n) + ' · ' + rad(p.n)) + ' = ' + GW.frac(rad(p.m * p.n), p.n) + ' = ' + wH(soll)];
    } else {   // k: c/(√n ± m)
      var plus = p.op === '+', d = p.n - p.m * p.m;
      nen = rad(p.n) + (plus ? ' + ' : ' ' + M + ' ') + p.m;
      term = GW.frac(p.c, nen);
      var konj = Ws(p.n).add(W(plus ? -p.m : p.m)), gleich = Ws(p.n).add(W(plus ? p.m : -p.m));
      soll = konj.mul(W(Q(p.c, d)));
      fallen = [[gleich.mul(W(Q(p.c, d))), 'Mit der dritten binomischen Formel erweitern: Bei ' + nen + ' mit ' + rad(p.n) + (plus ? ' ' + M + ' ' : ' + ') + p.m + ' erweitern (Vorzeichen umdrehen).'],
        [konj.mul(W(Q(p.c, p.n + p.m * p.m))), '(' + rad(p.n) + ' + ' + p.m + ')(' + rad(p.n) + ' ' + M + ' ' + p.m + ') = ' + p.n + ' ' + M + ' ' + p.m * p.m + ' – im Nenner wird subtrahiert.'],
        [konj.mul(W(p.c)), 'Der Nenner wird nicht 1: (' + rad(p.n) + ' + ' + p.m + ')(' + rad(p.n) + ' ' + M + ' ' + p.m + ') = ' + p.n + ' ' + M + ' ' + p.m * p.m + ' = ' + z(d) + '.']];
      tipp = 'Mit ' + rad(p.n) + (plus ? ' ' + M + ' ' : ' + ') + p.m + ' erweitern – dritte binomische Formel im Nenner.';
      var kH = rad(p.n) + (plus ? ' ' + M + ' ' : ' + ') + p.m;
      weg = [term + ' = ' + GW.frac(p.c + ' · (' + kH + ')', '(' + nen + ')(' + kH + ')') + ' = ' + GW.frac(p.c + ' · (' + kH + ')', p.n + ' ' + M + ' ' + p.m * p.m) + ' = ' + wH(soll)];
    }
    return {
      frage: 'Den Nenner rational machen und vereinfachen:', term: term, felder: [feldW()], tipp: tipp,
      pruefe: function (w) { return pruefW(w.a, soll, fallen, tipp); },
      loesung: term + ' = ' + wH(soll), weg: weg, muster: { a: GW.wText(soll) }, sig: 's3|' + JSON.stringify(p), daten: p, fallenW: fallen
    };
  }
  GW.typ({ id: 's3', op: 'umformen', afb: 'I', k: ['K5'], fehler: ['Beim Erweitern nur den Zähler mit √n multipliziert', 'Bei √n ± m mit demselben Term statt mit dem „konjugierten“ erweitert', '(√n + m)(√n − m) = n + m² statt n − m²'],
    nr: 84, titel: 'Nenner rational machen', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: s3,
    gen: function (r) {
      for (;;) {
        var f = r.pick(['e1', 'e1', 'e2', 'e3', 'k', 'k']), p = { f: f };
        if (f === 'e1' || f === 'e2') { p.n = r.pick([2, 3, 5, 6, 7, 10]); p.a = r.int(1, 12); if (f === 'e2') p.b = r.int(2, 5); if (r.chance(0.5)) p.a = p.n * r.int(1, 3); }
        else if (f === 'e3') { p.m = r.pick([2, 3, 5, 7, 11]); p.n = r.pick([2, 3, 5, 7]); if (p.m === p.n) continue; }
        else { p.n = r.pick([2, 3, 5, 6, 7, 10, 11]); p.m = r.int(1, 3); p.op = r.chance(0.5) ? '+' : '-'; var d = p.n - p.m * p.m; if (!d || Math.abs(d) > 10) continue; p.c = Math.abs(d) * r.pick([1, 1, 2, 3]); }
        var a = s3(p);
        if (koll(GW.leseWurzel(a.muster.a).w, a.fallenW)) continue;
        return a;
      }
    } });

  /* ===== s4 – Wurzelterme mit Variablen, Betrag (M9 LB 1) – Auswahl =====
     p = { f: 'ka'|'a4'|'kab'|'bin'|'a3', k, mix } */
  function s4(p) {
    var a = v('a'), b = v('b'), k = p.k, opt, term, weg, hin = '', R = GW.rng(p.mix);
    function betr(s) { return '|' + s + '|'; }
    if (p.f === 'ka') {
      term = rad(k * k + a + '²'); hin = a + ' ist eine beliebige reelle Zahl.';
      opt = [[k + betr(a), true], [k + a, false], [k * k + betr(a), false], [k + a + '²', false]];
      weg = [term + ' = ' + rad(k * k) + ' · ' + rad(a + '²') + ' = ' + k + betr(a), 'Betrag, weil ' + a + ' negativ sein kann: für ' + a + ' = ' + M + '1 ist ' + rad(k * k + ' · (' + M + '1)²') + ' = ' + k + ', nicht ' + M + k + '.'];
    } else if (p.f === 'a4') {
      term = rad(a + '<sup>4</sup>'); hin = a + ' ist eine beliebige reelle Zahl.';
      opt = [[a + '²', true], [betr(a), false], [a, false], [a + '<sup>8</sup>', false]];
      weg = [term + ' = ' + rad('(' + a + '²)²') + ' = ' + a + '² – kein Betrag nötig, weil ' + a + '² nie negativ ist.'];
    } else if (p.f === 'kab') {
      term = rad(k * k + a + '²' + b); hin = a + ' ist eine beliebige reelle Zahl, ' + b + ' ≥ 0.';
      opt = [[k + betr(a) + rad(b), true], [k + a + rad(b), false], [k + betr(a) + b, false], [k * k + betr(a) + rad(b), false]];
      weg = [term + ' = ' + rad(k * k) + ' · ' + rad(a + '²') + ' · ' + rad(b) + ' = ' + k + betr(a) + rad(b)];
    } else if (p.f === 'bin') {
      term = rad(a + '² + ' + 2 * k + a + ' + ' + k * k); hin = a + ' ist eine beliebige reelle Zahl.';
      opt = [[betr(a + ' + ' + k), true], [a + ' + ' + k, false], [betr(a) + ' + ' + k, false], [a + ' + ' + rad(k * k + 1), false]];
      weg = [term + ' = ' + rad('(' + a + ' + ' + k + ')²') + ' = ' + betr(a + ' + ' + k) + ' (erste binomische Formel, Betrag, weil ' + a + ' + ' + k + ' negativ sein kann)'];
    } else {
      term = rad(k === 1 ? a + '³' : k * k + a + '³'); hin = a + ' ≥ 0.';
      opt = [[(k === 1 ? '' : k) + a + rad(a), true], [(k === 1 ? '' : k) + a + '²', false], [(k === 1 ? '' : k * k) + a + rad(a), false], [(k === 1 ? '' : k) + rad(a), false]];
      if (k === 1) opt[2] = [a + '²' + rad(a), false];
      weg = [term + ' = ' + rad((k === 1 ? '' : k * k + ' · ') + a + '² · ' + a) + ' = ' + (k === 1 ? '' : k) + a + rad(a) + ' (kein Betrag nötig, weil ' + a + ' ≥ 0)'];
    }
    var o = R.shuffle(opt.map(function (x, i) { return { h: x[0], ok: x[1], i: i }; })).map(function (x, i) { return { w: GW.buchst(i), h: x.h, ok: x.ok, i: x.i }; });
    var soll = o.filter(function (x) { return x.ok; })[0].w, felder = [GW.wahl('a', term + ' =', o.map(function (x) { return { w: x.w, h: x.h }; }))];
    var tipps = ['', p.f === 'ka' || p.f === 'kab' || p.f === 'bin' ? 'Für negative Werte von ' + a + ' testen, z. B. ' + a + ' = ' + M + (p.f === 'bin' ? k + 1 : 2) + ': Eine Wurzel ist nie negativ – deshalb der Betrag.' : 'Für ein Zahlenbeispiel testen und quadrieren.',
      'Aus ' + (p.f === 'a3' ? a + '²' : k * k) + ' unter der Wurzel wird beim Radizieren ' + (p.f === 'a3' ? a : k) + '.', 'Wurzel und Quadrat genau prüfen – mit einem Zahlenbeispiel testen.'];
    return {
      frage: 'Vereinfachen und die richtige Form wählen (' + hin + '):', term: term, felder: felder, tipp: 'Mit einem Zahlenbeispiel testen – auch mit einer negativen Zahl, wenn das erlaubt ist.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, { a: soll }, function (f, w) { var g = o.filter(function (x) { return x.w === w.a; })[0]; return tipps[g.i] || tipps[3]; });
      },
      loesung: term + ' = ' + o.filter(function (x) { return x.ok; })[0].h, weg: weg, muster: { a: soll }, sig: 's4|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 's4', op: 'vereinfachen', afb: 'II', k: ['K5', 'K1'], fehler: ['Betrag vergessen: √(a²) = a', 'Betrag gesetzt, wo er unnötig ist (√(a⁴) = |a|)', '√(a² + 2a + 1) = a + 1 ohne Betrag', 'Quadratzahl unter der Wurzel nicht radiziert'],
    nr: 85, titel: 'Wurzeln mit Variablen', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: s4,
    gen: function (r) {
      var f = r.pick(['ka', 'ka', 'a4', 'kab', 'bin', 'a3']), p = { f: f, mix: r.int(0, 1e9) };
      p.k = f === 'a4' ? 1 : f === 'a3' ? r.pick([1, 2, 3]) : r.int(2, f === 'bin' ? 6 : 9);
      return s4(p);
    } });

  /* ===== sf – Fehler finden: Wurzelterme (M9 LB 1) =====
     p = { v: 'sum'|'bin'|'pot', err, … } */
  var ARTEN_S = [{ w: 'radizieren', h: 'Falsch (teilweise) radiziert' }, { w: 'summe', h: 'Wurzeln wie Zahlen zusammengefasst (Radikanden addiert)' },
    { w: 'quadrat', h: 'Quadrat einer Wurzel bzw. eines Produkts falsch' }, { w: 'binom', h: 'Binomische Formel falsch angewendet' }, { w: 'rechnen', h: 'Rechenfehler' }];
  function sf(p) {
    var S, R, term, k, s = p.s;
    function zeilen(e) {
      if (p.v === 'sum') {
        var A = p.x * p.x * s, B = p.y * p.y * s, xx = e === 'radizieren' ? p.x * p.x : p.x;
        var L = [rad(p.x * p.x + ' · ' + s) + ' + ' + rad(p.y * p.y + ' · ' + s), xx + rad(s) + ' + ' + p.y + rad(s)];
        L.push(e === 'summe' ? (xx + p.y) + rad(2 * s) : (xx + p.y) + rad(s));
        return { t: rad(A) + ' + ' + rad(B), L: L };
      }
      if (p.v === 'bin') {
        var t = '(' + p.a + ' + ' + rad(s) + ')²';
        if (e === 'binom') return { t: t, L: [p.a + '² + (' + rad(s) + ')²', p.a * p.a + ' + ' + s, String(p.a * p.a + s)] };
        var q2 = e === 'quadrat' ? s * s : s, sum = p.a * p.a + q2 + (e === 'rechnen' ? p.d : 0);
        return { t: t, L: [p.a + '² + 2 · ' + p.a + ' · ' + rad(s) + ' + (' + rad(s) + ')²', p.a * p.a + ' + ' + 2 * p.a + rad(s) + ' + ' + q2, sum + ' + ' + 2 * p.a + rad(s)] };
      }
      var cc = e === 'quadrat' ? p.c : p.c * p.c, w2 = cc * s, w3 = w2 - p.d + (e === 'rechnen' ? p.f : 0);
      return { t: '(' + p.c + rad(s) + ')² ' + M + ' ' + p.d, L: [(e === 'quadrat' ? p.c : p.c + '²') + ' · (' + rad(s) + ')² ' + M + ' ' + p.d, cc + ' · ' + s + ' ' + M + ' ' + p.d, String(w3)] };
    }
    var f = zeilen(p.err), ri = zeilen('');
    k = p.v === 'sum' ? (p.err === 'radizieren' ? 2 : 3) : p.v === 'bin' ? (p.err === 'binom' ? 1 : p.err === 'quadrat' ? 2 : 3) : (p.err === 'quadrat' ? 1 : 3);
    S = f.L.map(function (l, i) { return (i ? '= ' : f.t + ' = ') + l; }); R = ri.L.map(function (l, i) { return (i ? '= ' : ri.t + ' = ') + l; });
    term = 'Vereinfachen: ' + f.t;
    return GW.fehlerAufgabe({ term: term, schritte: S, k: k, art: p.err, arten: ARTEN_S, richtig: R, sig: 'sf|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  GW.typ({ id: 'sf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Gleiche Wurzeln addiert und dabei die Radikanden addiert', 'Beim teilweisen Radizieren k² statt k vorgezogen', 'Mittleres Glied der binomischen Formel vergessen', '(√s)² = s² bzw. (c√s)² = c · s'],
    nr: 86, titel: 'Fehler finden: Wurzelterme', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: sf,
    gen: function (r) {
      for (;;) {
        var v0 = r.pick(['sum', 'bin', 'pot']), p = { v: v0, s: r.pick([2, 3, 5, 6, 7]) };
        if (v0 === 'sum') { p.x = r.int(2, 5); p.y = r.int(1, 5); if (p.x === p.y || p.x * p.x * p.s > 200 || p.y * p.y * p.s > 200) continue; p.err = r.pick(['radizieren', 'summe']); }
        else if (v0 === 'bin') { p.a = r.int(1, 6); p.err = r.pick(['binom', 'quadrat', 'rechnen']); p.d = r.pick([-2, -1, 1, 2]); }
        else { p.c = r.int(2, 6); p.d = r.int(1, 20); p.err = r.pick(['quadrat', 'rechnen']); p.f = r.pick([-10, -2, -1, 1, 2, 10]); if (p.c * p.c * p.s - p.d <= 0) continue; }
        return sf(p);
      }
    } });

  /* ===== se – Entscheiden und begründen: Wurzeln (M9 LB 1) ===== */
  function se(p) {
    var o = { sig: 'se|' + JSON.stringify(p), daten: p }, x = v('x');
    if (p.t === 'summe') {
      var a = p.a, b = p.b;
      o.aussage = rad(a * a) + ' + ' + rad(b * b) + ' = ' + rad(a * a + b * b);
      o.wahr = false;
      o.R = rad(a * a) + ' + ' + rad(b * b) + ' = ' + a + ' + ' + b + ' = ' + (a + b) + ', aber ' + rad(a * a + b * b) + (sq(a * a + b * b) ? ' = ' + Math.sqrt(a * a + b * b) : ' ist keine natürliche Zahl') + '.';
      o.G = 'Wie beim Multiplizieren darf man die Wurzel auf jeden Summanden einzeln anwenden.';
      o.S = rad(a * a) + ' und ' + rad(b * b) + ' sind natürliche Zahlen.';
      o.warumS = 'Das stimmt, sagt aber noch nichts darüber, ob die Gleichung gilt. Beide Seiten ausrechnen und vergleichen.';
    } else if (p.t === 'prod') {
      var pr = p.m * p.n, ks = GW.sqf(pr);
      o.aussage = rad(p.m) + ' · ' + rad(p.n) + ' ist eine rationale Zahl.';
      o.wahr = ks[1] === 1;
      o.R = rad(p.m) + ' · ' + rad(p.n) + ' = ' + rad(pr) + ' = ' + wH(Ws(pr)) + (o.wahr ? ' – eine natürliche Zahl, also rational.' : ', und ' + rad(ks[1]) + ' ist irrational (' + ks[1] + ' ist keine Quadratzahl).');
      o.G = o.wahr ? rad(p.m) + ' und ' + rad(p.n) + ' sind irrational, also ist auch ihr Produkt irrational.' : 'Das Produkt zweier Wurzeln ist die Wurzel aus dem Produkt – und damit immer rational.';
      o.S = rad(p.m) + ' · ' + rad(p.n) + ' = ' + rad(p.m + ' · ' + p.n) + '.';
      o.warumS = 'Die Regel stimmt, entscheidet aber noch nichts: Erst prüfen, ob ' + pr + ' eine Quadratzahl ist.';
    } else if (p.t === 'betrag') {
      o.aussage = 'Für jede reelle Zahl ' + x + ' gilt ' + rad(x + '²') + ' = ' + x + '.';
      o.wahr = false;
      o.R = 'Gegenbeispiel ' + x + ' = ' + M + p.a + ': ' + rad('(' + M + p.a + ')²') + ' = ' + rad(p.a * p.a) + ' = ' + p.a + ' ≠ ' + M + p.a + '. Richtig ist ' + rad(x + '²') + ' = |' + x + '|.';
      o.G = 'Wurzelziehen macht das Quadrieren immer rückgängig.';
      o.S = 'Für ' + x + ' = ' + p.a + ' gilt ' + rad(p.a + '²') + ' = ' + p.a + '.';
      o.warumS = 'Ein passendes Beispiel beweist keine Aussage für alle ' + x + '. Ein Gegenbeispiel mit negativem ' + x + ' widerlegt sie.';
    } else if (p.t === 'irr') {
      o.aussage = rad(p.m) + ' ist eine irrationale Zahl.';
      o.wahr = !sq(p.m);
      var u = Math.floor(Math.sqrt(p.m));
      o.R = o.wahr ? p.m + ' liegt zwischen den Quadratzahlen ' + u * u + ' und ' + (u + 1) * (u + 1) + ', ist also keine Quadratzahl – dann ist ' + rad(p.m) + ' irrational.' : rad(p.m) + ' = ' + u + ' ist eine natürliche Zahl, also rational.';
      o.G = o.wahr ? 'Mit dem Taschenrechner bekommt man für ' + rad(p.m) + ' eine Dezimalzahl, also ist ' + rad(p.m) + ' ein Bruch.' : 'Jede Wurzel ist irrational.';
      o.S = o.wahr ? rad(p.m) + ' lässt sich nicht im Kopf ausrechnen.' : rad(p.m) + ' ist kleiner als ' + p.m + '.';
      o.warumS = o.wahr ? 'Schwer auszurechnen heißt nicht irrational. Entscheidend ist, dass ' + p.m + ' keine Quadratzahl ist.' : 'Das stimmt, sagt aber nichts darüber, ob die Zahl rational ist.';
    } else if (p.t === 'dez') {
      var R0 = Q(p.m * p.m, Math.pow(10, 2 * p.k)), beh = p.wahr ? Q(p.m, Math.pow(10, p.k)) : Q(p.m, Math.pow(10, 2 * p.k));
      o.aussage = rad(z(R0)) + ' = ' + z(beh);
      o.wahr = p.wahr;
      o.R = 'Probe durch Quadrieren: ' + z(beh) + '² = ' + z(beh.mul(beh)) + (p.wahr ? ' ✓' : ' ≠ ' + z(R0) + '. Richtig: ' + rad(z(R0)) + ' = ' + z(Q(p.m, Math.pow(10, p.k))) + '.');
      o.G = p.wahr ? 'Beim Wurzelziehen bleibt die Anzahl der Nachkommastellen gleich.' : 'Man zieht die Wurzel aus ' + p.m * p.m + ' und behält die Kommastellen bei.';
      o.S = p.wahr ? 'Die Wurzel aus einer Zahl zwischen 0 und 1 ist größer als die Zahl selbst.' : 'Die Wurzel aus einer Zahl zwischen 0 und 1 ist kleiner als 1.';
      o.warumS = 'Das stimmt, entscheidet aber noch nichts über genau diesen Wert. Durch Quadrieren prüfen.';
    } else {   // irrsum
      o.aussage = 'Die Summe zweier irrationaler Zahlen ist immer irrational.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: (' + p.a + ' ' + M + ' ' + rad(p.m) + ') + ' + rad(p.m) + ' = ' + p.a + ' ist rational, obwohl beide Summanden irrational sind.';
      o.G = 'Irrationale Zahlen haben unendlich viele Nachkommastellen ohne Periode – das bleibt beim Addieren so.';
      o.S = rad(p.m) + ' + ' + rad(p.m + 1) + ' ist irrational.';
      o.warumS = 'Ein Beispiel bestätigt die Aussage nicht für alle Fälle. Ein Gegenbeispiel widerlegt sie.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'se', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['√(a + b) = √a + √b angenommen', 'Jedes Produkt von Wurzeln für irrational gehalten', '√(x²) = x für alle x angenommen', 'Nachkommastellen beim Radizieren nicht halbiert'],
    nr: 87, titel: 'Entscheiden und begründen: Wurzeln', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: se,
    gen: function (r) {
      var t = r.pick(['summe', 'prod', 'prod', 'betrag', 'irr', 'irr', 'dez', 'irrsum']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'summe') { p.a = r.int(1, 6); p.b = r.int(2, 8); if (p.a === p.b) p.b++; }
      else if (t === 'prod') {
        if (r.chance(0.5)) { var s = r.pick([2, 3, 5, 6, 7]), x = r.int(1, 3), y = r.int(2, 4); if (x === y) y++; p.m = s * x * x; p.n = s * y * y; }
        else { do { p.m = r.int(2, 15); p.n = r.int(2, 15); } while (p.m === p.n || sq(p.m) || sq(p.n) || sq(p.m * p.n)); }
      } else if (t === 'betrag') p.a = r.int(2, 9);
      else if (t === 'irr') { p.m = r.chance(0.5) ? Math.pow(r.int(4, 15), 2) : r.int(10, 200); }
      else if (t === 'dez') { p.k = r.pick([1, 1, 2]); do { p.m = r.int(2, 9); } while (p.m % 10 === 0); p.wahr = r.chance(0.5); }
      else { p.a = r.int(1, 9); p.m = r.pick([2, 3, 5, 7]); }
      return se(p);
    } });

  /* ===== su – Umkehraufgabe: Wurzeln (M9 LB 1) =====
     p = { v: 'eins' (√n mit √n = k√s) | 'prod' (√m · √n = P) | 'summe' (√m + √n = k√s), k, s, P } */
  function su(p) {
    var frage, felder, mu, stoer, test, weg, loes, tipp;
    if (p.v === 'eins') {
      frage = 'Eine <b>einzelne</b> Wurzel ' + rad(v('n')) + ' (' + v('n') + ' natürliche Zahl) angeben, die sich zu <b>' + p.k + rad(p.s) + '</b> vereinfachen lässt.';
      felder = [{ id: 'a', art: 'wurzel', vor: '', schmal: true }]; mu = { a: '√' + p.k * p.k * p.s }; stoer = { a: '√' + p.k * p.s };
      tipp = 'Rückwärts rechnen: ' + p.k + rad(p.s) + ' = ' + rad(p.k + '² · ' + p.s) + '.';
      weg = [p.k + rad(p.s) + ' = ' + rad(p.k + '²') + ' · ' + rad(p.s) + ' = ' + rad(p.k * p.k + ' · ' + p.s) + ' = ' + rad(p.k * p.k * p.s)];
      loes = rad(p.k * p.k * p.s) + ' (die einzige Möglichkeit)';
      return {
        frage: frage, term: '', felder: felder, tipp: tipp,
        pruefe: function (w) {
          var r = GW.leseWurzel(w.a); if (r.fehler) return { ungueltig: true, leer: !!r.leer, tipp: r.leer ? 'Noch nichts eingegeben.' : r.fehler + '.' };
          var e = r.ast; while (e.k === 'par') e = e.e;
          var ein = e.k === 'w';
          if (ein && r.w.eq(Ws(p.s, p.k))) return { ok: true };
          if (!ein && r.w.eq(Ws(p.s, p.k))) return { ok: false, tipp: 'Der Wert stimmt, gesucht ist aber eine einzelne Wurzel ' + rad(v('n')) + ' ohne Faktor davor. ' + tipp };
          if (ein && r.w.eq(Ws(p.k * p.s))) return { ok: false, tipp: 'Probe: ' + rad(p.k * p.s) + ' lässt sich nicht zu ' + p.k + rad(p.s) + ' vereinfachen. Der Faktor ' + p.k + ' kommt als ' + p.k + '² unter die Wurzel.' };
          return { ok: false, tipp: 'Probe: teilweise radizieren und mit ' + p.k + rad(p.s) + ' vergleichen. ' + tipp };
        },
        loesung: loes, weg: weg, muster: mu, stoer: stoer, sig: 'su|' + JSON.stringify(p), daten: p
      };
    }
    felder = [{ id: 'm', art: 'zahl', vor: rad(v('m')) + ' mit ' + v('m') + ' =' }, { id: 'n', art: 'zahl', vor: rad(v('n')) + ' mit ' + v('n') + ' =' }];
    if (p.v === 'prod') {
      var P2 = p.P * p.P, d = [2, 3, 5, 6, 7].filter(function (x) { return P2 % x === 0 && !sq(P2 / x) && x !== P2 / x; })[0];
      frage = 'Zwei verschiedene Wurzeln ' + rad(v('m')) + ' und ' + rad(v('n')) + ' angeben, die selbst irrational sind, deren Produkt aber genau <b>' + p.P + '</b> ist (' + v('m') + ', ' + v('n') + ' natürliche Zahlen).';
      mu = { m: String(d), n: String(P2 / d) }; stoer = { m: String(p.P), n: String(p.P) };
      tipp = rad(v('m')) + ' · ' + rad(v('n')) + ' = ' + rad(v('m') + ' · ' + v('n')) + ' = ' + p.P + ' bedeutet ' + v('m') + ' · ' + v('n') + ' = ' + P2 + '.';
      test = function (m, n) {
        if (m === n) return 'Die beiden Wurzeln sollen verschieden sein.';
        if (sq(m) || sq(n)) return rad(sq(m) ? m : n) + ' ist rational – beide Wurzeln sollen irrational sein (keine Quadratzahlen).';
        if (m * n !== P2) return 'Probe: ' + rad(m) + ' · ' + rad(n) + ' = ' + rad(m * n) + (sq(m * n) ? ' = ' + Math.sqrt(m * n) : '') + ', nicht ' + p.P + '. Es muss ' + v('m') + ' · ' + v('n') + ' = ' + P2 + ' gelten.';
        return '';
      };
      weg = ['Bedingung: ' + v('m') + ' · ' + v('n') + ' = ' + p.P + '² = ' + P2 + ', beide keine Quadratzahlen', 'z. B. ' + rad(mu.m) + ' · ' + rad(mu.n) + ' = ' + rad(P2) + ' = ' + p.P + ' ✓'];
      loes = 'z. B. ' + rad(mu.m) + ' und ' + rad(mu.n) + ' (jedes Paar mit ' + v('m') + ' · ' + v('n') + ' = ' + P2 + ', ' + v('m') + ' ≠ ' + v('n') + ', keine Quadratzahlen)';
    } else {
      frage = 'Zwei verschiedene Wurzeln ' + rad(v('m')) + ' und ' + rad(v('n')) + ' angeben, deren Summe sich zu <b>' + p.k + rad(p.s) + '</b> zusammenfassen lässt (' + v('m') + ', ' + v('n') + ' natürliche Zahlen).';
      mu = { m: String(p.s), n: String((p.k - 1) * (p.k - 1) * p.s) }; stoer = { m: String(p.k * p.k * p.s), n: '1' };
      tipp = 'Zwei Vielfache von ' + rad(p.s) + ' wählen, deren Faktoren zusammen ' + p.k + ' ergeben, und die Faktoren als Quadrat unter die Wurzel bringen.';
      test = function (m, n) {
        if (m === n) return 'Die beiden Wurzeln sollen verschieden sein.';
        if (!Ws(m).add(Ws(n)).eq(Ws(p.s, p.k))) {
          if (m + n === p.k * p.k * p.s) return 'Wurzeln darf man nicht einfach addieren: ' + rad(m) + ' + ' + rad(n) + ' ≠ ' + rad(m + n) + '.';
          return 'Probe: ' + rad(m) + ' + ' + rad(n) + ' = ' + wH(Ws(m).add(Ws(n))) + ', nicht ' + p.k + rad(p.s) + '.';
        }
        return '';
      };
      weg = ['z. B. ' + rad(p.s) + ' + ' + (p.k - 1) + rad(p.s) + ' = ' + p.k + rad(p.s), (p.k - 1) + rad(p.s) + ' = ' + rad((p.k - 1) * (p.k - 1) * p.s) + ', also ' + rad(mu.m) + ' + ' + rad(mu.n) + ' = ' + p.k + rad(p.s) + ' ✓'];
      loes = 'z. B. ' + rad(mu.m) + ' und ' + rad(mu.n) + ' (jedes Paar ' + rad('a² · ' + p.s) + ', ' + rad('b² · ' + p.s) + ' mit a + b = ' + p.k + ', a ≠ b)';
    }
    return {
      frage: frage, term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var a = GW.pruefZahl(w.m, Q(0)), b = GW.pruefZahl(w.n, Q(0));
        if (a.ungueltig && b.ungueltig) return a.leer && b.leer ? { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } : (a.leer ? b : a);
        if (a.ungueltig || b.ungueltig) return { ungueltig: true, tipp: 'Bitte beide Felder ausfüllen.' };
        var m = a.z.q, n = b.z.q;
        if (!m.isInt() || !n.isInt() || m.n < 1 || n.n < 1) return { ok: false, tipp: v('m') + ' und ' + v('n') + ' sollen natürliche Zahlen sein.' };
        var t = test(m.n, n.n); return t ? { ok: false, tipp: t } : { ok: true };
      },
      loesung: loes, weg: weg, muster: mu, stoer: stoer, sig: 'su|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'su', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Faktor vor der Wurzel nicht als Quadrat unter die Wurzel gebracht (2√3 = √6)', 'Radikanden addiert statt Wurzeln zusammengefasst', 'Rationale Wurzeln (Quadratzahlen) gewählt, obwohl irrationale verlangt sind'],
    nr: 88, titel: 'Umkehraufgabe: Wurzeln', jg: 9, lb: '1', thema: 'Quadratwurzeln', make: su,
    gen: function (r) {
      var vv = r.pick(['eins', 'prod', 'summe']), p = { v: vv };
      if (vv === 'eins') { p.k = r.int(2, 7); p.s = r.pick([2, 3, 5, 6, 7, 10]); }
      else if (vv === 'prod') p.P = r.pick([4, 6, 8, 10, 12, 15, 18, 20]);
      else { p.k = r.int(3, 6); p.s = r.pick([2, 3, 5, 6, 7]); }
      return su(p);
    } });
})(typeof window !== 'undefined' ? window : globalThis);
