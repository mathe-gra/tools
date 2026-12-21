/* Richtig verkabeln – Technik-Trainer: Licht (+ Strom) = Schritt 5 Teil 2 (VK.POOL), Ton = Schritt 4 Teil 2 (VK.POOL_TON) – Luca 18.12.2026.
   Gerätezeichnungen nach den Schulfotos (Moving Head Rückseite, EV ELX112, Ton-Feld, Stecker).
   Regel: Stifte = männlich, Löcher = weiblich. Stifte passen nur in Löcher.
   DMX: IN = Stifte, OUT = Löcher → Stifte-Ende ins OUT, Loch-Ende ins IN. Ton: Loch-Ende ans Mikro.
   powerCON: blau = Power In, grau = Power Out, Farbe an Farbe. Speakon: ohne Geschlecht, drehen und verriegeln.
   3-polige DMX-Kabel sind bei uns orange, 5-polige pink markiert (Luca 18.12.2026; es gibt beide Farben).
   Teil 3 „Ton“ (O-10, 18.12.2026): Stagebox neben der Bühne ↔ feste Netzwerkleitung ↔ M32 (AES50), Stagebox-Ausgänge → AMP-Case,
   Top und Bass an eigenen Ausgängen (ELX118 passiv ohne Weiche, NL4 nur parallel), Monitor, DI-Box. Stagebox, AMP-Case-Rückseite
   und ELX118 sind noch ohne Schulfoto gezeichnet (Hersteller-Standard) – nach den Fotos (L-11) angleichen. */
window.VK=(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F='font-family="Barlow,system-ui,sans-serif"';
const ORANGE='#ff8c1a',PINK='#ff4fa3',BLACK='#2a2930',BLUE='#2f6bff',GREY='#9a9aa3';
const GN={m:'Stifte',f:'Löcher',blau:'blau',grau:'grau'};

/* ---------- Buchsen am Gerät (Mittelpunkt 0,0) ---------- */
const hole=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r+1.6}" fill="#55545c"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`;
const pin=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e6c25c" stroke="#8a6d1d" stroke-width=".8"/>`;
const xp=n=>n===3?[[-6.5,-2.5],[6.5,-2.5],[0,6]]:[[-8,-1],[8,-1],[-4.5,-7.5],[4.5,-7.5],[0,7]];
function sockSvg(k,g){
 if(k==='xlr3'||k==='xlr5'){const n=k==='xlr3'?3:5,r=n===3?2.6:2.1;
  return`<circle r="17" fill="#c9c9cf" stroke="#6f6e78"/><circle r="13" fill="${g==='m'?'#2a2930':'#3b3a42'}"/>`+xp(n).map(([x,y])=>g==='m'?pin(x,y,r):hole(x,y,r)).join('')+(g==='f'?`<rect x="-7" y="16" width="14" height="7" rx="1.5" fill="#d23434"/><text y="21.5" font-size="4.6" fill="#fff" text-anchor="middle" font-weight="700" ${F}>PUSH</text>`:'')}
 if(k==='pc'){const c=g==='blau'?BLUE:'#b9b9c0';return`<circle r="17" fill="${c}" stroke="#55545c"/><circle r="10" fill="#141318"/><path d="M-3 -10h6v5h-6z" fill="${c}"/><circle r="4" fill="#2a2930"/>`}
 if(k==='spk'){return`<circle r="17" fill="#2b2a31" stroke="#55545c"/><circle r="11" fill="#45444c"/><circle r="5.5" fill="#0b0b0f"/><rect x="-4" y="-19" width="8" height="5" rx="1" fill="#c9c9cf"/>`}
 if(k==='rj45'){return`<rect x="-15" y="-13" width="30" height="26" rx="4" fill="#c9c9cf" stroke="#6f6e78"/><rect x="-10" y="-8" width="20" height="15" rx="1.5" fill="#0b0b0f"/>${[-6,-3,0,3,6].map(x=>`<rect x="${x-1}" y="-7" width="1.6" height="4" fill="#e6c25c"/>`).join('')}<rect x="-4" y="7" width="8" height="3" fill="#0b0b0f"/>`}
 if(k==='klinke'){return`<circle r="15" fill="#c9c9cf" stroke="#6f6e78"/><circle r="9" fill="#55545c"/><circle r="4" fill="#000"/>`}
 if(k==='mini'){return`<circle r="9" fill="#9a9aa3" stroke="#55545c"/><circle r="3" fill="#000"/>`}
 if(k==='schuko'){return`<circle r="18" fill="#ecebe8" stroke="#aaa"/><circle cx="-7" r="3.2" fill="#111"/><circle cx="7" r="3.2" fill="#111"/><rect x="-3" y="-17" width="6" height="4" fill="#9a9aa3"/><rect x="-3" y="13" width="6" height="4" fill="#9a9aa3"/>`}
 return''}
/* ---------- Kabelende (Stirnseite, 44×44) ---------- */
function endSvg(e,col){
 let b='';
 if(e.k==='xlr3'||e.k==='xlr5'){const n=e.k==='xlr3'?3:5,r=n===3?2.6:2.1;b=`<circle cx="22" cy="22" r="17" fill="#c9c9cf" stroke="#6f6e78"/><circle cx="22" cy="22" r="13" fill="${e.g==='m'?'#2a2930':'#3b3a42'}"/>`+xp(n).map(([x,y])=>e.g==='m'?pin(22+x,22+y,r):hole(22+x,22+y,r)).join('')+(e.g==='f'?`<rect x="18" y="4" width="8" height="5" rx="1" fill="#55545c"/>`:`<rect x="19" y="5" width="6" height="4" fill="#55545c"/>`)}
 else if(e.k==='pc'){const c=e.g==='blau'?BLUE:'#b9b9c0';b=`<circle cx="22" cy="22" r="17" fill="${c}" stroke="#55545c"/><circle cx="22" cy="22" r="10" fill="#141318"/>${[[-5,-3],[5,-3],[0,5]].map(([x,y])=>pin(22+x,22+y,2.2)).join('')}`}
 else if(e.k==='spk'){b=`<circle cx="22" cy="22" r="17" fill="#2f6bff" stroke="#55545c"/><circle cx="22" cy="22" r="11" fill="#141318"/><circle cx="22" cy="22" r="4" fill="#2a2930"/><rect x="18" y="3" width="8" height="5" rx="1" fill="#e6e6ea"/>`}
 else if(e.k==='rj45'){b=`<rect x="8" y="10" width="28" height="26" rx="3" fill="#8fb3d9" stroke="#55545c"/><rect x="12" y="14" width="20" height="13" rx="1" fill="#dfe7f0"/>${[15,19,23,27].map(x=>`<rect x="${x}" y="15" width="2" height="5" fill="#e6c25c"/>`).join('')}<rect x="17" y="30" width="10" height="5" fill="#55545c"/>`}
 else if(e.k==='klinke'){b=`<circle cx="22" cy="22" r="17" fill="#2a2930" stroke="#55545c"/><circle cx="22" cy="22" r="7" fill="#c9c9cf"/><circle cx="22" cy="22" r="3" fill="#8a8992"/>`}
 else if(e.k==='mini'){b=`<circle cx="22" cy="22" r="12" fill="#2a2930" stroke="#55545c"/><circle cx="22" cy="22" r="4.5" fill="#c9c9cf"/><circle cx="22" cy="22" r="2" fill="#8a8992"/>`}
 else if(e.k==='schuko'){b=`<circle cx="22" cy="22" r="17" fill="#2a2930" stroke="#55545c"/>${pin(15,22,3.4)}${pin(29,22,3.4)}<rect x="19" y="4" width="6" height="4" fill="#9a9aa3"/><rect x="19" y="36" width="6" height="4" fill="#9a9aa3"/>`}
 const ring=col?`<circle cx="22" cy="22" r="20.5" fill="none" stroke="${col}" stroke-width="3"/>`:'';
 return`<svg viewBox="0 0 44 44" aria-hidden="true">${ring}${b}</svg>`}
