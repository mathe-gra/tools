/* Grundwissen-Trainer – Terme umformen (M7 LB 1.2). Code: MIT · mathe-gra (GRA)
   Aufgaben werden als Term-Text erzeugt, mit demselben Parser wie die Eingabe gelesen und exakt als Polynom verglichen. */
(function (G) {
  var GW = G.GW, Q = GW.Q, P = GW.P, M = '−';
  /* Summe als Parser-Text: [[koef, 'x'], [koef, '']] → "2x-5" */
  function lin(ts) {
    var s = '';
    ts.forEach(function (t) {
      var c = t[0], v = t[1] || '';
      if (!c) return;
      var a = Math.abs(c), vz = c < 0 ? '-' : (s ? '+' : '');
      s += vz + (v && a === 1 ? '' : a) + v;
    });
    return s || '0';
  }
  GW.lin = lin;
  function H(s, vars) { return GW.astHTML(GW.parse(s, vars)); }
  function poly(s, vars) { return GW.toPoly(GW.parse(s, vars)); }
  function pH(p) { return GW.polyHTML(p); }
  GW.termH = H; GW.termP = poly;

  /* gemeinsame Prüfung für Term-Eingaben */
  function lese(w, vars) {
    var r = GW.versuchParse(w, vars);
    if (!GW.norm(w)) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
    if (r.fehler) return { ungueltig: true, tipp: 'Eingabe nicht lesbar: ' + r.fehler + '.' };
    var p = GW.polyOder(r.ast);
    if (!p) return { ungueltig: true, tipp: 'Nicht durch einen Term mit ' + vars.join(', ') + ' teilen.' };
    return { ast: r.ast, p: p };
  }
  GW.leseTerm = lese;
  function diagnose(p, liste) { for (var i = 0; i < liste.length; i++) if (liste[i][0] && P.eq(p, liste[i][0])) return liste[i][1]; return null; }
  function pruefAusmult(w, vars, soll, fallen, tippAllg) {
    var r = lese(w, vars); if (r.ungueltig) return r;
    if (P.eq(r.p, soll)) {
      var f = GW.formAusmultipliziert(r.ast);
      if (!f) return { ok: true };
      return { ok: false, tipp: f === 'klammer' ? 'Gleichwertig – aber noch nicht ausmultipliziert. Im Ergebnis stehen keine Klammern mehr.' : 'Gleichwertig – aber noch zusammenfassen: gleichartige Glieder addieren.' };
    }
    return { ok: false, tipp: diagnose(r.p, fallen) || tippAllg };
  }

  /* t1 – Ausmultiplizieren */
  function t1(p) {
    var vars = p.vars, aufg = p.s, soll = poly(aufg, vars), fallen = [], weg = [];
    if (p.form === 'C') {
      var A = lin([[p.a, 'x'], [p.b, '']]), B = lin([[p.c, 'x'], [p.d, '']]);
      fallen.push([poly(lin([[p.a * p.c, 'x^2'], [p.b * p.d, '']]), vars), 'Es fehlen Produkte: <b>jeder</b> Summand der ersten Klammer mal <b>jeder</b> Summand der zweiten – das sind 4 Produkte.']);
      weg.push(H(aufg, vars) + ' = ' + GW.summe([[p.a * p.c, GW.var('x', 2)], [p.a * p.d, '<i>x</i>'], [p.b * p.c, '<i>x</i>'], [p.b * p.d, '']]).replace(/(<i>x<\/i>)( [+−] [0-9]*<i>x<\/i>)/, '$1$2'));
      weg.push('= ' + pH(soll));
    } else {
      // k·(…) bzw. k·x·(…) bzw. k·(m·a + n·b)
      var fak = p.k, mono = p.form === 'B' ? 'x' : '', inner = p.form === 'D' ? [[p.m, 'a'], [p.n, 'b']] : [[p.a, 'x'], [p.b, '']];
      var nurErster = poly(lin([[fak, mono]]) + '*(' + lin([inner[0]]) + ')' + (inner[1][0] < 0 ? '' : '+') + lin([inner[1]]), vars);
      fallen.push([nurErster, 'Den Faktor vor der Klammer mit <b>jedem</b> Summanden in der Klammer multiplizieren.']);
      var errC = -fak * inner[1][0];
      if (fak < 0) fallen.push([poly(lin([[fak, mono]]) + '*(' + lin([inner[0]]) + ')' + (errC >= 0 ? '+' : '') + lin([[errC, mono + inner[1][1]]]), vars), 'Minus vor der Klammer: Das Vorzeichen ändert sich bei <b>beiden</b> Summanden.']);
      var fH = p.form === 'B' ? GW.koef(Q(fak), true) + '<i>x</i>' : GW.zk(Q(fak));
      var gl = function (t) { var v = t[1] ? '<i>' + t[1] + '</i>' : ''; return v && t[0] === 1 ? v : v && t[0] === -1 ? '(' + M + v + ')' : GW.zk(Q(t[0])) + v; };   // nicht „1x“ (17.12.2026)
      weg.push(H(aufg, vars) + ' = ' + fH + ' · ' + gl(inner[0]) + ' + ' + fH + ' · ' + gl(inner[1]));
      weg.push('= ' + pH(soll));
    }
    return {
      frage: 'Ausmultiplizieren und zusammenfassen:', term: H(aufg, vars),
      felder: [{ id: 'a', art: 'term', vor: '=', vars: vars }],
      tipp: p.form === 'C' ? 'Jeder mal jeder: 4 Produkte bilden, dann gleichartige Glieder zusammenfassen.' : 'Distributivgesetz: Faktor mit jedem Summanden der Klammer multiplizieren, Vorzeichen beachten.',
      pruefe: function (w) { return pruefAusmult(w.a, vars, soll, fallen, 'Probe: Eine Zahl für ' + vars.join(' bzw. ') + ' einsetzen – Aufgabe und Ergebnis müssen denselben Wert haben.'); },
      loesung: pH(soll), weg: weg, muster: { a: lin(Object.keys(soll).map(function (k) { return [soll[k].n, k.replace(/([a-z])1/g, '$1').replace(/([a-z])(\d)/g, '$1^$2')]; })) },
      sig: 't1|' + aufg, daten: p
    };
  }
  GW.typ({ id: 't1', op: 'ausmultiplizieren', afb: 'I', k: ['K5'], fehler: ['Faktor nur mit dem ersten Summanden multipliziert', 'Minus vor der Klammer: Vorzeichen nur beim ersten Summanden geändert', 'Bei (a + b)(c + d) Produkte vergessen'], nr: 10, titel: 'Ausmultiplizieren', jg: 7, lb: '1.2', thema: 'Terme', make: t1,
    gen: function (r) {
      var f = r.pick(['A', 'A', 'B', 'C', 'C', 'D']), p = { form: f, vars: ['x'] };
      if (f === 'A') { p.k = r.intNZ(-9, 9); if (Math.abs(p.k) === 1) p.k *= 4; p.a = r.int(1, 6) * r.sign(); p.b = r.intNZ(-9, 9); p.s = lin([[p.k, '']]) + '(' + lin([[p.a, 'x'], [p.b, '']]) + ')'; }
      if (f === 'B') { p.k = r.intNZ(-5, 5); p.a = r.int(1, 5); p.b = r.intNZ(-9, 9); p.s = lin([[p.k, 'x']]) + '(' + lin([[p.a, 'x'], [p.b, '']]) + ')'; }
      if (f === 'C') { do { p.a = r.int(1, 4); p.b = r.intNZ(-7, 7); p.c = r.int(1, 3); p.d = r.intNZ(-7, 7); } while (p.a === p.c && Math.abs(p.b) === Math.abs(p.d)); p.s = '(' + lin([[p.a, 'x'], [p.b, '']]) + ')(' + lin([[p.c, 'x'], [p.d, '']]) + ')'; }
      if (f === 'D') { p.vars = ['a', 'b']; p.k = r.intNZ(-8, 8); if (Math.abs(p.k) === 1) p.k *= 3; p.m = r.int(1, 7); p.n = r.intNZ(-7, 7); p.s = lin([[p.k, '']]) + '(' + lin([[p.m, 'a'], [p.n, 'b']]) + ')'; }
      p.s = p.s.replace(/^-\(/, '-1(');
      return t1(p);
    } });

  /* t2 – Ausklammern */
  function t2(p) {
    var vars = p.vars, fakt = p.fakt, innen = p.innen, faktText = fakt + '(' + innen + ')', soll = poly(faktText, vars), aufg = GW.polyHTML(soll);
    return {
      frage: 'Möglichst viel ausklammern:', term: aufg,
      felder: [{ id: 'a', art: 'term', vor: '=', vars: vars }],
      tipp: 'Größten gemeinsamen Teiler der Zahlen suchen – und prüfen, ob in jedem Summanden dieselbe Variable steckt.',
      pruefe: function (w) {
        var r = lese(w.a, vars); if (r.ungueltig) return r;
        if (!P.eq(r.p, soll)) return { ok: false, tipp: 'Probe durch Ausmultiplizieren: Es muss wieder ' + aufg + ' herauskommen.' };
        var fk = GW.faktoren(r.ast), summen = fk.f.filter(function (x) { return !x.div && x.e.k === 'add'; });
        if (!summen.length || fk.f.length === 1) return { ok: false, tipp: 'Gleichwertig – aber noch nichts ausgeklammert. Gesucht ist die Form <i>Faktor</i> · ( … ).' };
        if (fk.f.some(function (x) { return x.div; })) return { ok: false, tipp: 'So ausklammern, dass kein Bruchstrich vorkommt.' };
        for (var i = 0; i < summen.length; i++) {
          var S = GW.toPoly(summen[i].e), inh = GW.inhalt(S);
          if (inh === null) return { ok: false, tipp: 'In der Klammer sollen ganze Zahlen stehen.' };
          if (inh > 1) return { ok: false, tipp: 'Es lässt sich noch mehr ausklammern: Die Zahlen in der Klammer haben noch einen gemeinsamen Teiler.' };
          var vs = P.vars(S);
          for (var j = 0; j < vs.length; j++) {
            var ohne = Object.keys(S).some(function (k) { return !GW.unkey(k)[vs[j]]; });
            if (!ohne) return { ok: false, tipp: 'Es lässt sich noch mehr ausklammern: In jedem Summanden der Klammer steckt noch <i>' + vs[j] + '</i>.' };
          }
        }
        return { ok: true };
      },
      loesung: H(faktText, vars),
      weg: ['Gemeinsamer Faktor: ' + H(fakt, vars), aufg + ' = ' + H(faktText, vars), 'Probe: ' + H(faktText, vars) + ' = ' + aufg],
      muster: { a: faktText }, sig: 't2|' + faktText, daten: p
    };
  }
  GW.typ({ id: 't2', op: 'ausklammern', afb: 'I', k: ['K5'], fehler: ['Nicht der größte gemeinsame Faktor ausgeklammert', 'Variable nicht mit ausgeklammert'], nr: 11, titel: 'Ausklammern', jg: 7, lb: '1.2', thema: 'Terme', make: t2,
    gen: function (r) {
      var v = r.pick([1, 1, 2, 2, 3]), p;
      for (;;) {
        if (v === 1) { var g = r.int(2, 9), m = r.int(1, 9), n = r.intNZ(-9, 9); if (GW.ggt(m, n) !== 1) continue; p = { vars: ['x'], fakt: String(g), innen: lin([[m, 'x'], [n, '']]) }; }
        else if (v === 2) { var g2 = r.int(1, 6), m2 = r.int(1, 7), n2 = r.intNZ(-9, 9); if (GW.ggt(m2, n2) !== 1) continue; p = { vars: ['x'], fakt: (g2 === 1 ? '' : g2) + 'x', innen: lin([[m2, 'x'], [n2, '']]) }; }
        else { var g3 = r.int(2, 8), m3 = r.int(1, 7), n3 = r.intNZ(-7, 7), vv = r.pick(['', 'a', 'b']); if (GW.ggt(m3, n3) !== 1) continue; p = { vars: ['a', 'b'], fakt: g3 + vv, innen: vv === 'b' ? lin([[m3, 'a'], [n3, '']]) : vv === 'a' ? lin([[m3, 'b'], [n3, '']]) : lin([[m3, 'a'], [n3, 'b']]) }; }
        return t2(p);
      }
    } });

  function sq(t, vars) { return /^(\d+|[a-z])$/.test(t) ? H(t, vars) + '²' : '(' + H(t, vars) + ')²'; }
  /* t3 – Binomische Formeln: ausmultiplizieren */
  function t3(p) {
    var vars = p.vars, u = p.u, vv = p.v, s, art = p.art; // u: z. B. "2x", v: Zahl oder "3b"
    s = art === 3 ? '(' + u + '+' + vv + ')(' + u + '-' + vv + ')' : '(' + u + (art === 1 ? '+' : '-') + vv + ')^2';
    var soll = poly(s, vars), U = poly(u, vars), V = poly(vv, vars), U2 = P.mul(U, U), V2 = P.mul(V, V), UV = P.mul(U, V), vz = art === 2 ? -1 : 1;
    var fallen = [];
    if (art !== 3) {
      fallen.push([P.add(U2, V2), 'Das mittlere Glied fehlt: (a ' + (art === 1 ? '+' : M) + ' b)² = a² ' + (art === 1 ? '+' : M) + ' 2ab + b².']);
      fallen.push([P.add(P.add(U2, vz < 0 ? P.neg(UV) : UV), V2), 'Das mittlere Glied ist <b>2</b>·a·b.']);
      fallen.push([P.add(P.add(U2, vz < 0 ? P.neg(P.add(UV, UV)) : P.add(UV, UV)), P.neg(V2)), 'Das letzte Glied b² ist ein Quadrat – also positiv.']);
      fallen.push([P.add(P.add(U2, vz < 0 ? P.add(UV, UV) : P.neg(P.add(UV, UV))), V2), 'Vorzeichen des mittleren Glieds prüfen.']);
      var uk = /^\d/.test(u) ? poly(u.replace(/[a-z]/, ''), vars) : P.konst(Q(1)), ux = poly(u.replace(/^\d+/, ''), vars);
      if (!P.eq(uk, P.konst(Q(1)))) fallen.push([P.add(P.add(P.mul(uk, P.mul(ux, ux)), vz < 0 ? P.neg(P.add(UV, UV)) : P.add(UV, UV)), V2), 'Auch die Zahl vor der Variablen quadrieren: (' + H(u, vars) + ')² = ' + pH(U2) + '.']);
    } else {
      fallen.push([P.add(U2, V2), '3. binomische Formel: (a + b)(a ' + M + ' b) = a² <b>' + M + '</b> b².']);
      fallen.push([P.add(P.add(U2, P.neg(P.add(UV, UV))), V2), 'Das ist die 2. binomische Formel. Hier: (a + b)(a ' + M + ' b) = a² ' + M + ' b².']);
      fallen.push([P.add(P.add(U2, P.neg(P.add(UV, UV))), P.neg(V2)), '(a + b)(a ' + M + ' b) = a² ' + M + ' b² – die mittleren Glieder heben sich auf.']);
    }
    var formel = art === 1 ? '(a + b)² = a² + 2ab + b²' : art === 2 ? '(a ' + M + ' b)² = a² ' + M + ' 2ab + b²' : '(a + b)(a ' + M + ' b) = a² ' + M + ' b²';
    var a = H(u, vars), b = H(vv, vars), zw = art === 3 ? sq(u, vars) + ' ' + M + ' ' + sq(vv, vars)
      : sq(u, vars) + ' ' + (art === 1 ? '+' : M) + ' 2 · ' + a + ' · ' + b + ' + ' + sq(vv, vars);
    return {
      frage: 'Mit einer binomischen Formel ausmultiplizieren:', term: H(s, vars),
      felder: [{ id: 'a', art: 'term', vor: '=', vars: vars }],
      tipp: formel,
      pruefe: function (w) { return pruefAusmult(w.a, vars, soll, fallen, 'Formel: ' + formel + '.'); },
      loesung: pH(soll), weg: [formel, H(s, vars) + ' = ' + zw, '= ' + pH(soll)],
      muster: { a: lin(Object.keys(soll).map(function (k) { return [soll[k].n, k.replace(/([a-z])1/g, '$1').replace(/([a-z])(\d)/g, '$1^$2')]; })) },
      sig: 't3|' + s, daten: p
    };
  }
  function binomGen(r) {
    var art = r.pick([1, 1, 2, 2, 3]), zwei = r.chance(0.25), vars = zwei ? ['a', 'b'] : ['x'], a = r.pick([1, 1, 1, 2, 3]), u = (a === 1 ? '' : a) + (zwei ? 'a' : 'x'), v;
    if (zwei) { var b = r.int(1, 4); v = (b === 1 ? '' : b) + 'b'; } else v = String(r.int(1, a === 1 ? 10 : 6));
    return { art: art, vars: vars, u: u, v: v };
  }
  GW.typ({ id: 't3', op: 'anwenden', afb: 'I', k: ['K5'], fehler: ['Mittleres Glied 2ab fehlt', 'Zahl vor der Variablen nicht quadriert', 'Bei der 3. binomischen Formel + b² statt − b²'], nr: 12, titel: 'Binomische Formeln anwenden', jg: 7, lb: '1.2', thema: 'Terme', make: t3, gen: function (r) { return t3(binomGen(r)); } });

  /* t4 – Binomische Formeln: rückwärts (faktorisieren) */
  function t4(p) {
    var vars = p.vars, u = p.u, vv = p.v, art = p.art, ziel = art === 3 ? '(' + u + '+' + vv + ')(' + u + '-' + vv + ')' : '(' + u + (art === 1 ? '+' : '-') + vv + ')^2';
    var soll = poly(ziel, vars), aufg = pH(soll);
    var anders = art === 1 ? poly('(' + u + '-' + vv + ')^2', vars) : art === 2 ? poly('(' + u + '+' + vv + ')^2', vars) : null;
    return {
      frage: 'Mit einer binomischen Formel als Produkt schreiben:', term: aufg,
      felder: [{ id: 'a', art: 'term', vor: '=', vars: vars }],
      tipp: art === 3 ? 'Differenz zweier Quadrate: a² ' + M + ' b² = (a + b)(a ' + M + ' b).' : 'Erstes und letztes Glied sind Quadrate: a² und b². Das mittlere Glied zeigt das Vorzeichen.',
      pruefe: function (w) {
        var r = lese(w.a, vars); if (r.ungueltig) return r;
        if (P.eq(r.p, soll)) {
          var fk = GW.faktoren(r.ast), summen = fk.f.filter(function (x) { return !x.div && x.e.k === 'add'; });
          var linear = summen.every(function (x) { var S = GW.toPoly(x.e); return P.vars(S).every(function (v) { return P.grad(S, v) <= 1; }); });
          if (summen.length >= 2 && linear) return { ok: true };
          return { ok: false, tipp: 'Gleichwertig – aber noch als Produkt schreiben, z. B. ' + (art === 3 ? '( … + … )( … ' + M + ' … )' : '( … ' + (art === 1 ? '+' : M) + ' … )²') + '.' };
        }
        var rs = r.p, tmp;
        if (anders && P.eq(rs, anders)) return { ok: false, tipp: 'Vorzeichen: Das mittlere Glied ist ' + (art === 1 ? 'positiv' : 'negativ') + ', also ( … ' + (art === 1 ? '+' : M) + ' … )².' };
        if (art === 3) {
          tmp = [poly('(' + u + '-' + vv + ')^2', vars), poly('(' + u + '+' + vv + ')^2', vars)];
          if (P.eq(rs, tmp[0]) || P.eq(rs, tmp[1])) return { ok: false, tipp: 'Hier gibt es kein mittleres Glied – das ist die 3. binomische Formel: a² ' + M + ' b² = (a + b)(a ' + M + ' b).' };
        }
        return { ok: false, tipp: 'Wurzel aus dem ersten und letzten Glied ziehen; Probe durch Ausmultiplizieren.' };
      },
      loesung: H(ziel, vars),
      weg: [aufg + ' = ' + (art === 3 ? sq(u, vars) + ' ' + M + ' ' + sq(vv, vars) : sq(u, vars) + ' ' + (art === 1 ? '+' : M) + ' 2 · ' + H(u, vars) + ' · ' + H(vv, vars) + ' + ' + sq(vv, vars)),
        '= ' + H(ziel, vars)],
      muster: { a: ziel }, sig: 't4|' + ziel, daten: p
    };
  }
  /* ===== Ausbau 2: AFB II ===== */
  var ARTEN_T = [
    { w: 'jeder', h: 'Faktor nicht mit jedem Summanden multipliziert' },
    { w: 'vorzeichen', h: 'Vorzeichenfehler' },
    { w: 'mittel', h: 'Mittleres Glied 2ab vergessen' },
    { w: 'quadrat', h: 'Zahl vor der Variablen nicht quadriert' },
    { w: 'zusammen', h: 'Ungleichartige Glieder zusammengefasst' }
  ];
  function zk(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function sum(ts) { var s = ''; ts.forEach(function (t, i) { s += (i && !/^-/.test(t) ? '+' : '') + t; }); return s; }
  /* tf – Fehler finden beim Umformen von Termen. Schritte als Parser-Text (für die Prüfung), Anzeige daraus. */
  function tf(p) {
    var aufg, ok = [], bad = [], k;
    if (p.v === 'dist') { // k(ax + b) + cx
      aufg = zk(p.k) + '(' + lin([[p.a, 'x'], [p.b, '']]) + ')' + (p.c < 0 ? '' : '+') + lin([[p.c, 'x']]);
      var xa = (p.a === 1 ? '' : p.a) + 'x', cx = lin([[p.c, 'x']]), kax = lin([[p.k * p.a, 'x']]);
      ok = [sum([zk(p.k) + '*' + xa, zk(p.k) + '*' + zk(p.b), cx]), sum([kax, String(p.k * p.b), cx]), lin([[p.k * p.a + p.c, 'x'], [p.k * p.b, '']])];
      if (p.err === 'jeder') { bad = [sum([zk(p.k) + '*' + xa, String(p.b), cx]), sum([kax, String(p.b), cx]), lin([[p.k * p.a + p.c, 'x'], [p.b, '']])]; k = 1; }
      else if (p.err === 'vorzeichen') { bad = [ok[0], sum([kax, String(-p.k * p.b), cx]), lin([[p.k * p.a + p.c, 'x'], [-p.k * p.b, '']])]; k = 2; }
      else { bad = [ok[0], ok[1], lin([[p.k * p.a + p.c + p.k * p.b, 'x']])]; k = 3; }
    } else { // (ax ± b)² + c
      var s = p.minus ? -1 : 1, A = p.a, B = p.b;
      aufg = '(' + lin([[A, 'x'], [s * B, '']]) + ')^2' + (p.c < 0 ? '' : '+') + p.c;
      var ax = (A === 1 ? '' : A) + 'x';
      ok = [sum(['(' + ax + ')^2', (s < 0 ? '-' : '') + '2*' + ax + '*' + B, B + '^2', String(p.c)]), sum([lin([[A * A, 'x^2']]), s * 2 * A * B + 'x', String(B * B), String(p.c)]), lin([[A * A, 'x^2'], [s * 2 * A * B, 'x'], [B * B + p.c, '']])];
      if (p.err === 'mittel') { bad = [sum(['(' + ax + ')^2', B + '^2', String(p.c)]), sum([lin([[A * A, 'x^2']]), String(B * B), String(p.c)]), lin([[A * A, 'x^2'], [B * B + p.c, '']])]; k = 1; }
      else if (p.err === 'vorzeichen') { bad = [sum(['(' + ax + ')^2', (s < 0 ? '-' : '') + '2*' + ax + '*' + B, '-' + B + '^2', String(p.c)]), sum([lin([[A * A, 'x^2']]), s * 2 * A * B + 'x', String(-B * B), String(p.c)]), lin([[A * A, 'x^2'], [s * 2 * A * B, 'x'], [-B * B + p.c, '']])]; k = 1; }
      else if (p.err === 'quadrat') { bad = [ok[0], sum([lin([[A, 'x^2']]), s * 2 * A * B + 'x', String(B * B), String(p.c)]), lin([[A, 'x^2'], [s * 2 * A * B, 'x'], [B * B + p.c, '']])]; k = 2; }
      else { bad = [ok[0], ok[1], lin([[A * A, 'x^2'], [s * 2 * A * B + B * B + p.c, 'x']])]; k = 3; }
    }
    var zeile = function (t, i) { return (i ? '= ' : H(aufg, ['x']) + ' = ') + H(t, ['x']); };
    return GW.fehlerAufgabe({ term: H(aufg, ['x']), schritte: bad.map(zeile), k: k, art: p.err, arten: ARTEN_T, richtig: ok.map(zeile),
      sig: 'tf|' + JSON.stringify(p), daten: { p: p, aufg: aufg, ok: ok, bad: bad, k: k } });
  }
  GW.typ({ id: 'tf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Fehler im ersten falschen Schritt nicht von Folgefehlern unterschieden', 'Vorzeichenfehler und „nicht jeden Summanden multipliziert“ verwechselt'],
    nr: 27, titel: 'Fehler finden: Terme umformen', jg: 7, lb: '1.2', thema: 'Terme', make: tf,
    gen: function (r) {
      for (;;) {
        if (r.chance(0.5)) {
          var p = { v: 'dist', k: r.intNZ(-6, 6), a: r.int(1, 5), b: r.intNZ(-8, 8), c: r.intNZ(-7, 7) };
          if (Math.abs(p.k) === 1 || p.k * p.a + p.c === 0) continue;
          var mg = ['jeder', 'zusammen']; if (p.k < 0 || p.b < 0) mg.push('vorzeichen', 'vorzeichen');
          p.err = r.pick(mg);
          if (p.err === 'zusammen' && p.k * p.a + p.c + p.k * p.b === 0) continue;
          return tf(p);
        }
        var q = { v: 'binom', a: r.pick([1, 2, 3]), b: r.int(1, 6), minus: r.chance(0.5), c: r.intNZ(-9, 9) };
        if (q.b * q.b + q.c === 0 || (q.minus ? -2 : 2) * q.a * q.b + q.b * q.b + q.c === 0) continue;
        var mg2 = ['mittel', 'vorzeichen', 'zusammen']; if (q.a > 1) mg2.push('quadrat', 'quadrat');
        q.err = r.pick(mg2);
        return tf(q);
      }
    } });

  /* tz – Zuordnen: Text ↔ Term (M7 LB 1.1) */
  var FACH = { 2: 'Doppelte', 3: 'Dreifache', 4: 'Vierfache', 5: 'Fünffache' };
  function tz(p) {
    var a = p.a, b = p.b, plus = p.op === '+', links, terme, X = 'einer Zahl <i>x</i>';
    if (p.f === 'qu') {   // Quadrat (seit 13.12.2026, L-15)
      links = ['das Quadrat ' + X + ', vermehrt um ' + b, 'das Quadrat der um ' + b + ' vermehrten Zahl <i>x</i>', 'das ' + FACH[a] + ' des Quadrats ' + X];
      terme = ['x^2+' + b, '(x+' + b + ')^2', a + 'x^2', '(' + a + 'x)^2'];
    } else if (p.f === 'ha') {   // die Hälfte
      links = ['die Hälfte ' + X + ', vermehrt um ' + b, 'die Hälfte der um ' + b + ' vermehrten Zahl <i>x</i>', b + ', vermindert um die Hälfte ' + X];
      terme = ['x/2+' + b, '(x+' + b + ')/2', b + '-x/2', 'x/2-' + b];
    } else if (p.f === 'di') {   // Differenz
      links = ['die Differenz aus ' + X + ' und ' + b, 'die Differenz aus ' + b + ' und ' + X, 'das ' + FACH[a] + ' der Differenz aus ' + X + ' und ' + b];
      terme = ['x-' + b, b + '-x', a + '(x-' + b + ')', a + 'x-' + b];
    } else if (plus) {
      links = ['das ' + FACH[a] + ' einer Zahl <i>x</i>, vermehrt um ' + b, 'das ' + FACH[a] + ' der um ' + b + ' vermehrten Zahl <i>x</i>', 'das ' + FACH[b] + ' einer Zahl <i>x</i>, vermehrt um ' + a];
      terme = [a + 'x+' + b, a + '(x+' + b + ')', b + 'x+' + a, '(' + a + '+' + b + ')x'];
    } else {
      links = ['das ' + FACH[a] + ' einer Zahl <i>x</i>, vermindert um ' + b, 'das ' + FACH[a] + ' der um ' + b + ' verminderten Zahl <i>x</i>', b + ', vermindert um das ' + FACH[a] + ' einer Zahl <i>x</i>'];
      terme = [a + 'x-' + b, a + '(x-' + b + ')', b + '-' + a + 'x', a + '-' + b + 'x'];
    }
    var rechts = terme.map(function (t, i) { return { h: '<span>' + H(t, ['x']) + '</span>', zu: i < 3 ? i : -1 }; });   // in einer span: .zk ist flex, sonst stehen Hochzahlen einzeln
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jeder Beschreibung den passenden Term zuordnen (ein Term bleibt übrig):', links: links, rechts: rechts,
      tipp: 'Auf die Reihenfolge achten: Was wird zuerst gerechnet? „der um … verminderten/vermehrten Zahl“ heißt: erst die Klammer.',
      weg: links.map(function (l, i) { return '(' + (i + 1) + ') ' + l + ' → ' + H(terme[i], ['x']); }),
      sig: 'tz|' + JSON.stringify([p.f || '', a, b, p.op]), daten: { p: p, terme: terme } });
  }
  GW.typ({ id: 'tz', op: 'zuordnen', afb: 'II', k: ['K3', 'K6'], fehler: ['„das Doppelte der um 3 verminderten Zahl“ ohne Klammer geschrieben', 'Reihenfolge bei „b vermindert um …“ vertauscht'],
    nr: 28, titel: 'Zuordnen: Text und Term', jg: 7, lb: '1.1', thema: 'Terme', make: tz,
    gen: function (r) {
      var f = r.pick(['', '', 'qu', 'ha', 'di']), op = r.chance(0.5) ? '+' : '-', a, b;   // '' = ursprüngliche Formulierungen (Vielfaches, vermehrt/vermindert)
      do { a = r.int(2, 5); b = r.int(2, !f && op === '+' ? 5 : 9); } while (a === b);
      return tz({ f: f || undefined, a: a, b: b, op: op, mix: r.int(0, 1e9) });
    } });

  GW.typ({ id: 't4',op: 'faktorisieren', afb: 'II', k: ['K5'], fehler: ['Falsche binomische Formel erkannt (Vorzeichen des mittleren Glieds)', 'Differenz zweier Quadrate als Quadrat geschrieben'], nr: 13, titel: 'Binomische Formeln rückwärts', jg: 7, lb: '1.2', thema: 'Terme', make: t4, gen: function (r) { return t4(binomGen(r)); } });
})(typeof window !== 'undefined' ? window : globalThis);
