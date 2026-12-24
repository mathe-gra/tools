/* Grundwissen-Trainer – Verweise auf das Lambacher Schweizer Grundwissen Bayern (Ernst Klett Verlag),
   Hefte 5/6, 7/8, 9/10, 11/12. Nur Kapitelnummer, Titel und Seite (aus den Inhaltsverzeichnissen,
   Fotos von Luca 12.12.2026) – kein Inhalt aus dem Heft. Jedes Kapitel: „Rückblick und Teste dich!“
   (ab 11 „Rückblick und Test“) auf zwei Seiten. Für Jgst. 13 gibt es kein Heft.
   Wird mit „Ausbau 2“ in der Auswertung angezeigt („Zum Wiederholen: Grundwissen 5/6, Kl. 6, Kap. II, S. 38“).
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW = G.GW || {};
  GW.heft = {
    titel: 'Lambacher Schweizer Grundwissen Bayern',
    kapitel: {
      5: { heft: '5/6', kap: [['I', 'Natürliche und ganze Zahlen', 4], ['II', 'Addition und Subtraktion ganzer Zahlen', 6], ['III', 'Geometrische Figuren und Lagebeziehungen', 8], ['IV', 'Multiplikation und Division ganzer Zahlen', 10], ['V', 'Größen', 12], ['VI', 'Flächen', 14]], test: 18 },
      6: { heft: '5/6', kap: [['I', 'Brüche und Dezimalbrüche', 36], ['II', 'Addition und Subtraktion von Brüchen', 38], ['III', 'Multiplikation und Division von Brüchen', 40], ['IV', 'Flächeninhalt', 42], ['V', 'Volumen', 44], ['VI', 'Rechnen mit rationalen Zahlen', 46], ['VII', 'Prozentrechnung, Daten und Diagramme', 48]], test: 52 },
      7: { heft: '7/8', kap: [['I', 'Terme', 4], ['II', 'Termumformungen', 6], ['III', 'Symmetrie', 8], ['IV', 'Winkelbetrachtungen', 10], ['V', 'Gleichungen und Prozentrechnung', 12], ['VI', 'Kenngrößen von Daten', 14], ['VII', 'Kongruenz und Dreiecke', 16]], test: 22 },
      8: { heft: '7/8', kap: [['I', 'Funktionen', 46], ['II', 'Lineare Funktionen', 48], ['III', 'Elementare gebrochen-rationale Funktionen', 50], ['IV', 'Bruchterme und Bruchgleichungen', 52], ['V', 'Laplace-Experimente', 54], ['VI', 'Lineare Gleichungssysteme', 56], ['VII', 'Kreis, Prisma und Zylinder', 58]], test: 64 },
      9: { heft: '9/10', kap: [['I', 'Reelle Zahlen', 4], ['II', 'Quadratische Funktionen und Gleichungen', 6], ['III', 'Quadratische Funktionen in Anwendungen', 8], ['IV', 'Wahrscheinlichkeit verknüpfter Ereignisse', 10], ['V', 'Ähnlichkeit und Strahlensatz', 12], ['VI', 'Potenzfunktionen mit natürlichen Exponenten und n-te Wurzel', 14], ['VII', 'Satz des Pythagoras', 16], ['VIII', 'Trigonometrie', 18]], test: 24 },
      10: { heft: '9/10', kap: [['I', 'Exponentielles Wachstum und Logarithmus', 44], ['II', 'Zusammengesetzte Zufallsexperimente und stochastische Simulationen', 46], ['III', 'Sinus- und Kosinusfunktion', 48], ['IV', 'Ganzrationale Funktionen', 50], ['V', 'Raumgeometrie', 52]], test: 58 },
      11: { heft: '11/12', kap: [['I', 'Spezielle Eigenschaften von Funktionen', 4], ['II', 'Gebrochen-rationale Funktionen', 6], ['III', 'Bedingte Wahrscheinlichkeit', 8], ['IV', 'Lokales und globales Differenzieren', 10], ['V', 'Anwendungen der Differentialrechnung', 12]], test: 18 },
      12: { heft: '11/12', kap: [['I', 'Funktionenscharen, Stammfunktionen und weitere Ableitungsregeln', 36], ['II', 'Natürliche Exponentialfunktion', 38], ['III', 'Zufallsgrößen und Binomialverteilung', 40], ['IV', 'Beurteilende Statistik', 42], ['V', 'Quotientenregel und Funktionsuntersuchungen', 44], ['VI', 'Wurzelfunktion', 46], ['VII', 'Natürliche Logarithmusfunktion', 48], ['VIII', 'Grundlagen der Koordinatengeometrie im Raum', 50]], test: 58 }
    },
    /* Lernbereich (wie in katalog.js) → Heft-Kapitel; Anzeige im Themenbaum für Jgst. 5–8 (Entscheidung Luca 12.12.2026, L-16), seit Paket 8 auch Jgst. 9 */
    lb: {
      5: { '1': ['I', 'II'], '2': ['III'], '3': ['IV'], '4.1': ['V'], '4.2': ['VI'] },
      6: { '1.1': ['I'], '1.2': ['I'], '1.3': ['II'], '1.4': ['III'], '1.5': ['VI'], '2.1': ['IV'], '2.2': ['V'], '3': ['VII'] },
      7: { '1.1': ['I'], '1.2': ['II'], '2': ['III', 'IV'], '3': ['V'], '4': ['VI'], '5': ['VII'] },
      8: { '1': ['I'], '2': ['II'], '3': ['III'], '4': ['IV'], '5': ['V'], '6': ['VI'], '7': ['VII'] },
      9: { '1': ['I'], '2': ['II', 'III'], '3': ['IV'], '4': ['V'], '5': ['VI'], '6': ['VII'], '7': ['VIII'], '7.1': ['VIII'], '7.2': ['VIII'] },
      10: { '1': ['I'], '2': ['II'], '3': ['III'], '4': ['IV'], '5': ['V'] },
      11: { '1': ['I'], '2': ['II'], '3': ['III'], '4.1': ['IV'], '4.2': ['V'] },
      12: { '1.1': ['I'], '1.2': ['II'], '1.3': ['I'], '2': ['III'], '3': ['IV'], '4.1': ['V'], '4.2': ['VI'], '4.3': ['VII'], '5': ['VIII'] }
    },
    /* Aufgabentyp → [Jgst., Kapitel] */
    typ: {
      b1: [6, 'I'], b2: [6, 'II'], b3: [6, 'III'], b4: [6, 'VI'],
      p1: [6, 'VII'], p2: [6, 'VII'], p3: [6, 'VII'], p4: [6, 'VII'], p5: [7, 'V'],
      t1: [7, 'II'], t2: [7, 'II'], t3: [7, 'II'], t4: [7, 'II'],
      g1: [7, 'V'], g2: [7, 'V'],
      f1: [8, 'II'], f2: [8, 'II'], f3: [8, 'II'], f4: [8, 'II'], f5: [8, 'II'],
      /* Ausbau 2 */
      bf: [6, 'VI'], be: [6, 'III'], bu: [6, 'II'], pe: [6, 'VII'], pz: [6, 'VII'], pu: [6, 'VII'],
      tz: [7, 'I'], tf: [7, 'II'], gf: [7, 'V'], gu: [7, 'V'], ge: [7, 'V'], fz: [8, 'II'], fe: [8, 'II'], fu: [8, 'II'],
      /* Themen-Ausbau: M5 Größen */
      /* Paket 35: Jgst. 8 Bruchterme */
      oa: [8, 'IV'], ob: [8, 'IV'], oc: [8, 'IV'], od: [8, 'IV'], og: [8, 'IV'], oh: [8, 'IV'], oi: [8, 'IV'],
      /* Paket 34: Jgst. 6 Dezimalbrüche, Jgst. 8 Funktion und Term */
      bp: [6, 'I'], bq: [6, 'I'], br: [6, 'I'], bs: [6, 'I'], bt: [6, 'I'], bv: [6, 'I'], bw: [6, 'I'], bx: [6, 'I'], xa: [8, 'I'], xb: [8, 'I'], xc: [8, 'I'], xd: [8, 'I'], xg: [8, 'I'], xh: [8, 'I'], xi: [8, 'I'], xj: [8, 'I'], xk: [8, 'I'], xl: [8, 'I'],
      /* Paket 33: Jgst. 5 Figuren, Flächen, Maßstab */
      ha: [5, 'III'], hb: [5, 'III'], hc: [5, 'III'], hd: [5, 'III'], hg: [5, 'III'], hh: [5, 'III'], hi: [5, 'III'], hj: [5, 'III'], ma: [5, 'VI'], mb: [5, 'VI'], mc: [5, 'VI'], md: [5, 'VI'], mg: [5, 'VI'], mh: [5, 'VI'], mi: [5, 'VI'], mj: [5, 'VI'], em: [5, 'V'],
      /* Paket 32: Jgst. 5 natürliche und ganze Zahlen */
      aa: [5, 'I'], ab: [5, 'I'], ac: [5, 'I'], ad: [5, 'I'], ag: [5, 'II'], ah: [5, 'II'], ai: [5, 'II'], aj: [5, 'II'], ak: [5, 'II'], al: [5, 'II'], am: [5, 'II'], ta: [5, 'IV'], tb: [5, 'IV'], tc: [5, 'IV'], td: [5, 'IV'], tg: [5, 'IV'], th: [5, 'IV'], ti: [5, 'IV'], tj: [5, 'IV'], tk: [5, 'IV'], tl: [5, 'IV'], tm: [5, 'IV'], tn: [5, 'IV'],
      /* Paket 31: Jgst. 7 Symmetrie, Winkel */
      ya: [7, 'III'], yb: [7, 'III'], yc: [7, 'III'], yd: [7, 'III'], yg: [7, 'III'], yh: [7, 'III'], yi: [7, 'IV'], yj: [7, 'IV'], yk: [7, 'IV'], yl: [7, 'IV'], ym: [7, 'IV'], yn: [7, 'IV'], yo: [7, 'IV'], yp: [7, 'IV'],
      /* Paket 30: Jgst. 7 Konstruktionen */
      ka: [7, 'VII'], kb: [7, 'VII'], kc: [7, 'VII'], kd: [7, 'VII'], kg: [7, 'VII'], kh: [7, 'VII'], ki: [7, 'VII'], kj: [7, 'VII'], kk: [7, 'VII'], kl: [7, 'VII'], km: [7, 'VII'], kn: [7, 'VII'], ko: [7, 'VII'], kp: [7, 'VII'], kq: [7, 'VII'],
      e1: [5, 'V'], e2: [5, 'V'], ef: [5, 'V'], ee: [5, 'V'],
      /* Themen-Ausbau: Potenzen (M7 LB 1.1/1.2, M8 LB 4) */
      q1: [7, 'I'], qu: [7, 'I'], q2: [7, 'II'], qf: [7, 'II'], qe: [7, 'II'], q3: [8, 'IV'],
      /* Themen-Ausbau: Proportionalität (M8 LB 2 direkt, LB 3 indirekt) */
      r1: [8, 'II'], re: [8, 'II'], r2: [8, 'III'], rz: [8, 'III'], ru: [8, 'III'],
      /* Themen-Ausbau: Flächeninhalt und Volumen (M6 LB 2.1/2.2) */
      a1: [6, 'IV'], a2: [6, 'IV'], af: [6, 'IV'], ae: [6, 'IV'], au: [6, 'IV'], v1: [6, 'V'], v2: [6, 'V'], ve: [6, 'V'], vz: [6, 'V'],
      /* Themen-Ausbau: Daten (M7 LB 4) und Laplace-Experimente (M8 LB 5) */
      d1: [7, 'VI'], d2: [7, 'VI'], df: [7, 'VI'], de: [7, 'VI'], dz: [7, 'VI'], du: [7, 'VI'], bz: [7, 'VI'], bd: [7, 'VI'], bk: [7, 'VI'],
      w1: [8, 'V'], w2: [8, 'V'], wf: [8, 'V'], we: [8, 'V'], wz: [8, 'V'], wu: [8, 'V'],
      /* Themen-Ausbau: Lineare Gleichungssysteme (M8 LB 6) */
      l1: [8, 'VI'], lg: [8, 'VI'], ls: [8, 'VI'], l2: [8, 'VI'], lf: [8, 'VI'], le: [8, 'VI'], lz: [8, 'VI'], lu: [8, 'VI'],
      /* Themen-Ausbau Jgst. 9: Quadratwurzeln (LB 1), Satz des Pythagoras (LB 6) */
      s1: [9, 'I'], s2: [9, 'I'], s3: [9, 'I'], s4: [9, 'I'], sf: [9, 'I'], se: [9, 'I'], su: [9, 'I'],
      y1: [9, 'VII'], y2: [9, 'VII'], y3: [9, 'VII'], yf: [9, 'VII'], ye: [9, 'VII'], yu: [9, 'VII'],
      k1: [9, 'II'], k2: [9, 'II'], k3: [9, 'II'], kz: [9, 'II'], kf: [9, 'II'], ke: [9, 'II'], ku: [9, 'II'], k4: [9, 'III'], k5: [9, 'III'],
      n1: [9, 'VI'], n2: [9, 'VI'], n3: [9, 'VI'], n4: [9, 'VI'], nf: [9, 'VI'],
      u1: [9, 'IV'], u2: [9, 'IV'], u3: [9, 'IV'], uz: [9, 'IV'], uf: [9, 'IV'], ue: [9, 'IV'],
      h1: [9, 'V'], h2: [9, 'V'], h3: [9, 'V'], hf: [9, 'V'], he: [9, 'V'],
      o1: [9, 'VIII'], o2: [9, 'VIII'], o3: [9, 'VIII'], o4: [9, 'VIII'], of: [9, 'VIII'], ou: [9, 'VIII'], o5: [9, 'VIII'], o6: [9, 'VIII'],
      /* Themen-Ausbau Jgst. 10: Exponentielles Wachstum (LB 1), Ganzrationale Funktionen (LB 4) */
      z1: [10, 'II'], z2: [10, 'II'], z3: [10, 'II'], z4: [10, 'II'], z5: [10, 'II'], zz: [10, 'II'], zf: [10, 'II'], ze: [10, 'II'], zu: [10, 'II'],
      x1: [10, 'I'], x2: [10, 'I'], x3: [10, 'I'], x4: [10, 'I'], x5: [10, 'I'], x6: [10, 'I'], xz: [10, 'I'], xf: [10, 'I'], xe: [10, 'I'], xu: [10, 'I'],
      c1: [10, 'III'], c2: [10, 'III'], c3: [10, 'III'], c4: [10, 'III'], c5: [10, 'III'], c6: [10, 'III'], cz: [10, 'III'], cf: [10, 'III'], ce: [10, 'III'], cu: [10, 'III'],
      i1: [10, 'IV'], i2: [10, 'IV'], i3: [10, 'IV'], i4: [10, 'IV'], i5: [10, 'IV'], iz: [10, 'IV'], 'if': [10, 'IV'], ie: [10, 'IV'], iu: [10, 'IV'],
      m1: [10, 'V'], mz: [10, 'V'], m2: [10, 'V'], m3: [10, 'V'], m4: [10, 'V'], m5: [10, 'V'], m6: [10, 'V'], m7: [10, 'V'], mf: [10, 'V'], me: [10, 'V'], mu: [10, 'V'],
      j1: [8, 'VII'], j2: [8, 'VII'], j3: [8, 'VII'], j4: [8, 'VII'],
      /* Jgst. 11 LB 4 (Paket 16a) und Jgst. 12 LB 1.1 (Paket 16) */
      fa: [11, 'I'], fb: [11, 'I'], fc: [11, 'I'], fd: [11, 'I'], fg: [11, 'I'], fh: [11, 'I'], fi: [11, 'I'], fj: [11, 'I'], fk: [11, 'I'], fl: [11, 'I'], fm: [11, 'I'], fo: [11, 'I'], fp: [11, 'I'],
      ua: [11, 'III'], ub: [11, 'III'], uc: [11, 'III'], ud: [11, 'III'], ug: [11, 'III'], uh: [11, 'III'], ui: [11, 'III'], uj: [11, 'III'], uk: [11, 'III'], ul: [11, 'III'], um: [11, 'III'], un: [11, 'III'], uo: [11, 'III'],
      qa: [11, 'II'], qb: [11, 'II'], qc: [11, 'II'], qd: [11, 'II'], qg: [11, 'II'], qh: [11, 'II'], qi: [11, 'II'], qj: [11, 'II'], qk: [11, 'II'], ql: [11, 'II'], qm: [11, 'II'], qn: [11, 'II'], qo: [11, 'II'],
      da: [11, 'IV'], db: [11, 'IV'], dc: [11, 'IV'], dd: [11, 'IV'], dk: [11, 'IV'], dg: [11, 'V'], dh: [11, 'V'], dj: [11, 'V'], dv: [11, 'V'], dl: [11, 'IV'], dm: [11, 'IV'], dn: [11, 'IV'], dp: [11, 'IV'], dq: [11, 'IV'], dr: [11, 'V'], ds: [11, 'V'], dt: [11, 'V'], dw: [11, 'V'], dx: [11, 'V'], dy: [11, 'V'],
      g6: [12, 'I'], g7: [12, 'I'], g8: [12, 'I'], g9: [12, 'I'], gz: [12, 'I'], gk: [12, 'I'], gj: [12, 'I'], gw: [12, 'I'],
      ea: [12, 'II'], eb: [12, 'II'], ec: [12, 'II'], ed: [12, 'II'], eg: [12, 'II'], eh: [12, 'II'], ez: [12, 'II'], ek: [12, 'II'], ej: [12, 'II'], eu: [12, 'II'],
      c7: [12, 'I'], c8: [12, 'I'], c9: [12, 'I'], cg: [12, 'I'], ch: [12, 'I'],
      ba: [12, 'III'], bb: [12, 'III'], bc: [12, 'III'], bg: [12, 'III'], bh: [12, 'III'], bi: [12, 'III'], bj: [12, 'III'], bl: [12, 'III'], bm: [12, 'III'], bn: [12, 'III'], bo: [12, 'III'],
      sa: [12, 'IV'], sb: [12, 'IV'], sc: [12, 'IV'], sd: [12, 'IV'], sg: [12, 'IV'], sh: [12, 'IV'], si: [12, 'IV'], sj: [12, 'IV'],
      ra: [12, 'V'], rb: [12, 'V'], rc: [12, 'V'], rd: [12, 'V'], rg: [12, 'V'],
      wa: [12, 'VI'], wb: [12, 'VI'], wc: [12, 'VI'], wd: [12, 'VI'], wy: [12, 'VI'], wg: [12, 'VI'], wh: [12, 'VI'],
      na: [12, 'VII'], nb: [12, 'VII'], nc: [12, 'VII'], nd: [12, 'VII'], ng: [12, 'VII'], nh: [12, 'VII'], ni: [12, 'VII'],
      va: [12, 'VIII'], vb: [12, 'VIII'], vc: [12, 'VIII'], vd: [12, 'VIII'], vg: [12, 'VIII'], vh: [12, 'VIII'], vi: [12, 'VIII'], vj: [12, 'VIII'], vk: [12, 'VIII'], vl: [12, 'VIII'], vm: [12, 'VIII'], vn: [12, 'VIII'],
      /* Jgst. 13 hat kein Heft: Verweis auf die Grundlagen im Heft 11/12 */
      ia: [12, 'I'], ib: [12, 'II'], ic: [12, 'I'], id: [12, 'I'], ig: [12, 'I'], ih: [12, 'I'], ij: [12, 'I'], ik: [12, 'I'], il: [12, 'I'], im: [12, 'II'], io: [12, 'I'], ip: [12, 'I'], iq: [12, 'I'], ir: [12, 'I'], it: [12, 'I'],
      nj: [12, 'III'], nk: [12, 'III'], nl: [12, 'III'], nm: [12, 'III'], no: [12, 'III'], np: [12, 'III'], nq: [12, 'III'], ns: [12, 'III'], nt: [12, 'III'], nv: [12, 'III'], nw: [12, 'III'], nx: [12, 'III'],
      ja: [12, 'VIII'], jb: [12, 'VIII'], jc: [12, 'VIII'], jd: [12, 'VIII'], jg: [12, 'VIII'], jh: [12, 'VIII'], ji: [12, 'VIII'], jk: [12, 'VIII'], jl: [12, 'VIII'], jm: [12, 'VIII'], jn: [12, 'VIII'], jp: [12, 'VIII'], jq: [12, 'VIII'], jr: [12, 'VIII'], js: [12, 'VIII'], jt: [12, 'VIII'], ju: [12, 'VIII'], jv: [12, 'VIII'], jw: [12, 'VIII'], jx: [12, 'VIII'], jy: [12, 'VIII'], jz: [12, 'VIII'],
      la: [11, 'V'], lb: [12, 'I'], lc: [11, 'V'], ld: [12, 'II'], lh: [11, 'V'], li: [11, 'V'], lj: [11, 'V'], lk: [12, 'I'], lm: [11, 'V'], lo: [11, 'V']
    }
  };
  /* Heft-Kapitel eines Lernbereichs: [[Kap., Titel, Seite], …] oder null */
  GW.heftKap = function (jg, lb) {
    var m = (GW.heft.lb[jg] || {})[lb], j = GW.heft.kapitel[jg]; if (!m || !j) return null;
    return m.map(function (nr) { var k = j.kap.filter(function (x) { return x[0] === nr; })[0]; return k ? [k[0], k[1], k[2]] : null; }).filter(Boolean);
  };
  /* Text für die Auswertung, z. B. „Grundwissen 5/6, Klasse 6, Kap. II Addition und Subtraktion von Brüchen, S. 38“ */
  GW.heftVerweis = function (typId) {
    var t = GW.heft.typ[typId]; if (!t) return '';
    var j = GW.heft.kapitel[t[0]], k = j && j.kap.filter(function (x) { return x[0] === t[1]; })[0];
    return k ? 'Grundwissen ' + j.heft + ', Klasse ' + t[0] + ', Kap. ' + k[0] + ' ' + k[1] + ', S. ' + k[2] : '';
  };
})(typeof window !== 'undefined' ? window : globalThis);