/* Beschriftung in zwei Zeilen („DMX Out 5-pol“ → „DMX Out“ / „5-pol“), damit sich Nachbarn nicht überlagern */
const lab2=(lab,y,ink)=>{const i=lab.lastIndexOf(' ');const z=i>0&&lab.length>8?[lab.slice(0,i),lab.slice(i+1)]:[lab];return`<text y="${y}" font-size="7.5" fill="${ink}" text-anchor="middle" font-weight="600" ${F}>${z.map((t,j)=>`<tspan x="0" dy="${j?8:0}">${esc(t)}</tspan>`).join('')}</text>`};
const endName=e=>e.k==='rj45'?'RJ45-Stecker':e.k==='klinke'?'Klinke 6,3 mm':e.k==='mini'?'Miniklinke 3,5 mm':e.k==='spk'?'Speakon':e.k==='schuko'?'Schuko-Stecker':e.k==='pc'?`powerCON ${e.g}`:`${GN[e.g]}-Ende`;

/* ---------- Geräte: Maße und Buchsen (lokale Koordinaten) ---------- */
const DEV={
 mh:{w:300,h:100,t:'Moving Head',rot:true,socks:[
  ['pout','pc','grau','Power Out',32,42],['pin','pc','blau','Power In',78,42],['out5','xlr5','f','DMX Out 5-pol',150,42],['in5','xlr5','m','DMX In 5-pol',192,42],['out3','xlr3','f','DMX Out 3-pol',234,42],['in3','xlr3','m','DMX In 3-pol',276,42]],
  draw:()=>`<rect x="2" y="2" width="296" height="96" rx="10" fill="#1d1c22" stroke="#55545c"/><rect x="10" y="8" width="280" height="84" rx="6" fill="#26252c"/><circle cx="116" cy="42" r="8" fill="#141318" stroke="#6f6e78"/><text x="116" y="44.5" font-size="6" fill="#c9c9cf" text-anchor="middle" ${F}>F4A</text><text x="32" y="18" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>max. 6 A</text><text x="78" y="18" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>100–240 V</text><text x="116" y="18" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>Sicherung</text>`},
 iface:{w:130,h:100,t:'DMX-Interface (USB)',socks:[['out','xlr3','f','DMX Out',92,48]],
  draw:()=>`<rect x="6" y="14" width="118" height="72" rx="8" fill="#3b3a42" stroke="#6f6e78"/><rect x="18" y="36" width="24" height="12" rx="2" fill="#141318" stroke="#9a9aa3"/><text x="30" y="60" font-size="7" fill="#c9c9cf" text-anchor="middle" ${F}>USB</text><text x="30" y="70" font-size="6" fill="#a9a5b3" text-anchor="middle" ${F}>zum Laptop</text>`},
 steckdose:{w:90,h:100,t:'Steckdose (Wand)',socks:[['s','schuko','f','230 V',45,46]],
  draw:()=>`<rect x="12" y="12" width="66" height="70" rx="6" fill="#f3f1ee" stroke="#bbb"/>`},
 element:{w:220,h:100,t:'Lichtpult Element (Rückseite)',socks:[['out','xlr5','f','DMX Out 1',170,46]],
  draw:()=>`<rect x="4" y="10" width="212" height="80" rx="8" fill="#26252c" stroke="#55545c"/><rect x="16" y="34" width="26" height="16" rx="2" fill="#141318" stroke="#9a9aa3"/><text x="29" y="64" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>Ethernet</text><rect x="56" y="36" width="20" height="12" rx="2" fill="#141318" stroke="#9a9aa3"/><text x="66" y="64" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>USB</text><circle cx="108" cy="42" r="11" fill="#141318" stroke="#9a9aa3"/><text x="108" y="64" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>Monitor</text>`},
 wandfeld:{w:230,h:110,t:'Wandfeld hinter der Bühne',socks:[['res','xlr5','f','DMX A Reserve',45,46],['regie','xlr5','f','DMX B von Regie',115,46],['dim','xlr5','m','DMX Dimmer',185,46]],
  draw:()=>`<rect x="4" y="6" width="222" height="98" rx="4" fill="#e9e7e3" stroke="#9a9aa3"/><rect x="12" y="14" width="206" height="82" rx="2" fill="#f7f6f3" stroke="#c9c9cf"/>`,ink:'#17161b'},
 mikro:{w:90,h:150,t:'Mikrofon',socks:[['x','xlr3','m','XLR am Mikro',45,122]],
  draw:()=>`<ellipse cx="45" cy="30" rx="22" ry="24" fill="#8a8992" stroke="#55545c"/><path d="M28 44 L36 110 h18 L62 44z" fill="#2a2930"/>${[12,20,28,36].map(y=>`<ellipse cx="45" cy="${y}" rx="${Math.sqrt(Math.max(0,24*24-(y-30)*(y-30)))*22/24}" ry="2" fill="none" stroke="#55545c" stroke-width=".8"/>`).join('')}`},
 tonfeld:{w:250,h:120,t:'Ton-Feld hinter der Bühne',socks:[['i1','xlr3','f','1',40,36],['i2','xlr3','f','2',85,36],['i3','xlr3','f','3',130,36],['i4','xlr3','f','4',175,36],['o13','xlr3','m','13',200,86],['o14','xlr3','m','14',235,86]],
  draw:()=>`<rect x="4" y="4" width="242" height="112" rx="4" fill="#26252c" stroke="#55545c"/><text x="14" y="80" font-size="7" fill="#a9a5b3" ${F}>1–12: Eingänge → Regie</text><text x="14" y="92" font-size="7" fill="#a9a5b3" ${F}>13–16: Rückwege</text><text x="14" y="104" font-size="7" fill="#a9a5b3" ${F}>aus der Regie</text>`},
 amp:{w:160,h:100,t:'AMP-Case (Endstufe)',socks:[['a','spk','','Out A (links)',110,46]],
  draw:()=>`<rect x="4" y="8" width="152" height="84" rx="8" fill="#1d1c22" stroke="#55545c"/><rect x="14" y="20" width="60" height="58" rx="3" fill="#26252c" stroke="#45444c"/><text x="44" y="40" font-size="7" fill="#a9a5b3" text-anchor="middle" ${F}>Crown</text><circle cx="30" cy="58" r="7" fill="#141318" stroke="#9a9aa3"/><circle cx="58" cy="58" r="7" fill="#141318" stroke="#9a9aa3"/><text x="44" y="74" font-size="6" fill="#a9a5b3" text-anchor="middle" ${F}>Regler</text>`},
 box:{w:160,h:110,t:'Box EV ELX112',socks:[['a','spk','','Speakon 1',55,44],['b','spk','','Speakon 2',105,44]],
  draw:()=>`<rect x="4" y="4" width="152" height="102" rx="8" fill="#1d1c22" stroke="#55545c"/><rect x="20" y="14" width="120" height="72" rx="6" fill="#26252c"/><text x="80" y="95" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>1± parallel · 2± pass through</text><text x="80" y="104" font-size="7" fill="#c9c9cf" text-anchor="middle" font-weight="700" ${F}>Electro-Voice ELX112</text>`},
 /* Teil 3 Ton: Stagebox = Midas DL32 (Foto Rückseite 21.12.2026; Ein-/Ausgänge sind vorn, AES50 hinten – hier vereinfacht auf einer Seite), AMP-Case MID nach Fotos 21.12.2026, ELX118 */
 sb:{w:340,h:110,t:'Stagebox Midas DL32',socks:[['i1','xlr3','f','In 1',28,40],['i2','xlr3','f','In 2',70,40],['o1','xlr3','m','Out 1 (L)',124,40],['o2','xlr3','m','Out 2 (R)',166,40],['o3','xlr3','m','Out 3 (Mon)',208,40],['aesA','rj45','','AES50 A',262,40],['aesB','rj45','','AES50 B',306,40]],
  draw:()=>`<rect x="2" y="4" width="336" height="102" rx="6" fill="#1d1c22" stroke="#55545c"/><line x1="97" y1="14" x2="97" y2="84" stroke="#45444c"/><line x1="234" y1="14" x2="234" y2="84" stroke="#45444c"/><text x="49" y="98" font-size="7" fill="#a9a5b3" text-anchor="middle" ${F}>Eingänge</text><text x="166" y="98" font-size="7" fill="#a9a5b3" text-anchor="middle" ${F}>Ausgänge</text><text x="284" y="98" font-size="7" fill="#a9a5b3" text-anchor="middle" ${F}>zum Pult</text>`},
 dosebue:{w:110,h:100,t:'Netzwerkdose Bühne',socks:[['p','rj45','','Port 1',55,46]],
  draw:()=>`<rect x="14" y="8" width="82" height="84" rx="5" fill="#f3f1ee" stroke="#bbb"/><text x="55" y="22" font-size="8" fill="#17161b" text-anchor="middle" font-weight="700" ${F}>1 Bühne 2</text>`,ink:'#17161b'},
 dosereg:{w:110,h:100,t:'Netzwerkdose Regie',socks:[['p','rj45','','Port 1',55,46]],
  draw:()=>`<rect x="14" y="8" width="82" height="84" rx="5" fill="#f3f1ee" stroke="#bbb"/><text x="55" y="22" font-size="8" fill="#17161b" text-anchor="middle" font-weight="700" ${F}>2 Bühne 1</text>`,ink:'#17161b'},
 m32r:{w:250,h:100,t:'M32 (Rückseite)',socks:[['aesA','rj45','','AES50 A',34,44],['aesB','rj45','','AES50 B',88,44],['eth','rj45','','Ethernet',150,44],['ultra','rj45','','Ultranet',210,44]],
  draw:()=>`<rect x="2" y="6" width="246" height="88" rx="6" fill="#26252c" stroke="#55545c"/><line x1="119" y1="16" x2="119" y2="80" stroke="#45444c"/><text x="125" y="90" font-size="7" fill="#c9c9cf" text-anchor="middle" font-weight="700" ${F}>Midas M32</text>`},
 ampmid:{w:320,h:118,t:'AMP-Case MID (Rückseite)',socks:[['inA','xlr3','f','XLR in A',30,38],['inB','xlr3','f','XLR in B',74,38],['bass','spk','','Bass 1',130,40],['bass2','spk','','Bass 2',174,40],['top','spk','','Top 1',228,40],['top2','spk','','Top 2',272,40]],
  /* nach Fotos Luca 21.12.2026 (IMG_8812–8814, 8817): Rückseite Adam Hall-Rack „KHG Technikteam AMP Rack MID“: 2× XLR-Buchse (PUSH) „XLR in“,
     2× Speakon „SpeakOn EV Bass“, 2× Speakon „SpeakOn EV Top“, 5 Blindplatten, rechts powerCON 230 V/16 A, unten roter Hauptschalter. Keine Regler hinten. */
  draw:()=>`<rect x="2" y="4" width="316" height="110" rx="8" fill="#1d1c22" stroke="#55545c"/><line x1="104" y1="12" x2="104" y2="74" stroke="#45444c"/><text x="152" y="80" font-size="7" fill="#c9c9cf" text-anchor="middle" ${F}>SpeakOn EV Bass</text><text x="250" y="80" font-size="7" fill="#c9c9cf" text-anchor="middle" ${F}>SpeakOn EV Top</text><text x="52" y="80" font-size="7" fill="#c9c9cf" text-anchor="middle" ${F}>XLR in</text><rect x="14" y="88" width="20" height="13" rx="2" fill="#c42a2a" stroke="#7a1414"/><line x1="24" y1="90" x2="24" y2="99" stroke="#fff" stroke-width="1.5"/><text x="40" y="98" font-size="6.5" fill="#a9a5b3" ${F}>Hauptschalter (rot)</text><text x="306" y="106" font-size="6.5" fill="#a9a5b3" text-anchor="end" ${F}>Strom: powerCON 230 V</text>`},
 sub:{w:160,h:110,t:'Bass EV ELX118',socks:[['a','spk','','Speakon 1',55,44],['b','spk','','Speakon 2',105,44]],
  draw:()=>`<rect x="4" y="4" width="152" height="102" rx="8" fill="#1d1c22" stroke="#55545c"/><rect x="20" y="14" width="120" height="72" rx="6" fill="#26252c"/><text x="80" y="95" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>parallel · keine Weiche</text><text x="80" y="104" font-size="7" fill="#c9c9cf" text-anchor="middle" font-weight="700" ${F}>Electro-Voice ELX118</text>`},
 aktiv:{w:160,h:100,t:'Aktivbox (Monitor)',socks:[['in','xlr3','f','Input',50,44],['link','xlr3','m','Link Out',110,44]],
  draw:()=>`<rect x="4" y="4" width="152" height="92" rx="8" fill="#1d1c22" stroke="#55545c"/><text x="80" y="88" font-size="6.5" fill="#a9a5b3" text-anchor="middle" ${F}>Verstärker eingebaut · Strom steckt</text>`},
 laptop:{w:150,h:90,t:'Laptop',socks:[['kh','mini','','Kopfhörer',122,52]],
  draw:()=>`<rect x="14" y="10" width="86" height="56" rx="4" fill="#3b3a42" stroke="#6f6e78"/><rect x="20" y="16" width="74" height="44" fill="#141318"/><path d="M4 66h106l-6 14H10z" fill="#55545c"/>`},
 di:{w:210,h:96,t:'DI-Box',socks:[['in','klinke','','Input',36,44],['thru','klinke','','Thru',84,44],['out','xlr3','m','Out (XLR)',168,44]],
  draw:()=>`<rect x="4" y="8" width="202" height="80" rx="6" fill="#3b3a42" stroke="#6f6e78"/><rect x="117" y="30" width="16" height="9" rx="2" fill="#141318" stroke="#9a9aa3"/><text x="125" y="50" font-size="5.5" fill="#c9c9cf" text-anchor="middle" ${F}>Ground Lift</text>`}
};

