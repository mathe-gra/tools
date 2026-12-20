/* Pausenhalle – fest verbaute Anlage (O-11, Luca 20.12.2026)
   Soundcraft Ui16 im „Turm“ in der Fensternische, Bedienung per iPad im Browser, dazu ein Beamer.
   Quelle: Kurzanleitung im Kasten am Turm (Fotos intern: daten/fotos_intern/pausenhalle/).
   PIN des iPads, Adresse des Pults und Namen stehen NUR auf dem Aushang vor Ort – nie hier eintragen.
   Genutzt von trainer.html (Schritt „Pausenhalle“: Teil 1 Wissen, Teil 2 Simulator) und pausenhalle-karte.html. */
(function () {
  'use strict';
  var EIN = [1, 3, 12];                       // laut Anleitung funktionieren zurzeit nur diese Eingänge
  var foto = function (n, alt) { return '<img class="phfoto" src="pausenhalle/' + n + '.jpg" alt="' + alt + '" loading="lazy" width="320">'; };
  var e = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var db = function (v) { return v <= -60 ? '−∞' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); };

  /* Teil 1: Wissen. mc(frage, richtig, [[falsch, warum]], info, extra) kommt aus trainer.html */
  function pool(mc) {
    return [
      /* Nur die Schritte, die wirklich aufeinander aufbauen (Rückfrage Luca 20.12.: „Ist die Reihenfolge eindeutig?“ – mit
         Kippschalter und Mikro war sie es nicht: Mikro einstecken geht zu jedem Zeitpunkt vor dem Hochziehen). */
      { kind: 'order', q: 'Was muss nacheinander passieren? Jeder Schritt geht erst, wenn der vorige erledigt ist.',
        items: ['Blauer Hauptschalter (obere Nische) an', 'WLAN am oberen Board AFS 2 an', 'iPad mit dem WLAN „Soundcraft Ui16“ verbinden', 'Kanal-Regler am iPad hochschieben, Hauptregler auf −24 lassen'],
        hint: 'Ohne Strom kein WLAN, ohne WLAN findet das iPad das Pult nicht, ohne iPad kein Regler.',
        info: 'Der rote Kippschalter (untere Nische) und das Mikro (Eingang 1, 3 oder 12, am Mikro einschalten) gehören auch dazu – wann genau, ist egal, Hauptsache bevor du den Regler hochschiebst. Die Kurzanleitung am Turm nennt eine feste Reihenfolge; an die kannst du dich immer halten.' },
      mc('Welche Eingänge am Turm funktionieren zurzeit?', 'Nur 1, 3 und 12', [['Alle von 1 bis 12', 'Laut Kurzanleitung gehen zurzeit nur 1, 3 und 12. In den anderen bleibt das Mikro stumm.'], ['Nur Eingang 1', 'Auch 3 und 12 funktionieren.']],
        'Steckt das Mikro woanders, bleibt es stumm – auch wenn am iPad alles stimmt.', { views: foto('eingaenge', 'Foto: Eingänge am Turm mit eingestecktem Mikrokabel') }),
      mc('Am iPad: Wo bleibt der Hauptregler (ganz rechts, rot)?', 'Auf −24 stehen lassen', [['Ganz nach oben, dann ist es am lautesten', 'Dann wird es viel zu laut und es pfeift. Lauter machst du nur mit dem Kanal-Regler.'], ['Ganz nach unten – lauter macht man am Mikro', 'Dann bleibt alles stumm. Am Mikro gibt es nur den Ein-Schalter.']],
        'Lauter oder leiser nur mit dem Kanal-Regler des Mikros (Foto: Kreis links, Kanal 3). Der Hauptregler ist der Kreis rechts.', { views: foto('regler', 'Foto: Oberfläche des Soundcraft Ui16 am iPad, markiert: Kanal 3 hochgeschoben und der Hauptregler ganz rechts') }),
      mc('Das iPad findet das WLAN „Soundcraft Ui16“ nicht. Was hast du vergessen?', 'Den WLAN-Schalter am oberen Board AFS 2', [['Den Beamer einzuschalten', 'Der Beamer hat mit dem WLAN des Tonpults nichts zu tun.'], ['Das Mikro einzuschalten', 'Das Mikro sendet kein WLAN.']],
        'Der Mini-Kippschalter sitzt versteckt rechts hinten am Board (Foto: Kreis beim Finger). Ist er an, leuchtet links das blaue Licht (Foto: Kreis links).', { views: foto('afs2_wlan', 'Foto: oberes Board AFS 2, markiert: WLAN-Schalter rechts hinten (Finger) und das blaue Licht links') }),
      mc('Wo findest du die PIN des Technik-iPads und die Adresse des Pults?', 'Auf dem Aushang am Turm', [['Hier in der App', 'Absichtlich nicht – die App ist öffentlich. PIN und Adresse stehen nur vor Ort.'], ['Ich probiere 1234', 'Bitte nicht raten. Schau auf den Aushang oder frag die Team-Leitung.']],
        'Zugangsdaten nicht weitergeben, nicht fotografieren und nicht in Chats schreiben.'),
      mc('Der Beamer soll das Bild vom Laptop zeigen. Was brauchst du?', 'HDMI-Kabel links unten aus dem Turm, und der Schalter im Stuhllager ist an', [['Den Laptop mit dem WLAN „Soundcraft Ui16“ verbinden', 'Dieses WLAN gehört zum Tonpult, nicht zum Beamer.'], ['Ein Netzwerkkabel von der Stagebox', 'Eine Stagebox gibt es in der Pausenhalle nicht – die gehört zur Mehrzweckhalle.']],
        'Ohne den Schalter im Stuhllager hat der Beamer keinen Strom und bleibt schwarz.'),
      mc('Bühnensteckdosen und Beamer haben keinen Strom. Wo schaust du zuerst?', 'Kippschalter im Stuhllager (Raum neben dem Kiosk, links)', [['Am blauen Hauptschalter im Turm', 'Der schaltet nur die Geräte im Turm.'], ['Im Sicherungskasten die Sicherungen umlegen', 'Den Sicherungskasten fasst ihr nicht an – Lehrkraft oder Hausmeister holen.']],
        'Leuchtet der Schalter, ist er an.', { views: foto('stuhllager', 'Foto: Kippschalter an der Wand im Stuhllager, markiert: Leuchte im Schalter') }),
      mc('Der Schalter im Stuhllager ist an, trotzdem kein Strom. Was tust du?', 'Lehrkraft oder Hausmeister holen', [['Sicherungskasten öffnen und selbst nachsehen', 'Am Sicherungskasten schalten nur Lehrkraft oder Hausmeister – Team-Regel.'], ['Eine Verlängerung aus dem Kiosk legen', 'Keine Notlösungen mit fremdem Strom – erst die Lehrkraft fragen.']],
        'Beim Strom gilt: Schalter und Steckdosen ja, alles dahinter nein.'),
      mc('Für eine Rede in der Pausenhalle: Was baut ihr auf?', 'Nichts – die Anlage ist fest eingebaut', [['Das TINY-Case mit 2 Boxen', 'Das TINY-Case ist für Orte ohne feste Anlage, z. B. den Innenhof.'], ['Das M32 mit Stagebox', 'Das M32 gehört zur Mehrzweckhalle.']],
        'Pausenhalle = Soundcraft Ui16 im Turm, Bedienung mit dem iPad, dazu der Beamer.'),
      mc('Das Kabelmikro steckt in Eingang 3, trotzdem kommt nichts. Woran denkst du zuerst?', 'Am Mikro den kleinen roten Schalter einschalten', [['Hauptregler am iPad ganz hoch', 'Der bleibt auf −24. Erst prüfen, ob das Mikro überhaupt an ist.'], ['Anderen Eingang probieren, z. B. 7', 'Nur 1, 3 und 12 gehen – 7 bleibt sicher stumm.']],
        'Einstecken allein reicht nicht – das Mikro hat einen eigenen Schalter.'),
      mc('Es pfeift laut, sobald die Rednerin spricht. Was tust du zuerst?', 'Kanal-Regler des Mikros etwas runter und den Hauptregler prüfen (−24)', [['Den blauen Hauptschalter ausschalten', 'Dann ist alles aus, die Rede ist unterbrochen. Erst leiser machen.'], ['Das Mikro näher an die Boxen halten', 'Genau das Gegenteil: Mikro nie in Richtung Boxen halten.']],
        'Pfeifen = Rückkopplung. Leiser machen und Abstand zu den Boxen halten.')
    ];
  }

  /* Teil 2: Simulator (gleiche Schnittstelle wie LICHT/TON in trainer.html) */
  var SIM = {
    phases: ['build', 'fault', 'fault', 'fault'],
    labels: ['Einschalten', 'Fehler 1', 'Fehler 2', 'Fehler 3'],
    fertig: 'Einschalten und drei Fehler – du kannst die Pausenhalle.',
    intro: 'Hier schaltest du die Anlage in der Pausenhalle selbst ein – am Turm, am Mikro, am iPad und beim Beamer. Danach findest du drei eingebaute Fehler.',
    goal: 'Die Rednerin soll mit dem Kabelmikro gut zu hören sein (ohne Pfeifen), das iPad ist verbunden, und der Beamer zeigt die Präsentation vom Laptop.',
    init: function (on) {
      var ch = {}; for (var k = 1; k <= 12; k++) ch[k] = -60;
      if (on) ch[3] = -8;
      return { haupt: on, kipp: on, wlan: on, ein: on ? 3 : null, sel: null, mic: on, ipad: on, kanal: 3, ch: ch, main: -24, stuhl: on, hdmi: on };
    },
    netz: function (s) { return s.haupt && s.wlan; },
    sig: function (s) { return s.haupt && s.kipp && s.mic && EIN.indexOf(s.ein) >= 0; },
    ton: function (s) { if (!this.sig(s) || s.ch[s.ein] <= -60 || s.main <= -60) return 0; return s.main >= -12 || s.ch[s.ein] >= 6 ? 2 : 1; },
    bild: function (s) { return s.stuhl && s.hdmi; },
    mainOk: function (s) { return s.main >= -27 && s.main <= -21; },
    goalOn: function (s) { return this.ton(s) === 1 && this.mainOk(s) && s.ipad && this.bild(s); },
    goalOff: function () { return false; },
    checks: function (s) {
      var ok = EIN.indexOf(s.ein) >= 0;
      return [[s.haupt, 'Turm, obere Nische', 'Blauen Hauptschalter hinter der weißen Klappe einschalten – dann leuchten die Geräte am Turm.'],
        [s.kipp, 'Turm, untere Nische', 'Roten Kippschalter an der Mehrfachsteckdose (hinter den Receivern) einschalten – er leuchtet dann rot.'],
        [s.wlan, 'Board AFS 2', 'WLAN am oberen Board AFS 2 einschalten: Mini-Kippschalter rechts hinten, dann leuchtet es blau.'],
        [ok, 'Eingänge am Turm', 'Mikrokabel in Eingang 1, 3 oder 12 stecken – nur die gehen zurzeit.'],
        [s.mic, 'Mikrofon', 'Mikro am kleinen roten Schalter einschalten.'],
        [s.ipad, 'iPad', 'iPad mit dem WLAN „Soundcraft Ui16“ verbinden.'],
        [!ok || s.ch[s.ein] > -60, 'iPad: Kanal-Regler', 'Am iPad den Kanal hochschieben, der zum Eingang passt (Eingang ' + (ok ? s.ein : '…') + ' = Kanal ' + (ok ? s.ein : '…') + ').'],
        [this.mainOk(s), 'iPad: Hauptregler', 'Hauptregler (ganz rechts, rot) zurück auf −24.'],
        [this.ton(s) !== 2, 'iPad: Kanal-Regler', 'Zu laut – es pfeift. Kanal-Regler etwas runter.'],
        [s.stuhl, 'Stuhllager', 'Kippschalter im Stuhllager neben dem Kiosk einschalten – sonst hat der Beamer keinen Strom.'],
        [s.hdmi, 'Laptop', 'HDMI-Kabel links unten aus dem Turm in den Laptop stecken.']].filter(function (c) { return !c[0]; });
    },
    offChecks: function () { return []; },
    faults: [
      ['ein', 'Das Mikro ist an, das iPad verbunden, ein Regler steht oben – aber man hört nichts.', function (s) { s.ein = 5; s.kanal = 5; s.ch[3] = -60; s.ch[5] = -8; }],
      ['kipp', 'Das iPad ist verbunden, Kanal 3 steht oben – aber man hört nichts.', function (s) { s.kipp = false; }],
      ['mic', 'Das iPad ist verbunden, Kanal 3 steht oben – aber man hört nichts.', function (s) { s.mic = false; }],
      ['wlan', 'Das iPad hat die Verbindung zum Pult verloren und findet das WLAN „Soundcraft Ui16“ nicht mehr.', function (s) { s.wlan = false; s.ipad = false; }],
      ['main', 'Sobald die Rednerin spricht, pfeift es laut.', function (s) { s.main = 4; }],
      ['stuhl', 'Der Ton geht, aber der Beamer bleibt schwarz.', function (s) { s.stuhl = false; }],
      ['hdmi', 'Der Ton geht, aber der Beamer bleibt schwarz.', function (s) { s.hdmi = false; }]],
    act: function (s, a, v) {
      if (a === 'haupt') { s.haupt = !s.haupt; if (!s.haupt) s.ipad = false; return; }
      if (a === 'wlan') { if (!s.haupt && !s.wlan) return { msg: 'Am Board AFS 2 leuchtet nichts – am Turm ist noch kein Strom. Erst den blauen Hauptschalter.', info: true }; s.wlan = !s.wlan; if (!s.wlan) s.ipad = false; return; }
      if (a === 'kipp' || a === 'mic' || a === 'stuhl' || a === 'hdmi') { s[a] = !s[a]; return; }
      if (a === 'cable') { s.sel = s.sel === 'mic' ? null : 'mic'; return; }
      if (a === 'in') { var n = +v; if (s.sel === 'mic') { s.ein = n; s.sel = null; return; } if (s.ein === n) s.ein = null; return; }
      if (a === 'ipad') {
        if (s.ipad) { s.ipad = false; return; }
        if (!this.netz(s)) return { msg: 'Das iPad findet kein WLAN „Soundcraft Ui16“. ' + (s.haupt ? 'Ist das WLAN am Board AFS 2 an?' : 'Am Turm ist noch alles aus.'), info: true };
        s.ipad = true; return;
      }
      if (a === 'kanal') { if (s.ipad) s.kanal = +v; return; }
      if (a === 'sk') return { msg: 'Stopp! Den Sicherungskasten öffnen und schalten nur Lehrkraft oder Hausmeister. Hol jemanden und sag, was du schon geprüft hast.', info: true };
    },
    slide: function (s, k, v) { if (!s.ipad) return; if (k === 'chf') s.ch[s.kanal] = v; if (k === 'main') s.main = v; },
    panel: function (s) {
      var tgt = s.sel === 'mic', net = this.netz(s), self = this;
      var tg = function (k, on, txt, red) { return '<button class="tog' + (red ? ' red' : '') + (on ? ' on' : '') + '" data-a="' + k + '" aria-pressed="' + !!on + '">' + txt + '</button>'; };
      var fad = function (k, lab, val) {
        return '<div class="fad"><label for="f-' + k + '">' + lab + '</label><input type="range" id="f-' + k + '" min="-60" max="10" step="2" value="' + val + '" data-r="' + k + '"' + (s.ipad ? '' : ' disabled') + '><output id="o-' + k + '">' + db(val) + ' dB</output></div>';
      };
      var socks = '';
      for (var n = 1; n <= 12; n++) socks += '<button class="sk' + (s.ein === n ? ' full' : '') + (tgt ? ' tgt' : '') + '" data-a="in" data-v="' + n + '" aria-label="Eingang ' + n + (s.ein === n ? ', Mikro steckt' : '') + '"><b>' + n + '</b>' + (s.ein === n ? '●' : '') + '</button>';
      var kan = '';
      if (s.ipad) for (var k = 1; k <= 12; k++) kan += '<button class="phk' + (s.kanal === k ? ' on' : '') + '" data-a="kanal" data-v="' + k + '" aria-pressed="' + (s.kanal === k) + '">' + k + '</button>';
      var pegel = s.ipad && self.sig(s) && s.ein === s.kanal;
      return '<div class="dev">' +
        '<div class="box"><h3>Turm – obere Nische</h3><div class="row" style="margin-top:0">' + tg('haupt', s.haupt, 'Hauptschalter (blau): ' + (s.haupt ? 'an' : 'aus')) + '</div>' +
        '<p style="margin:10px 0 4px">Board „AFS 2“: <span class="led' + (net ? ' on' : '') + '" style="' + (net ? 'background:#3b7dff' : '') + '"></span>WLAN</p>' + tg('wlan', s.wlan, 'WLAN-Schalter rechts hinten: ' + (s.wlan ? 'an' : 'aus')) + '</div>' +
        '<div class="box"><h3>Turm – untere Nische</h3><div class="row" style="margin-top:0">' + tg('kipp', s.kipp, 'Kippschalter Mehrfachsteckdose (rot): ' + (s.kipp ? 'an' : 'aus'), true) + '</div></div>' +
        '<div class="box"><h3>Eingänge am Turm</h3><p class="note" style="margin:0 0 6px">Zurzeit gehen nur 1, 3 und 12.</p><div class="socks phsocks">' + socks + '</div>' +
        '<div class="tray">' + (s.ein ? '<em>Das Mikrokabel steckt in Eingang ' + s.ein + '. Zum Ziehen auf den Eingang tippen.</em>' : '<button class="chip' + (tgt ? ' sel' : '') + '" data-a="cable">Mikrokabel (schwarz)</button>') + '</div>' +
        '<div class="row">' + tg('mic', s.mic, 'Roter Schalter am Mikro: ' + (s.mic ? 'an' : 'aus')) + '</div></div>' +
        '<div class="box phipad"><h3>iPad – Soundcraft Ui16</h3><div class="row" style="margin-top:0">' + tg('ipad', s.ipad, s.ipad ? 'WLAN „Soundcraft Ui16“ ✓ verbunden' : 'Mit WLAN „Soundcraft Ui16“ verbinden') + '</div>' +
        (s.ipad ? '<p style="margin:10px 0 4px">Kanal wählen:</p><div class="phkan" role="group" aria-label="Kanal wählen">' + kan + '</div>' +
          '<p style="margin:8px 0 2px">Pegel Kanal ' + s.kanal + ':</p><div class="meter"><i id="meter" style="width:' + (pegel ? 70 : 0) + '%"></i></div>' +
          fad('chf', 'Kanal-Regler ' + s.kanal, s.ch[s.kanal]) + fad('main', 'Hauptregler (rot)', s.main)
          : '<p class="note" style="margin:10px 0 0">PIN und Adresse: siehe Aushang am Turm.</p>') + '</div>' +
        '<div class="box"><h3>Beamer &amp; Strom</h3><div class="row" style="margin-top:0">' + tg('hdmi', s.hdmi, 'HDMI vom Turm am Laptop: ' + (s.hdmi ? 'steckt' : 'fehlt')) + tg('stuhl', s.stuhl, 'Kippschalter Stuhllager: ' + (s.stuhl ? 'an' : 'aus')) + '</div>' +
        '<div class="row"><button class="tog" data-a="sk">Sicherungskasten öffnen</button></div></div></div>';
    },
    pic: function (s) {
      var t = this.ton(s), b = this.bild(s), col = t === 2 ? '#ff5b5b' : '#8fd3ff';
      var w = function (cx, dir) { if (!t) return ''; var o = ''; for (var i = 1; i <= 3; i++) o += '<path d="M' + (cx + dir * (18 + i * 14)) + ' ' + (60 - i * 12) + ' q' + (dir * (8 + i * 3)) + ' ' + (i * 12) + ' 0 ' + (i * 24) + '" fill="none" stroke="' + col + '" stroke-width="' + (t === 2 ? 5 : 4) + '" opacity="' + (1 - i * .22).toFixed(2) + '"/>'; return o; };
      return '<svg viewBox="0 0 600 230" role="img" aria-label="Pausenhalle: Ton ' + (t === 2 ? 'pfeift' : t ? 'klingt' : 'still') + ', Beamer ' + (b ? 'zeigt Bild' : 'schwarz') + '"><rect width="600" height="230" fill="#0b0b12"/>' +
        '<rect x="40" y="40" width="40" height="64" rx="6" fill="#26232e"/><circle cx="60" cy="80" r="13" fill="#111"/>' + w(80, 1) +
        '<rect x="520" y="40" width="40" height="64" rx="6" fill="#26232e"/><circle cx="540" cy="80" r="13" fill="#111"/>' + w(520, -1) +
        '<rect x="190" y="30" width="220" height="124" rx="4" fill="' + (b ? '#eef2f7' : '#15141b') + '" stroke="#3a3842"/>' +
        (b ? '<rect x="210" y="48" width="120" height="12" rx="3" fill="#0e8a9a"/><rect x="210" y="72" width="170" height="8" rx="3" fill="#9aa3ad"/><rect x="210" y="88" width="150" height="8" rx="3" fill="#9aa3ad"/><rect x="210" y="104" width="160" height="8" rx="3" fill="#9aa3ad"/><text x="300" y="144" fill="#555" font-size="13" text-anchor="middle" font-family="Barlow,sans-serif">Willkommen zum Infoabend</text>' : '<text x="300" y="98" fill="#55535d" font-size="15" text-anchor="middle" font-family="Barlow,sans-serif">Beamer: kein Bild</text>') +
        '<rect x="280" y="170" width="40" height="48" rx="4" fill="#26232e"/><text x="300" y="226" fill="#9a97a5" font-size="12" text-anchor="middle" font-family="Barlow,sans-serif">Turm</text>' +
        '<circle cx="290" cy="182" r="4" fill="' + (s.haupt ? '#3bd16f' : '#333') + '"/><circle cx="310" cy="182" r="4" fill="' + (this.netz(s) ? '#3b7dff' : '#333') + '"/>' +
        (t === 2 ? '<text x="300" y="20" fill="#ff5b5b" font-size="16" font-weight="700" text-anchor="middle" font-family="Barlow,sans-serif">✗ PFEIFT!</text>' : '') + '</svg>';
    },
    stat: function (s) { var t = this.ton(s); return '<span>Ton: ' + (t === 2 ? '✗ pfeift' : t ? 'klingt' : 'still') + '</span><span>Beamer: ' + (this.bild(s) ? 'Bild' : 'schwarz') + '</span><span>iPad: ' + (s.ipad ? 'verbunden' : 'nicht verbunden') + '</span><span>Hauptregler: ' + db(s.main) + ' dB</span>'; }
  };

  var STORY = {
    build: 'Infoabend in der Pausenhalle, 18:30 Uhr. Die Schulleiterin will in zehn Minuten begrüßen und eine Präsentation zeigen. Am Turm in der Fensternische ist noch alles aus.',
    ein: 'Die Theater-AG hat nachmittags in der Pausenhalle geprobt und das Mikro „irgendwo“ eingesteckt. Am iPad haben sie dazu einen Regler hochgeschoben.',
    kipp: 'In der Fensternische wurde geputzt, dabei hat jemand an der Mehrfachsteckdose herumgedrückt.',
    mic: 'Die Rednerin tippt aufs Mikro: nichts. Sie hat es vorhin nach der Probe kurz abgelegt.',
    wlan: 'Der Hausmeister hat am Turm abgestaubt. Seitdem ist das iPad nicht mehr mit dem Pult verbunden.',
    main: 'Ein Schüler wollte „mal schnell lauter machen“ und hat am iPad den roten Regler ganz rechts hochgeschoben.',
    stuhl: 'Vor dem Infoabend wurden im Stuhllager neben dem Kiosk Stühle geholt. Der Ton läuft – aber die Präsentation fehlt.',
    hdmi: 'Der Laptop war kurz für ein Update weg und steht jetzt wieder da. Der Ton läuft, der Beamer bleibt schwarz.'
  };

  function dia(flow) {
    return '<p class="lbl">Ton</p>' + flow([['Kabelmikro', 'roter Schalter'], ['Eingang 1, 3 oder 12', 'am Turm'], ['Soundcraft Ui16', 'im Turm'], ['Boxen', 'fest an der Wand']]) +
      '<p class="lbl">Bedienung</p>' + flow([['iPad', 'Browser'], ['WLAN „Soundcraft Ui16“', 'Board AFS 2'], ['Soundcraft Ui16', 'Kanal-Regler, Hauptregler −24']]) +
      '<p class="lbl">Bild</p>' + flow([['Laptop'], ['HDMI', 'links unten aus dem Turm'], ['Beamer', 'Strom: Schalter im Stuhllager']]) +
      '<p class="lbl">Muss nacheinander: blauer Hauptschalter → WLAN AFS 2 → iPad verbinden → Regler. Roter Kippschalter und Mikro irgendwann davor. Die Kurzanleitung am Turm nennt: Hauptschalter → Kippschalter → WLAN → Mikro → iPad. PIN und Adresse stehen nur auf dem Aushang.</p>';
  }

  window.PH = { EIN: EIN, pool: pool, sim: SIM, story: STORY, dia: dia, foto: foto, esc: e };
})();
