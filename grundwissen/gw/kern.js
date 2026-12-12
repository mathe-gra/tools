/* Grundwissen-Trainer – Kern: Zufall mit Startwert, exakte Brüche, Termparser, Formelsatz, Klassen-Code.
   Code: MIT-Lizenz · mathe-gra (GRA). Keine Bibliotheken, keine Verbindung nach außen. */
(function (G) {
  'use strict';
  var GW = G.GW = G.GW || {};
  GW.typen = GW.typen || {};

  /* ---------- Zufall (deterministisch aus Startwert, für den Klassen-Code) ---------- */
  function sfc32(a, b, c, d) {
    return function () {
      a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
      var t = (a + b) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0;
      c = (c << 21) | (c >>> 11); d = (d + 1) | 0; t = (t + d) | 0; c = (c + t) | 0;
      return (t >>> 0) / 4294967296;
    };
  }
  function mix(h) { h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; }
  GW.rng = function (seed) {
    var s = mix((seed >>> 0) + 0x9e3779b9), f = sfc32(s, mix(s + 1), mix(s + 2), mix(s + 3));
    for (var i = 0; i < 12; i++) f();
    var r = {
      next: f,
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },        // a..b inklusive
      pick: function (arr) { return arr[Math.floor(f() * arr.length)]; },
      chance: function (p) { return f() < p; },
      sign: function () { return f() < 0.5 ? -1 : 1; },
      intNZ: function (a, b) { var v; do { v = r.int(a, b); } while (v === 0); return v; },
      shuffle: function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
    return r;
  };
  GW.mix = mix;
  /* echter Zufall für neue Startwerte: crypto.getRandomValues */
  GW.zufallsStart = function (bits) {
    var u = new Uint32Array(1);
    try { (G.crypto || {}).getRandomValues(u); } catch (e) { u[0] = Math.floor(Math.random() * 4294967296); }
    if (!u[0]) u[0] = Math.floor(Math.random() * 4294967296);
    return bits >= 32 ? u[0] >>> 0 : u[0] & ((1 << bits) - 1);
  };

  /* ---------- exakte Brüche ---------- */
  function ggt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function kgv(a, b) { return Math.abs(a / ggt(a, b) * b); }
  GW.ggt = ggt; GW.kgv = kgv;
  function Q(n, d) {
    if (d === undefined) d = 1;
    if (!isFinite(n) || !isFinite(d) || d === 0 || Math.round(n) !== n || Math.round(d) !== d) throw new Error('Q: ungültig ' + n + '/' + d);
    if (d < 0) { n = -n; d = -d; }
    var g = ggt(n, d) || 1; this.n = n / g; this.d = d / g; if (this.n === 0) this.n = 0;
  }
  Q.prototype.add = function (o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); };
  Q.prototype.sub = function (o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); };
  Q.prototype.mul = function (o) { return new Q(this.n * o.n, this.d * o.d); };
  Q.prototype.div = function (o) { if (o.n === 0) throw new Error('Division durch 0'); return new Q(this.n * o.d, this.d * o.n); };
  Q.prototype.neg = function () { return new Q(-this.n, this.d); };
  Q.prototype.eq = function (o) { return this.n === o.n && this.d === o.d; };
  Q.prototype.isInt = function () { return this.d === 1; };
  Q.prototype.isZero = function () { return this.n === 0; };
  Q.prototype.abs = function () { return new Q(Math.abs(this.n), this.d); };
  Q.prototype.inv = function () { return new Q(this.d, this.n); };
  Q.prototype.cmp = function (o) { return this.n * o.d - o.n * this.d; };
  Q.prototype.val = function () { return this.n / this.d; };
  Q.prototype.pow = function (k) { var r = new Q(1); for (var i = 0; i < k; i++) r = r.mul(this); return r; };
  Q.prototype.toString = function () { return this.d === 1 ? String(this.n) : this.n + '/' + this.d; };
  GW.Q = function (n, d) { return new Q(n, d); };
  GW.istQ = function (x) { return x instanceof Q; };
  GW.dezQ = function (s) { // "12,5" → 25/2 (exakt)
    var m = /^([+-]?)(\d*)(?:[.,](\d+))?$/.exec(s); if (!m || (m[2] === '' && !m[3])) return null;
    var nk = m[3] || '', z = parseInt((m[2] || '0') + nk, 10), d = Math.pow(10, nk.length);
    if (nk.length > 8) return null; return new Q(m[1] === '-' ? -z : z, d);
  };

  /* ---------- Formelsatz (HTML, eigene CSS-Klassen, keine fremden Schriften) ---------- */
  var MINUS = '−';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  GW.esc = esc;
  GW.frac = function (z, n) { return '<span class="fr"><span>' + z + '</span><span>' + n + '</span></span>'; };
  GW.zahl = function (x) { // Zahl/Q → Text mit Dezimalkomma, Minuszeichen
    if (x instanceof Q) x = x.val();
    var s = (Math.round(x * 1e8) / 1e8).toString();
    if (/e/.test(s)) s = x.toFixed(6);
    s = s.replace('.', ',').replace('-', MINUS);
    var m = /^(−?)(\d+)(,\d+)?$/.exec(s);
    if (m && m[2].length > 4) s = m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (m[3] || '');
    return s;
  };
  GW.q = function (q, opt) { // Q → HTML (gestapelter Bruch)
    opt = opt || {};
    if (!(q instanceof Q)) q = new Q(q);
    if (q.d === 1) return (q.n < 0 ? MINUS : '') + Math.abs(q.n);
    return (q.n < 0 ? MINUS : '') + GW.frac(Math.abs(q.n), q.d);
  };
  GW.qText = function (q) { return q.d === 1 ? String(q.n).replace('-', MINUS) : String(q.n).replace('-', MINUS) + '/' + q.d; };
  /* Koeffizient vor einer Variablen: 1 → "", −1 → "−", ½ → Bruch */
  GW.koef = function (q, erstes) {
    if (!(q instanceof Q)) q = new Q(q);
    var s = q.n < 0 ? MINUS : (erstes ? '' : '+'), a = q.abs();
    if (a.n === 1 && a.d === 1) return s;
    return s + GW.q(a);
  };
  /* Polynom-Darstellung: terme = [[Q oder Zahl, 'x²'-HTML], …] in gegebener Reihenfolge */
  GW.summe = function (terme) {
    var out = '', erst = true;
    terme.forEach(function (t) {
      var c = t[0] instanceof Q ? t[0] : new Q(t[0]), v = t[1] || '';
      if (c.isZero()) return;
      var a = c.abs(), vz = c.n < 0 ? MINUS : '+';
      var body = v ? ((a.n === 1 && a.d === 1) ? v : GW.q(a) + v) : GW.q(a);
      out += erst ? (c.n < 0 ? MINUS : '') + body : ' ' + vz + ' ' + body;
      erst = false;
    });
    return out || '0';
  };
  GW.var = function (name, exp) { return '<i>' + name + '</i>' + (exp && exp !== 1 ? '<sup>' + exp + '</sup>' : ''); };
  GW.klammer = function (s) { return '(' + s + ')'; };
  GW.zk = function (q) { // Zahl in Rechnung: negative in Klammern
    if (!(q instanceof Q)) q = new Q(q);
    return q.n < 0 ? '(' + GW.q(q) + ')' : GW.q(q);
  };

  /* ---------- Eingabe normalisieren ---------- */
  GW.norm = function (s) {
    return String(s == null ? '' : s)
      .replace(/[−‒–—‐]/g, '-')
      .replace(/[·⋅∙×‧*]/g, '*')
      .replace(/÷/g, ':')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/⁄/g, '/')
      .replace(/ | /g, ' ')
      .trim();
  };

  /* Zahl (ganz, Dezimal, Bruch, gemischt) → {q, art} oder null */
  GW.leseZahl = function (s) {
    s = GW.norm(s).replace(/\s*%$/, '').replace(/\s+/g, ' ').trim();
    if (!s) return null;
    var m;
    if ((m = /^([+-]?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s))) { // gemischte Zahl 1 7/12
      var g = +m[2], z = +m[3], n = +m[4]; if (!n) return null;
      var q = new Q(g * n + z, n); if (m[1] === '-') q = q.neg();
      return { q: q, art: 'gemischt', g: g, z: z, n: n };
    }
    if ((m = /^([+-]?)\s*\(?\s*([+-]?)\s*(\d+)\s*\)?\s*\/\s*\(?\s*([+-]?)\s*(\d+)\s*\)?$/.exec(s))) {
      if (!+m[5]) return { fehler: 'null' };
      var neg = ((m[1] === '-') + (m[2] === '-') + (m[4] === '-')) % 2;
      return { q: new Q(neg ? -m[3] : +m[3], +m[5]), art: 'bruch', z: +m[3], n: +m[5] };
    }
    if ((m = /^[+-]?\d+$/.exec(s.replace(/\s/g, '')))) return { q: new Q(parseInt(s.replace(/\s/g, ''), 10)), art: 'ganz' };
    var d = GW.dezQ(s.replace(/\s/g, '').replace(/^\+/, ''));
    if (d) return { q: d, art: 'dez' };
    return null;
  };

  /* ---------- Termparser ---------- */
  // AST: {k:'n',q,txt} {k:'v',v} {k:'add',it:[{neg,e}]} {k:'mul',it:[{div,e}]} {k:'pow',b,p} {k:'neg',e} {k:'par',e}
  function Fehler(msg, pos) { this.msg = msg; this.pos = pos; }
  GW.parse = function (str, vars) {
    vars = vars || ['x'];
    var s = GW.norm(str).replace(/:/g, '/').replace(/,/g, '.'), i = 0, toks = [];
    while (i < s.length) {
      var c = s[i];
      if (c === ' ') { i++; continue; }
      if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; var t = s.slice(i, j); if ((t.match(/\./g) || []).length > 1 || t === '.') throw new Fehler('Zahl „' + t.replace('.', ',') + '“ nicht lesbar', i); toks.push({ t: 'n', v: t, p: i }); i = j; continue; }
      if (/[a-zA-Z]/.test(c)) {
        if (vars.indexOf(c) < 0) throw new Fehler(vars.length === 1 ? 'Nur die Variable ' + vars[0] + ' verwenden' : 'Nur die Variablen ' + vars.join(', ') + ' verwenden', i);
        toks.push({ t: 'v', v: c, p: i }); i++; continue;
      }
      if ('+-*/^()'.indexOf(c) >= 0) { toks.push({ t: c, p: i }); i++; continue; }
      if (c === '=') throw new Fehler('Nur den Term eingeben, ohne „=“', i);
      throw new Fehler('Zeichen „' + c + '“ nicht erlaubt', i);
    }
    var p = 0;
    function peek() { return toks[p]; }
    function eat(t) { if (toks[p] && toks[p].t === t) return toks[p++]; return null; }
    function expr() {
      var it = [], neg = false;
      if (eat('-')) neg = true; else eat('+');
      it.push({ neg: neg, e: term() });
      while (peek() && (peek().t === '+' || peek().t === '-')) { var n = toks[p++].t === '-'; if (peek() && (peek().t === '+' || peek().t === '-')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ neg: n, e: term() }); }
      return it.length === 1 && !it[0].neg ? it[0].e : { k: 'add', it: it };
    }
    function startsFactor(t) { return t && (t.t === 'n' || t.t === 'v' || t.t === '('); }
    function term() {
      var it = [{ div: false, e: factor() }];
      for (;;) {
        var t = peek();
        if (t && (t.t === '*' || t.t === '/')) { p++; if (peek() && (peek().t === '*' || peek().t === '/')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ div: t.t === '/', e: factor() }); }
        else if (startsFactor(t)) {
          var prev = it[it.length - 1].e;
          if (t.t === 'n' && (prev.k === 'n' || (prev.k === 'pow' && prev.b.k === 'n'))) throw new Fehler('Zwischen zwei Zahlen fehlt ein Rechenzeichen', t.p);
          it.push({ div: false, e: factor(), impl: true });
        } else break;
      }
      return it.length === 1 ? it[0].e : { k: 'mul', it: it };
    }
    function factor() {
      var b = atom();
      if (eat('^')) {
        var neg = !!eat('-'), t = eat('n');
        if (!t || !/^\d+$/.test(t.v)) throw new Fehler('Nach ^ eine ganze Zahl als Exponent', (t || peek() || { p: s.length }).p);
        var e = parseInt(t.v, 10) * (neg ? -1 : 1);
        if (e < 0 || e > 9) throw new Fehler('Exponent ' + e + ' hier nicht vorgesehen', t.p);
        return { k: 'pow', b: b, p: e };
      }
      return b;
    }
    function atom() {
      var t = peek();
      if (!t) throw new Fehler('Term ist unvollständig', s.length);
      if (t.t === 'n') { p++; return { k: 'n', q: GW.dezQ(t.v), txt: t.v }; }
      if (t.t === 'v') { p++; return { k: 'v', v: t.v }; }
      if (t.t === '(') { p++; if (peek() && peek().t === ')') throw new Fehler('Leere Klammer', peek().p); var e = expr(); if (!eat(')')) throw new Fehler('Klammer wird nicht geschlossen', s.length); return { k: 'par', e: e }; }
      if (t.t === '-') { p++; return { k: 'neg', e: factor() }; }
      if (t.t === ')') throw new Fehler('Klammer zu ohne Klammer auf', t.p);
      throw new Fehler('Rechenzeichen an falscher Stelle', t.p);
    }
    if (!toks.length) throw new Fehler('Noch nichts eingegeben', 0);
    var ast = expr();
    if (p < toks.length) throw new Fehler(toks[p].t === ')' ? 'Klammer zu ohne Klammer auf' : 'Eingabe nicht lesbar', toks[p].p);
    return ast;
  };
  GW.Fehler = Fehler;
  GW.versuchParse = function (str, vars) { try { return { ast: GW.parse(str, vars) }; } catch (e) { if (e instanceof Fehler) return { fehler: e.msg }; throw e; } };

  /* ---------- Polynome (exakt) ---------- */
  // Darstellung: { schlüssel: Q }, Schlüssel = sortierte Variablen mit Exponent, z. B. "a1b2", "" = Konstante
  function key(m) { return Object.keys(m).sort().filter(function (v) { return m[v]; }).map(function (v) { return v + m[v]; }).join(''); }
  function unkey(k) { var m = {}, r = /([a-z])(\d+)/g, x; while ((x = r.exec(k))) m[x[1]] = +x[2]; return m; }
  var P = {
    konst: function (q) { var o = {}; if (!q.isZero()) o[''] = q; return o; },
    var: function (v) { var o = {}; o[v + '1'] = new Q(1); return o; },
    add: function (a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) { o[k] = o[k] ? o[k].add(b[k]) : b[k]; if (o[k].isZero()) delete o[k]; } return o; },
    neg: function (a) { var o = {}; for (var k in a) o[k] = a[k].neg(); return o; },
    mul: function (a, b) {
      var o = {};
      for (var k1 in a) for (var k2 in b) {
        var m1 = unkey(k1), m2 = unkey(k2); for (var v in m2) m1[v] = (m1[v] || 0) + m2[v];
        var k = key(m1), c = a[k1].mul(b[k2]); o[k] = o[k] ? o[k].add(c) : c; if (o[k].isZero()) delete o[k];
      }
      return o;
    },
    eq: function (a, b) { var d = P.add(a, P.neg(b)); return Object.keys(d).length === 0; },
    istKonst: function (a) { var ks = Object.keys(a); return ks.length === 0 || (ks.length === 1 && ks[0] === ''); },
    konstWert: function (a) { return a[''] || new Q(0); },
    grad: function (a, v) { var g = -1; for (var k in a) { var m = unkey(k); g = Math.max(g, m[v] || 0); } return g; },
    koef: function (a, k) { return a[k] || new Q(0); },
    vars: function (a) { var s = {}; for (var k in a) for (var v in unkey(k)) s[v] = 1; return Object.keys(s).sort(); }
  };
  GW.P = P; GW.key = key; GW.unkey = unkey;
  function NichtPoly() {}
  GW.toPoly = function (ast) {
    switch (ast.k) {
      case 'n': return P.konst(ast.q);
      case 'v': return P.var(ast.v);
      case 'par': return GW.toPoly(ast.e);
      case 'neg': return P.neg(GW.toPoly(ast.e));
      case 'add': return ast.it.reduce(function (acc, x) { var p = GW.toPoly(x.e); return P.add(acc, x.neg ? P.neg(p) : p); }, {});
      case 'mul': return ast.it.reduce(function (acc, x) {
        var p = GW.toPoly(x.e);
        if (x.div) { if (!P.istKonst(p)) throw new NichtPoly(); var c = P.konstWert(p); if (c.isZero()) throw new NichtPoly(); return P.mul(acc, P.konst(new Q(1).div(c))); }
        return P.mul(acc, p);
      }, P.konst(new Q(1)));
      case 'pow': { var b = GW.toPoly(ast.b), r = P.konst(new Q(1)); for (var i = 0; i < ast.p; i++) r = P.mul(r, b); return r; }
    }
    throw new Error('AST?');
  };
  GW.polyOder = function (ast) { try { return GW.toPoly(ast); } catch (e) { if (e instanceof NichtPoly) return null; throw e; } };
  /* Einsetzen (exakt) – zusätzliche Kontrolle in den Tests */
  GW.wert = function (ast, env) {
    switch (ast.k) {
      case 'n': return ast.q;
      case 'v': return env[ast.v];
      case 'par': return GW.wert(ast.e, env);
      case 'neg': return GW.wert(ast.e, env).neg();
      case 'add': return ast.it.reduce(function (a, x) { var w = GW.wert(x.e, env); return x.neg ? a.sub(w) : a.add(w); }, new Q(0));
      case 'mul': return ast.it.reduce(function (a, x) { var w = GW.wert(x.e, env); return x.div ? a.div(w) : a.mul(w); }, new Q(1));
      case 'pow': return GW.wert(ast.b, env).pow(ast.p);
    }
  };

  /* ---------- Formprüfungen ---------- */
  function ohnePar(e) { while (e.k === 'par') e = e.e; return e; }
  GW.ohnePar = ohnePar;
  // enthält der Term noch eine Summe in Klammern, die multipliziert/potenziert/negiert wird?
  GW.hatKlammerSumme = function (ast) {
    var gef = false;
    (function lauf(e, inProd) {
      if (gef) return;
      if (e.k === 'par') { var i = ohnePar(e); if (i.k === 'add' && inProd) { gef = true; return; } lauf(i, inProd); return; }
      if (e.k === 'add') { if (inProd) { gef = true; return; } e.it.forEach(function (x) { lauf(x.e, false); }); return; }
      if (e.k === 'mul') { e.it.forEach(function (x) { lauf(x.e, true); }); return; }
      if (e.k === 'pow') { lauf(e.b, true); return; }
      if (e.k === 'neg') { lauf(e.e, true); }
    })(ast, false);
    return gef;
  };
  // Summanden der obersten Ebene (Klammern ohne Faktor werden aufgelöst: (x+1)+2)
  GW.summanden = function (ast) {
    var out = [];
    (function lauf(e, neg) {
      e = ohnePar(e);
      if (e.k === 'add') e.it.forEach(function (x) { lauf(x.e, neg !== x.neg); });
      else out.push({ neg: neg, e: e });
    })(ast, false);
    return out;
  };
  // ausmultipliziert und zusammengefasst? → null (ok) oder Grund
  GW.formAusmultipliziert = function (ast) {
    if (GW.hatKlammerSumme(ast)) return 'klammer';
    var seen = {}, sm = GW.summanden(ast);
    for (var i = 0; i < sm.length; i++) {
      var p = GW.polyOder(sm[i].e); if (!p) return 'klammer';
      var ks = Object.keys(p);
      if (ks.length > 1) return 'klammer';
      if (ks.length === 0) continue;   // „+ 0“ stört nicht
      if (seen[ks[0]]) return 'zusammen';
      seen[ks[0]] = 1;
    }
    return null;
  };
  // Produktform: Liste der Faktoren der obersten Ebene (mit Potenzen ausgerollt), Vorzeichen gesammelt
  GW.faktoren = function (ast) {
    var neg = false, f = [];
    (function lauf(e) {
      e = ohnePar(e);
      if (e.k === 'neg') { neg = !neg; lauf(e.e); return; }
      if (e.k === 'add' && e.it.length === 1 && e.it[0].neg) { neg = !neg; lauf(e.it[0].e); return; }
      if (e.k === 'mul') { e.it.forEach(function (x) { if (x.div) f.push({ div: true, e: x.e }); else lauf(x.e); }); return; }
      if (e.k === 'pow' && ohnePar(e.b).k === 'add') { for (var i = 0; i < e.p; i++) f.push({ e: ohnePar(e.b) }); return; }
      f.push({ e: e });
    })(ast);
    return { neg: neg, f: f };
  };

  /* Polynom → HTML (Reihenfolge: Variablen alphabetisch, absteigender Grad) */
  GW.polyHTML = function (p, reihe) {
    var ks = Object.keys(p);
    reihe = reihe || ks.sort(function (a, b) {
      var ma = unkey(a), mb = unkey(b), ga = 0, gb = 0, v;
      for (v in ma) ga += ma[v]; for (v in mb) gb += mb[v];
      if (ga !== gb) return gb - ga;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    return GW.summe(reihe.filter(function (k) { return p[k]; }).map(function (k) {
      var m = unkey(k), v = Object.keys(m).sort().map(function (x) { return GW.var(x, m[x]); }).join('');
      return [p[k], v];
    }));
  };
  GW.inhalt = function (p) { // ggT der Zähler (bei ganzzahligen Koeffizienten)
    var g = 0; for (var k in p) { if (p[k].d !== 1) return null; g = ggt(g, p[k].n); } return g;
  };

  /* AST → HTML für die Formelanzeige beim Tippen */
  GW.astHTML = function (e) {
    switch (e.k) {
      case 'n': return e.txt.replace('.', ',');
      case 'v': return '<i>' + e.v + '</i>';
      case 'par': return '(' + GW.astHTML(e.e) + ')';
      case 'neg': return MINUS + GW.astHTML(e.e);
      case 'add': return e.it.map(function (x, i) { return (i ? (x.neg ? ' ' + MINUS + ' ' : ' + ') : (x.neg ? MINUS : '')) + GW.astHTML(x.e); }).join('');
      case 'pow': return GW.astHTML(e.b) + '<sup>' + e.p + '</sup>';
      case 'mul': {
        var acc = '';
        e.it.forEach(function (x, i) {
          var h = GW.astHTML(x.e);
          if (x.div) acc = GW.frac(acc, h);
          else if (i === 0) acc = h;
          else acc += (x.impl ? '' : ' · ') + h;
        });
        return acc;
      }
    }
    return '';
  };

  /* ---------- Klassen-Code ---------- */
  // Inhalt: Version (2 Bit) · Rundenlänge 10? (1 Bit) · Startwert (15 Bit) · Bitmaske der Aufgabentypen (nach fester Nummer nr)
  // Base32 ohne verwechselbare Zeichen (kein 0/O, 1/I), plus Prüfzeichen gegen Tippfehler.
  var ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  GW.code = {
    ALPH: ALPH,
    enc: function (o) {
      var bits = [0, 1, o.n === 10 ? 1 : 0], i;
      for (i = 14; i >= 0; i--) bits.push((o.seed >> i) & 1);
      var max = Math.max.apply(null, o.nrs.concat([0]));
      for (i = 1; i <= max; i++) bits.push(o.nrs.indexOf(i) >= 0 ? 1 : 0);
      while (bits.length % 5) bits.push(0);
      var s = '', sum = 7;
      for (i = 0; i < bits.length; i += 5) { var v = bits[i] * 16 + bits[i + 1] * 8 + bits[i + 2] * 4 + bits[i + 3] * 2 + bits[i + 4]; s += ALPH[v]; sum = (sum * 31 + v * (i / 5 + 3)) % 32; }
      s += ALPH[sum];
      return s.replace(/(.{4})(?=.)/g, '$1-');
    },
    dec: function (str) {
      var s = String(str || '').toUpperCase().replace(/[^0-9A-Z]/g, '');   // 0, 1, I, O kommen nicht vor → ungültig
      if (s.length < 5) return null;
      var body = s.slice(0, -1), sum = 7, bits = [], i;
      for (i = 0; i < body.length; i++) { var v = ALPH.indexOf(body[i]); if (v < 0) return null; sum = (sum * 31 + v * (i + 3)) % 32; for (var b = 4; b >= 0; b--) bits.push((v >> b) & 1); }
      if (ALPH[sum] !== s[s.length - 1]) return null;
      if (bits[0] !== 0 || bits[1] !== 1) return null;
      var n = bits[2] ? 10 : 5, seed = 0;
      for (i = 3; i < 18; i++) seed = seed * 2 + bits[i];
      var nrs = [];
      for (i = 18; i < bits.length; i++) if (bits[i]) nrs.push(i - 17);
      return { n: n, seed: seed, nrs: nrs };
    }
  };

  /* ---------- Aufgabentypen registrieren ---------- */
  GW.typ = function (def) {
    if (GW.typen[def.id]) throw new Error('Typ doppelt: ' + def.id);
    for (var k in GW.typen) if (GW.typen[k].nr === def.nr) throw new Error('Nummer doppelt: ' + def.nr);
    GW.typen[def.id] = def;
  };
  GW.nachNr = function (nr) { for (var k in GW.typen) if (GW.typen[k].nr === nr) return GW.typen[k]; return null; };

  /* Runde erzeugen: dieselben Aufgaben für denselben Startwert und dieselbe Auswahl (Klassen-Code) */
  GW.runde = function (ids, n, seed) {
    ids = ids.slice().sort(function (a, b) { return GW.typen[a].nr - GW.typen[b].nr; });
    var r = GW.rng(seed), folge = [];
    while (folge.length < n) {
      var block = r.shuffle(ids);
      if (folge.length && block.length > 1 && block[0] === folge[folge.length - 1]) block.push(block.shift());
      folge = folge.concat(block);
    }
    folge = folge.slice(0, n);
    var sigs = {}, out = [];
    folge.forEach(function (id, i) {
      var a, v = 0;
      do { a = GW.typen[id].gen(GW.rng(mix(seed * 131 + i * 7919 + v * 104729 + GW.typen[id].nr))); v++; } while (sigs[a.sig] && v < 20);
      sigs[a.sig] = 1; a.typ = id; out.push(a);
    });
    return out;
  };

  /* Hilfen für Typ-Dateien: Standard-Prüfung von Zahl-/Bruchfeldern */
  GW.pruefZahl = function (eingabe, soll, opt) {
    opt = opt || {};
    var z = GW.leseZahl(eingabe);
    if (!z) return { leer: !GW.norm(eingabe), ungueltig: true, tipp: GW.norm(eingabe) ? 'Eingabe nicht lesbar – nur eine Zahl eingeben' + (opt.bruch ? ' (z. B. 7/12)' : ' (z. B. 12,5)') + '.' : 'Noch nichts eingegeben.' };
    if (z.fehler === 'null') return { ungueltig: true, tipp: 'Im Nenner darf keine 0 stehen.' };
    var ok = z.q.eq(soll);
    if (ok && opt.bruch) {
      if (z.art === 'dez' && !soll.isInt()) return { ok: false, form: true, z: z, tipp: 'Richtiger Wert – aber bitte als Bruch angeben, nicht als Dezimalzahl.' };
      if ((z.art === 'bruch' || z.art === 'gemischt') && GW.ggt(z.z, z.n) !== 1) return { ok: false, form: true, z: z, tipp: 'Richtiger Wert, aber noch nicht vollständig gekürzt: ' + z.z + ' und ' + z.n + ' haben noch einen gemeinsamen Teiler.' };
    }
    return { ok: ok, z: z };
  };
})(typeof window !== 'undefined' ? window : globalThis);