/* ---------- Aufgaben ---------- */
const C={
 dmx3:(id)=>({id,n:'DMX-Kabel 3-polig (orange)',col:ORANGE,ends:[{k:'xlr3',g:'m'},{k:'xlr3',g:'f'}]}),
 dmx5:(id)=>({id,n:'DMX-Kabel 5-polig (pink)',col:PINK,ends:[{k:'xlr5',g:'m'},{k:'xlr5',g:'f'}]}),
 xlr:(id)=>({id,n:'Mikrofonkabel XLR',col:BLACK,ends:[{k:'xlr3',g:'m'},{k:'xlr3',g:'f'}]}),
 term:(id)=>({id,n:'Terminator (Abschlusswiderstand)',col:null,ends:[{k:'xlr3',g:'m'}]}),
 pclink:(id)=>({id,n:'powerCON-Verbindungskabel',col:null,ends:[{k:'pc',g:'grau'},{k:'pc',g:'blau'}]}),
 schukopc:(id)=>({id,n:'Schuko auf powerCON',col:null,ends:[{k:'schuko',g:'m'},{k:'pc',g:'blau'}]}),
 spk:(id)=>({id,n:'Speakon-Kabel',col:null,ends:[{k:'spk',g:''},{k:'spk',g:''}]}),
 cat:(id)=>({id,n:'Netzwerkkabel (Cat5e)',col:null,ends:[{k:'rj45',g:''},{k:'rj45',g:''}]}),
 jack:(id)=>({id,n:'Klinkenkabel (Mini auf 6,3 mm)',col:null,ends:[{k:'mini',g:''},{k:'klinke',g:''}]})
};
const TASKS=[
 {id:'kette',q:'Licht: Verbinde das DMX-Interface mit Moving Head 1, dann weiter zu Moving Head 2. Am Ende der Kette kommt der Terminator.',
  devs:[['iface','iface','DMX-Interface'],['mh1','mh','Moving Head 1'],['mh2','mh','Moving Head 2']],cables:[C.dmx3('A'),C.dmx3('B'),C.term('T')],lamps:['mh1','mh2'],
  info:'DMX läuft von OUT nach IN: Stifte-Ende ins OUT (Interface, dann Spot 1), Loch-Ende ins IN des nächsten Spots. Der Terminator (Stifte) sitzt im letzten OUT.',
  check:s=>dmxCheck(s,'iface.out',['mh1','mh2'],true)},
 {id:'strom',q:'Strom: Versorge beide Moving Heads. Von der Steckdose zum ersten Spot, vom ersten zum zweiten.',
  devs:[['sd','steckdose','Steckdose'],['mh1','mh','Moving Head 1'],['mh2','mh','Moving Head 2']],cables:[C.schukopc('S'),C.pclink('L')],lamps:['mh1','mh2'],
  info:'Blau = Power In (Strom rein), grau = Power Out (weiter zum nächsten). Farbe an Farbe: blaues Ende in die blaue Buchse, graues in die graue. Power Out verträgt höchstens 6 A – nicht beliebig viele Geräte durchschleifen.',
  check:s=>stromCheck(s,['mh1','mh2'])},
 {id:'element',q:'Licht: Verbinde das Element mit dem Wandfeld, damit die feste Bühnenbeleuchtung (Dimmer) läuft.',
  devs:[['el','element','Element'],['wf','wandfeld','Wandfeld']],cables:[C.dmx5('D')],lamps:['wf'],
  info:'Vom Pult (OUT = Löcher) geht das Stifte-Ende weg, das Loch-Ende kommt in „DMX Dimmer“ (Stifte). Reserve und „von Regie“ sind Löcher – da passt das Loch-Ende gar nicht hinein.',
  check:s=>{const e=s.at('el.out');if(!e)return{ok:false,msg:'Am Element steckt noch nichts. Das Pult hat DMX OUT – welches Ende passt dort hinein?'};const o=s.other(e);if(!o)return{ok:false,msg:'Das andere Ende hängt noch in der Luft.'};if(o!=='wf.dim')return{ok:false,msg:'Bühne bleibt dunkel: Das Kabel steckt am Wandfeld in der falschen Buchse. Nur „DMX Dimmer“ führt zur festen Beleuchtung.'};s.lit.wf=true;return{ok:true}}},
 {id:'mikro',grp:'ton',q:'Ton: Schließe das Mikrofon an das Ton-Feld hinter der Bühne an (Eingang 1 bis 4).',
  devs:[['mic','mikro','Mikrofon'],['tf','tonfeld','Ton-Feld']],cables:[C.xlr('M')],lamps:['tf'],
  info:'Beim Ton ist es umgekehrt wie bei DMX: Das Mikro hat Stifte, also kommt das Loch-Ende ans Mikro. Das Stifte-Ende geht in einen Eingang (1–12). 13–16 sind Rückwege aus der Regie – dort kommt nichts an.',
  check:s=>{const e=s.at('mic.x');if(!e)return{ok:false,msg:'Am Mikro steckt noch nichts. Schau dir den Stecker am Mikro an: Stifte oder Löcher?'};const o=s.other(e);if(!o)return{ok:false,msg:'Das andere Ende hängt noch in der Luft.'};if(!/^tf\.i/.test(o))return{ok:false,msg:'Am Pult kommt nichts an: Das Kabel steckt in einem Rückweg (13–16). Eingänge sind 1–12.'};s.lit.tf=true;return{ok:true}}},
 {id:'boxen',grp:'ton',q:'Ton: Verbinde das AMP-Case mit Box 1 und schleife Box 2 über die zweite Buchse von Box 1 durch (Pass Through).',
  devs:[['amp','amp','AMP-Case'],['b1','box','Box 1'],['b2','box','Box 2']],cables:[C.spk('P'),C.spk('Q')],lamps:['b1','b2'],
  info:'Speakon hat kein Geschlecht: einstecken, nach rechts drehen, verriegelt. Beide Buchsen an der Box sind gleichwertig (parallel) – die zweite reicht das Signal an die nächste Box weiter.',
  check:s=>spkCheck(s)},
 {id:'f_term',q:'Fehler: Moving Head 2 bleibt dunkel. Finde den Fehler und steck um, bis beide Spots Signal haben.',
  devs:[['iface','iface','DMX-Interface'],['mh1','mh','Moving Head 1'],['mh2','mh','Moving Head 2']],cables:[C.dmx3('A'),C.dmx3('B'),C.term('T')],lamps:['mh1','mh2'],
  pre:{'A.0':'iface.out','A.1':'mh1.in3','T.0':'mh1.out3'},
  info:'Der Terminator saß schon im OUT von Spot 1 – dort war die Kette zu Ende. Der Terminator kommt immer ins letzte OUT.',
  check:s=>dmxCheck(s,'iface.out',['mh1','mh2'],true)},
 {id:'f_strom',q:'Fehler: Moving Head 1 hat keinen Strom (Display dunkel). Finde den Fehler und steck um, bis beide Spots Strom haben.',
  devs:[['sd','steckdose','Steckdose'],['mh1','mh','Moving Head 1'],['mh2','mh','Moving Head 2']],cables:[C.schukopc('S'),C.pclink('L')],lamps:['mh1','mh2'],
  pre:{'S.0':'sd.s','S.1':'mh2.pin','L.0':'mh1.pout'},
  info:'Das Steckdosen-Kabel steckte im falschen Spot, und das Verbindungskabel hing am Power Out eines Geräts ohne Strom. Erst Spot 1 versorgen, dann von dessen Power Out weiter.',
  check:s=>stromCheck(s,['mh1','mh2'])},
 /* ---------- Teil 3: Ton (grp:'ton') ---------- */
 {id:'aes50',grp:'ton',q:'Ton: Die Stagebox steht neben der Bühne, das M32 in der Regie. Verbinde beide über die feste Netzwerkleitung.',
  devs:[['sb','sb','Stagebox'],['db','dosebue','Dose Bühne'],['dr','dosereg','Dose Regie'],['m32','m32r','M32']],cables:[C.cat('N'),C.cat('K')],lamps:['m32'],
  info:'AES50 überträgt alle Kanäle über ein einziges Netzwerkkabel: Stagebox AES50 A → Dose „1 Bühne 2“ → feste Leitung → Dose „2 Bühne 1“ → M32 AES50 A. Ethernet ist nur für Fernsteuerung (Laptop, iPad), Ultranet für Kopfhörer-Mixer. RJ45 hat kein Geschlecht – beide Enden sind gleich.',
  check:s=>aesCheck(s)},
 {id:'sbmikro',grp:'ton',q:'Ton: Schließe das Mikrofon an die Stagebox an (Eingang 1 oder 2).',
  devs:[['mic','mikro','Mikrofon'],['sb','sb','Stagebox']],cables:[C.xlr('M')],lamps:['sb'],
  info:'Wie am Ton-Feld: Das Loch-Ende kommt ans Mikro, das Stifte-Ende in einen Eingang (Löcher). Die Ausgänge der Stagebox haben Stifte – da passt das Stifte-Ende gar nicht.',
  check:s=>{const e=s.at('mic.x');if(!e)return{ok:false,msg:'Am Mikro steckt noch nichts. Stifte oder Löcher am Mikro?'};const o=s.other(e);if(!o)return{ok:false,msg:'Das andere Ende hängt noch in der Luft.'};if(!/^sb\.i/.test(o))return{ok:false,msg:'Am Pult kommt nichts an: Das Mikro gehört in einen Eingang (In 1 oder 2).'};s.lit.sb=true;return{ok:true}}},
 {id:'endstufe',grp:'ton',q:'Ton: Verbinde die Stagebox mit dem AMP-Case: Out 1 = Saal links, Out 2 = Saal rechts. (Vorher: Regler am AMP-Case auf 0.)',
  devs:[['sb','sb','Stagebox'],['amp','ampmid','AMP-Case MID']],cables:[C.xlr('L'),C.xlr('R')],lamps:['amp'],
  info:'Die Ausgänge der Stagebox haben Stifte, die Eingänge der Endstufe Löcher: Loch-Ende an die Stagebox, Stifte-Ende ins AMP-Case. Links an „XLR in A“, rechts an „XLR in B“. Welcher Ausgang was führt, legt am echten Pult die Szene fest – hier gilt Out 1/2 = Saal, Out 3 = Monitor. Erst einstecken, dann die Regler langsam hochdrehen.',
  check:s=>ampCheck(s)},
 {id:'topbass',grp:'ton',q:'Ton: Schließe Top (ELX112) und Bass (ELX118) an das AMP-Case an.',
  devs:[['amp','ampmid','AMP-Case MID'],['top','box','Top'],['sub','sub','Bass']],cables:[C.spk('T'),C.spk('B')],lamps:['top','sub'],
  info:'Der ELX118 ist ein passiver Bass ohne eingebaute Frequenzweiche: Seine zwei Speakon-Buchsen sind nur parallel. Die Trennung in hohe und tiefe Töne macht das AMP-Case – deshalb gehört der Top an „SpeakOn EV Top“ und der Bass an „SpeakOn EV Bass“ (so beschriftet am AMP-Case MID, je zwei Buchsen).',
  check:s=>tbCheck(s)},
 {id:'monitor',grp:'ton',q:'Ton: Die Band braucht einen Monitor auf der Bühne. Schließe die Aktivbox an den Monitor-Ausgang der Stagebox an.',
  devs:[['sb','sb','Stagebox'],['mon','aktiv','Monitor']],cables:[C.xlr('X')],lamps:['mon'],
  info:'Eine Aktivbox hat den Verstärker eingebaut: Sie bekommt das Signal per XLR, nicht per Speakon. Loch-Ende an den Stagebox-Ausgang, Stifte-Ende in „Input“. „Link Out“ reicht das Signal an eine zweite Box weiter.',
  check:s=>{const e=s.at('mon.in');if(!e){if(s.at('mon.link'))return{ok:false,msg:'Der Monitor bleibt stumm: „Link Out“ ist ein Ausgang zur nächsten Box. Das Signal gehört in „Input“.'};return{ok:false,msg:'Am Monitor steckt noch nichts in „Input“.'}}const o=s.other(e);if(!o)return{ok:false,msg:'Das andere Ende hängt noch in der Luft.'};if(o==='sb.o1'||o==='sb.o2')return{ok:false,msg:'Auf dem Monitor läuft jetzt der Saal-Ton (Out 1/2). Die Band braucht ihren eigenen Mix: Out 3 (Mon).'};if(o!=='sb.o3')return{ok:false,msg:'Der Monitor bekommt kein Signal: Er gehört an Out 3 (Mon) der Stagebox.'};s.lit.mon=true;return{ok:true}}},
 {id:'di',grp:'ton',q:'Ton: Der Laptop soll Musik über die Anlage spielen. Verbinde ihn über die DI-Box mit der Stagebox.',
  devs:[['lap','laptop','Laptop'],['di','di','DI-Box'],['sb','sb','Stagebox']],cables:[C.jack('J'),C.xlr('X')],lamps:['sb'],
  info:'Laptop und Instrumente geben ein unsymmetrisches Signal (Klinke) – das brummt auf langen Kabeln. Die DI-Box macht daraus ein symmetrisches XLR-Signal für lange Wege: Klinke in „Input“, XLR-Ausgang (Stifte) → Loch-Ende, Stifte-Ende in einen Eingang der Stagebox. Brummt es trotzdem: Ground Lift drücken.',
  check:s=>diCheck(s)},
 {id:'f_ton',grp:'ton',q:'Fehler: Links kommt Ton, rechts bleibt stumm. Finde den Fehler und steck um.',
  devs:[['sb','sb','Stagebox'],['amp','ampmid','AMP-Case MID']],cables:[C.xlr('L'),C.xlr('R')],lamps:['amp'],
  pre:{'L.1':'sb.o1','L.0':'amp.inA','R.1':'sb.o3','R.0':'amp.inB'},
  info:'Das Kabel für rechts steckte an Out 3 – das ist der Monitor-Ausgang. Rechts gehört an Out 2. Immer den Weg vom Eingang der Endstufe zurück zur Quelle verfolgen.',
  check:s=>ampCheck(s)},
 {id:'f_netz',grp:'ton',q:'Fehler: Am M32 kommt von der Stagebox nichts an (keine Pegel). Finde den Fehler und steck um.',
  devs:[['sb','sb','Stagebox'],['db','dosebue','Dose Bühne'],['dr','dosereg','Dose Regie'],['m32','m32r','M32']],cables:[C.cat('N'),C.cat('K')],lamps:['m32'],
  pre:{'N.0':'sb.aesA','N.1':'db.p','K.0':'dr.p','K.1':'m32.eth'},
  info:'Das Kabel steckte am M32 im Ethernet-Port. Der sieht genauso aus, ist aber nur für die Fernsteuerung. Die Stagebox braucht AES50 A.',
  check:s=>aesCheck(s)}
];
function dmxCheck(s,start,chain,term){
 let sock=start,seen=[];
 for(;;){const e=s.at(sock);if(!e){if(sock===start)return{ok:false,msg:'Am Interface steckt noch nichts. Das Interface hat DMX OUT (Löcher) – welches Ende passt da hinein?'};break}
  const cab=s.cable(e);if(cab.ends.length===1){seen.push('T');break}
  const o=s.other(e);if(!o)return{ok:false,msg:`Kabel ${cab.id} hängt mit einem Ende in der Luft.`};
  const dev=o.split('.')[0],p=o.split('.')[1];if(!/^in/.test(p))return{ok:false,msg:`Kabel ${cab.id} steckt bei ${s.name(dev)} im OUT statt im IN – so kommt dort kein Signal an.`};
  if(seen.includes(dev))break;seen.push(dev);s.lit[dev]=true;sock=dev+'.'+p.replace('in','out')}
 const dark=chain.filter(d=>!s.lit[d]);
 if(dark.length)return{ok:false,msg:`${dark.map(d=>s.name(d)).join(' und ')} bleibt dunkel: Dort kommt kein DMX an. Folge dem Signal vom Interface Buchse für Buchse.`};
 if(term&&!seen.includes('T')){const t=s.where('T.0');return{ok:false,msg:t?'Der Terminator sitzt nicht am Ende der Kette. Er gehört ins OUT des letzten Spots.':'Es fehlt der Terminator im OUT des letzten Spots – sonst flackert es.'}}
 return{ok:true}}
