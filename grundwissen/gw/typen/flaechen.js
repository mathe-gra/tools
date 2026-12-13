/* Grundwissen-Trainer – Flächeninhalt und Volumen (Themen-Ausbau Paket 4, M6 LB 2).
   LehrplanPLUS: 6 LB 2.1 Flächeninhalt (Parallelogramm, Dreieck, Trapez durch Zerlegen/Ergänzen; relevante Strecken;
   Oberflächen einfacher Körper) · 6 LB 2.2 Volumen (Quader, Einheitswürfel, Volumeneinheiten inkl. l und ml, Schätzen).
   Typen nr 50–58: a1 Flächeninhalt aus Skizze, a2 Oberfläche Quader/Würfel/Schachtel, af Fehler finden, ae Entscheiden,
   au Umkehraufgabe (Figur zu gegebenem Flächeninhalt), v1 Volumeneinheiten, v2 Quadervolumen, ve Entscheiden, vz Zuordnen (Schätzen).
   Alle Längen ganze cm; Ergebnisse ohne Taschenrechner. Skizzen als eigenes SVG (proportional, Höhe gestrichelt mit rechtem Winkel).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, Q = GW.Q, z = GW.zahl;
  var NAME = { P: 'Parallelogramm', D: 'Dreieck', T: 'Trapez' };
  var DES = { P: 'des Parallelogramms', D: 'des Dreiecks', T: 'des Trapezes' };
  function cm(v) { return z(v) + ' cm'; }
  function cm2(v) { return z(v) + ' cm²'; }
  function cm3(v) { return z(v) + ' cm³'; }
  /* Flächeninhalt exakt */
  function flaeche(f, p, mitS) { var hh = mitS ? p.s : p.h; return f === 'P' ? Q(p.g * hh) : f === 'D' ? Q(p.g * hh, 2) : Q((p.g + p.c) * hh, 2); }
  function r1(x) { return Math.round(x * 10) / 10; }

  /* ---------- Skizze: Parallelogramm, Dreieck, Trapez (g = Grundseite bzw. a, c obere Seite, h Höhe, s schräge Seite) ---------- */
  function figur(f, p) {
    var d = Math.sqrt(p.s * p.s - p.h * p.h), pts;
    if (f === 'P') pts = [[0, 0], [p.g, 0], [p.g + d, p.h], [d, p.h]];
    else if (f === 'D') pts = [[0, 0], [p.g, 0], [d, p.h]];
    else pts = [[0, 0], [p.g, 0], [d + p.c, p.h], [d, p.h]];
    var W = Math.max.apply(null, pts.map(function (q) { return q[0]; })), k = Math.min(250 / W, 150 / p.h), ML = 66, MT = 34;
    function X(x) { return r1(ML + x * k); } function Y(y) { return r1(MT + (p.h - y) * k); }
    var bw = r1(ML * 2 + W * k), bh = r1(MT + p.h * k + 40), g = '';
    g += '<polygon class="fl" points="' + pts.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '"/>';
    // Höhe vom oberen linken Punkt (P, T) bzw. der Spitze (D) senkrecht auf die Grundseite
    var fx = d;
    g += '<line class="hl" x1="' + X(fx) + '" y1="' + Y(p.h) + '" x2="' + X(fx) + '" y2="' + Y(0) + '"/>';
    g += '<path class="ra" d="M' + r1(X(fx) + 10) + ' ' + Y(0) + 'V' + r1(Y(0) - 10) + 'H' + X(fx) + '"/>';
    var links = f === 'D' && d > p.g - d;   // beim Dreieck die Seite mit mehr Platz wählen
    g += '<text class="lh" x="' + r1(X(fx) + (links ? -7 : 7)) + '" y="' + r1((Y(0) + Y(p.h)) / 2 + 5) + '"' + (links ? ' text-anchor="end"' : '') + '>' + cm(p.h) + '</text>';
    g += '<text x="' + r1((X(0) + X(p.g)) / 2) + '" y="' + r1(Y(0) + 24) + '" text-anchor="middle">' + cm(p.g) + '</text>';
    // schräge Seite links (AD bzw. AC): Beschriftung außen
    var nx = -p.h / p.s, ny = d / p.s, mx = d / 2, my = p.h / 2;
    g += '<text x="' + r1(X(mx) + nx * 12) + '" y="' + r1(Y(my) - ny * 12 + 5) + '" text-anchor="end">' + cm(p.s) + '</text>';
    if (f === 'T') g += '<text x="' + r1((X(d) + X(d + p.c)) / 2) + '" y="' + r1(Y(p.h) - 9) + '" text-anchor="middle">' + cm(p.c) + '</text>';
    return '<svg class="fg" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="Skizze ' + DES[f] + ' mit Maßen: Grundseite ' + cm(p.g) + (f === 'T' ? ', gegenüberliegende parallele Seite ' + cm(p.c) : '') + ', Höhe (gestrichelt) ' + cm(p.h) + ', schräge Seite ' + cm(p.s) + '">' + g + '</svg>';
  }
  /* ---------- Schrägbild eines Quaders (Tiefe unter 45°, halb so lang) ---------- */
  function quader(l, b, h, ohneDeckel) {
    var t = 0.5 * Math.SQRT1_2, k = Math.min(210 / (l + b * t), 140 / (h + b * t)), ML = 58, MT = 16;
    var dx = b * t * k, dy = b * t * k, H = h * k, L = l * k;
    function P(x, y) { return r1(x) + ',' + r1(y); }
    var x0 = ML, y0 = MT + dy + H;   // vorne links unten
    var g = '';
    g += '<polygon class="fl" points="' + [P(x0, y0), P(x0 + L, y0), P(x0 + L, y0 - H), P(x0, y0 - H)].join(' ') + '"/>';   // vorne
    g += '<polygon class="fl f2" points="' + [P(x0 + L, y0), P(x0 + L + dx, y0 - dy), P(x0 + L + dx, y0 - dy - H), P(x0 + L, y0 - H)].join(' ') + '"/>';   // rechts
    g += '<polygon class="' + (ohneDeckel ? 'fo' : 'fl f3') + '" points="' + [P(x0, y0 - H), P(x0 + L, y0 - H), P(x0 + L + dx, y0 - dy - H), P(x0 + dx, y0 - dy - H)].join(' ') + '"/>';   // oben
    // verdeckte Kanten
    g += '<path class="vd" d="M' + P(x0 + dx, y0 - dy) + 'L' + P(x0, y0) + 'M' + P(x0 + dx, y0 - dy) + 'L' + P(x0 + L + dx, y0 - dy) + 'M' + P(x0 + dx, y0 - dy) + 'L' + P(x0 + dx, y0 - dy - H) + '"/>';
    g += '<text x="' + r1(x0 + L / 2) + '" y="' + r1(y0 + 22) + '" text-anchor="middle">' + cm(l) + '</text>';
    g += '<text x="' + r1(x0 - 7) + '" y="' + r1(y0 - H / 2 + 5) + '" text-anchor="end">' + cm(h) + '</text>';
    g += '<text x="' + r1(x0 + L + dx / 2 + 8) + '" y="' + r1(y0 - dy / 2 + 14) + '">' + cm(b) + '</text>';
    var bw = r1(x0 + L + dx + 60), bh = r1(y0 + 32);
    return '<svg class="fg" viewBox="0 0 ' + bw + ' ' + bh + '" role="img" aria-label="Schrägbild eines Quaders' + (ohneDeckel ? ' ohne Deckel' : '') + ': Länge ' + cm(l) + ', Breite ' + cm(b) + ', Höhe ' + cm(h) + '">' + g + '</svg>';
  }
  GW.svgQuader = quader;

  /* mehrere Zahlfelder lesen (leer/ungültig zählt nicht als Versuch) */
  function lese(w, ids) {
    var out = {}, leer = 0, bad = null;
    ids.forEach(function (id) { var r = GW.pruefZahl(w[id], Q(0)); if (r.ungueltig) { if (r.leer) leer++; else bad = bad || r; } else out[id] = r.z.q; });
    if (bad) return { fehler: bad };
    if (leer === ids.length) return { fehler: { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' } };
    if (leer) return { fehler: { ungueltig: true, tipp: 'Bitte alle Felder ausfüllen.' } };
    return { w: out };
  }

  /* ===== a1 – Flächeninhalt aus einer Skizze (M6 LB 2.1) =====
     p = { f: 'P'|'D'|'T', g, h, s, c } – Skizze zeigt Grundseite, Höhe (gestrichelt), schräge Seite (keine Höhe!), beim Trapez auch c */
  function formel(f) { return f === 'P' ? 'A = g · h' : f === 'D' ? 'A = ½ · g · h' : 'A = ½ · (a + c) · h'; }
  function fallenA(f, p) {   // typische Fehler → Tipp (Reihenfolge = Priorität)
    var L = [], sch = 'Die schräge Seite (' + cm(p.s) + ') ist keine Höhe. Die Höhe steht senkrecht auf der Grundseite – in der Skizze gestrichelt mit rechtem Winkel.';
    if (f === 'D') L.push([Q(p.g * p.h), 'Ein Dreieck ist ein halbes Parallelogramm: A = ½ · g · h – noch halbieren.']);
    if (f === 'P') L.push([Q(p.g * p.h, 2), 'Beim Parallelogramm wird nicht halbiert: A = g · h (Zerlegen und zum Rechteck zusammensetzen).']);
    if (f === 'T') {
      L.push([Q((p.g + p.c) * p.h), '(a + c) · h ist doppelt so viel wie das Trapez – noch halbieren: A = ½ · (a + c) · h.']);
      L.push([Q(p.g * p.h), 'Beim Trapez zählen beide parallelen Seiten: A = ½ · (a + c) · h.']);
      L.push([Q(p.g * p.c * p.h, 2), 'Die parallelen Seiten werden addiert, nicht multipliziert: A = ½ · (a + c) · h.']);
    }
    L.push([flaeche(f, p, true), sch]);
    if (f === 'P') { L.push([Q(p.g * p.s), sch]); L.push([Q(p.g * p.s, 2), sch]); L.push([Q(2 * (p.g + p.s)), 'Das ist der Umfang (Länge des Randes), nicht der Flächeninhalt.']); L.push([Q(p.g * p.s * p.h), 'Nur Grundseite und zugehörige Höhe multiplizieren: A = g · h.']); }
    if (f === 'D') { L.push([Q(p.g * p.s), sch]); L.push([Q(p.g * p.h * p.s, 2), 'Nur Grundseite und zugehörige Höhe: A = ½ · g · h.']); }
    if (f === 'T') L.push([Q((p.g + p.c) * p.s), sch]);
    return L;
  }
  function a1(p) {
    var f = p.f, A = flaeche(f, p), L = fallenA(f, p);
    var weg = f === 'T' ? ['A = ½ · (a + c) · h', 'A = ½ · (' + cm(p.g) + ' + ' + cm(p.c) + ') · ' + cm(p.h) + ' = ½ · ' + cm(p.g + p.c) + ' · ' + cm(p.h), 'A = ' + cm2(A)]
      : [formel(f) + (f === 'P' ? '  (g Grundseite, h zugehörige Höhe)' : ''), 'A = ' + (f === 'D' ? '½ · ' : '') + cm(p.g) + ' · ' + cm(p.h), 'A = ' + cm2(A)];
    return {
      frage: 'Den Flächeninhalt ' + DES[f] + ' berechnen (Maße in der Skizze):', term: '', bild: figur(f, p),
      felder: [{ id: 'a', art: 'zahl', vor: 'A =', nach: 'cm²' }],
      tipp: 'Erst die passende Höhe suchen: Sie steht senkrecht auf der Grundseite (gestrichelt). Dann ' + formel(f) + '.',
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, A); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return { ok: false, tipp: L[i][1] };
        return { ok: false, tipp: formel(f) + ' – Höhe ist die gestrichelte Strecke.' };
      },
      loesung: 'A = ' + cm2(A), weg: weg, muster: { a: z(A) }, sig: 'a1|' + JSON.stringify(p), daten: p
    };
  }
  /* gültige Maße: schräge Seite > Höhe, Fußpunkt der Höhe innerhalb der Grundseite, Ergebnis ≠ typische Fehler */
  function genFigur(r, f) {
    for (;;) {
      var p = { f: f, h: r.int(2, 8) };
      p.s = p.h + r.int(1, 4);
      var d = Math.sqrt(p.s * p.s - p.h * p.h);
      if (f === 'T') { p.c = r.int(2, 8); p.g = p.c + r.int(2, 7); if (d + p.c > p.g - 0.8) continue; }
      else { p.g = r.int(4, 12); if (d > p.g - 1) continue; }   // Fußpunkt der Höhe auf der Grundseite (auch beim Parallelogramm)
      if (d < 1) continue;
      var A = flaeche(f, p), L = fallenA(f, p), kaputt = false;
      for (var i = 0; i < L.length; i++) if (L[i][0].eq(A)) kaputt = true;
      if (kaputt || A.val() > 150) continue;
      return p;
    }
  }
  GW.typ({ id: 'a1', op: 'berechnen', afb: 'I', k: ['K4', 'K5'], fehler: ['Schräge Seite statt der Höhe eingesetzt', 'Beim Dreieck bzw. Trapez nicht halbiert (oder beim Parallelogramm halbiert)', 'Umfang statt Flächeninhalt berechnet'],
    nr: 50, titel: 'Flächeninhalt: Parallelogramm, Dreieck, Trapez', jg: 6, lb: '2.1', thema: 'Flächeninhalt', make: a1,
    gen: function (r) { return a1(genFigur(r, r.pick(['P', 'D', 'D', 'T']))); } });

  /* ===== a2 – Oberfläche: Quader, Würfel, Schachtel ohne Deckel (M6 LB 2.1, vorbereitet in M5 LB 4.2) ===== */
  function a2(p) {
    var l = p.l, b = p.b, h = p.h, O, weg, frage, tipp, L = [];
    if (p.v === 'w') {
      O = Q(6 * l * l);
      frage = 'Die Oberfläche eines <b>Würfels</b> mit der Kantenlänge ' + cm(l) + ' berechnen:';
      weg = ['Ein Würfel hat 6 gleiche quadratische Flächen.', 'O = 6 · a · a = 6 · ' + cm(l) + ' · ' + cm(l) + ' = 6 · ' + cm2(l * l) + ' = ' + cm2(O)];
      tipp = 'Ein Würfel hat 6 gleich große Quadrate als Seitenflächen: O = 6 · a · a.';
      L = [[Q(l * l * l), 'Das ist das Volumen (a · a · a). Gesucht ist die Oberfläche: 6 Quadrate mit a · a.'], [Q(4 * l * l), 'Ein Würfel hat 6 Seitenflächen, nicht 4 – oben und unten zählen mit.'],
        [Q(6 * l), 'Eine Seitenfläche ist a · a = ' + cm2(l * l) + ', nicht a.'], [Q(12 * l), 'Das ist die Länge aller 12 Kanten. Gesucht ist die Oberfläche: 6 · a · a.'], [Q(l * l), 'Das ist nur eine Seitenfläche – der Würfel hat 6.']];
    } else {
      var lb_ = l * b, lh = l * h, bh = b * h;
      if (p.v === 'o') {
        O = Q(lb_ + 2 * lh + 2 * bh);
        frage = 'Eine quaderförmige <b>Schachtel ohne Deckel</b> soll aus Pappe gebaut werden. Wie viel Pappe braucht man (ohne Kleberänder)?';
        weg = ['Boden: ' + cm(l) + ' · ' + cm(b) + ' = ' + cm2(lb_) + ' (nur einmal, der Deckel fehlt)', 'vorne und hinten: 2 · ' + cm(l) + ' · ' + cm(h) + ' = ' + cm2(2 * lh) + ', links und rechts: 2 · ' + cm(b) + ' · ' + cm(h) + ' = ' + cm2(2 * bh),
          'Pappe: ' + cm2(lb_) + ' + ' + cm2(2 * lh) + ' + ' + cm2(2 * bh) + ' = ' + cm2(O)];
        tipp = 'Am Netz überlegen: Boden einmal, vier Seitenflächen, kein Deckel.';
        L = [[Q(2 * (lb_ + lh + bh)), 'Das ist die ganze Oberfläche mit Deckel. Ohne Deckel fehlt die Fläche oben (' + cm2(lb_) + ').'],
          [Q(lb_ + lh + bh), 'Vorne/hinten und links/rechts kommen jeweils zweimal vor – nur der Deckel fehlt.'],
          [Q(2 * (lb_ + lh + bh) - lh), 'Der Deckel ist die Fläche oben: ' + cm(l) + ' · ' + cm(b) + '.'], [Q(2 * (lb_ + lh + bh) - bh), 'Der Deckel ist die Fläche oben: ' + cm(l) + ' · ' + cm(b) + '.'],
          [Q(l * b * h), 'Das ist das Volumen (wie viel hineinpasst). Gesucht ist die Fläche der Pappe.']];
      } else {
        O = Q(2 * (lb_ + lh + bh));
        frage = 'Die Oberfläche des <b>Quaders</b> berechnen:';
        weg = ['oben und unten: 2 · ' + cm(l) + ' · ' + cm(b) + ' = ' + cm2(2 * lb_), 'vorne und hinten: 2 · ' + cm(l) + ' · ' + cm(h) + ' = ' + cm2(2 * lh) + ', links und rechts: 2 · ' + cm(b) + ' · ' + cm(h) + ' = ' + cm2(2 * bh),
          'O = ' + cm2(2 * lb_) + ' + ' + cm2(2 * lh) + ' + ' + cm2(2 * bh) + ' = ' + cm2(O)];
        tipp = 'Ein Quader hat 6 Rechtecke als Seitenflächen, je zwei gegenüberliegende sind gleich: O = 2 · (l · b + l · h + b · h).';
        L = [[Q(lb_ + lh + bh), 'Das sind nur 3 der 6 Seitenflächen. Jede kommt zweimal vor (oben/unten, vorne/hinten, links/rechts).'],
          [Q(l * b * h), 'Das ist das Volumen (l · b · h). Gesucht ist die Oberfläche: Summe der 6 Rechtecke.'],
          [Q(4 * (l + b + h)), 'Das ist die Länge aller 12 Kanten. Gesucht ist die Oberfläche: Summe der 6 Rechtecke.'],
          [Q(6 * lb_), 'Nicht alle Seitenflächen sind gleich groß – nur gegenüberliegende.']];
      }
    }
    return {
      frage: frage, term: '', bild: p.v === 'w' ? '' : quader(l, b, h, p.v === 'o'),
      felder: [{ id: 'a', art: 'zahl', vor: p.v === 'o' ? 'Pappe:' : 'O =', nach: 'cm²' }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, O); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return { ok: false, tipp: L[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: (p.v === 'o' ? 'Pappe: ' : 'O = ') + cm2(O), weg: weg, muster: { a: z(O) }, sig: 'a2|' + JSON.stringify(p), daten: p,
      koll: L.some(function (x) { return x[0].eq(O); })
    };
  }
  GW.typ({ id: 'a2', op: 'berechnen', afb: 'I', k: ['K4', 'K5', 'K3'], fehler: ['Nur 3 statt 6 Seitenflächen addiert', 'Oberfläche mit Volumen oder Kantenlänge verwechselt', 'Schachtel ohne Deckel: falsche Fläche weggelassen'],
    nr: 51, titel: 'Oberfläche: Quader und Würfel', jg: 6, lb: '2.1', thema: 'Flächeninhalt', make: a2,
    gen: function (r) {
      var v = r.pick(['q', 'q', 'o', 'w']);
      if (v === 'w') { for (;;) { var aw = a2({ v: 'w', l: r.int(2, 10), b: 0, h: 0 }); if (!aw.koll) return aw; } }
      for (;;) {
        var l = r.int(3, 12), b = r.int(2, 9), h = r.int(2, 9), O = 2 * (l * b + l * h + b * h);
        if (l === b || b === h || l === h || O > 500) continue;
        var vals = [O, l * b + l * h + b * h, l * b * h, 4 * (l + b + h), 6 * l * b, l * b + 2 * l * h + 2 * b * h, O - l * h, O - b * h];
        if (new Set(vals).size !== vals.length) continue;
        var aq = a2({ v: v, l: l, b: b, h: h }); if (!aq.koll) return aq;
      }
    } });

  /* ===== af – Fehler finden: Flächeninhalt berechnen (M6 LB 2.1) ===== */
  var ARTEN_A = [{ w: 'formel', h: 'Falsche Flächenformel (Faktor ½ fehlt oder ist zu viel)' }, { w: 'strecke', h: 'Falsche Strecke eingesetzt (keine Höhe zur Grundseite)' },
    { w: 'rechnen', h: 'Rechenfehler' }, { w: 'einheit', h: 'Falsche Einheit beim Ergebnis' }];
  function schritteA(f, p, o) {   // o = { formelFalsch, hWert, sumFalsch, endFalsch, einheitFalsch }
    var hw = o.hWert, halb = f === 'P' ? !!o.formelFalsch : !o.formelFalsch, S = [], A, sum;
    if (f === 'T') {
      sum = p.g + p.c + (o.sumFalsch || 0);
      S.push(halb ? 'A = ½ · (a + c) · h' : 'A = (a + c) · h');
      S.push('A = ' + (halb ? '½ · ' : '') + '(' + cm(p.g) + ' + ' + cm(p.c) + ') · ' + cm(hw));
      S.push('A = ' + (halb ? '½ · ' : '') + cm(sum) + ' · ' + cm(hw));
      A = halb ? Q(sum * hw, 2) : Q(sum * hw);
    } else {
      S.push(halb ? 'A = ½ · g · h' : 'A = g · h');
      S.push('A = ' + (halb ? '½ · ' : '') + cm(p.g) + ' · ' + cm(hw));
      A = halb ? Q(p.g * hw, 2) : Q(p.g * hw);
    }
    A = A.add(Q(o.endFalsch || 0));
    S.push('A = ' + z(A) + (o.einheitFalsch ? ' cm' : ' cm²'));
    return S;
  }
  function af(p) {
    var f = p.f, o = { hWert: p.err === 'strecke' ? p.s : p.h, formelFalsch: p.err === 'formel', einheitFalsch: p.err === 'einheit' }, k;
    if (p.err === 'rechnen') { if (f === 'T' && p.wo === 'sum') { o.sumFalsch = p.d; k = 3; } else { o.endFalsch = p.d; k = f === 'T' ? 4 : 3; } }
    else k = p.err === 'formel' ? 1 : p.err === 'strecke' ? 2 : (f === 'T' ? 4 : 3);
    var term = NAME[f] + ': ' + (f === 'T' ? 'a = ' + cm(p.g) + ', c = ' + cm(p.c) : 'g = ' + cm(p.g)) + ', h = ' + cm(p.h) + ', ' + (f === 'D' ? 'weitere Seite ' : f === 'T' ? 'Schenkel ' : 'Seite ') + cm(p.s);
    term = term.replace(/ cm/g, '\u00a0cm');   // Maßzahl und Einheit nicht trennen
    return GW.fehlerAufgabe({ term: term, schritte: schritteA(f, p, o), k: k, art: p.err, arten: ARTEN_A, richtig: schritteA(f, p, { hWert: p.h }),
      sig: 'af|' + JSON.stringify(p), daten: { p: p, k: k } });
  }
  GW.typ({ id: 'af', op: 'Fehler finden und benennen', afb: 'II', k: ['K1', 'K6'], fehler: ['Faktor ½ beim Dreieck/Trapez vergessen bzw. beim Parallelogramm ergänzt', 'Schräge Seite statt Höhe eingesetzt', 'cm statt cm² beim Flächeninhalt'],
    nr: 52, titel: 'Fehler finden: Flächeninhalt', jg: 6, lb: '2.1', thema: 'Flächeninhalt', make: af,
    gen: function (r) {
      for (;;) {
        var p = genFigur(r, r.pick(['P', 'D', 'T'])); p.err = r.pick(['formel', 'formel', 'strecke', 'strecke', 'rechnen', 'einheit']);
        if (p.err === 'rechnen') {
          p.wo = p.f === 'T' && r.chance(0.5) ? 'sum' : 'end';
          p.d = r.pick([-10, -2, -1, 1, 2, 10]);
          if (p.wo === 'end' && flaeche(p.f, p).val() + p.d <= 0) continue;
          if (p.wo === 'sum' && p.g + p.c + p.d <= 0) continue;
        }
        return af(p);
      }
    } });

  /* ===== ae – Entscheiden und begründen: Flächeninhalt (M6 LB 2.1) ===== */
  var UMF = [[[6, 2], [4, 4]], [[7, 1], [4, 4]], [[6, 3], [5, 4]], [[8, 2], [5, 5]], [[9, 1], [5, 5]], [[7, 3], [6, 4]], [[10, 2], [6, 6]], [[8, 4], [6, 6]]];
  function ae(p) {
    var o = { sig: 'ae|' + JSON.stringify(p), daten: p };
    if (p.t === 'gleich') {
      o.aussage = 'Zwei verschieden geformte Dreiecke haben beide eine Grundseite von ' + cm(p.g) + ' und die zugehörige Höhe ' + cm(p.h) + '. Dann haben sie denselben Flächeninhalt.';
      o.wahr = true;
      o.R = 'Der Flächeninhalt A = ½ · g · h hängt nur von Grundseite und Höhe ab: beide Male ½ · ' + p.g + ' · ' + p.h + ' = ' + cm2(Q(p.g * p.h, 2)) + '.';
      o.G = 'Verschieden geformte Dreiecke haben auch verschieden große Flächen.';
      o.S = 'Beide Figuren sind Dreiecke.';
      o.warumS = 'Auch zwei Dreiecke können verschieden groß sein. Entscheidend ist, dass g und h gleich sind.';
    } else if (p.t === 'dopp') {
      var A1 = Q(p.g * p.h, 2);
      o.aussage = 'Verdoppelt man bei einem Dreieck (g = ' + cm(p.g) + ', h = ' + cm(p.h) + ') die Grundseite <b>und</b> die Höhe, dann verdoppelt sich der Flächeninhalt.';
      o.wahr = false;
      o.R = 'Vorher ½ · ' + p.g + ' · ' + p.h + ' = ' + cm2(A1) + ', nachher ½ · ' + 2 * p.g + ' · ' + 2 * p.h + ' = ' + cm2(A1.mul(Q(4))) + ' – viermal so groß (2 · 2 = 4).';
      o.G = 'Alle Maße werden doppelt so groß, also wird auch der Flächeninhalt doppelt so groß.';
      o.S = 'Beim Verdoppeln der Grundseite allein bleibt der Flächeninhalt gleich.';
      o.warumS = 'Das stimmt nicht: Schon die doppelte Grundseite verdoppelt den Flächeninhalt. Mit doppelter Höhe dazu wird er viermal so groß.';
    } else if (p.t === 'eins') {
      o.aussage = 'Verdoppelt man bei einem Parallelogramm (g = ' + cm(p.g) + ', h = ' + cm(p.h) + ') nur die Grundseite, dann verdoppelt sich der Flächeninhalt.';
      o.wahr = true;
      o.R = 'A = g · h: vorher ' + p.g + ' · ' + p.h + ' = ' + cm2(p.g * p.h) + ', nachher ' + 2 * p.g + ' · ' + p.h + ' = ' + cm2(2 * p.g * p.h) + ' – doppelt so groß.';
      o.G = 'Ein Parallelogramm hat zwei Paare von Seiten – verdoppelt man nur eine, ändert sich der Flächeninhalt nicht im gleichen Maß.';
      o.S = 'Mit längerer Grundseite wird das Parallelogramm größer.';
      o.warumS = 'Größer stimmt, zeigt aber nicht, dass es genau doppelt so groß ist. Dafür mit A = g · h vergleichen.';
    } else if (p.t === 'schraeg') {
      o.aussage = 'Ein Parallelogramm mit den Seitenlängen ' + cm(p.g) + ' und ' + cm(p.s) + ', das kein Rechteck ist, hat den Flächeninhalt ' + cm2(p.g * p.s) + '.';
      o.wahr = false;
      o.R = 'Man braucht die Höhe zur Grundseite. Sie ist kürzer als die schräge Seite ' + cm(p.s) + ', also ist A = ' + p.g + ' cm · h kleiner als ' + cm2(p.g * p.s) + '.';
      o.G = 'Wie beim Rechteck gilt: Flächeninhalt = Seite mal Seite.';
      o.S = 'Beim Parallelogramm muss man immer durch 2 teilen.';
      o.warumS = 'Halbieren gehört zum Dreieck, nicht zum Parallelogramm (A = g · h). Der Fehler ist die schräge Seite statt der Höhe.';
    } else if (p.t === 'umfang') {
      var R = UMF[p.i], a = R[0], b = R[1];
      o.aussage = 'Zwei Rechtecke mit gleichem Umfang haben auch den gleichen Flächeninhalt.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: ' + a[0] + ' cm × ' + a[1] + ' cm und ' + b[0] + ' cm × ' + b[1] + ' cm haben beide den Umfang ' + cm(2 * (a[0] + a[1])) + ', aber die Flächeninhalte ' + cm2(a[0] * a[1]) + ' und ' + cm2(b[0] * b[1]) + '.';
      o.G = 'Wer gleich viel Rand hat, umschließt auch gleich viel Fläche.';
      o.S = 'Rechtecke können verschieden lang und breit sein.';
      o.warumS = 'Das zeigt noch nicht, dass die Flächeninhalte verschieden sind. Erst ein Gegenbeispiel mit Zahlen widerlegt die Aussage.';
    } else {   // Zahl: Dreieck
      var A0 = Q(p.g * p.h, 2), Af = Q(p.g * p.h);
      o.aussage = 'Ein Dreieck mit der Grundseite ' + cm(p.g) + ' und der zugehörigen Höhe ' + cm(p.h) + ' hat den Flächeninhalt ' + cm2(p.wahr ? A0 : Af) + '.';
      o.wahr = p.wahr;
      o.R = 'A = ½ · g · h = ½ · ' + p.g + ' cm · ' + p.h + ' cm = ' + cm2(A0) + ' – ein Dreieck ist ein halbes Parallelogramm.';
      o.G = p.wahr ? 'A = g · h = ' + p.g + ' cm · ' + p.h + ' cm = ' + cm2(Af) + '.' : 'Der Flächeninhalt ist Grundseite mal Höhe: ' + p.g + ' · ' + p.h + ' = ' + z(Af) + '.';
      o.S = p.wahr ? 'Ein Dreieck ist kleiner als das Rechteck mit denselben Maßen.' : 'Ein Dreieck hat drei Seiten, aber nur zwei Maße sind angegeben.';
      o.warumS = p.wahr ? 'Kleiner stimmt, zeigt aber nicht, dass es genau ' + cm2(A0) + ' sind. Dafür ½ · g · h rechnen.' : 'Für den Flächeninhalt reichen Grundseite und zugehörige Höhe. Entscheidend ist der Faktor ½.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 'ae', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Doppelte Maße → doppelter Flächeninhalt angenommen (statt vierfach)', 'Schräge Seite wie eine Höhe verwendet', 'Gleicher Umfang mit gleichem Flächeninhalt verwechselt'],
    nr: 53, titel: 'Entscheiden und begründen: Flächeninhalt', jg: 6, lb: '2.1', thema: 'Flächeninhalt', make: ae,
    gen: function (r) {
      var t = r.pick(['gleich', 'dopp', 'eins', 'schraeg', 'umfang', 'zahl', 'zahl']), p = { t: t, mix: r.int(0, 1e9) };
      p.g = r.int(3, 10); p.h = r.int(2, 8);
      if (t === 'schraeg') p.s = r.int(3, 9);
      if (t === 'umfang') p.i = r.int(0, UMF.length - 1);
      if (t === 'zahl') { p.wahr = r.chance(0.5); if (p.g * p.h % 2) p.g++; }
      return ae(p);
    } });

  /* ===== au – Umkehraufgabe: Figur zu gegebenem Flächeninhalt (M6 LB 2.1) ===== */
  function au(p) {
    var frage, ids, felder, test, mu, stoer, weg, loes;
    if (p.v === 'd') {
      frage = 'Ein Dreieck mit dem Flächeninhalt <b>' + cm2(p.A) + '</b> angeben: Grundseite g und zugehörige Höhe h.';
      ids = ['g', 'h']; felder = [{ id: 'g', art: 'zahl', vor: 'g =', nach: 'cm' }, { id: 'h', art: 'zahl', vor: 'h =', nach: 'cm' }];
      mu = { g: String(2 * p.A / p.m), h: String(p.m) }; stoer = { g: String(p.A), h: '1' };
      test = function (v) {
        var prod = v.g.mul(v.h);
        if (prod.eq(Q(2 * p.A))) return { ok: true };
        if (prod.eq(Q(p.A))) return { ok: false, tipp: 'Probe: ½ · ' + z(v.g) + ' · ' + z(v.h) + ' = ' + z(prod.div(Q(2))) + ' cm². Beim Dreieck wird halbiert – g · h muss also ' + 2 * p.A + ' ergeben.' };
        return { ok: false, tipp: 'Probe: ½ · ' + z(v.g) + ' · ' + z(v.h) + ' = ' + z(prod.div(Q(2))) + ' cm², nicht ' + p.A + ' cm². Es muss g · h = ' + 2 * p.A + ' gelten.' };
      };
      weg = ['½ · g · h = ' + p.A + ' ⇒ g · h = ' + 2 * p.A, 'z. B. g = ' + mu.g + ' cm, h = ' + mu.h + ' cm: ½ · ' + mu.g + ' · ' + mu.h + ' = ' + p.A + ' ✓'];
      loes = 'z. B. g = ' + mu.g + ' cm, h = ' + mu.h + ' cm (jedes Paar mit g · h = ' + 2 * p.A + ' zählt)';
    } else if (p.v === 't') {
      var S = 2 * p.A / p.h, a0 = Math.floor(S / 2) + 1;
      frage = 'Ein Trapez mit der Höhe ' + cm(p.h) + ' und dem Flächeninhalt <b>' + cm2(p.A) + '</b> angeben: die parallelen Seiten a und c, verschieden lang.';
      ids = ['a', 'c']; felder = [{ id: 'a', art: 'zahl', vor: 'a =', nach: 'cm' }, { id: 'c', art: 'zahl', vor: 'c =', nach: 'cm' }];
      mu = { a: String(a0), c: String(S - a0) }; stoer = { a: String(S), c: String(S) };
      test = function (v) {
        var sum = v.a.add(v.c), Av = sum.mul(Q(p.h)).div(Q(2));
        if (v.a.eq(v.c)) return { ok: false, tipp: 'a und c sollen verschieden lang sein (sonst wäre es ein Parallelogramm).' };
        if (sum.eq(Q(S))) return { ok: true };
        if (sum.eq(Q(S, 2))) return { ok: false, tipp: 'Probe: ½ · (' + z(v.a) + ' + ' + z(v.c) + ') · ' + p.h + ' = ' + z(Av) + ' cm². Der Faktor ½ fehlt in der Überlegung: a + c muss ' + S + ' ergeben.' };
        return { ok: false, tipp: 'Probe: ½ · (' + z(v.a) + ' + ' + z(v.c) + ') · ' + p.h + ' = ' + z(Av) + ' cm², nicht ' + p.A + ' cm². Es muss a + c = ' + S + ' gelten.' };
      };
      weg = ['½ · (a + c) · ' + p.h + ' = ' + p.A + ' ⇒ (a + c) · ' + p.h + ' = ' + 2 * p.A + ' ⇒ a + c = ' + S, 'z. B. a = ' + mu.a + ' cm, c = ' + mu.c + ' cm ✓'];
      loes = 'z. B. a = ' + mu.a + ' cm, c = ' + mu.c + ' cm (jedes Paar mit a + c = ' + S + ', a ≠ c zählt)';
    } else {   // gleich groß wie Rechteck, andere Maße
      var Ar = p.l * p.b, gg = [];
      for (var x = 1; x <= 2 * Ar; x++) if (2 * Ar % x === 0 && x !== p.l && x !== p.b && 2 * Ar / x !== p.l && 2 * Ar / x !== p.b) gg.push(x);
      var g0 = gg.filter(function (x) { return x * x >= 2 * Ar; }).sort(function (u, v) { return u - v; })[0] || gg[gg.length - 1];   // möglichst ausgewogen, g ≥ h
      frage = 'Ein Dreieck angeben, das genauso groß ist wie ein Rechteck mit ' + cm(p.l) + ' × ' + cm(p.b) + ' – aber weder Grundseite noch Höhe dürfen ' + cm(p.l) + ' oder ' + cm(p.b) + ' sein.';
      ids = ['g', 'h']; felder = [{ id: 'g', art: 'zahl', vor: 'g =', nach: 'cm' }, { id: 'h', art: 'zahl', vor: 'h =', nach: 'cm' }];
      mu = { g: String(g0), h: String(2 * Ar / g0) }; stoer = { g: String(Ar), h: '1' };
      test = function (v) {
        var prod = v.g.mul(v.h), verb = [Q(p.l), Q(p.b)];
        if (verb.some(function (q) { return q.eq(v.g) || q.eq(v.h); })) return { ok: false, tipp: cm(p.l) + ' und ' + cm(p.b) + ' sind ausgeschlossen – andere Maße suchen.' };
        if (prod.eq(Q(2 * Ar))) return { ok: true };
        if (prod.eq(Q(Ar))) return { ok: false, tipp: 'Probe: ½ · ' + z(v.g) + ' · ' + z(v.h) + ' = ' + z(prod.div(Q(2))) + ' cm², das Rechteck hat ' + Ar + ' cm². Beim Dreieck wird halbiert – g · h muss ' + 2 * Ar + ' ergeben.' };
        return { ok: false, tipp: 'Probe: Das Rechteck hat ' + p.l + ' · ' + p.b + ' = ' + Ar + ' cm², das Dreieck ½ · ' + z(v.g) + ' · ' + z(v.h) + ' = ' + z(prod.div(Q(2))) + ' cm².' };
      };
      weg = ['Rechteck: ' + p.l + ' cm · ' + p.b + ' cm = ' + cm2(Ar), '½ · g · h = ' + Ar + ' ⇒ g · h = ' + 2 * Ar, 'z. B. g = ' + mu.g + ' cm, h = ' + mu.h + ' cm ✓'];
      loes = 'z. B. g = ' + mu.g + ' cm, h = ' + mu.h + ' cm (jedes Paar mit g · h = ' + 2 * Ar + ' ohne ' + p.l + ' und ' + p.b + ' zählt)';
    }
    return {
      frage: frage, term: '', felder: felder, tipp: p.v === 't' ? 'Die Formel A = ½ · (a + c) · h rückwärts lesen: Was muss a + c ergeben?' : 'Die Formel A = ½ · g · h rückwärts lesen: Was muss g · h ergeben?',
      pruefe: function (w) {
        var e = lese(w, ids); if (e.fehler) return e.fehler;
        for (var i = 0; i < ids.length; i++) if (e.w[ids[i]].cmp(Q(0)) <= 0) return { ok: false, tipp: 'Längen müssen größer als 0 sein.' };
        return test(e.w);
      },
      loesung: loes, weg: weg, muster: mu, stoer: stoer, sig: 'au|' + JSON.stringify(p), daten: p
    };
  }
  GW.typ({ id: 'au', op: 'angeben (Umkehraufgabe)', afb: 'III', k: ['K2', 'K1'], fehler: ['Faktor ½ beim Rückwärtsrechnen vergessen (g · h = A statt 2A)', 'Bedingungen der Aufgabe übersehen (a ≠ c, andere Maße)'],
    nr: 54, titel: 'Umkehraufgabe: Figur zu einem Flächeninhalt', jg: 6, lb: '2.1', thema: 'Flächeninhalt', make: au,
    gen: function (r) {
      var v = r.pick(['d', 't', 'r']);
      if (v === 'd') { for (;;) { var A = r.pick([6, 8, 9, 10, 12, 14, 15, 18, 20, 21, 24, 27, 30, 36]), m = r.int(2, 9); if ((2 * A) % m === 0 && 2 * A / m !== m && 2 * A / m <= 24) return au({ v: 'd', A: A, m: m }); } }
      if (v === 't') { for (;;) { var h = r.int(2, 6), S = r.int(5, 16); if ((S * h) % 2 === 0) return au({ v: 't', h: h, A: S * h / 2 }); } }
      for (;;) { var l = r.int(3, 9), b = r.int(2, 8); if (l !== b) return au({ v: 'r', l: l, b: b }); }
    } });

  /* ===== v1 – Volumeneinheiten umrechnen (M6 LB 2.2) =====
     p = { i: Paar-Index, v: 'gk'|'kg', s: Maßzahl in der kleineren Einheit (Q als [n, d]) } */
  var VP = [['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['cm³', 'mm³', 1000], ['l', 'ml', 1000], ['m³', 'l', 1000], ['dm³', 'ml', 1000], ['l', 'cm³', 1000], ['dm³', 'l', 1], ['cm³', 'ml', 1]];
  function v1(p) {
    var P = VP[p.i], F = P[2], s = Q(p.s[0], p.s[1]), gross = s.div(Q(F)), gk = p.v === 'gk';
    var gegeben = gk ? z(gross) + ' ' + P[0] : z(s) + ' ' + P[1], ziel = gk ? P[1] : P[0], soll = gk ? s : gross;
    var regel = F === 1 ? '1 ' + P[0] + ' = 1 ' + P[1] : '1 ' + P[0] + ' = ' + F + ' ' + P[1];
    var warum = { 'm³|dm³': '10 · 10 · 10 Würfel mit 1 dm Kantenlänge füllen 1 m³', 'dm³|cm³': '10 · 10 · 10 Würfel mit 1 cm Kantenlänge füllen 1 dm³', 'cm³|mm³': '10 · 10 · 10 Würfel mit 1 mm Kantenlänge füllen 1 cm³',
      'l|ml': '„milli“ heißt Tausendstel', 'm³|l': '1 m³ = 1000 dm³ und 1 dm³ = 1 l', 'dm³|ml': '1 dm³ = 1 l = 1000 ml', 'l|cm³': '1 l = 1 dm³ = 1000 cm³', 'dm³|l': '1 Liter ist genau 1 dm³', 'cm³|ml': '1 Milliliter ist genau 1 cm³' }[P[0] + '|' + P[1]];
    var tipp = regel + ' (' + warum + ').' + (F === 1 ? ' Die Maßzahl bleibt gleich.' : ' Bei Volumeneinheiten ist die Umrechnungszahl 1000.');
    return {
      frage: 'In <b>' + ziel + '</b> umrechnen:', term: gegeben, felder: [{ id: 'a', art: 'zahl', vor: '=', nach: ziel }], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        if (F === 1) {
          if (u.eq(soll.mul(Q(1000))) || u.eq(soll.div(Q(1000)))) return { ok: false, tipp: regel + ' – hier wird nichts umgerechnet, die Maßzahl bleibt gleich.' };
          return { ok: false, tipp: tipp };
        }
        var falschR = gk ? gross.div(Q(F)) : s.mul(Q(F));
        if (u.eq(falschR)) return { ok: false, tipp: 'Falsche Richtung: ' + (gk ? 'In die kleinere Einheit wird die Maßzahl <b>größer</b> – mal 1000.' : 'In die größere Einheit wird die Maßzahl <b>kleiner</b> – durch 1000.') };
        var f100 = gk ? gross.mul(Q(100)) : s.div(Q(100)), f10 = gk ? gross.mul(Q(10)) : s.div(Q(10));
        if (u.eq(f100)) return { ok: false, tipp: 'Die Umrechnungszahl 100 gehört zu Flächeneinheiten. ' + regel + ' (' + warum + ').' };
        if (u.eq(f10)) return { ok: false, tipp: 'Die Umrechnungszahl 10 gehört zu Längeneinheiten. ' + regel + ' (' + warum + ').' };
        for (var j = -9; j <= 9; j++) if (j && u.eq(soll.mul(j > 0 ? Q(Math.pow(10, j)) : Q(1, Math.pow(10, -j))))) return { ok: false, tipp: 'Die Ziffern stimmen, aber das Komma steht an der falschen Stelle. ' + regel + '.' };
        return { ok: false, tipp: tipp };
      },
      loesung: gegeben + ' = ' + z(soll) + ' ' + ziel,
      weg: [regel + '  (' + warum + ')', F === 1 ? gegeben + ' = ' + z(soll) + ' ' + ziel : gegeben + ' = (' + z(gk ? gross : s) + (gk ? ' · ' : ' : ') + F + ') ' + ziel + ' = ' + z(soll) + ' ' + ziel],
      muster: { a: z(soll) }, sig: 'v1|' + JSON.stringify(p), daten: { i: p.i, v: p.v, s: p.s, F: F, P: P }
    };
  }
  GW.typ({ id: 'v1', op: 'umrechnen', afb: 'I', k: ['K5'], fehler: ['Umrechnungszahl 100 oder 10 statt 1000', 'In die falsche Richtung umgerechnet', '1 l = 1 dm³ bzw. 1 ml = 1 cm³ nicht gewusst'],
    nr: 55, titel: 'Volumeneinheiten umrechnen', jg: 6, lb: '2.2', thema: 'Volumen', make: v1,
    gen: function (r) {
      var i = r.chance(0.2) ? r.int(7, 8) : r.int(0, 6), F = VP[i][2], v = r.pick(['gk', 'kg']), s;
      if (F === 1) { var w = r.pick([[r.int(2, 40), 1], [r.int(11, 99), 10], [r.int(101, 999), 100]]); s = Q(w[0], w[1]); v = 'gk'; }
      else if (v === 'gk') {   // größere Einheit: ganze Zahl oder Dezimalbruch mit bis zu 3 Nachkommastellen
        var t = r.next(); s = t < 0.45 ? Q(r.int(1, 30) * 1000) : t < 0.8 ? Q(r.int(1, 99) * 100) : Q(r.int(1, 999) * (r.chance(0.5) ? 10 : 1));
      } else {
        var u = r.next(); s = u < 0.4 ? Q(r.int(1, 40) * 1000) : u < 0.8 ? Q(r.int(1, 99) * 100) : Q(r.int(1, 99) * 10);
      }
      return v1({ i: i, v: v, s: [s.n, s.d] });
    } });

  /* ===== v2 – Volumen eines Quaders (M6 LB 2.2) ===== */
  var LTX = [['Ein quaderförmiges Aquarium', 'Wasser'], ['Ein quaderförmiger Blumenkasten', 'Erde'], ['Eine quaderförmige Kühlbox', 'Inhalt'], ['Ein quaderförmiger Sandkasten', 'Sand']];
  function v2(p) {
    var l = p.l, b = p.b, h = p.h, V = Q(l * b * h), O = Q(2 * (l * b + l * h + b * h)), frage, bild = '', feld, soll, weg, L = [], tipp = 'V = l · b · h (Länge · Breite · Höhe).';
    if (p.v === 'v') {
      frage = 'Das Volumen des Quaders berechnen:'; bild = quader(l, b, h); feld = { id: 'a', art: 'zahl', vor: 'V =', nach: 'cm³' }; soll = V;
      weg = ['V = l · b · h = ' + cm(l) + ' · ' + cm(b) + ' · ' + cm(h) + ' = ' + cm3(V)];
    } else if (p.v === 'mix') {   // h in dm angegeben
      var hd = Q(h, 10);
      frage = 'Ein Quader ist ' + cm(l) + ' lang, ' + cm(b) + ' breit und ' + z(hd) + ' dm hoch. Das Volumen in cm³ berechnen:'; feld = { id: 'a', art: 'zahl', vor: 'V =', nach: 'cm³' }; soll = V;
      weg = [z(hd) + ' dm = ' + cm(h) + '  (erst alle Kanten in dieselbe Einheit)', 'V = ' + cm(l) + ' · ' + cm(b) + ' · ' + cm(h) + ' = ' + cm3(V)];
      L.push([Q(l * b).mul(hd), 'Erst alle Kanten in dieselbe Einheit umrechnen: ' + z(hd) + ' dm = ' + cm(h) + '.']);
      tipp = 'Erst die Höhe in cm umrechnen (1 dm = 10 cm), dann V = l · b · h.';
    } else if (p.v === 'l') {
      var K = LTX[p.k]; soll = V.div(Q(1000));
      frage = K[0] + ' ist innen ' + cm(l) + ' lang, ' + cm(b) + ' breit und ' + cm(h) + ' hoch. Wie viele Liter ' + K[1] + ' passen hinein?'; feld = { id: 'a', art: 'zahl', vor: 'V =', nach: 'l' };
      weg = ['V = ' + cm(l) + ' · ' + cm(b) + ' · ' + cm(h) + ' = ' + cm3(V), cm3(V) + ' = ' + z(soll) + ' dm³ = ' + z(soll) + ' l  (1 l = 1 dm³ = 1000 cm³)'];
      L.push([V, 'Das sind cm³. Gefragt ist in Liter: 1 l = 1 dm³ = 1000 cm³.'], [V.div(Q(100)), '1 l = 1000 cm³, nicht 100 cm³.'], [V.div(Q(10)), '1 l = 1000 cm³, nicht 10 cm³.']);
      tipp = 'Erst V = l · b · h in cm³, dann in Liter umrechnen: 1 l = 1 dm³ = 1000 cm³.';
    } else {   // Höhe gesucht
      frage = 'Ein Quader hat das Volumen ' + cm3(V) + '. Er ist ' + cm(l) + ' lang und ' + cm(b) + ' breit. Wie hoch ist er?'; feld = { id: 'a', art: 'zahl', vor: 'h =', nach: 'cm' }; soll = Q(h);
      weg = ['V = l · b · h ⇒ ' + z(V) + ' = ' + l + ' · ' + b + ' · h = ' + l * b + ' · h', 'h = ' + z(V) + ' : ' + l * b + ' = ' + cm(h)];
      L.push([V.sub(Q(l + b)), 'Die Kanten werden multipliziert, nicht addiert: ' + z(V) + ' = ' + l + ' · ' + b + ' · h.'], [V.div(Q(l)), 'Durch Länge <b>und</b> Breite teilen: h = V : (l · b).'], [V.div(Q(b)), 'Durch Länge <b>und</b> Breite teilen: h = V : (l · b).'],
        [Q(l * b), 'Das ist die Grundfläche. h = V : (l · b).']);
      tipp = 'V = l · b · h rückwärts: h = V : (l · b).';
    }
    if (p.v !== 'h') { L.push([Q(l + b + h), 'Die Kanten werden multipliziert, nicht addiert: V = l · b · h.']); L.push([O, 'Das ist die Oberfläche. Gesucht ist das Volumen: V = l · b · h.']); }
    return {
      frage: frage, term: '', bild: bild, felder: [feld], tipp: tipp,
      pruefe: function (w) {
        var r = GW.pruefZahl(w.a, soll); if (r.ungueltig || r.ok) return r; var u = r.z.q;
        for (var i = 0; i < L.length; i++) if (u.eq(L[i][0])) return { ok: false, tipp: L[i][1] };
        return { ok: false, tipp: tipp };
      },
      loesung: feld.vor + ' ' + z(soll) + ' ' + feld.nach, weg: weg, muster: { a: z(soll) }, sig: 'v2|' + JSON.stringify(p), daten: p,
      koll: L.some(function (x) { return x[0].eq(soll); })
    };
  }
  GW.typ({ id: 'v2', op: 'berechnen', afb: 'I', k: ['K3', 'K5'], fehler: ['Kanten addiert statt multipliziert', 'Einheiten nicht angeglichen (dm und cm gemischt)', 'cm³ nicht in Liter umgerechnet (1 l = 1000 cm³)'],
    nr: 56, titel: 'Volumen eines Quaders', jg: 6, lb: '2.2', thema: 'Volumen', make: v2,
    gen: function (r) {
      var v = r.pick(['v', 'v', 'mix', 'l', 'h']);
      for (;;) {
        var p = { v: v }, l, b, h;
        if (v === 'l') { l = 10 * r.int(3, 10); b = 10 * r.int(2, 5); h = 10 * r.int(2, 5); p.k = r.int(0, LTX.length - 1); }
        else if (v === 'mix') { l = r.int(3, 12); b = r.int(2, 8); h = 10 * r.int(1, 4) + (r.chance(0.3) ? 5 : 0); if (l * b * h > 3000) continue; }
        else { l = r.int(2, 12); b = r.int(2, 10); h = r.int(2, 10); if (l * b * h > 600) continue; }
        p.l = l; p.b = b; p.h = h;
        if (v === 'h' && (l === b || l * b === h)) continue;
        var a = v2(p);
        if (!a.koll) return a;
      }
    } });

  /* ===== ve – Entscheiden und begründen: Volumen (M6 LB 2.2) ===== */
  var VGL = [[[2, 2, 6], [1, 4, 6]], [[2, 3, 4], [1, 4, 6]], [[2, 2, 8], [1, 4, 8]], [[3, 3, 4], [2, 3, 6]], [[2, 4, 4], [1, 4, 8]], [[2, 2, 9], [1, 6, 6]], [[3, 4, 4], [2, 4, 6]]];
  function oQ(q) { return 2 * (q[0] * q[1] + q[0] * q[2] + q[1] * q[2]); }
  function ve(p) {
    var o = { sig: 've|' + JSON.stringify(p), daten: p };
    if (p.t === 'wuerfel') {
      var a = p.a;
      o.aussage = 'Verdoppelt man die Kantenlänge eines Würfels von ' + cm(a) + ' auf ' + cm(2 * a) + ', dann verdoppelt sich sein Volumen.';
      o.wahr = false;
      o.R = 'Vorher ' + a + ' · ' + a + ' · ' + a + ' = ' + cm3(a * a * a) + ', nachher ' + 2 * a + ' · ' + 2 * a + ' · ' + 2 * a + ' = ' + cm3(8 * a * a * a) + ' – achtmal so viel (2 · 2 · 2 = 8).';
      o.G = 'Die Kanten werden doppelt so lang, also wird auch das Volumen doppelt so groß.';
      o.S = 'Das Volumen vervierfacht sich, weil jede Seitenfläche viermal so groß wird.';
      o.warumS = 'Die Flächen werden zwar viermal so groß, aber auch die Höhe verdoppelt sich: 2 · 2 · 2 = 8.';
    } else if (p.t === 'einh') {
      var E = [['l', 'cm³', '1 l = 1 dm³ = 1000 cm³'], ['m³', 'dm³', '1 m³ = 1000 dm³ (10 · 10 · 10 Würfel mit 1 dm Kante)'], ['dm³', 'cm³', '1 dm³ = 1000 cm³ (10 · 10 · 10 Würfel mit 1 cm Kante)'], ['l', 'ml', '1 l = 1000 ml']][p.e];
      var x = Q(p.x[0], p.x[1]), y = x.mul(Q(p.wahr ? 1000 : 100));
      o.aussage = z(x) + ' ' + E[0] + ' = ' + z(y) + ' ' + E[1] + '.';
      o.wahr = p.wahr;
      o.R = E[2] + ', also ' + z(x) + ' ' + E[0] + ' = ' + z(x.mul(Q(1000))) + ' ' + E[1] + '.';
      o.G = p.wahr ? 'Bei der nächstkleineren Einheit ist die Umrechnungszahl 100, also ' + z(x) + ' ' + E[0] + ' = ' + z(x.mul(Q(100))) + ' ' + E[1] + '.' : 'Bei der nächstkleineren Einheit ist die Umrechnungszahl 100.';
      o.S = p.wahr ? 'In beiden Angaben stehen dieselben Ziffern.' : E[0] + ' und ' + E[1] + ' kann man nicht ineinander umrechnen.';
      o.warumS = p.wahr ? 'Gleiche Ziffern reichen nicht – entscheidend ist die Umrechnungszahl 1000.' : 'Doch: ' + E[2] + '. Der Fehler ist die Umrechnungszahl 100.';
    } else if (p.t === 'oberfl') {
      var A = VGL[p.i][0], B = VGL[p.i][1];
      o.aussage = 'Zwei Quader mit demselben Volumen haben auch dieselbe Oberfläche.';
      o.wahr = false;
      o.R = 'Gegenbeispiel: ' + A.join(' cm × ') + ' cm und ' + B.join(' cm × ') + ' cm haben beide ' + cm3(A[0] * A[1] * A[2]) + ', aber die Oberflächen ' + cm2(oQ(A)) + ' und ' + cm2(oQ(B)) + '.';
      o.G = 'Gleiches Volumen heißt gleich viele Einheitswürfel – also auch gleich viel Fläche außen.';
      o.S = 'Quader können verschieden hoch sein.';
      o.warumS = 'Das allein zeigt nicht, dass die Oberflächen verschieden sind. Erst ein Gegenbeispiel mit Zahlen widerlegt die Aussage.';
    } else {   // passt: Aquarium in Liter
      var V = p.l * p.b * p.h, X = p.wahr ? V / 1000 : V / 100;
      o.aussage = 'In ein quaderförmiges Aquarium mit den Innenmaßen ' + p.l + ' cm × ' + p.b + ' cm × ' + p.h + ' cm passen ' + z(Q(X)) + ' l Wasser.';
      o.wahr = p.wahr;
      o.R = 'V = ' + p.l + ' · ' + p.b + ' · ' + p.h + ' = ' + cm3(V) + ' = ' + z(Q(V, 1000)) + ' dm³ = ' + z(Q(V, 1000)) + ' l, denn 1 l = 1000 cm³.';
      o.G = p.wahr ? cm3(V) + ' : 100 = ' + z(Q(V, 100)) + ' l, denn 1 l = 100 cm³.' : 'Man rechnet ' + cm3(V) + ' : 100 = ' + z(Q(V, 100)) + ' l – das stimmt also.';
      o.S = p.wahr ? 'In ein Aquarium passt immer viel Wasser.' : 'Wasser misst man in Litern, nicht in Kubikzentimetern.';
      o.warumS = p.wahr ? 'Das zeigt nicht, dass es genau ' + z(Q(X)) + ' l sind. Dafür das Volumen berechnen und umrechnen.' : 'Doch: 1 ml = 1 cm³ und 1 l = 1000 cm³. Der Fehler ist die Umrechnung.';
    }
    o.weg = [o.R];
    return GW.entscheidAufgabe(GW.rng(p.mix), o);
  }
  GW.typ({ id: 've', op: 'entscheiden und begründen', afb: 'II', k: ['K1'], fehler: ['Doppelte Kantenlänge → doppeltes Volumen angenommen (statt achtfach)', 'Umrechnungszahl 100 statt 1000', 'Gleiches Volumen mit gleicher Oberfläche verwechselt'],
    nr: 57, titel: 'Entscheiden und begründen: Volumen', jg: 6, lb: '2.2', thema: 'Volumen', make: ve,
    gen: function (r) {
      var t = r.pick(['wuerfel', 'einh', 'einh', 'oberfl', 'passt', 'passt']), p = { t: t, mix: r.int(0, 1e9) };
      if (t === 'wuerfel') p.a = r.int(2, 5);
      else if (t === 'einh') { p.e = r.int(0, 3); p.wahr = r.chance(0.5); var x = r.pick([Q(r.int(2, 9)), Q(r.int(11, 49), 10), Q(r.int(1, 9), 4)]); p.x = [x.n, x.d]; }
      else if (t === 'oberfl') p.i = r.int(0, VGL.length - 1);
      else { p.l = 10 * r.int(4, 10); p.b = 10 * r.int(2, 5); p.h = 10 * r.int(2, 5); p.wahr = r.chance(0.5); }
      return ve(p);
    } });

  /* ===== vz – Zuordnen: Gegenstand ↔ passendes Volumen (Schätzen, M6 LB 2.2) =====
     Werte in cm³; ausgewählte Karten unterscheiden sich mindestens um den Faktor 8, damit die Zuordnung eindeutig ist. */
  var DINGE = [['ein Teelöffel (gestrichen voll)', 5, '5 ml'], ['ein Zuckerwürfel', 3, '3 cm³'], ['eine Kaffeetasse', 200, '200 ml'], ['ein Joghurtbecher', 150, '150 ml'],
    ['ein Getränkekarton', 1000, '1 l'], ['ein Putzeimer', 10000, '10 l'], ['eine Gießkanne', 10000, '10 l'], ['eine gefüllte Badewanne', 150000, '150 l'],
    ['ein Kühlschrank (innen)', 150000, '150 l'], ['ein Klassenzimmer', 200000000, '200 m³'], ['ein Schuhkarton', 8000, '8 dm³'], ['eine Streichholzschachtel', 30, '30 cm³'],
    ['ein Lkw-Laderaum', 60000000, '60 m³'], ['eine Trinkflasche', 500, '0,5 l']];
  var ZUSATZ = [[1, '1 cm³'], [50, '50 ml'], [2000, '2 l'], [40000, '40 l'], [2000000, '2 m³'], [20000000, '20 m³'], [1000000, '1 m³'], [500000, '500 l']];
  function weit(a, b) { return Math.max(a, b) / Math.min(a, b) >= 8; }
  function vz(p) {
    var D = p.d.map(function (i) { return DINGE[i]; }), Zs = ZUSATZ[p.z];
    var links = D.map(function (x) { return x[0].charAt(0).toUpperCase() + x[0].slice(1); });
    var rechts = D.map(function (x, i) { return { h: x[2], zu: i }; }).concat([{ h: Zs[1], zu: -1 }]);
    var weg = D.map(function (x, i) { return '(' + (i + 1) + ') ' + links[i] + ': etwa ' + x[2]; });
    weg.push(Zs[1] + ' passt zu keinem Gegenstand. Bezugsgrößen: 1 cm³ = Würfel mit 1 cm Kante, 1 l = 1 dm³ ≈ Getränkekarton, 1 m³ = Würfel mit 1 m Kante.');
    return GW.zuordAufgabe(GW.rng(p.mix), { frage: 'Jedem Gegenstand das passende Volumen zuordnen – schätzen (ein Wert bleibt übrig):', links: links, rechts: rechts,
      tipp: 'Mit Bezugsgrößen vergleichen: 1 cm³ = Würfel mit 1 cm Kante (etwa ein Fingernagel groß), 1 l ≈ ein Getränkekarton, 1 m³ = Würfel mit 1 m Kante.',
      weg: weg, sig: 'vz|' + JSON.stringify([p.d, p.z]), daten: p });
  }
  GW.typ({ id: 'vz', op: 'zuordnen (schätzen)', afb: 'II', k: ['K3', 'K1'], fehler: ['Keine Bezugsgrößen für 1 cm³, 1 l, 1 m³', 'Liter und Kubikmeter in der Größenordnung verwechselt'],
    nr: 58, titel: 'Zuordnen: Volumen schätzen', jg: 6, lb: '2.2', thema: 'Volumen', make: vz,
    gen: function (r) {
      for (;;) {
        var d = r.shuffle(DINGE.map(function (_, i) { return i; })).slice(0, 3), w = d.map(function (i) { return DINGE[i][1]; });
        if (!weit(w[0], w[1]) || !weit(w[0], w[2]) || !weit(w[1], w[2])) continue;
        var zs = ZUSATZ.map(function (_, i) { return i; }).filter(function (i) { return w.every(function (x) { return weit(x, ZUSATZ[i][0]); }); });
        if (!zs.length) continue;
        return vz({ d: d, z: r.pick(zs), mix: r.int(0, 1e9) });
      }
    } });
})(typeof window !== 'undefined' ? window : globalThis);
