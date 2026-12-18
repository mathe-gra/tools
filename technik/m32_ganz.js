/* „Ganzes Pult“: das Midas M32 so aufgebaut wie das Original (Tonpult erkunden, Wunsch Luca 14.12.2026).
   Gezeichnet nach einem Foto von oben (nur als Zeichenvorlage, nicht veröffentlicht).
   Oben: Config/Preamp · Gate · Dynamics · Equaliser · Bus Sends · Recorder · Main Bus · Bildschirm mit Tasten · Monitor · Talkback.
   Unten: DAW Remote · Ebenen-Tasten · 16 Kanalzüge · Sends on Fader / Gruppen-Ebenen · 8 Gruppenzüge · Main · Show Control · Assign · Mute Groups.
   Abgeglichen mit Lucas Fotos des Schul-M32 (18.12.2026, normales M32 mit Karte DN32-USB): Kanalzug SEL · LEDs · SOLO · Namensfeld · MUTE · Fader,
   vier Bus-Send-Regler, Assign mit Tasten 5–12, Show Control oben rechts.
   Was im Kurs funktioniert, benutzt dieselben Tasten-Kennungen (data-a / data-r) wie die Kurs-Ansicht und ist echt bedienbar;
   alles andere ist nur zum Erklären da (data-m → Text in m32_erk.js).
   Gezeichnet wird in fester Breite (1600 px) und auf die Bildschirmbreite verkleinert; am Handy mit zwei Fingern aufziehen. */
