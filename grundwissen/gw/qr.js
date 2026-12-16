/* Grundwissen-Trainer – QR-Code als SVG (Byte-Modus, Fehlerkorrektur M, Versionen 1–40), eigene Umsetzung nach ISO/IEC 18004.
   Für die Tickets („QR an der Tür“): keine Bibliothek, keine Verbindung nach außen. Code: MIT · mathe-gra (GRA)
   Geprüft gegen segno (gleiche Matrix bei gleicher Version und Maske) in tests/grundwissen_qr.py. */
(function (G) {
  'use strict';
  var GW = G.GW = G.GW || {};
  var ECC_M = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];   // Fehlerkorrektur-Codewörter je Block (Stufe M)
  var BLOCKS_M = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];   // Anzahl Blöcke (Stufe M)
  function rawModules(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
  function dataCodewords(v) { return Math.floor(rawModules(v) / 8) - ECC_M[v] * BLOCKS_M[v]; }
  function gfMul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 0xFF; }
  function rsDivisor(deg) {
    var r = []; for (var i = 0; i < deg - 1; i++) r.push(0); r.push(1);
    var root = 1;
    for (i = 0; i < deg; i++) { for (var j = 0; j < r.length; j++) { r[j] = gfMul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = gfMul(root, 0x02); }
    return r;
  }
  function rsRemainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= gfMul(c, f); }); });
    return r;
  }
  function alignPos(v) {
    if (v === 1) return [];
    var n = Math.floor(v / 7) + 2, size = v * 4 + 17, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2, out = [6];
    for (var pos = size - 7; out.length < n; pos -= step) out.splice(1, 0, pos);
    return out;
  }
  function getBit(x, i) { return ((x >>> i) & 1) !== 0; }

  /* Text → Matrix (Array von Zeilen mit true = dunkel); opt.version / opt.mask erzwingen (für Tests) */
  GW.qrMatrix = function (text, opt) {
    opt = opt || {};
    var bytes = [], i, j;
    var u = unescape(encodeURIComponent(text)); for (i = 0; i < u.length; i++) bytes.push(u.charCodeAt(i));
    var v = opt.version || 1;
    while (v <= 40 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataCodewords(v) * 8) { if (opt.version) throw new Error('zu lang'); v++; }
    if (v > 40) throw new Error('QR: Text zu lang');
    var bits = [];
    function put(val, len) { for (var k = len - 1; k >= 0; k--) bits.push((val >>> k) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    var cap = dataCodewords(v) * 8;
    put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (i = 0; i < bits.length; i += 8) { var b = 0; for (j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }
    // Blöcke + Fehlerkorrektur, verschränkt
    var nb = BLOCKS_M[v], ecl = ECC_M[v], raw = Math.floor(rawModules(v) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = rsDivisor(ecl), blocks = [], k = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(k, k + shortLen - ecl + (i < nShort ? 0 : 1)); k += dat.length;
      var ecc = rsRemainder(dat, div); if (i < nShort) dat.push(0); blocks.push(dat.concat(ecc));
    }
    var cw = [];
    for (i = 0; i < blocks[0].length; i++) for (j = 0; j < blocks.length; j++) if (i !== shortLen - ecl || j >= nShort) cw.push(blocks[j][i]);
    // Funktionsmuster
    var size = v * 4 + 17, M = [], F = [];
    for (i = 0; i < size; i++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    function setF(x, y, d) { M[y][x] = d; F[y][x] = true; }
    for (i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), x = c[0] + dx, y = c[1] + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, d !== 2 && d !== 4);
      }
    });
    var ap = alignPos(v);
    ap.forEach(function (a, ia) { ap.forEach(function (b, ib) {
      if ((ia === 0 && ib === 0) || (ia === 0 && ib === ap.length - 1) || (ia === ap.length - 1 && ib === 0)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setF(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    function formatBits(mask) {
      var d = (0 << 3) | mask, r = d;   // Stufe M = 00
      for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      return ((d << 10) | r) ^ 0x5412;
    }
    function drawFormat(mask) {
      var f = formatBits(mask), q;
      for (q = 0; q <= 5; q++) setF(8, q, getBit(f, q));
      setF(8, 7, getBit(f, 6)); setF(8, 8, getBit(f, 7)); setF(7, 8, getBit(f, 8));
      for (q = 9; q < 15; q++) setF(14 - q, 8, getBit(f, q));
      for (q = 0; q < 8; q++) setF(size - 1 - q, 8, getBit(f, q));
      for (q = 8; q < 15; q++) setF(8, size - 15 + q, getBit(f, q));
      setF(8, size - 8, true);
    }
    drawFormat(0);
    if (v >= 7) {
      var rv = v; for (i = 0; i < 12; i++) rv = (rv << 1) ^ ((rv >>> 11) * 0x1F25);
      var vb = (v << 12) | rv;
      for (i = 0; i < 18; i++) { var bt = getBit(vb, i), a = size - 11 + i % 3, c = Math.floor(i / 3); setF(a, c, bt); setF(c, a, bt); }
    }
    // Daten im Zickzack
    var n = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!F[y][x] && n < cw.length * 8) { M[y][x] = getBit(cw[n >>> 3], 7 - (n & 7)); n++; }
      }
    }
    function maske(m, x, y) {
      switch (m) {
        case 0: return (x + y) % 2 === 0; case 1: return y % 2 === 0; case 2: return x % 3 === 0; case 3: return (x + y) % 3 === 0;
        case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; case 5: return x * y % 2 + x * y % 3 === 0;
        case 6: return (x * y % 2 + x * y % 3) % 2 === 0; default: return ((x + y) % 2 + x * y % 3) % 2 === 0;
      }
    }
    function anwenden(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && maske(m, x, y)) M[y][x] = !M[y][x]; }
    function strafe() {
      var s = 0, x, y, run, dark = 0;
      function zeile(get) {
        var r = 0;
        for (var a = 0; a < size; a++) {
          run = 1;
          for (var b = 1; b <= size; b++) {
            if (b < size && get(a, b) === get(a, b - 1)) run++;
            else { if (run >= 5) r += 3 + run - 5; run = 1; }
          }
          for (b = 0; b + 10 < size + 4; b++) {   // 1011101 mit 4 hellen davor oder danach (außerhalb = hell)
            var pat = [1, 0, 1, 1, 1, 0, 1], ok1 = true, ok2 = true, t;
            for (t = 0; t < 7; t++) { var g = b + t; if (g >= size || get(a, g) !== !!pat[t]) { ok1 = false; break; } }
            if (!ok1) continue;
            for (t = 1; t <= 4; t++) { if (b - t >= 0 && get(a, b - t)) ok2 = false; }
            var ok3 = true; for (t = 7; t < 11; t++) { if (b + t < size && get(a, b + t)) ok3 = false; }
            if (ok2 || ok3) r += 40;
          }
        }
        return r;
      }
      s += zeile(function (a, b) { return M[a][b]; }) + zeile(function (a, b) { return M[b][a]; });
      for (y = 0; y + 1 < size; y++) for (x = 0; x + 1 < size; x++) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) s += 3; }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      var total = size * size; s += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10;
      return s;
    }
    var best = opt.mask, bestS = Infinity;
    if (best === undefined) for (var m = 0; m < 8; m++) { anwenden(m); drawFormat(m); var st = strafe(); if (st < bestS) { bestS = st; best = m; } anwenden(m); }
    anwenden(best); drawFormat(best);
    return { matrix: M, version: v, mask: best, funktion: F, codewoerter: cw };
  };
  /* Matrix → SVG (Ruhezone 4 Module), schwarz auf weiß */
  GW.qrSvg = function (text, titel) {
    var q = GW.qrMatrix(text), M = q.matrix, n = M.length, d = '', rz = 2, w = n + 2 * rz;
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += 'M' + (x + rz) + ' ' + (y + rz) + 'h1v1h-1z';
    return '<svg class="qr" viewBox="0 0 ' + w + ' ' + w + '" role="img" aria-label="' + GW.esc(titel || 'QR-Code') + '" shape-rendering="crispEdges"><rect width="' + w + '" height="' + w + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