function stromCheck(s,devs){
 const powered=d=>{const e=s.at(d+'.pin');if(!e)return false;const o=s.other(e);if(!o)return false;if(o.endsWith('.s'))return true;const src=o.split('.')[0];return o.endsWith('.pout')&&src!==d&&powered(src)};
 devs.forEach(d=>{if(powered(d))s.lit[d]=true});
 const dark=devs.filter(d=>!s.lit[d]);
 if(dark.length)return{ok:false,msg:`${dark.map(d=>s.name(d)).join(' und ')} hat keinen Strom. Weg: Steckdose → Power In (blau) → Power Out (grau) → Power In des nächsten.`};
 return{ok:true}}
function spkCheck(s){
 const has=d=>['a','b'].some(k=>{const e=s.at(d+'.'+k);if(!e)return false;const o=s.other(e);if(!o)return false;const src=o.split('.')[0];return src==='amp'||(src!==d&&has(src))});
 ['b1','b2'].forEach(d=>{if(has(d))s.lit[d]=true});
 if(!s.lit.b1)return{ok:false,msg:'Box 1 bleibt stumm: Sie hängt nicht am AMP-Case.'};
 if(!s.lit.b2)return{ok:false,msg:'Box 2 bleibt stumm: Steck sie in die zweite Buchse von Box 1 – die reicht das Signal weiter (Pass Through).'};
 return{ok:true}}