(function(){
const W=1600;let EQB='h',S=null,led,fz,esc,CH,db,GNAME,scrIn;
const css=`
.g32w{width:100%;overflow:hidden;overflow:clip;position:relative;border-radius:14px}
.g32{width:${W}px;transform-origin:0 0;background:linear-gradient(#26252b,#1a191e);border:2px solid #0b0b0e;border-radius:18px;padding:16px 18px 22px;color:#dcdbe3;font:600 12px Barlow,system-ui,sans-serif;box-shadow:inset 0 1px 0 #3b3a42}
.g32 *{box-sizing:border-box}
.g32 .top{display:flex;gap:8px;height:262px}
.g32 .blk{border:1.5px solid #8e8c97;border-radius:6px;padding:8px 8px 6px;position:relative;background:#18171c}
.g32 .blk>h5{position:absolute;top:4px;right:8px;margin:0;font:700 11px/1 Barlow,sans-serif;letter-spacing:.06em;color:#f0eff5;text-transform:uppercase}
.g32 .col{display:flex;flex-direction:column;gap:8px}
.g32 .kn{position:relative;width:62px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:0;background:none;border:0}
.g32 .kd{width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#4a4952,#16151a 70%);border:2px solid #0b0b0e;box-shadow:0 0 0 3px #2c2b33,0 0 8px rgba(110,140,255,.45);position:relative;transform:rotate(var(--a,0deg))}
.g32 .kd:after{content:"";position:absolute;left:50%;top:3px;width:3px;height:12px;margin-left:-1.5px;border-radius:2px;background:#e9e8f0}
.g32 .kn label,.g32 .kn .kl{font:700 9.5px/1.1 Barlow,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#f0eff5;text-align:center;pointer-events:none}
.g32 .kn output{font:600 10px Barlow,sans-serif;color:#9fe0ff;min-height:12px}
.g32 .top .kn{gap:1px}.g32 .top .kn .kd{width:36px;height:36px}.g32 .top .kn .kd:after{height:10px}.g32 .top .kn output{font-size:9.5px;min-height:11px;line-height:11px}.g32 .top .rot .kn .kd{width:26px;height:26px}.g32 .top .rot .kn output{display:none}.g32 .top .b{height:21px}.g32 .top .hint{margin-top:2px!important;line-height:1.1}
.g32 .kn input{position:absolute;inset:0 0 14px 0;width:100%;height:auto;opacity:0;margin:0;cursor:ew-resize;touch-action:none}
.g32 .b{min-height:0;min-width:0;height:24px;padding:0 8px;border-radius:5px;border:1.5px solid #0b0b0e;background:linear-gradient(#cfd0d8,#9fa0aa);color:#141318;font:700 9.5px/1 Barlow,sans-serif;letter-spacing:.03em;text-transform:uppercase;box-shadow:0 2px 0 #0b0b0e}
.g32 .b.on{background:linear-gradient(#ffd38a,#f0a23c);box-shadow:0 0 10px rgba(255,170,60,.7),0 2px 0 #0b0b0e}
.g32 .b.red{background:linear-gradient(#f2a3ad,#c96a78)}.g32 .b.red.on{background:linear-gradient(#ff5d6c,#d11f33);color:#fff;box-shadow:0 0 12px rgba(255,60,80,.8),0 2px 0 #0b0b0e}
.g32 .b.yel{background:linear-gradient(#e9e39a,#c8be4c)}.g32 .b.yel.on{background:linear-gradient(#fff36b,#e1cf10);box-shadow:0 0 12px rgba(255,240,80,.8),0 2px 0 #0b0b0e}
.g32 .b.blu.on,.g32 .b.selb.lit{background:linear-gradient(#8fd8ff,#36a8f0);box-shadow:0 0 12px rgba(80,180,255,.85),0 2px 0 #0b0b0e}
.g32 .b.d{opacity:.92}
.g32 .b.flash{animation:g32f 1s steps(2) infinite}@keyframes g32f{50%{filter:brightness(.6)}}
.g32 .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.g32 .pm{display:flex;flex-direction:column-reverse;gap:2px;width:12px;height:76px;padding:0;background:none;border:0}
.g32 .pm b{flex:1;border-radius:2px;background:#2b2a31}.g32 .pm b.on.g{background:#3ee07a}.g32 .pm b.on.y{background:#f5d142}.g32 .pm b.on.r{background:#ff3b3b}
.g32 .pm .led{display:flex;flex-direction:column-reverse;gap:2px;height:100%;width:12px;margin:0}
.g32 .pm .led b{height:auto;flex:1}
.g32 .scrb{flex:0 0 400px;background:#0e0e11;border-color:#5a5865;display:flex;gap:8px;padding:8px}
.g32 .scrb .scrw{flex:1;display:flex;flex-direction:column;gap:6px}
.g32 .scrb .scr{flex:1;min-height:0;height:196px;overflow:hidden auto;overscroll-behavior:contain;border-radius:6px;font-size:12px}
.g32 .scrb .scr *{font-size:inherit}
.g32 .scrb .sbody{height:100%}
.g32 .scrb .mgr{gap:2px 2px;margin-top:2px}.g32 .scrb .scr .sm{margin-top:2px;line-height:1.15}.g32 .scrb .smm{gap:2px}
.g32 .scrb .scr .dtop{font-size:13px}
.g32 .rot{display:flex;justify-content:space-between;align-items:center;gap:4px}
.g32 .rot .kn{width:40px}.g32 .rot .kd{width:26px;height:26px}.g32 .rot .kd:after{height:8px}
.g32 .nav{width:46px;height:30px;border-radius:15px;background:#2c2b33;border:2px solid #0b0b0e;color:#ccc;font:700 10px Barlow,sans-serif;padding:0;min-height:0}
.g32 .sbt{display:flex;flex-direction:column;gap:5px;width:78px}
.g32 .sbt .b{height:22px;padding:0 4px;background:linear-gradient(#34333b,#232228);color:#cfc8ff;border-color:#5b5a66;font-size:9px}
.g32 .sbt .b.on{background:linear-gradient(#ffcf7a,#f39a2c);color:#141318}
.g32 .usb{display:inline-block;width:46px;height:16px;border:2px solid #9a98a3;border-radius:3px;position:relative}
.g32 .usb.in:after{content:"";position:absolute;inset:2px 6px;background:#d8d8e0;border-radius:1px}.g32 .usb.in:before{content:"";position:absolute;left:8px;top:-22px;width:28px;height:22px;background:#e5007d;border-radius:4px 4px 1px 1px;box-shadow:0 0 8px rgba(229,0,125,.7)}.g32 .usbt{font:700 9.5px Barlow,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#9d9aa8}.g32 .usbt.in{color:#ff7cc0}
.g32 .acc{display:inline-block;width:10px;height:10px;border-radius:50%;background:#333;margin-left:6px;vertical-align:middle}.g32 .acc.on{background:#ff3b3b;box-shadow:0 0 6px #ff3b3b}
.g32 .xlr{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,#0b0b0e 40%,#55545c 42%,#2c2b33 60%);border:2px solid #0b0b0e;padding:0;min-height:0}
.g32 .bot{display:flex;gap:10px;margin-top:12px;align-items:stretch}
.g32 .lay{display:flex;flex-direction:column;gap:6px;width:74px;padding-top:120px}
.g32 .lay .b{height:28px;font-size:8.5px;padding:0 3px;line-height:1.05;white-space:normal}
.g32 .bank{display:flex;gap:3px;padding:8px 6px;border:1.5px solid #4b4955;border-radius:6px;background:#141317}
.g32 .bank.gap{margin-left:6px}
.g32 .cz{width:40px;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0;background:none;border:0}
.g32 .cz .b{width:38px;padding:0;font-size:9px}
.g32 .cz .smt{display:flex;align-items:center;justify-content:center;height:46px;width:100%;padding:0;background:none;border:0}
.g32 .cz .smt .led{display:flex;flex-direction:column-reverse;gap:2px;width:8px;height:44px;margin:0}
.g32 .cz .smt .led b{flex:1;height:auto;border-radius:1px}
.g32 .cz .smt .mlab{display:none}
.g32 .cz .lcd{width:40px;max-width:none;min-height:40px;height:40px;padding:2px 1px;font:700 10px/1.05 "Barlow Condensed",sans-serif;border-radius:3px;border:1.5px solid #0a0a0d;letter-spacing:0;white-space:normal;overflow:hidden;box-shadow:none}
.g32 .cz .fz{height:200px;margin:2px 0 0;width:40px}
.g32 .cz .fz .fsc{display:none}
.g32 .cz .vf{width:30px!important}
.g32 .cz .v{font:600 9.5px Barlow,sans-serif;color:#b9b8c2;min-height:12px}
.g32 .mid{display:flex;flex-direction:column;gap:6px;width:80px;padding-top:120px}
.g32 .mid .b{height:28px;font-size:8.5px;padding:0 3px;white-space:normal;line-height:1.05}
.g32 .rgt{display:flex;flex-direction:column;gap:8px;flex:1;min-width:210px}
.g32 .rgt .blk{padding-top:20px}
.g32 .rgt h5{left:8px;right:auto}
.g32 .asd{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:4px}.g32 .asd span{height:16px;border-radius:3px;background:#0d1f2b;border:1.5px solid #0a0a0d;color:#9fe0ff;font:700 9px/13px Barlow,sans-serif;text-align:center}
.g32 .asb{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}.g32 .asb .b{height:22px;padding:0}
.g32 .top .bsk .kn .kd{width:30px;height:30px}.g32 .top .bsk .kn .kd:after{height:9px}.g32 .top .bsk .kn output{display:none}
.g32 .mg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.g32 .mg .b{height:26px}
.g32 .hint{font:500 11px Barlow,sans-serif;color:#9d9aa8}
.g32 .logo{position:absolute;left:50%;transform:translateX(-50%);top:4px;font:800 13px/1 "Barlow Condensed",sans-serif;letter-spacing:.18em;color:#fff}
.g32w.erk .g32 input[type=range]{pointer-events:none}
.g32 .erk-hl{outline:3px solid #ff4fa3;outline-offset:2px;border-radius:6px}
.ganzhint{font-size:13px;color:#9d9aa8;margin:6px 2px 0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const knob=(lab,r,min,max,val,unit,id)=>{const a=-135+270*(val-min)/(max-min);return`<div class="kn gr"><span class="kd" style="--a:${a}deg"></span><input type="range" ${id?`id="${id}"`:''} min="${min}" max="${max}" step="1" value="${val}" data-r="${r}" data-min="${min}" data-max="${max}" aria-label="${lab}"><output${id?` id="${id==='gain'?'go':id+'o'}"`:''}>${val>0&&unit==='dB±'?'+':''}${val}${unit?' '+unit.replace('±',''):''}</output><span class="kl">${lab}</span></div>`};
const b=(t,a,cls='',extra='')=>`<button type="button" class="b ${cls}" data-a="${a}" ${extra}>${t}</button>`;
const bm=(t,m,cls='')=>`<button type="button" class="b d ${cls}" data-m="${m}">${t}</button>`;
/* Alle übrigen Regler und Tasten sind ebenfalls bedienbar (Wunsch Luca 15.12.2026): Werte liegen in s.x, je Kanal mit Kanalnummer im Schlüssel */
const xv=(k,d)=>S.x[k]??d;
const fmt=(v,u)=>u==='Hz'?(v>=1000?(v/1000).toFixed(1).replace('.',',')+' kHz':v+' Hz'):u==='pan'?(v==0?'C':v<0?'L '+(-v):'R '+v):u==='dB±'?(v>0?'+':'')+v+' dB':u?v+' '+u:String(v);
const xk=(lab,m,k,min,max,d,unit='',step=1)=>{const v=xv(k,d),a=-135+270*(v-min)/(max-min);return`<div class="kn gr" data-m="${m}"><span class="kd" style="--a:${a}deg"></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-r="x" data-k="${k}" data-u="${unit}" data-min="${min}" data-max="${max}" aria-label="${lab||m}"><output>${fmt(v,unit)}</output><span class="kl">${lab}</span></div>`};
const bx=(t,m,k,cls='',inv=false)=>{const on=inv?!S.x[k]:!!S.x[k];return`<button type="button" class="b ${cls}${on?' on':''}" data-a="x" data-v="${k}" data-m="${m}" aria-pressed="${on}">${t}</button>`};
const br=(t,m,g,w,d,cls='')=>{const on=String(xv(g,d))===String(w);return`<button type="button" class="b ${cls}${on?' on':''}" data-a="xr" data-v="${g}:${w}" data-m="${m}" aria-pressed="${on}">${t}</button>`};
/* Kanalzug ohne Belegung (Ebenen 17–32, Aux/USB, Bus 2–16, DCA 2–8, Matrix): Fader, Solo und Mute gehen, die LEDs bleiben dunkel – es kommt ja kein Signal */
const xz=(nr,name,k,m)=>`<div class="cz st">${b('SEL','xsel','selb',`data-v="${nr}" data-m="${m}" aria-label="SEL ${nr}"`)}<div class="smt"><div class="led v">${'<b></b>'.repeat(6)}</div></div><div class="lcd" style="opacity:.6">${nr}<br>${name}</div>${bx('SOLO',m,'so'+k,'yel')}${bx('MUTE',m,'mu'+k,'red')}${fz(`<input type="range" class="vf" min="0" max="100" step="5" value="${xv('f'+k,0)}" data-r="x" data-k="f${k}" data-u="fader" aria-label="Fader ${nr}">`)}<div class="v">${db(xv('f'+k,0))}</div></div>`;
function ganz(s){S=s;if(!s.x)s.x={};const sel=s.sel,c=s.ch[sel],showSend=s.sof&&s.bus1,eqv=EQB==='lm'?0:c.eq[EQB],GL=s.glayer||'A';
 const ch=i=>{const k=s.ch[i],v=showSend?k.send:k.f;return`<div class="cz st">${b('SEL','sel','selb'+(s.sel===i?' lit':''),`data-v="${i}" aria-pressed="${s.sel===i}" aria-label="SEL Kanal ${i}"`)}<div class="smt">${led('c'+i,6,1)}</div><div class="lcd c${CH[i][1]}">${String(i).padStart(2,'0')}<br>${esc(CH[i][0])}</div>${b('SOLO','solo','yel'+(k.solo?' on':''),`data-v="${i}" aria-pressed="${k.solo}" aria-label="SOLO Kanal ${i}"`)}${b('MUTE','mute','red'+(k.mute?' on':''),`data-v="${i}" aria-pressed="${k.mute}" aria-label="MUTE Kanal ${i}"`)}${fz(`<input type="range" class="vf" min="0" max="100" step="5" value="${v}" data-r="f" data-v="${i}" aria-label="${showSend?'Send Bus 1':'Fader'} Kanal ${i}">`)}<div class="v" id="v${i}">${showSend?'S '+db(v):db(v)}</div></div>`};
 const grp=[];for(let i=1;i<=8;i++){
  if(s.right==='dca')grp.push(i===1?`<div class="cz st">${bx('SEL','dcaf','seldca1','selb')}<div class="smt"></div><div class="lcd" style="background:#0d1f2b;color:#9fe0ff">DCA 1<br>${GNAME()}</div>${bx('SOLO','dcaf','sodca1','yel')}${bx('MUTE','dcaf','mudca1','red')}${fz(`<input class="vf" id="dca" type="range" min="0" max="100" step="5" value="${s.dca1}" data-r="dca" aria-label="DCA 1">`)}<div class="v" id="dcao">${db(s.dca1)}</div></div>`:xz('DCA '+i,'—','dca'+i,'dcax'));
  else if(s.right==='bus')grp.push(i===1?`<div class="cz st">${b('SEL','bus1','selb'+(s.bus1?' lit':''),`aria-pressed="${s.bus1}" aria-label="SEL Bus 1"`)}<div class="smt"></div><div class="lcd" style="background:#2a1d3d;color:#e0c8ff">BUS 1<br>Monitor 1</div>${bx('SOLO','busm','sobus1','yel')}${bx('MUTE','busm','mubus1','red')}${fz(`<input class="vf" id="busm" type="range" min="0" max="100" step="5" value="${s.busm}" data-r="busm" aria-label="Bus 1 Master">`)}<div class="v" id="busmo">${db(s.busm)}</div></div>`:xz('BUS '+i,'—','bus'+i,'busx'));
  else if(s.right==='bus9')grp.push(xz('BUS '+(i+8),'—','bus'+(i+8),'busx'));
  else grp.push(i<=6?xz('MTX '+i,'—','mtx'+i,'matrix'):i===7?xz('MAIN C','Mono','mainc','matrix'):'<div class="cz"></div>')}
 const anySolo=s.ch.some(x=>x&&x.solo);
 return`<div class="g32w${'${ERK}'}" id="g32w"><div class="g32" id="g32">
 <div class="top">
  <div class="col" style="width:250px"><div class="blk" style="height:126px"><h5>Config / Preamp</h5><div class="row" style="align-items:flex-start;gap:4px">${knob('Gain','gain',0,60,c.gain,'dB','gain')}<div class="pm" title="Eingang">${led('g','p')}</div>${xk('Frequency','lcfreq','lcf'+sel,20,400,80,'Hz',5)}<div class="col" style="gap:5px;margin-top:2px">${b('48V','p48',c.p48?'red on':'red')}${bx('Ø','phase','ph'+sel)}${b('Low Cut','lc',c.lc?'on':'')}${b('View','scr','','data-v="home" data-m="view"')}</div></div></div>
   <div class="row" style="gap:8px;flex-wrap:nowrap"><div class="blk" style="height:112px;flex:1"><h5>Gate</h5><div class="row" style="margin-top:10px;flex-wrap:nowrap;gap:2px">${xk('Threshold','gate','gthr'+sel,-80,0,-80,'dB')}<div class="col" style="gap:5px">${bx('Gate','gate','gate'+sel)}${b('View','scr','','data-v="home" data-m="view"')}</div></div></div><div class="blk" style="height:112px;flex:1"><h5>Dynamics</h5><div class="row" style="margin-top:10px;flex-wrap:nowrap;gap:2px">${xk('Threshold','dynthr','dthr'+sel,-60,0,-36,'dB')}<div class="col" style="gap:5px">${b('Comp','comp',c.comp?'on':'')}${b('View','scr','','data-v="home" data-m="view"')}</div></div></div></div></div>
  <div class="blk" style="width:190px"><h5>Equaliser</h5><div class="row" style="align-items:flex-start;margin-top:12px;gap:4px;flex-wrap:nowrap"><div class="col" style="gap:6px">${xk('Width','eqfreq','eqw'+EQB+sel,1,10,4)}${xk('Frequency','eqfreq','eqf'+EQB+sel,...{h:[2000,16000,8000],m:[500,6000,2500],lm:[100,2000,400],l:[30,400,100]}[EQB],'Hz',10)}${EQB==='lm'?xk('Gain','eq','eqlm'+sel,-12,12,0,'dB±'):knob('Gain','eq'+EQB,-12,12,eqv,'dB±','eq'+EQB)}</div><div class="col" style="gap:5px;margin-top:4px">${[['h','High'],['m','Hi Mid'],['l','Low']].map(([k,t])=>`<button type="button" class="b${EQB===k?' on':''}" data-x="eqb" data-v="${k}" aria-pressed="${EQB===k}" data-m="eqband">${t}</button>`).join('').replace('>Low<','>Low<').replace(/(data-v="m"[^>]*>Hi Mid<\/button>)/,'$1'+`<button type="button" class="b${EQB==='lm'?' on':''}" data-x="eqb" data-v="lm" aria-pressed="${EQB==='lm'}" data-m="eqband">Lo Mid</button>`)}${bx('Mode','eqmode','eqmd'+sel)}${bx('EQ','eqband','eqoff'+sel,'',true)}</div></div><div class="hint" style="margin-top:6px">Band wählen, dann Gain drehen</div></div>
  <div class="blk" style="width:150px"><h5>Bus Sends</h5><div class="row" style="margin-top:14px;align-items:flex-start;flex-wrap:nowrap;gap:6px"><div class="col bsk" style="gap:3px">${(()=>{const n0=4*(+xv('bsb',1)-1);return(n0?xk(String(n0+1),'bs','bs'+(n0+1)+'_'+sel,0,100,0):knob('1','bs',0,100,c.send,'','bs'))+xk(String(n0+2),'busbank','bs'+(n0+2)+'_'+sel,0,100,0)+xk(String(n0+3),'busbank','bs'+(n0+3)+'_'+sel,0,100,0)+xk(String(n0+4),'busbank','bs'+(n0+4)+'_'+sel,0,100,0)})()}</div><div class="col" style="gap:6px;margin-top:4px">${['Bus 1–4','Bus 5–8','Bus 9–12','Bus 13–16'].map((t,j)=>br(t,'busbank','bsb',j+1,1)).join('')}${b('View','scr','','data-v="home" data-m="view"')}</div></div></div>
  <div class="col" style="width:150px"><div class="blk" style="height:84px"><h5>Recorder</h5><div class="row" style="margin-top:24px"><button type="button" class="usb${s.rec.stick?' in':''}" data-a="eject" aria-label="USB-Stick ${s.rec.stick?'ziehen':'einstecken'}" style="padding:0;min-height:0;background:none"></button><span class="usbt${s.rec.stick?' in':''}">${s.rec.stick?'Stick':'leer'}</span><span class="acc${s.rec.st==='rec'?' on':''}"></span>${b('View','recview',s.screen==='rec'?'on':'')}</div></div>
   <div class="blk" style="height:170px"><h5>Main Bus</h5><div class="row" style="margin-top:14px;flex-wrap:nowrap;gap:4px"><div class="col" style="gap:4px">${xk('M/C Level','mainbus','mc'+sel,0,100,0)}${xk('Pan/Bal','mainbus','pan'+sel,-100,100,0,'pan',5)}</div><div class="col" style="gap:6px">${bx('Mono Centre','mainbus','mono'+sel)}${bx('Main Stereo','mainbus','lroff'+sel,'red',true)}${b('View','scr','','data-v="home" data-m="view"')}</div></div></div></div>
  <div class="blk scrb"><div class="logo">MIDAS</div><div class="scrw" style="margin-top:14px">${scrIn(s,null)}<div class="rot">${[1,2,3,4,5,6].map(n=>xk('','rotary','rot'+n,0,100,50)).join('')}<button type="button" class="nav" data-m="nav" aria-label="Navigationstasten">◂ ▴ ▾ ▸</button></div></div>
   <div class="sbt" role="group" aria-label="Bildschirm-Tasten" style="margin-top:14px">${b('Home','scr',s.screen==='home'?'on':'','data-v="home"')}${b('Meters','scr',s.screen==='meters'?'on':'','data-v="meters"')}${[['Routing','routing'],['Setup','setup'],['Library','library'],['Effects','effects']].map(([t,v])=>b(t,'scr',s.screen===v?'on':'',`data-v="${v}" data-m="${v}"`)).join('')}${b('Mute Grp','scr',s.screen==='mgrp'?'on':'','data-v="mgrp"')}${b('Utility','util',s.util?'on':'')}</div></div>
  <div class="blk" style="width:112px"><h5>Monitor</h5><div class="col" style="margin-top:12px;align-items:center;gap:3px">${xk('Monitor Level','monlvl','mon',0,100,40)}${xk('Phones Level','phones','phn',0,100,30)}<div class="row">${bx('Mono','mondim','mmono')}${bx('Dim','mondim','mdim')}</div>${b('View','scr','','data-v="home" data-m="view"')}</div></div>
  <div class="blk" style="width:104px"><h5>Talkback</h5><div class="col" style="margin-top:16px;align-items:center;gap:6px"><button type="button" class="xlr" data-m="talk" aria-label="Ext Mic"></button><span class="kl" style="font:700 9px Barlow;letter-spacing:.04em">EXT MIC</span>${xk('Talk Level','talk','tlk',0,100,50)}<div class="row">${bx('Talk A','talk','ta')}${bx('Talk B','talk','tb')}</div>${b('View','scr','','data-v="home" data-m="view"')}</div></div>
 </div>
 <div class="bot">
  <div class="lay" role="group" aria-label="Ebenen links">${bx('DAW Remote','daw','daw')}<span style="height:22px"></span>${[['Inputs 1–16','A','layer'],['Inputs 17–32','B','layerx'],['Aux In / USB','aux','layerx'],['Bus Master','bm','layerx']].map(([t,v,m])=>b(t,'glayer','blu'+(GL===v?' on':''),`data-v="${v}" data-m="${m}" aria-pressed="${GL===v}"`)).join('')}</div>
  ${(()=>{const L=GL==='A'?[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(ch)
   :GL==='B'?Array.from({length:16},(_,j)=>xz('CH '+(17+j),'—','ch'+(17+j),'layerx'))
   :GL==='aux'?['AUX 1','AUX 2','AUX 3','AUX 4','AUX 5','AUX 6','USB L','USB R','FX 1L','FX 1R','FX 2L','FX 2R','FX 3L','FX 3R','FX 4L','FX 4R'].map((n,j)=>xz(n,'—','aux'+j,'layerx'))
   :Array.from({length:16},(_,j)=>j===0?`<div class="cz st">${b('SEL','bus1','selb'+(s.bus1?' lit':''),`aria-pressed="${s.bus1}" data-m="bussel"`)}<div class="smt"></div><div class="lcd" style="background:#2a1d3d;color:#e0c8ff">BUS 1<br>Monitor 1</div>${bx('SOLO','busm','sobus1','yel')}${bx('MUTE','busm','mubus1','red')}${fz(`<input class="vf" type="range" min="0" max="100" step="5" value="${s.busm}" data-r="busm" aria-label="Bus 1 Master">`)}<div class="v">${db(s.busm)}</div></div>`:xz('BUS '+(j+1),'—','bus'+(j+1),'layerx'));
  return`<div class="bank">${L.slice(0,8).join('')}</div><div class="bank">${L.slice(8).join('')}</div>`})()}
  <div class="mid">${b('Sends on Fader','sof',s.sof?'on flash':'')}${b('Group DCA 1–8','right',s.right==='dca'?'blu on':'blu','data-v="dca"')}${b('Bus 1–8','right',s.right==='bus'?'blu on':'blu','data-v="bus"')}${b('Bus 9–16','right',s.right==='bus9'?'blu on':'blu','data-v="bus9" data-m="busx"')}${b('Matrix 1–6 · Main C','right',s.right==='mtx'?'blu on':'blu','data-v="mtx" data-m="matrix"')}</div>
  <div class="bank">${grp.join('')}</div>
  <div class="bank"><div class="cz st">${bx('SEL','main','selmain','selb')}<div class="smt">${''}</div><div class="lcd" style="background:#1c2b17;color:#c6f5a0">MAIN<br>LR</div>${bx('SOLO','main','somain','yel')}${b('MUTE','mmute','red'+(s.mmute?' on':''),`data-m="main" aria-pressed="${!!s.mmute}"`)}${fz(`<input class="vf" id="main" type="range" min="0" max="100" step="5" value="${s.main}" data-r="main" aria-label="Main LR">`)}<div class="v" id="maino">${db(s.main)}</div></div></div>
  <div class="rgt">
   <div class="blk"><h5>Show Control</h5><div class="row">${b('View','scview',s.screen==='scenes'?'on':'')}${bm('Undo','undo')}${b('Go','scnow')}${b('◂ Prev','sclast')}${b('Next ▸','scnext')}</div></div>
   <div class="blk"><h5>Assign</h5><div class="rot" style="justify-content:space-around">${[1,2,3,4].map(n=>xk('','assign','asg'+n,0,100,50)).join('')}</div><div class="asd">${[1,2,3,4].map(n=>`<span>${n}</span>`).join('')}</div><div class="asb">${[5,6,7,8,9,10,11,12].map(n=>bx(String(n),'assign','asb'+n)).join('')}</div><div class="row" style="margin-top:6px">${['A','B','C'].map(x=>br('Set '+x,'assign','aset',x,'A')).join('')}</div></div>
   <div class="blk"><h5>Mute Groups</h5><div class="mg">${[1,2,3,4,5,6].map(g=>g===1?b('1','mg1','red'+(s.mg1?' on':''),`aria-pressed="${s.mg1}" aria-label="Mute Group 1 (${GNAME()})"`):bx(String(g),'mgx','mg'+g,'red')).join('')}</div><div class="hint" style="margin-top:4px">1 = ${GNAME()}</div></div>
   <div class="row">${b('Clear Solo','clrsolo',anySolo?'yel on flash':'yel')}</div>
  </div>
 </div></div></div>
 <p class="ganzhint">Das ganze Pult wie das echte M32 (Ansicht verkleinert – am Handy mit zwei Fingern aufziehen). Alle Regler und Tasten lassen sich bedienen. Belegt sind die Kanäle 1–16. Die Pegel-LEDs bewegen sich nur, wo gerade etwas spielt – mit „🎻 Hörbeispiele“ die Kanäle des gewählten Stücks und beim Gong 15/16. Was eine Taste macht, steht bei „Tasten erklären“.</p>`}
function fit(){const w=document.getElementById('g32w'),g=document.getElementById('g32');if(!w||!g)return;const sc=Math.min(1,w.clientWidth/W);g.style.transform=`scale(${sc})`;w.style.height=Math.ceil(g.offsetHeight*sc)+'px'}
addEventListener('resize',fit);
document.addEventListener('input',e=>{const r=e.target;if(!r.closest||!r.closest('.g32 .kn'))return;const k=r.closest('.kn'),mn=+r.dataset.min,mx=+r.dataset.max,v=+r.value;k.querySelector('.kd').style.setProperty('--a',(-135+270*(v-mn)/(mx-mn))+'deg');const o=k.querySelector('output');if(o)o.textContent=r.dataset.r==='x'?fmt(v,r.dataset.u):(r.dataset.r.startsWith('eq')&&v>0?'+':'')+v+(r.dataset.r==='bs'?'':' dB')});
/* Reihenfolge im Kanalzug wie am echten M32 (Foto Luca 18.12.2026): SOLO sitzt über dem Namensfeld */
const soloUp=h=>h.replace(/(<div class="lcd[^>]*>(?:(?!<\/div>).)*<\/div>)(<button[^>]*>SOLO<\/button>)/g,'$2$1');
window.G32={html:(s,erk,H)=>{({led,fz,esc,CH,db,GNAME,scrIn}=H);return soloUp(ganz(s).replace('${ERK}',erk?' erk':''))},fit,band:v=>{EQB=v},get eqb(){return EQB}};
})();
