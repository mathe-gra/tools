/* Grundwissen-Trainer – Jgst. 10 LB 1: Exponentielles Wachstum und Logarithmus (Paket 12, 12/2026)
   x1 Wachstumsfaktor und Prozent, x2 linear oder exponentiell, x3 Term aufstellen, x4 Logarithmus im Kopf,
   x5 Exponentialgleichung, x6 Halbwertszeit und Verdopplung, xz Zuordnen Graph ↔ Term, xf Fehler finden,
   xe Entscheiden + Begründen, xu Umkehraufgabe. Ohne Taschenrechner: alle Ergebnisse exakt.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, M = '−';
  var X = '<i>x</i>', FX = '<i>f</i>(<i>x</i>)';

  function z(n) { return GW.q(GW.istQ(n) ? n : Q(n)); }
  function dez(q) { return GW.zahl(GW.istQ(q) ? q : Q(q)); }                  // 1,05 – Dezimalzahl mit Komma
  function endlich(q) { return 100 % q.d === 0; }                                            // als Dezimalzahl mit höchstens 2 Stellen darstellbar
  function txt(q) { q = GW.istQ(q) ? q : Q(q); return endlich(q) ? GW.zahl(q).replace(M, '-').replace(/\s/g, '') : GW.qText(q).replace(M, '-'); }   // Musterlösung als Text
  function hoch(b, e) { return b + '<sup>' + e + '</sup>'; }
  function basis(a) { return a.isInt() ? z(a) : endlich(a) ? dez(a) : '(' + z(a) + ')'; }
  function ba(b, a) { return (b.eq(Q(1)) ? '' : b.eq(Q(-1)) ? M : z(b) + ' · ') + hoch(basis(a), X); }    // b · aˣ
  function lg(b, arg) { return 'log<sub>' + b + '</sub> ' + arg; }
  function pPunkt(x, y) { return '(' + z(x) + ' | ' + z(y) + ')'; }
  /* mehrere Zahlfelder (wie quadfkt.js) */
  function zahlFelder(w, spec) {
    var falsch = [], tipp = '';
    for (var i = 0; i < spec.length; i++) {
      var r = GW.pruefZahl(w[spec[i].id], spec[i].soll);
      if (r.ungueltig) return { ungueltig: true, leer: r.leer, tipp: r.tipp };
      if (!r.ok) { falsch.push(spec[i].id); if (!tipp) tipp = spec[i].tipp(r.z.q) || ''; }
    }
    return falsch.length ? { ok: false, falsch: falsch, tipp: tipp } : { ok: true };
  }
  var SIM = [['Zufalls-Simulator', '../m10/m10.2.4_Zufalls-Simulator.html']];

  /* ===== x1 – Wachstumsfaktor und Prozentsatz (M10 LB 1) =====
     p = { v: 'faktor' (Text → a) | 'prozent' (Term → Zu-/Abnahme und p %), p (Prozent), zu (bool), b (Anfangswert) } */
  function x1(p) {
    var a = Q(100 + (p.zu ? p.p : -p.p), 100), was = p.zu ? 'wächst' : 'nimmt', tipp;
    if (p.v === 'faktor') {
      var satz = p.zu ? 'Ein Bestand wächst jedes Jahr um <b>' + p.p + ' %</b>.' : 'Ein Bestand nimmt jedes Jahr um <b>' + p.p + ' %</b> ab.';
      tipp = p.zu ? 'Nach einem Jahr sind es 100 % + ' + p.p + ' % = ' + (100 + p.p) + ' % des Vorjahres.' : 'Nach einem Jahr bleiben 100 % − ' + p.p + ' % = ' + (100 - p.p) + ' % des Vorjahres übrig.';
      return {
        frage: satz + ' Den Wachstumsfaktor <i>a</i> als Dezimalzahl angeben:', term: '', felder: [{ id: 'a', art: 'zahl', vor: '<i>a</i> =' }], tipp: tipp,
        pruefe: function (w) {
          var r = GW.pruefZahl(w.a, a); if (r.ok || r.ungueltig) return r; var u = r.z.q;
          if (u.eq(Q(p.p, 100))) return { ok: false, tipp: 'Das ist nur die ' + (p.zu ? 'Zunahme' : 'Abnahme') + '. Der Faktor gibt an, wie viel vom Vorjahr insgesamt da ist. ' + tipp };
          if (u.eq(Q(100 + (p.zu ? -p.p : p.p), 100))) return { ok: false, tipp: p.zu ? 'Der Bestand wächst – der Faktor muss größer als 1 sein.' : 'Der Bestand nimmt ab – der Faktor muss kleiner als 1 sein.' };
          if (u.eq(Q(p.zu ? 100 + p.p : 100 - p.p)) || u.eq(Q(p.zu ? p.p : -p.p))) return { ok: false, tipp: 'Prozent in eine Dezimalzahl umrechnen: durch 100 teilen. ' + tipp };
          return { ok: false, tipp: tipp };
        },
        loesung: '<i>a</i> = ' + dez(a), weg: [(p.zu ? '100 % + ' + p.p + ' %' : '100 % − ' + p.p + ' %') + ' = ' + (p.zu ? 100 + p.p : 100 - p.p) + ' % = ' + dez(a), 'Jedes Jahr wird mit ' + dez(a) + ' multipliziert.'],
        muster: { a: txt(a) }, sig: 'x1|' + JSON.stringify(p), daten: p
      };
    }
    var felder = [GW.wahl('r', 'Der Bestand', [{ w: 'zu', h: 'nimmt zu' }, { w: 'ab', h: 'nimmt ab' }], { klein: true, beamer: false }), { id: 'p', art: 'zahl', vor: 'je Schritt um', nach: '%' }];
    tipp = 'Am Faktor ablesen: Faktor > 1 heißt Zunahme, Faktor < 1 Abnahme. ' + dez(a) + ' = ' + (p.zu ? 100 + p.p : 100 - p.p) + ' %.';
    return {
      frage: 'Der Bestand wird beschrieben durch ' + FX + ' = ' + ba(Q(p.b), a) + ' (' + X + ' in Jahren). Um wie viel Prozent ändert er sich jedes Jahr?', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefWahl(w, [felder[0]], { r: p.zu ? 'zu' : 'ab' }); if (r.ungueltig) return r;
        var rp = GW.pruefZahl(w.p, Q(p.p)); if (rp.ungueltig) return rp;
        if (r.ok && rp.ok) return { ok: true };
        var u = rp.z.q, f = [];
        if (!r.ok) f.push('r'); if (!rp.ok) f.push('p');
        if (!r.ok) return { ok: false, falsch: f, tipp: 'Der Faktor ' + dez(a) + ' ist ' + (p.zu ? 'größer' : 'kleiner') + ' als 1 – der Bestand nimmt ' + (p.zu ? 'zu' : 'ab') + '.' };
        if (u.eq(Q(p.zu ? 100 + p.p : 100 - p.p))) return { ok: false, falsch: f, tipp: (p.zu ? 100 + p.p : 100 - p.p) + ' % ist der ganze neue Bestand. Gefragt ist die Änderung gegenüber 100 %.' };
        if (u.eq(Q(p.zu ? 100 + p.p : 100 - p.p, 100)) || u.eq(Q(p.p, 100))) return { ok: false, falsch: f, tipp: 'In Prozent angeben: Dezimalzahl mal 100.' };
        return { ok: false, falsch: f, tipp: tipp };
      },
      loesung: 'nimmt ' + (p.zu ? 'zu' : 'ab') + ', um ' + p.p + ' % je Jahr',
      weg: [dez(a) + ' = ' + (p.zu ? 100 + p.p : 100 - p.p) + ' %', (p.zu ? (100 + p.p) + ' % − 100 % = ' + p.p + ' %: Zunahme' : '100 % − ' + (100 - p.p) + ' % = ' + p.p + ' %: Abnahme')],
      muster: { r: p.zu ? 'zu' : 'ab', p: String(p.p) }, sig: 'x1|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x1', op: 'angeben', afb: 'I', k: ['K5', 'K3'], fehler: ['Nur die Änderung als Faktor (0,05 statt 1,05)', 'Bei Abnahme den Faktor größer als 1 gewählt', 'Faktor 0,85 als Abnahme um 85 % gedeutet'],
    nr: 128, titel: 'Wachstumsfaktor und Prozent', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: x1,
    gen: function (r) {
      var zu = r.chance(0.5), pp = zu ? r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50]) : r.pick([2, 3, 4, 5, 8, 10, 15, 20, 25, 30, 40, 75]);
      return x1({ v: r.chance(0.5) ? 'faktor' : 'prozent', p: pp, zu: zu, b: r.pick([200, 500, 800, 1200, 3000]) });
    } });

  /* ===== x2 – Linear oder exponentiell? Wertetabelle fortsetzen (M10 LB 1) =====
     p = { art: 'lin' | 'exp', t, m (lin) | b, a: [n, d] (exp) } – Werte für x = 0 … 4, gesucht y(5) */
  function x2Werte(p) {
    var out = [];
    for (var k = 0; k <= 5; k++) out.push(p.art === 'lin' ? Q(p.t + p.m * k) : Q(p.b).mul(Q(p.a[0], p.a[1]).pow(k)));
    return out;
  }
  function x2(p) {
    var v = x2Werte(p), lin = p.art === 'lin', y5 = v[5];
    var tab = '<table class="wt"><tr><th>' + X + '</th>' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<td>' + k + '</td>'; }).join('') + '</tr><tr><th><i>y</i></th>' +
      v.slice(0, 5).map(function (q) { return '<td>' + z(q) + '</td>'; }).join('') + '<td>?</td></tr></table>';
    var felder = [GW.wahl('art', 'Die Zuordnung ist', [{ w: 'lin', h: 'linear (gleiche Differenz)' }, { w: 'exp', h: 'exponentiell (gleicher Quotient)' }], { beamer: false }), { id: 'y', art: 'zahl', vor: 'Wert für ' + X + ' = 5: <i>y</i> =' }];
    var d = v[1].sub(v[0]), qf = lin ? null : v[1].div(v[0]);
    var linWeiter = v[4].add(v[4].sub(v[3]));
    var tipp = 'Von Spalte zu Spalte vergleichen: Kommt immer dieselbe Zahl dazu (Differenz) oder wird immer mit derselben Zahl multipliziert (Quotient)?';
    return {
      frage: 'Ist die Zuordnung linear oder exponentiell? Die Tabelle fortsetzen:', term: '', bild: '<div class="wtw">' + tab + '</div>', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefWahl(w, [felder[0]], { art: p.art }); if (r.ungueltig) return r;
        var ry = GW.pruefZahl(w.y, y5); if (ry.ungueltig) return ry;
        if (r.ok && ry.ok) return { ok: true };
        var f = []; if (!r.ok) f.push('art'); if (!ry.ok) f.push('y');
        if (!r.ok) return { ok: false, falsch: f, tipp: lin ? 'Die Differenz ist immer ' + z(d) + ' – das ist lineares Wachstum.' : 'Die Differenzen sind verschieden, aber der Quotient ist immer ' + z(qf) + ' – das ist exponentiell.' };
        var u = ry.z.q;
        if (!lin && u.eq(linWeiter)) return { ok: false, falsch: f, tipp: 'Nicht die Differenz addieren: Bei exponentiellem Wachstum wird mit ' + z(qf) + ' multipliziert.' };
        return { ok: false, falsch: f, tipp: lin ? 'Zum letzten Wert ' + z(v[4]) + ' noch einmal ' + z(d) + ' addieren.' : 'Den letzten Wert ' + z(v[4]) + ' noch einmal mit ' + z(qf) + ' multiplizieren.' };
      },
      loesung: (lin ? 'linear' : 'exponentiell') + ', <i>y</i> = ' + z(y5),
      weg: lin ? ['Differenzen: ' + z(v[1]) + ' − ' + GW.zk(v[0]) + ' = ' + z(d) + ', immer ' + z(d), '<i>y</i>(5) = ' + z(v[4]) + ' + ' + GW.zk(d) + ' = ' + z(y5)]
        : ['Quotienten: ' + z(v[1]) + ' : ' + z(v[0]) + ' = ' + z(qf) + ', immer ' + z(qf), '<i>y</i>(5) = ' + z(v[4]) + ' · ' + z(qf) + ' = ' + z(y5)],
      muster: { art: p.art, y: GW.qText(y5).replace(M, '-') }, sig: 'x2|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x2', op: 'entscheiden und fortsetzen', afb: 'I', k: ['K4', 'K1'], fehler: ['Bei exponentiellem Wachstum die Differenz fortgesetzt', 'Nur die ersten zwei Spalten verglichen', 'Abnahme nicht als exponentiell erkannt'],
    nr: 129, titel: 'Linear oder exponentiell?', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: x2,
    gen: function (r) {
      if (r.chance(0.45)) return x2({ art: 'lin', t: r.int(-10, 40), m: r.intNZ(-12, 15) });
      for (;;) {
        var a = r.pick([[2, 1], [3, 1], [1, 2], [3, 2], [2, 3], [1, 3]]), b = r.pick([1, 2, 3]) * Math.pow(a[1], 5);
        if (a[1] === 1) b = r.pick([1, 2, 3, 4, 5, 10]);
        var w = x2Werte({ art: 'exp', b: b, a: a });
        if (w.some(function (q) { return !q.isInt() || Math.abs(q.n) > 5000; })) continue;
        if (w[1].sub(w[0]).eq(w[2].sub(w[1]))) continue;
        return x2({ art: 'exp', b: b, a: a });
      }
    } });

  /* ===== x3 – Exponentialfunktion aufstellen: f(x) = b · aˣ (M10 LB 1) =====
     p = { v: 'text' | 'prozent' | 'punkte', b, a: [n, d] (bzw. p %, zu), kontext } */
  var KONTEXT = {
    bakt: ['Eine Bakterienkultur besteht am Anfang aus ', ' Bakterien', 'Stunde', 'verdoppelt', 'verdreifacht'],
    alge: ['Eine Algenfläche auf einem Teich ist am Anfang ', ' m² groß', 'Woche', 'verdoppelt', 'verdreifacht'],
    zins: ['Ein Guthaben beträgt am Anfang ', ' €', 'Jahr'],
    wert: ['Ein Gerät kostet neu ', ' €', 'Jahr'],
    med: ['Im Blut sind am Anfang ', ' mg eines Medikaments', 'Stunde', '', '', 'halbiert']
  };
  function x3(p) {
    var a = Q(p.a[0], p.a[1]), b = Q(p.b), K = KONTEXT[p.k], frage, tipp;
    if (p.v === 'text') {
      var verb = a.eq(Q(2)) ? K[3] : a.eq(Q(3)) ? K[4] : K[5];
      frage = K[0] + '<b>' + p.b + '</b>' + K[1] + '. Die Menge ' + verb + ' sich jede ' + K[2] + '. ' + X + ' = Anzahl der ' + K[2] + 'n.';
      tipp = 'Der Anfangswert ist <i>b</i>, der Faktor je ' + K[2] + ' ist <i>a</i>.';
    } else if (p.v === 'prozent') {
      frage = K[0] + '<b>' + GW.zahl(p.b) + '</b>' + K[1] + '. ' + (p.zu ? 'Es wächst jedes ' + K[2] + ' um <b>' + p.p + ' %</b>.' : 'Sein Wert nimmt jedes ' + K[2] + ' um <b>' + p.p + ' %</b> ab.') + ' ' + X + ' = Anzahl der ' + K[2] + 'e.';
      tipp = 'Wachstumsfaktor aus dem Prozentsatz: ' + (p.zu ? '100 % + ' + p.p + ' %' : '100 % − ' + p.p + ' %') + '.';
    } else {
      frage = 'Der Graph einer Funktion ' + FX + ' = <i>b</i> · <i>a</i><sup><i>x</i></sup> geht durch die Punkte <b>' + pPunkt(0, b) + '</b> und <b>' + pPunkt(2, b.mul(a.pow(2))) + '</b> (<i>a</i> > 0).';
      tipp = 'Aus (0 | ' + z(b) + ') folgt <i>b</i> = ' + z(b) + '. Dann <i>b</i> · <i>a</i><sup>2</sup> = ' + z(b.mul(a.pow(2))) + ' nach <i>a</i> auflösen.';
    }
    var felder = [{ id: 'b', art: 'zahl', vor: FX + ' =' }, { id: 'a', art: 'zahl', vor: '·', nach: '<sup><i>x</i></sup>' }];
    return {
      frage: frage + ' Den Funktionsterm angeben:', term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        return zahlFelder(w, [
          { id: 'b', soll: b, tipp: function (u) { return u.eq(a) ? 'Anfangswert und Faktor vertauscht.' : 'Für ' + X + ' = 0 ist ' + hoch('<i>a</i>', 0) + ' = 1 – also ist <i>b</i> der Anfangswert.'; } },
          { id: 'a', soll: a, tipp: function (u) {
            if (u.eq(b)) return 'Anfangswert und Faktor vertauscht.';
            if (p.v === 'prozent' && (u.eq(Q(p.p, 100)) || u.eq(Q(p.p)))) return 'Der Faktor ist nicht der Prozentsatz, sondern ' + (p.zu ? '1 + ' : '1 − ') + dez(Q(p.p, 100)) + '.';
            if (p.v === 'prozent' && u.eq(Q(100 + (p.zu ? -p.p : p.p), 100))) return p.zu ? 'Wachstum: Der Faktor ist größer als 1.' : 'Abnahme: Der Faktor ist kleiner als 1.';
            if (p.v === 'punkte' && u.eq(a.pow(2))) return 'Das ist <i>a</i><sup>2</sup>: noch die Wurzel ziehen.';
            return tipp;
          } }]);
      },
      loesung: FX + ' = ' + ba(b, a),
      weg: p.v === 'punkte' ? ['(0 | ' + z(b) + '): ' + z(b) + ' = <i>b</i> · <i>a</i><sup>0</sup> = <i>b</i>', z(b) + ' · <i>a</i><sup>2</sup> = ' + z(b.mul(a.pow(2))) + ' ⇒ <i>a</i><sup>2</sup> = ' + z(a.pow(2)) + ' ⇒ <i>a</i> = ' + z(a) + ' (weil <i>a</i> > 0)']
        : ['Anfangswert <i>b</i> = ' + z(b), 'Faktor je ' + K[2] + ': <i>a</i> = ' + dez(a), FX + ' = ' + ba(b, a)],
      muster: { b: txt(b), a: txt(a) }, sig: 'x3|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x3', op: 'aufstellen', afb: 'II', k: ['K3', 'K5'], fehler: ['Anfangswert und Faktor vertauscht', 'Prozentsatz statt Wachstumsfaktor (0,15 statt 0,85)', 'Aus zwei Punkten a² statt a genommen'],
    nr: 130, titel: 'Exponentialfunktion aufstellen', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: x3,
    gen: function (r) {
      var v = r.pick(['text', 'prozent', 'prozent', 'punkte']);
      if (v === 'text') { var k = r.pick(['bakt', 'alge', 'med']); return x3({ v: v, k: k, b: k === 'med' ? r.pick([40, 80, 120, 200]) : r.pick([50, 100, 200, 300, 500]), a: k === 'med' ? [1, 2] : r.pick([[2, 1], [3, 1]]) }); }
      if (v === 'prozent') { var zu = r.chance(0.5), pp = r.pick(zu ? [2, 3, 4, 5, 8, 10] : [5, 10, 12, 15, 20, 25]); return x3({ v: v, k: zu ? 'zins' : 'wert', zu: zu, p: pp, b: zu ? r.pick([1000, 2000, 5000]) : r.pick([800, 1200, 24000, 30000]), a: [100 + (zu ? pp : -pp), 100] }); }
      var a = r.pick([[2, 1], [3, 1], [5, 1], [1, 2], [1, 3], [3, 2], [2, 3]]), bb = r.pick([1, 2, 3, 4, 5]) * a[1] * a[1];
      return x3({ v: v, b: r.chance(0.2) ? -bb : bb, a: a });
    } });

  /* ===== x4 – Logarithmus im Kopf (M10 LB 1) =====
     p = { b (Basis), e: [n, d] (Wert = Exponent), f: 'zahl' | 'bruch' | 'wurzel' } – Argument = b^(n/d) */
  function x4Arg(p) {
    var e = Q(p.e[0], p.e[1]);
    if (e.d === 1) { var v = Q(p.b).pow(Math.abs(e.n)); return e.n >= 0 ? v : v.inv(); }
    return null;
  }
  function x4ArgH(p) {
    var e = Q(p.e[0], p.e[1]), arg = x4Arg(p);
    if (arg) return p.f === 'dez' ? dez(arg) : z(arg);
    var w = Math.round(Math.pow(p.b, 1 / e.d)), k = e.n;                                      // b^(n/d) = (ᵈ√b)^n mit ganzzahliger Wurzel
    if (e.d === 2 && Math.round(Math.sqrt(p.b)) ** 2 !== p.b) return k === 1 ? GW.wurzel(String(p.b)) : k === -1 ? GW.frac('1', GW.wurzel(String(p.b))) : null;
    var v = Q(w).pow(Math.abs(k)); return k > 0 ? z(v) : z(v.inv());
  }
  function x4(p) {
    var e = Q(p.e[0], p.e[1]), argH = x4ArgH(p), name = p.b === 10 ? 'lg ' + argH : lg(p.b, argH);
    var fallen = [];
    var arg = x4Arg(p);
    if (arg && arg.isInt() && arg.n % p.b === 0) fallen.push([Q(arg.n, p.b), 'Nicht teilen: Gesucht ist der Exponent, mit dem man ' + p.b + ' potenzieren muss.']);
    if (e.n < 0) fallen.push([e.neg(), 'Das Argument ist kleiner als 1 – der Exponent ist negativ.']);
    if (e.d !== 1) fallen.push([Q(e.d, e.n), 'Kehrwert genommen: ' + (e.n === 1 ? 'Die Wurzel gehört in den Nenner: ' + GW.wurzel('<i>b</i>') + ' = <i>b</i><sup>1/2</sup>.' : 'Erst ' + p.b + ' als Potenz der kleinen Zahl schreiben.')]);
    var tipp = p.b === 10 ? 'lg <i>y</i> ist die Hochzahl, mit der man 10 potenzieren muss, um <i>y</i> zu erhalten.' : lg(p.b, '<i>y</i>') + ' ist die Hochzahl, mit der man ' + p.b + ' potenzieren muss, um <i>y</i> zu erhalten.';
    return {
      frage: 'Ohne Taschenrechner berechnen:', term: name, felder: [{ id: 'a', art: 'zahl', vor: '=' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, e); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: name + ' = ' + z(e), weg: [hoch(String(p.b), e.d === 1 ? String(e.n).replace('-', M) : (e.n < 0 ? M : '') + Math.abs(e.n) + '/' + e.d) + ' = ' + argH, 'also ' + name + ' = ' + z(e)],
      muster: { a: GW.qText(e).replace(M, '-') }, sig: 'x4|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x4', op: 'berechnen', afb: 'I', k: ['K5'], fehler: ['Argument durch die Basis geteilt (log₂ 32 = 16)', 'Negativen Wert bei Argument unter 1 übersehen', 'Wurzel als Exponent 2 statt ½ gedeutet'],
    nr: 131, titel: 'Logarithmus im Kopf', jg: 10, lb: '1', thema: 'Logarithmus', make: x4,
    gen: function (r) {
      for (;;) {
        var f = r.pick(['zahl', 'zahl', 'zahl', 'neg', 'dez', 'wurzel', 'bruch']), b, e;
        if (f === 'zahl') { b = r.pick([2, 3, 4, 5, 10]); e = [r.int(0, b === 2 ? 7 : b === 3 ? 5 : 4), 1]; }
        else if (f === 'neg') { b = r.pick([2, 3, 4, 5]); e = [-r.int(1, 3), 1]; }
        else if (f === 'dez') { b = 10; e = [-r.int(1, 3), 1]; }
        else if (f === 'wurzel') { b = r.pick([2, 3, 5, 7, 10]); e = [r.pick([1, -1]), 2]; }
        else { b = r.pick([4, 8, 9, 16, 25, 27]); var k = { 4: 2, 8: 3, 9: 2, 16: 4, 25: 2, 27: 3 }[b]; e = [r.pick([1, 1, -1, 2, 3]), k]; if (GW.ggt(e[0], k) !== 1 || (b === 16 && Math.abs(e[0]) > 1)) continue; }
        if (b === 10 && f === 'zahl' && e[0] > 4) continue;
        var p = { b: b, e: e, f: f };
        if (!x4ArgH(p)) continue;
        return x4(p);
      }
    } });

  /* ===== x5 – Exponentialgleichungen (M10 LB 1) =====
     p = { v: 'einfach' (b · a^(x + d) = c, Lösung ganz) | 'log' (aˣ = c, c keine Potenz von a → Lösung als Logarithmus, Auswahl), a, b, d, k (Lösung), c, mix } */
  function x5(p) {
    var a = p.a, b = Q(p.b || 1), expo = p.d ? '<i>x</i> ' + (p.d > 0 ? '+ ' + p.d : M + ' ' + (-p.d)) : X;
    if (p.v === 'log') {
      var term = hoch(String(a), X) + ' = ' + p.c, opt = [{ w: 'L', h: 'x = ' + lg(a, p.c) }, { w: 'Q', h: 'x = ' + GW.frac(p.c, a) }, { w: 'U', h: 'x = ' + lg(p.c, a) }, { w: 'D', h: 'x = ' + (p.c - a) }];
      var r = GW.rng(p.mix), ord = r.shuffle(opt);
      var felder = [GW.wahl('a', 'Die Lösung ist', ord.map(function (o, i) { return { w: o.w, h: o.h.replace(/^x/, '<i>x</i>') }; }))];
      var tipp = '<i>a</i><sup><i>x</i></sup> = <i>c</i> heißt: <i>x</i> ist die Hochzahl zu <i>a</i>, die <i>c</i> ergibt – also <i>x</i> = log<sub><i>a</i></sub> <i>c</i>.';
      return {
        frage: 'Die Gleichung hat keine ganzzahlige Lösung. Die Lösung exakt angeben:', term: term, felder: felder, tipp: tipp,
        pruefe: function (w) {
          return GW.pruefWahl(w, felder, { a: 'L' }, function (f, w) {
            return w.a === 'Q' ? 'Nicht teilen: <i>x</i> steht im Exponenten. ' + tipp : w.a === 'U' ? 'Basis und Argument vertauscht: Die Basis des Logarithmus ist die Basis der Potenz, ' + a + '.' : tipp;
          });
        },
        loesung: '<i>x</i> = ' + lg(a, p.c), weg: [term + ' ⇔ <i>x</i> = ' + lg(a, p.c), 'Zur Kontrolle: ' + hoch(a, (Math.floor(Math.log(p.c) / Math.log(a)))) + ' < ' + p.c + ' < ' + hoch(a, (Math.floor(Math.log(p.c) / Math.log(a)) + 1)) + ', also liegt <i>x</i> zwischen ' + Math.floor(Math.log(p.c) / Math.log(a)) + ' und ' + (Math.floor(Math.log(p.c) / Math.log(a)) + 1) + '.'],
        muster: { a: 'L' }, sig: 'x5|' + JSON.stringify(p), daten: p
      };
    }
    var rechts = b.mul(Q(a).pow(Math.abs(p.k + p.d)));
    if (p.k + p.d < 0) rechts = b.div(Q(a).pow(-(p.k + p.d)));
    var term2 = (b.eq(Q(1)) ? '' : z(b) + ' · ') + hoch(String(a), expo) + ' = ' + z(rechts), pot = rechts.div(b), fallen = [];
    fallen.push([Q(p.k + 2 * p.d), 'Vorzeichen beim Auflösen: ' + expo + ' = ' + (p.k + p.d) + ' ⇒ <i>x</i> = ' + (p.k + p.d) + (p.d > 0 ? ' − ' + p.d : ' + ' + (-p.d)) + '.']);
    if (p.d) fallen.push([Q(p.k + p.d), 'Das ist der Exponent ' + expo + '. Noch nach <i>x</i> auflösen.']);
    if (p.k + p.d < 0) fallen.push([Q(-(p.k + p.d) - p.d), 'Die rechte Seite ist kleiner als 1: Der Exponent ist negativ.']);
    var tipp = (b.eq(Q(1)) ? '' : 'Erst durch ' + z(b) + ' teilen. ') + 'Dann die rechte Seite als Potenz von ' + a + ' schreiben und die Exponenten vergleichen.';
    return {
      frage: 'Die Gleichung ohne Taschenrechner lösen:', term: term2, felder: [{ id: 'a', art: 'zahl', vor: '<i>x</i> =' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, Q(p.k)); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (fallen[i][0] && u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        if (!b.eq(Q(1)) && Q(a).pow(Math.max(0, u.n)).eq(rechts) && u.isInt()) return { ok: false, tipp: 'Erst durch ' + z(b) + ' teilen – der Faktor gehört nicht zur Potenz.' };
        return { ok: false, tipp: tipp };
      },
      loesung: '<i>x</i> = ' + z(p.k),
      weg: (b.eq(Q(1)) ? [] : [hoch(String(a), expo) + ' = ' + z(pot) + ' (durch ' + z(b) + ' geteilt)']).concat([hoch(String(a), expo) + ' = ' + hoch(String(a), String(p.k + p.d).replace('-', M)), expo + ' = ' + z(p.k + p.d) + (p.d ? ' ⇒ <i>x</i> = ' + z(p.k) : '')]),
      muster: { a: String(p.k) }, sig: 'x5|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x5', op: 'lösen', afb: 'I', k: ['K5'], fehler: ['Faktor vor der Potenz in die Basis gezogen', 'Rechte Seite unter 1 nicht als negativer Exponent erkannt', 'aˣ = c durch Teilen gelöst (x = c/a)'],
    nr: 132, titel: 'Exponentialgleichungen', jg: 10, lb: '1', thema: 'Logarithmus', make: x5,
    gen: function (r) {
      if (r.chance(0.25)) {
        var a0 = r.pick([2, 3, 5, 10]), c;
        do { c = r.int(3, a0 === 10 ? 900 : 60); } while (Math.abs(Math.log(c) / Math.log(a0) - Math.round(Math.log(c) / Math.log(a0))) < 1e-9 || c === a0 + 1);
        return x5({ v: 'log', a: a0, c: c, mix: r.int(0, 1e9) });
      }
      for (;;) {
        var a = r.pick([2, 2, 3, 3, 4, 5, 10]), d = r.chance(0.4) ? r.intNZ(-3, 3) : 0, k = r.int(-3, 6), b = r.pick([1, 1, 1, 2, 3, 4, 5]);
        var e = k + d; if (Math.pow(a, Math.abs(e)) > 1000 || e === 0 && d === 0 || Math.abs(e) > 6) continue;
        if (e < 0 && b > 1 || e === 1 && d === 0 && b === 1) continue;
        if (a !== 10 && b * Math.pow(a, Math.max(e, 0)) > 1000) continue;   // ohne Taschenrechner: rechte Seite höchstens 1000 (außer Zehnerpotenzen)
        return x5({ v: 'einfach', a: a, b: b, d: d, k: k });
      }
    } });

  /* ===== x6 – Halbwertszeit und Verdopplungszeit (M10 LB 1) =====
     p = { v: 'menge' (nach t) | 'zeit' (wann Anteil), art: 'halb' | 'doppel', N (Anfang), T, n (Anzahl Perioden), stoff } */
  /* [Satz mit # = Anfangsmenge, Einheit, Zeiteinheit (Akk.), Zeiteinheit (Dat.), Halbwerts-/Verdopplungszeit] */
  var STOFF = { halb: [['Von einem radioaktiven Stoff sind am Anfang <b>#</b> vorhanden', 'g', 'Jahre', 'Jahren', 'Halbwertszeit'], ['Im Blut sind am Anfang <b>#</b> eines Medikaments', 'mg', 'Stunden', 'Stunden', 'Halbwertszeit'], ['Ein Kaffee enthält <b>#</b> Koffein', 'mg', 'Stunden', 'Stunden', 'Halbwertszeit']],
    doppel: [['Eine Bakterienkultur besteht am Anfang aus <b>#</b>', 'Bakterien', 'Stunden', 'Stunden', 'Verdopplungszeit'], ['Eine Algenfläche ist am Anfang <b>#</b> groß', 'm²', 'Tage', 'Tagen', 'Verdopplungszeit']] };
  function x6(p) {
    var S = STOFF[p.art][p.s], halb = p.art === 'halb', fakt = Math.pow(2, p.n), t = p.n * p.T, ende = halb ? Q(p.N, fakt) : Q(p.N * fakt), frage, soll, felder, fallen = [], tipp;
    var satz = S[0].replace('#', GW.zahl(p.N) + ' ' + S[1]) + '. Die ' + S[4] + ' beträgt <b>' + p.T + ' ' + S[2] + '</b>.';
    if (p.v === 'menge') {
      frage = satz + (S[1] === 'Bakterien' ? ' Wie viele Bakterien sind es nach ' : S[1] === 'm²' ? ' Wie groß ist die Fläche nach ' : ' Wie viel ist nach ') + t + ' ' + S[3] + (halb ? ' noch übrig' : '') + '?';
      soll = ende; felder = [{ id: 'a', art: 'zahl', vor: '', nach: S[1] === 'Bakterien' ? 'Bakterien' : S[1] }];
      fallen = [[halb ? Q(p.N).sub(Q(p.N * p.n, 2)) : Q(p.N * (1 + p.n)), 'Nicht linear rechnen: Jede ' + S[4] + ' wird der Bestand ' + (halb ? 'halbiert' : 'verdoppelt') + ' – nicht um denselben Betrag ' + (halb ? 'verringert' : 'vergrößert') + '.'],
        [halb ? Q(p.N, 2 * p.n) : Q(p.N * 2 * p.n), 'Nicht mit der Anzahl multiplizieren: ' + p.n + '-mal hintereinander ' + (halb ? 'halbieren' : 'verdoppeln') + ' heißt ' + (halb ? 'durch ' : 'mal ') + '2<sup>' + p.n + '</sup> = ' + fakt + '.']];
      tipp = t + ' ' + S[2] + ' sind ' + p.n + ' ' + S[4] + 'en. Also ' + p.n + '-mal ' + (halb ? 'halbieren' : 'verdoppeln') + '.';
    } else {
      frage = satz + ' Nach wie vielen ' + S[3] + (halb ? ' ist nur noch ' + GW.frac(1, fakt) + ' der Anfangsmenge da?' : ' ist der Bestand auf das ' + fakt + '-Fache angewachsen?');
      soll = Q(t); felder = [{ id: 'a', art: 'zahl', vor: 'nach', nach: S[2] }];
      fallen = [[Q(p.n), 'Das ist die Anzahl der ' + S[4] + 'en. Noch mit ' + p.T + ' ' + S[2] + ' multiplizieren.'], [Q(fakt * p.T), 'Nicht ' + fakt + ' ' + S[4] + 'en: 2<sup>' + p.n + '</sup> = ' + fakt + ', also ' + p.n + ' ' + S[4] + 'en.'], [Q(p.T * fakt / 2), 'Nicht linear rechnen: ' + (halb ? 'Halbieren' : 'Verdoppeln') + ' geht ' + p.n + '-mal: 2<sup>' + p.n + '</sup> = ' + fakt + '.']];
      tipp = 'Wie oft muss man ' + (halb ? 'halbieren' : 'verdoppeln') + ', um ' + (halb ? GW.frac(1, fakt) : 'das ' + fakt + '-Fache') + ' zu erhalten? 2<sup>' + p.n + '</sup> = ' + fakt + '.';
    }
    return {
      frage: frage, term: '', felder: felder, tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ok || r.ungueltig) return r; var u = r.z.q;
        for (var i = 0; i < fallen.length; i++) if (!fallen[i][0].eq(soll) && u.eq(fallen[i][0])) return { ok: false, tipp: fallen[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: p.v === 'menge' ? GW.zahl(ende) + ' ' + (S[1] === 'Bakterien' ? 'Bakterien' : S[1]) : 'nach ' + t + ' ' + S[3],
      weg: p.v === 'menge' ? [t + ' : ' + p.T + ' = ' + p.n + ' ' + S[4] + 'en', GW.zahl(p.N) + ' · ' + (halb ? '(' + GW.frac(1, 2) + ')' : '2') + '<sup>' + p.n + '</sup> = ' + GW.zahl(p.N) + (halb ? ' : ' : ' · ') + fakt + ' = ' + GW.zahl(ende)]
        : [(halb ? '(' + GW.frac(1, 2) + ')<sup>' + p.n + '</sup> = ' + GW.frac(1, fakt) : '2<sup>' + p.n + '</sup> = ' + fakt) + ': ' + p.n + ' ' + S[4] + 'en', p.n + ' · ' + p.T + ' ' + S[2] + ' = ' + t + ' ' + S[2]],
      muster: { a: GW.qText(soll) }, sig: 'x6|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'x6', op: 'berechnen', afb: 'II', k: ['K3', 'K5'], fehler: ['Linear gerechnet (jedes Mal dieselbe Menge weg)', 'Mit der Anzahl der Halbwertszeiten multipliziert statt potenziert', 'Zeit und Anzahl der Halbwertszeiten verwechselt'],
    nr: 133, titel: 'Halbwertszeit und Verdopplung', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: x6,
    gen: function (r) {
      var art = r.chance(0.6) ? 'halb' : 'doppel', s = r.int(0, STOFF[art].length - 1), n = r.int(2, art === 'halb' ? 5 : 4), T = r.pick(art === 'halb' ? [2, 3, 4, 5, 6, 8, 10, 30] : [2, 3, 4, 5, 6, 20]);
      if (s === 1 && art === 'halb') T = r.pick([2, 3, 4, 6]); if (s === 2 && art === 'halb') T = r.pick([4, 5, 6]);
      var N = art === 'halb' ? Math.pow(2, n) * r.pick([5, 10, 25, 50, 3, 15]) : r.pick([50, 100, 200, 300, 500]);
      return x6({ v: r.chance(0.6) ? 'menge' : 'zeit', art: art, s: s, N: N, T: T, n: n });
    } });

  /* ===== xz – Zuordnen: Exponentialfunktion ↔ Graph (M10 LB 1) =====
     p = { g: [[b, an, ad], …] (vier Funktionen, die letzte Karte bleibt übrig), mix } */
  function xT(g) { return FX + ' = ' + ba(Q(g[0]), Q(g[1], g[2])); }
  function xF(g) { return function (x) { return g[0] * Math.pow(g[1] / g[2], x); }; }
  function xz(p) {
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Funktionsterm den passenden Graphen zuordnen (ein Graph bleibt übrig):',
      links: p.g.slice(0, 3).map(xT),
      rechts: p.g.map(function (g, i) { return { h: GW.svgKS({ fs: [xF(g)], x0: -3, x1: 3, y0: -4, y1: 6, S: 20, schritt: 2 }), zu: i < 3 ? i : -1 }; }), bildKarten: true,
      tipp: 'Schnittpunkt mit der <i>y</i>-Achse: (0 | <i>b</i>). <i>a</i> > 1: der Betrag wächst nach rechts, 0 < <i>a</i> < 1: er nimmt ab. <i>b</i> < 0 spiegelt an der <i>x</i>-Achse.',
      weg: p.g.slice(0, 3).map(function (g, i) {
        var a = g[1] / g[2];
        return '(' + (i + 1) + ') durch (0 | ' + z(g[0]) + '), ' + (g[0] > 0 ? 'oberhalb' : 'unterhalb') + ' der <i>x</i>-Achse, ' + ((a > 1) === (g[0] > 0) ? 'steigt' : 'fällt');
      }),
      sig: 'xz|' + JSON.stringify(p.g), daten: p });
  }
  GW.typ({ id: 'xz', op: 'zuordnen', afb: 'II', k: ['K4'], fehler: ['y-Achsenabschnitt b nicht geprüft', 'a < 1 mit fallendem Graphen bei b < 0 verwechselt', 'Steilheit (a = 2 oder 3) nicht verglichen'],
    nr: 134, titel: 'Zuordnen: Exponentialfunktion und Graph', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: xz,
    gen: function (r) {
      var A = [[2, 1], [3, 1], [1, 2], [1, 3], [3, 2], [2, 3]];
      for (;;) {
        var gs = [];
        for (var i = 0; i < 4; i++) { var a = r.pick(A); gs.push([r.pick([1, 1, 2, 3, -1, -2]), a[0], a[1]]); }
        var sig = gs.map(function (g) { return [-1.5, -0.5, 0, 1, 1.7].map(function (x) { return Math.round(xF(g)(x) * 3); }).join(','); });
        if (sig.some(function (s, i) { return sig.indexOf(s) !== i; })) continue;
        if (gs.slice(0, 3).every(function (g) { return g[0] === gs[0][0]; })) continue;   // nicht nur am y-Achsenabschnitt unterscheidbar
        return xz({ g: gs, mix: r.int(0, 1e9) });
      }
    } });

  /* ===== xf – Fehler finden: Exponentialgleichungen und Wachstum (M10 LB 1) =====
     p = { v: 'zus' | 'prozent' | 'neg' | 'rechnen', a, b, k, ... } */
  var ARTEN_X = [{ w: 'zus', h: 'Faktor und Potenz zusammengefasst (<i>b</i> · <i>a</i><sup><i>x</i></sup> ist nicht (<i>b</i> · <i>a</i>)<sup><i>x</i></sup>)' }, { w: 'prozent', h: 'Wachstumsfaktor falsch aus dem Prozentsatz bestimmt' },
    { w: 'neg', h: 'Negativen Exponenten übersehen' }, { w: 'rechnen', h: 'Rechenfehler beim Potenzieren' }];
  function xfZ(p, fehler) {
    var a = p.a, b = p.b, k = p.k;
    if (p.v === 'zus' || p.v === 'neg') {                       // b · aˣ = c lösen
      var c = Q(b).mul(Q(a).pow(Math.abs(k))); if (k < 0) c = Q(b).div(Q(a).pow(-k));
      var start = { term: 'Lösen: ' + z(b) + ' · ' + hoch(a, X) + ' = ' + z(c) };
      if (fehler === 'zus') { var ab = a * b; return { term: start.term, z: [hoch(ab, X) + ' = ' + z(c), hoch(ab, X) + ' = ' + hoch(ab, p.m), X + ' = ' + p.m] }; }
      var r1 = c.div(Q(b)), e = fehler === 'neg' ? -k : k;
      return { term: start.term, z: [hoch(a, X) + ' = ' + z(r1), hoch(a, X) + ' = ' + hoch(a, String(e).replace('-', M)), X + ' = ' + z(e)] };
    }
    var aR = Q(100 + (p.zu ? p.pz : -p.pz), 100), aF = fehler === 'prozent' ? Q(p.pz, 100) : aR, N = Q(p.N);
    var w1 = N.mul(aF.pow(2)), w1f = fehler === 'rechnen' ? N.mul(aF.mul(Q(2))) : w1;
    return { term: 'Ein Bestand von ' + GW.zahl(p.N) + ' ' + p.ein + ' ' + (p.zu ? 'wächst' : 'nimmt') + ' jährlich um ' + p.pz + ' %' + (p.zu ? '' : ' ab') + '. Bestand nach 2 Jahren?',
      z: [FX + ' = ' + GW.zahl(p.N) + ' · ' + dez(aF) + '<sup><i>x</i></sup>', '<i>f</i>(2) = ' + GW.zahl(p.N) + ' · ' + dez(aF) + '<sup>2</sup>', '<i>f</i>(2) = ' + GW.zahl(w1f) + ' ' + p.ein] };
  }
  function xf(p) {
    var f = xfZ(p, p.v), richtig = xfZ(p, ''), k = { zus: 1, prozent: 1, neg: 2, rechnen: 3 }[p.v];
    return GW.fehlerAufgabe({ term: f.term, schritte: f.z, k: k, art: p.v, arten: ARTEN_X, richtig: richtig.z, sig: 'xf|' + JSON.stringify(p), daten: p });
  }
  GW.typ({ id: 'xf', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['2 · 3ˣ zu 6ˣ zusammengefasst', 'Abnahme um 20 % als Faktor 0,2', 'Rechte Seite unter 1: negatives Vorzeichen des Exponenten vergessen'],
    nr: 135, titel: 'Fehler finden: Wachstum und Exponentialgleichungen', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: xf,
    gen: function (r) {
      for (;;) {
        var v = r.pick(['zus', 'zus', 'prozent', 'prozent', 'neg', 'rechnen']), p = { v: v };
        if (v === 'zus') {   // b = a^j: b · aˣ = a^(k+j) und (a·b)^m = a^(m(j+1)) – der falsche Weg führt glatt zu x = m
          p.a = r.pick([2, 3]); var j = r.pick([1, 1, 2]); p.m = r.int(1, 3); p.b = Math.pow(p.a, j); p.k = p.m * (j + 1) - j;
          if (p.k < 1 || p.k === p.m || Math.pow(p.a, p.k + j) > 1000) continue;
        } else if (v === 'neg') { p.a = r.pick([2, 3, 5]); p.b = r.pick([2, 3, 4, 5]); p.k = -r.int(1, 3); if (Math.pow(p.a, -p.k) * p.b > 700) continue; }
        else { p.zu = r.chance(0.5); p.pz = r.pick([10, 20, 30, 50]); p.N = r.pick([100, 200, 500, 1000, 2000]); p.ein = r.pick(['Tieren', 'Pflanzen', 'Bäumen']); if (v === 'prozent' && !p.zu && p.pz === 50) continue; }
        return xf(p);
      }
    } });

  /* ===== xe – Entscheiden und begründen: exponentielles Wachstum (M10 LB 1) ===== */
  function xe(p) {
    var o = { sig: 'xe|' + JSON.stringify(p), daten: p };
    if (p.t === 'null') {
      o.aussage = 'Jede Funktion ' + FX + ' = <i>b</i> · <i>a</i><sup><i>x</i></sup> (mit <i>a</i> > 0, <i>a</i> ≠ 1, <i>b</i> ≠ 0) hat eine Nullstelle.'; o.wahr = false;
      o.R = '<i>a</i><sup><i>x</i></sup> ist immer positiv, also ist <i>b</i> · <i>a</i><sup><i>x</i></sup> nie 0 – die <i>x</i>-Achse ist nur Asymptote.';
      o.G = 'Für große negative <i>x</i> kommt der Graph der <i>x</i>-Achse beliebig nahe, also trifft er sie irgendwann.';
      o.S = 'Der Graph schneidet die <i>y</i>-Achse im Punkt (0 | <i>b</i>).';
      o.warumS = 'Das stimmt, sagt aber nichts über die x-Achse. Entscheidend ist, dass aˣ nie 0 wird.';
    } else if (p.t === 'ueber') {
      o.aussage = 'Die Funktion ' + hoch('2', X) + ' wird für große ' + X + ' größer als ' + p.m + ' · ' + X + '.'; o.wahr = true;
      var n = 1; while (Math.pow(2, n) <= p.m * n) n++;
      o.R = 'Bei ' + hoch('2', X) + ' verdoppelt sich der Wert bei jedem Schritt, bei ' + p.m + X + ' kommt nur immer ' + p.m + ' dazu. Schon für ' + X + ' = ' + n + ' gilt ' + hoch('2', n) + ' = ' + Math.pow(2, n) + ' > ' + (p.m * n) + '.';
      o.G = 'Für ' + X + ' = 3 ist ' + hoch('2', '3') + ' = 8 kleiner als ' + p.m + ' · 3 = ' + (3 * p.m) + '.';
      o.S = 'Beide Funktionen sind für ' + X + ' > 0 streng monoton steigend.';
      o.warumS = 'Das stimmt, entscheidet aber nicht, welche schneller wächst.';
    } else if (p.t === 'rest') {
      o.aussage = 'Nimmt ein Bestand jedes Jahr um ' + p.pz + ' % ab, ist er nach ' + Math.ceil(100 / p.pz) + ' Jahren ganz verschwunden.'; o.wahr = false;
      o.R = 'Jedes Jahr bleiben ' + (100 - p.pz) + ' % des Vorjahres übrig: ' + dez(Q(100 - p.pz, 100)) + '<sup>' + Math.ceil(100 / p.pz) + '</sup> ist größer als 0 – es bleibt immer ein Rest.';
      o.G = Math.ceil(100 / p.pz) + ' · ' + p.pz + ' % ' + (Math.ceil(100 / p.pz) * p.pz === 100 ? '= 100 %' : '> 100 %') + ' – mehr als alles kann nicht abnehmen.';
      o.S = 'Der Bestand wird jedes Jahr kleiner.';
      o.warumS = 'Das stimmt, sagt aber nicht, ob er je 0 wird.';
    } else if (p.t === 'zuab') {
      o.aussage = 'Ein Preis steigt erst um ' + p.pz + ' % und sinkt danach um ' + p.pz + ' %. Dann ist er wieder so hoch wie am Anfang.'; o.wahr = false;
      var f = Q(100 + p.pz, 100).mul(Q(100 - p.pz, 100));
      o.R = dez(Q(100 + p.pz, 100)) + ' · ' + dez(Q(100 - p.pz, 100)) + ' = ' + dez(f) + ' < 1: Der Preis ist am Ende niedriger.';
      o.G = '+' + p.pz + ' % und −' + p.pz + ' % heben sich auf.';
      o.S = 'Prozentangaben beziehen sich immer auf einen Grundwert.';
      o.warumS = 'Das stimmt, entscheidet aber nichts. Entscheidend: Die Abnahme bezieht sich auf den höheren Preis.';
    } else if (p.t === 'log') {
      var u = Math.pow(2, p.u), v = Math.pow(2, p.v);
      o.aussage = lg(2, '(' + u + ' · ' + v + ')') + ' = ' + lg(2, u) + ' · ' + lg(2, v); o.wahr = p.u * p.v === p.u + p.v;
      o.R = o.wahr ? 'Links: ' + lg(2, u * v) + ' = ' + (p.u + p.v) + ', rechts: ' + p.u + ' · ' + p.v + ' = ' + (p.u * p.v) + ' – zufällig gleich.' : 'Links: ' + lg(2, u * v) + ' = ' + (p.u + p.v) + ', rechts: ' + p.u + ' · ' + p.v + ' = ' + (p.u * p.v) + '. Der Logarithmus eines Produkts ist die <b>Summe</b> der Logarithmen.';
      o.G = 'Der Logarithmus eines Produkts ist das Produkt der Logarithmen.';
      o.S = u + ' und ' + v + ' sind Potenzen von 2.';
      o.warumS = 'Das stimmt, entscheidet aber nichts. Man muss beide Seiten ausrechnen.';
    } else {
      o.aussage = 'Die Graphen von ' + hoch('2', X) + ' und ' + hoch('(' + GW.frac(1, 2) + ')', X) + ' liegen symmetrisch zur <i>y</i>-Achse.'; o.wahr = true;
      o.R = hoch('(' + GW.frac(1, 2) + ')', X) + ' = ' + hoch('2', M + X) + ': Der Funktionswert bei ' + X + ' ist derselbe wie bei ' + M + X + ' für ' + hoch('2', X) + '.';
      o.G = 'Der eine Graph steigt, der andere fällt – symmetrisch wären sie nur zur <i>x</i>-Achse.';
      o.S = 'Beide Graphen gehen durch den Punkt (0 | 1).';
      o.warumS = 'Das stimmt, reicht aber nicht: Durch (0 | 1) gehen viele Graphen, die nicht symmetrisch liegen.';
    }
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'xe', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Asymptote mit Nullstelle verwechselt', '+20 % und −20 % heben sich angeblich auf', 'Logarithmus eines Produkts als Produkt der Logarithmen'],
    nr: 136, titel: 'Entscheiden und begründen: Exponentialfunktionen', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: xe,
    gen: function (r) {
      var t = r.pick(['null', 'ueber', 'rest', 'zuab', 'log', 'sym']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'ueber') p.m = r.pick([10, 20, 50, 100]);
      if (t === 'rest') p.pz = r.pick([10, 20, 25, 50]);
      if (t === 'zuab') p.pz = r.pick([10, 20, 25, 50]);
      if (t === 'log') { p.u = r.int(1, 4); p.v = r.int(2, 4); if (p.u === p.v) p.u = 2; }
      return xe(p);
    } });

  /* ===== xu – Umkehraufgabe: Exponentialfunktion mit vorgegebenen Eigenschaften (M10 LB 1) =====
     p = { v: 'fall' (fällt, y-Achse bei c) | 'punkt' (steigt, durch (1 | c)) | 'unten' (unter der x-Achse, steigt), c } */
  function xu(p) {
    var frage, tipp, mu, st;
    if (p.v === 'fall') { frage = 'Eine Funktion ' + FX + ' = <i>b</i> · <i>a</i><sup><i>x</i></sup> angeben, deren Graph <b>fällt</b> und die <i>y</i>-Achse bei <b>' + p.c + '</b> schneidet.'; tipp = '(0 | ' + p.c + ') liegt auf dem Graphen, also <i>b</i> = ' + p.c + '. Fallen heißt hier 0 < <i>a</i> < 1.'; mu = { b: String(p.c), a: '0,5' }; st = { b: String(p.c), a: '2' }; }
    else if (p.v === 'punkt') { frage = 'Eine Funktion ' + FX + ' = <i>b</i> · <i>a</i><sup><i>x</i></sup> angeben, deren Graph <b>steigt</b> und durch den Punkt <b>(1 | ' + p.c + ')</b> geht.'; tipp = '<i>f</i>(1) = <i>b</i> · <i>a</i> = ' + p.c + ' und <i>a</i> > 1 bei <i>b</i> > 0.'; mu = { b: String(p.c / 2), a: '2' }; st = { b: String(p.c), a: '1' }; }
    else { frage = 'Eine Funktion ' + FX + ' = <i>b</i> · <i>a</i><sup><i>x</i></sup> angeben, deren Graph ganz <b>unterhalb der <i>x</i>-Achse</b> liegt und <b>steigt</b>.'; tipp = 'Unter der x-Achse: <i>b</i> < 0. Dann steigt der Graph, wenn der Betrag kleiner wird, also 0 < <i>a</i> < 1.'; mu = { b: '-2', a: '0,5' }; st = { b: '-2', a: '3' }; }
    function test(b, a) {
      if (a.n <= 0 || a.eq(Q(1)) || b.isZero()) return false;
      var steigt = (a.cmp(Q(1)) > 0) === (b.n > 0);
      if (p.v === 'fall') return b.eq(Q(p.c)) && !steigt;
      if (p.v === 'punkt') return b.mul(a).eq(Q(p.c)) && steigt;
      return b.n < 0 && steigt;
    }
    return {
      frage: frage, term: '', felder: [{ id: 'b', art: 'zahl', vor: FX + ' =' }, { id: 'a', art: 'zahl', vor: '·', nach: '<sup><i>x</i></sup>' }], tipp: tipp,
      pruefe: function (w) {
        var rb = GW.pruefZahl(w.b, Q(0)), ra = GW.pruefZahl(w.a, Q(0)); if (rb.ungueltig) return rb; if (ra.ungueltig) return ra;
        var b = rb.z.q, a = ra.z.q;
        if (a.n <= 0) return { ok: false, tipp: 'Die Basis <i>a</i> muss positiv sein.' };
        if (a.eq(Q(1))) return { ok: false, tipp: 'Mit <i>a</i> = 1 ist der Graph eine waagrechte Gerade – er steigt und fällt nicht.' };
        if (b.isZero()) return { ok: false, tipp: 'Mit <i>b</i> = 0 ist die Funktion immer 0.' };
        if (test(b, a)) return { ok: true };
        if (p.v === 'fall' && !b.eq(Q(p.c))) return { ok: false, tipp: 'Für ' + X + ' = 0 ist <i>f</i>(0) = <i>b</i> – das muss ' + p.c + ' sein.' };
        if (p.v === 'punkt' && !b.mul(a).eq(Q(p.c))) return { ok: false, tipp: 'Probe: <i>f</i>(1) = ' + z(b) + ' · ' + GW.zk(a) + ' = ' + z(b.mul(a)) + ', nicht ' + p.c + '.' };
        if (p.v === 'unten' && b.n > 0) return { ok: false, tipp: 'Mit <i>b</i> > 0 liegt der Graph oberhalb der x-Achse.' };
        return { ok: false, tipp: 'Der Graph ' + (p.v === 'fall' ? 'steigt' : 'fällt') + ' noch. ' + tipp };
      },
      loesung: p.v === 'fall' ? 'z. B. ' + FX + ' = ' + p.c + ' · 0,5<sup><i>x</i></sup> (jede Basis 0 < <i>a</i> < 1)' : p.v === 'punkt' ? 'z. B. ' + FX + ' = ' + GW.zahl(p.c / 2) + ' · 2<sup><i>x</i></sup> (jedes <i>b</i> · <i>a</i> = ' + p.c + ' mit <i>a</i> > 1)' : 'z. B. ' + FX + ' = ' + M + '2 · 0,5<sup><i>x</i></sup> (<i>b</i> < 0, 0 < <i>a</i> < 1)',
      weg: [tipp], muster: mu, stoer: st, sig: 'xu|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'xu', op: 'angeben', afb: 'III', k: ['K1', 'K4'], fehler: ['Fallender Graph mit a > 1 und b > 0', 'Punkt (1 | c) mit b = c gesetzt', 'b < 0 und a > 1: Graph fällt'],
    nr: 137, titel: 'Umkehraufgabe: Exponentialfunktion angeben', jg: 10, lb: '1', thema: 'Exponentielles Wachstum', make: xu,
    gen: function (r) { var v = r.pick(['fall', 'punkt', 'unten']); return xu({ v: v, c: v === 'punkt' ? r.pick([6, 8, 10, 12, 18]) : r.pick([2, 3, 4, 5, 8]) }); } });

  GW.mehr = GW.mehr || {};
})(typeof window !== 'undefined' ? window : globalThis);