const DOSE={'db.p':'dr.p','dr.p':'db.p'}; /* feste Leitung zwischen den Dosen */
function aesCheck(s){
 const start=s.at('sb.aesA')?'sb.aesA':s.at('sb.aesB')?'sb.aesB':null;
 if(!start)return{ok:false,msg:'An der Stagebox steckt noch nichts. Das Pult-Signal läuft über AES50.'};
 if(start==='sb.aesB')return{ok:false,msg:'Nimm an der Stagebox AES50 A. Über B wird nur eine zweite Stagebox angehängt.'};
 let o=s.other(s.at(start)),dose=false;if(!o)return{ok:false,msg:'Das Netzwerkkabel an der Stagebox hängt mit dem anderen Ende in der Luft.'};
 if(DOSE[o]){dose=true;const e2=s.at(DOSE[o]);if(!e2)return{ok:false,msg:'Die Stagebox steckt in der Dose – aber an der anderen Dose der festen Leitung fehlt noch das Kabel zum Pult.'};o=s.other(e2);if(!o)return{ok:false,msg:'Das Kabel an der zweiten Dose hängt in der Luft.'}}
 if(!dose)return{ok:false,msg:'Die Stagebox steht neben der Bühne, das Pult in der Regie – so lang ist kein Kabel. Nimm die feste Leitung: Dose „1 Bühne 2“ → Dose „2 Bühne 1“.'};
 if(o==='m32.eth')return{ok:false,msg:'Am M32 kommt nichts an: „Ethernet“ ist nur für die Fernsteuerung (Laptop, iPad). Die Stagebox gehört an AES50 A.'};
 if(o==='m32.ultra')return{ok:false,msg:'„Ultranet“ ist für Kopfhörer-Mixer der Musiker, nicht für die Stagebox. Nimm AES50 A.'};
 if(o==='m32.aesB')return{ok:false,msg:'Fast: Die Stagebox gehört am M32 an AES50 A – B ist für eine zweite Stagebox.'};
 if(o!=='m32.aesA')return{ok:false,msg:'Am M32 kommt nichts an. Folge dem Netzwerkkabel von der Stagebox bis zum Pult.'};
 s.lit.m32=true;return{ok:true}}
function ampCheck(s){
 const src=sock=>{const e=s.at(sock);if(!e)return null;return s.other(e)||'luft'};
 const a=src('amp.inA'),b=src('amp.inB');
 if(!a&&!b)return{ok:false,msg:'Am AMP-Case steckt noch nichts. Die Endstufe hat Eingänge mit Löchern – welches Ende passt?'};
 if(a==='luft'||b==='luft')return{ok:false,msg:'Ein Kabel hängt mit dem anderen Ende in der Luft.'};
 if(a==='sb.o2'&&b==='sb.o1')return{ok:false,msg:'Links und rechts sind vertauscht: Out 1 (L) gehört an „XLR in A“, Out 2 (R) an „XLR in B“.'};
 if(a==='sb.o3'||b==='sb.o3')return{ok:false,msg:`${a==='sb.o3'?'Links':'Rechts'} läuft der Monitor-Mix (Out 3) statt des Saal-Tons. ${a==='sb.o3'?'Links = Out 1.':'Rechts = Out 2.'}`};
 if(a!=='sb.o1')return{ok:false,msg:'Links bleibt stumm: „XLR in A“ braucht Out 1 (L).'};
 if(b!=='sb.o2')return{ok:false,msg:'Rechts bleibt stumm: „XLR in B“ braucht Out 2 (R).'};
 s.lit.amp=true;return{ok:true}}
function tbCheck(s){
 /* woher bekommt eine Box ihr Signal? (auch über die zweite Buchse einer anderen Box) */
 const src=(d,seen=[])=>{for(const k of ['a','b']){const e=s.at(d+'.'+k);if(!e)continue;const o=s.other(e);if(!o)continue;const [od,op]=o.split('.');if(od==='amp')return op;if(od!==d&&!seen.includes(od)){const r=src(od,seen.concat(d));if(r)return r}}return null};
 const n=x=>x&&x.replace(/2$/,''),t=n(src('top')),b=n(src('sub'));if(t==='top')s.lit.top=true;if(b==='bass')s.lit.sub=true;
 if(!t&&!b)return{ok:false,msg:'Beide Boxen sind stumm: Noch hängt keine am AMP-Case.'};
 if(t==='bass')return{ok:false,msg:'Der Top klingt dumpf: Er hängt am Bass-Ausgang (oder über die Buchse des Basses daran) und bekommt nur tiefe Töne. Der Top gehört an „SpeakOn EV Top“.'};
 if(b==='top')return{ok:false,msg:'Der Bass hängt am Top-Ausgang: Er bekommt die hohen Töne, das klingt schlecht und kann ihm schaden. Der Bass gehört an „SpeakOn EV Bass“.'};
 if(!t)return{ok:false,msg:'Der Top bleibt stumm: Er hängt nicht am AMP-Case.'};
 if(!b)return{ok:false,msg:'Der Bass bleibt stumm: Er hängt nicht am AMP-Case.'};
 return{ok:true}}
function diCheck(s){
 const j=s.at('lap.kh');if(!j)return{ok:false,msg:'Am Laptop steckt noch nichts. Der Laptop hat eine kleine Kopfhörer-Buchse (Miniklinke).'};
 const jo=s.other(j);if(!jo)return{ok:false,msg:'Das Klinkenkabel hängt mit dem großen Ende in der Luft.'};
 if(jo==='di.thru')return{ok:false,msg:'„Thru“ gibt das Signal nur weiter (z. B. zum Gitarrenverstärker). Der Laptop gehört in „Input“.'};
 const x=s.at('di.out');if(!x)return{ok:false,msg:'Aus der DI-Box geht noch nichts weg: Am XLR-Ausgang (Stifte) fehlt das Kabel zur Stagebox.'};
 const xo=s.other(x);if(!xo)return{ok:false,msg:'Das XLR-Kabel hängt mit dem anderen Ende in der Luft.'};
 if(!/^sb\.i/.test(xo))return{ok:false,msg:'Am Pult kommt nichts an: Die DI-Box gehört in einen Eingang der Stagebox (In 1 oder 2).'};
 s.lit.sb=true;return{ok:true}}

/* ---------- Zustand ---------- */
function neu(raw){
 if(window.__vkPick){raw={vk:window.__vkPick};window.__vkPick=null} /* nur für Tests */
 const t=TASKS.find(x=>x.id===raw.vk);
 const s={kind:'verk',vk:t.id,q:t.q,info:t.info,devs:t.devs,cables:t.cables.map(c=>({...c,ends:c.ends.map(e=>({...e}))})),lamps:t.lamps,
  conn:Object.assign({},t.pre||{}),sel:null,lit:{},checked:false,rot:false,
  at(sock){return Object.keys(this.conn).find(e=>this.conn[e]===sock)||null},
  where(end){return this.conn[end]||null},
  cable(end){return this.cables.find(c=>c.id===end.split('.')[0])},
  endDef(end){const [c,i]=end.split('.');return this.cable(end).ends[+i]},
  other(end){const [c,i]=end.split('.');const cab=this.cable(end);if(cab.ends.length<2)return null;return this.conn[c+'.'+(1-+i)]||null},
  sock(id){const [d,p]=id.split('.');const dv=this.devs.find(x=>x[0]===d);const sd=DEV[dv[1]].socks.find(x=>x[0]===p);return{id,k:sd[1],g:sd[2],lab:sd[3],dev:d}},
  name(d){const dv=this.devs.find(x=>x[0]===d);return dv?dv[2]:d},
  _check:t.check};
 return s}
/* Passt das Kabelende mechanisch in die Buchse? */
function fits(s,end,sockId){
 const e=s.endDef(end),k=s.sock(sockId);
 if(s.at(sockId))return{ok:false,msg:'Da steckt schon ein Stecker. Erst rausziehen (auf die Buchse tippen).'};
 if(e.k!==k.k){if((e.k==='xlr3'&&k.k==='xlr5')||(e.k==='xlr5'&&k.k==='xlr3'))return{ok:false,msg:'3-polig passt nicht in 5-polig (und umgekehrt). Zähl die Pins.'};return{ok:false,msg:'Das ist ein ganz anderer Stecker – passt nicht.'}}
 if(e.k==='xlr3'||e.k==='xlr5'){if(e.g===k.g)return{ok:false,msg:e.g==='m'?'Stifte auf Stifte passt nicht – Kabel umdrehen, das andere Ende hat Löcher.':'Löcher auf Löcher passt nicht – Kabel umdrehen, das andere Ende hat Stifte.'}}
 if(e.k==='pc'&&e.g!==k.g)return{ok:false,msg:`Farbe an Farbe: Das ${e.g}e Ende passt nur in die ${e.g}e Buchse (${e.g==='blau'?'Power In':'Power Out'}).`};
 if(e.k==='schuko'&&k.g!=='f')return{ok:false,msg:'Passt nicht.'};
 return{ok:true}}
function plug(s,end,sockId){const r=fits(s,end,sockId);if(!r.ok)return r;s.conn[end]=sockId;s.sel=null;s.checked=false;s.lit={};return{ok:true}}
function unplug(s,sockId){const e=s.at(sockId);if(!e)return false;delete s.conn[e];s.sel=null;s.checked=false;s.lit={};return true}

/* ---------- Zeichnen ---------- */
let LAYOUT='h',SWALLOW=false;
function layout(s){
 const gap=22,pad=14,top=22,bot=46;let x=pad,y=top,rowH=0,W=0,items=[];
 const narrow=LAYOUT==='v';const maxW=narrow?420:9999;
 s.devs.forEach(([id,typ,name])=>{const d=DEV[typ];
  if(x>pad&&x+d.w>maxW){x=pad;y+=rowH+bot+top;rowH=0}
  items.push({id,typ,name,x,y,d});x+=d.w+gap;rowH=Math.max(rowH,d.h);W=Math.max(W,x-gap+pad)});
 return{items,W,H:y+rowH+bot}}
function sockPos(L,sockId){const [d,p]=sockId.split('.');const it=L.items.find(i=>i.id===d);const sd=it.d.socks.find(x=>x[0]===p);let sx=sd[4],sy=sd[5];if(it.d.rot&&it.rot){sx=it.d.w-sx;sy=it.d.h-sy}return{x:it.x+sx,y:it.y+sy}}
function svg(s){
 const L=layout(s);L.items.forEach(it=>{it.rot=s.rot});
 const parts=L.items.map(it=>{const d=it.d,ink=d.ink||'#f1eff4';const rot=d.rot&&s.rot;
  const socks=d.socks.map(([p,k,g,lab,sx,sy])=>{const id=it.id+'.'+p,full=s.at(id);
   return`<g transform="translate(${sx} ${sy})"><g${rot?' transform="rotate(180)"':''}>${sockSvg(k,g)}${lab2(lab,(k==='xlr3'||k==='xlr5')&&g==='f'?33:30,ink)}</g><circle r="24" fill="transparent" class="vk-hit${s.sel&&!full?' tgt':''}${full?' full':''}" data-vk="sock" data-s="${id}" role="button" tabindex="0" aria-label="${esc(it.name)}: ${esc(lab)}${full?' – Stecker steckt, antippen zum Rausziehen':''}"/></g>`}).join('');
  const lit=s.checked&&s.lit[it.id],lamp=s.lamps.includes(it.id)?`<circle cx="${it.x+d.w-10}" cy="${it.y-9}" r="5" fill="${lit?'#ffbf4d':'#3b3a42'}" stroke="${lit?'#ffbf4d':'#6f6e78'}"/>${lit?`<circle cx="${it.x+d.w-10}" cy="${it.y-9}" r="9" fill="#ffbf4d" opacity=".35"/>`:''}`:'';
  return`<text x="${it.x}" y="${it.y-6}" font-size="11" fill="#f1eff4" font-weight="700" ${F}>${esc(it.name)}${s.checked&&s.lamps.includes(it.id)?(lit?' · an':' · aus'):''}</text>${lamp}<g transform="translate(${it.x} ${it.y})${rot?` rotate(180 ${d.w/2} ${d.h/2})`:''}">${d.draw()}</g><g transform="translate(${it.x} ${it.y})">${socks}</g>`}).join('');
 /* gesteckte Enden + Kabel: Leitungen hinter den Geräten (Rückmeldung Luca 18.12.: Kabel liefen quer über die Beschriftung), Stecker davor */
 let LINES='';const cab=s.cables.map(c=>{const ps=c.ends.map((e,i)=>s.conn[c.id+'.'+i]?sockPos(L,s.conn[c.id+'.'+i]):null);
  const col=c.col||(c.ends[0].k==='spk'?'#2f6bff':c.ends[0].k==='pc'?'#45444c':c.ends[0].k==='rj45'?'#8fb3d9':'#2a2930');
  let line='';
  if(ps[0]&&ps[1]){const [a,b]=ps,dy=L.H-6;line=`<path d="M${a.x} ${a.y} C${a.x} ${dy},${b.x} ${dy},${b.x} ${b.y}" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round" opacity=".6"/><path d="M${a.x} ${a.y} C${a.x} ${dy},${b.x} ${dy},${b.x} ${b.y}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`}
  else ps.forEach(p=>{if(p)line+=`<path d="M${p.x} ${p.y} C${p.x} ${p.y+30},${p.x+14} ${p.y+34},${p.x+16} ${p.y+40}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`});
  if(line)LINES+=`<g pointer-events="none">${line}</g>`;
  const heads=ps.map((p,i)=>{if(!p)return'';const e=c.ends[i],ec=e.k==='pc'?(e.g==='blau'?BLUE:'#b9b9c0'):e.k==='spk'?'#2f6bff':e.k==='rj45'?'#5d86b3':'#55545c';
   return`<g transform="translate(${p.x} ${p.y})" class="vk-plug" data-vk="sock" data-s="${s.conn[c.id+'.'+i]}"><circle r="14" fill="${ec}" stroke="#111" stroke-width="1.5"/>${c.col?`<circle r="11" fill="none" stroke="${c.col}" stroke-width="3"/>`:''}<circle r="7" fill="#1d1c22"/><text y="3.5" font-size="9" fill="#fff" text-anchor="middle" font-weight="700" ${F}>${esc(c.id)}</text></g>`}).join('');
  return heads}).join('');
 return`<svg viewBox="0 0 ${L.W} ${L.H}" class="vk-svg" role="img" aria-label="Geräte mit Buchsen">${LINES}${parts}${cab}</svg>`}

function tray(s){
 return s.cables.map(c=>`<div class="vk-cab"><b>${esc(c.id)}</b> ${esc(c.n)}<div class="vk-ends">${c.ends.map((e,i)=>{const id=c.id+'.'+i,w=s.where(id);
  return w?`<span class="vk-end steckt"><span class="vk-mini">${endSvg(e,c.col)}</span><span>${esc(endName(e))}<br><small>steckt: ${esc(s.name(w.split('.')[0]))}</small></span></span>`
  :`<button type="button" class="vk-end${s.sel===id?' sel':''}" data-vk="end" data-e="${id}" aria-pressed="${s.sel===id}"><span class="vk-mini">${endSvg(e,c.col)}</span><span>${esc(endName(e))}${c.col===ORANGE?'<br><small>oranger Ring</small>':c.col===PINK?'<br><small>pinker Ring</small>':''}</span></button>`}).join('')}</div></div>`).join('')}
function body(s,solved){
 const hasRot=s.devs.some(d=>DEV[d[1]].rot);
 return`<div class="vk-top"><p class="vk-anw">${s.sel?`<b>${esc(endName(s.endDef(s.sel)))}</b> gewählt – jetzt auf die passende Buchse tippen (oder ziehen).`:'Kabelende unten antippen oder auf eine Buchse ziehen. Gesteckten Stecker antippen = rausziehen.'}</p>${hasRot?`<button type="button" class="tog${s.rot?' on':''}" data-vk="rot" aria-pressed="${s.rot}">${s.rot?'Kopfüber (wie an der Traverse)':'Gedreht zum Lesen'}</button>`:''}</div>
 <div class="pic vk-pic" id="vkpic">${svg(s)}</div>
 <div class="vk-tray" id="vktray">${tray(s)}</div>
 <div class="row"><button class="btn" data-a="chkvk" ${solved?'disabled':''}>Prüfen</button></div>`}

/* ---------- Bedienung ---------- */
function click(s,el){
 const a=el.dataset.vk;
 if(a==='rot'){s.rot=!s.rot;return{redraw:true}}
 if(a==='end'){s.sel=s.sel===el.dataset.e?null:el.dataset.e;return{redraw:true}}
 if(a==='sock'){const id=el.dataset.s;
  if(s.sel){const r=plug(s,s.sel,id);if(!r.ok){return{redraw:true,msg:r.msg,c:'bad',shake:id}}return{redraw:true}}
  if(unplug(s,id))return{redraw:true,msg:'Stecker rausgezogen.',c:'info'};
  return{redraw:true,msg:'Erst unten ein Kabelende wählen.',c:'info'}}
 return{}}
function drop(s,end,sockId){const r=plug(s,end,sockId);return r.ok?{redraw:true}:{redraw:true,msg:r.msg,c:'bad',shake:sockId}}
function check(s){s.lit={};s.checked=true;const r=s._check(s);return r}

/* Ziehen mit Maus/Finger: Kabelende → Buchse (Pointer Events; touch-action:none auf dem Ende) */
function install(stage,cb){
 let drag=null,ghost=null;
 const end=e=>{if(!drag)return;const d=drag;drag=null;if(ghost){ghost.remove();ghost=null}
  if(!d.moved)return; /* Tipp: das normale click-Ereignis wählt das Ende */
  SWALLOW=true;setTimeout(()=>{SWALLOW=false},60);
  const el=document.elementFromPoint(e.clientX,e.clientY),sk=el&&el.closest('[data-vk="sock"]');
  cb(sk?{drop:true,end:d.id,sock:sk.dataset.s}:{redraw:true})};
 stage.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-vk="end"]');if(!b||e.button)return;drag={id:b.dataset.e,x:e.clientX,y:e.clientY,moved:false,src:b};b.setPointerCapture&&b.setPointerCapture(e.pointerId)});
 stage.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  if(!drag.moved){drag.moved=true;ghost=document.createElement('div');ghost.className='vk-ghost';ghost.innerHTML=drag.src.querySelector('.vk-mini').innerHTML;ghost.style.pointerEvents='none';document.body.appendChild(ghost)}
  ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
  stage.querySelectorAll('.vk-hit.over').forEach(x=>x.classList.remove('over'));const el=document.elementFromPoint(e.clientX,e.clientY),sk=el&&el.closest('.vk-hit');if(sk)sk.classList.add('over')});
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 /* Safari: Scrollen verhindern, solange ein Ende gezogen wird */
 stage.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
 stage.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const h=e.target.closest&&e.target.closest('[data-vk="sock"]');if(h){e.preventDefault();cb({click:h})}});
 addEventListener('resize',()=>{const w=stage.clientWidth<620?'v':'h';if(w!==LAYOUT){LAYOUT=w;cb({redraw:true})}});
 LAYOUT=stage.clientWidth<620?'v':'h'}
const POOL=TASKS.filter(t=>!t.grp).map(t=>({kind:'verk',vk:t.id})),POOL_TON=TASKS.filter(t=>t.grp==='ton').map(t=>({kind:'verk',vk:t.id}));
return{POOL,POOL_TON,TASKS,neu,body,click,drop,check,install,endSvg,sockSvg,fits,swallow(){const v=SWALLOW;SWALLOW=false;return v},get layout(){return LAYOUT},set layout(v){LAYOUT=v}}
})();
