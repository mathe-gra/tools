/* Gemeinsame Klangerzeugung für Hörbeispiele (M32-Kurs „Tonpult erkunden“, Willkommen „Das Tonpult kurz erklärt“).
   Alles wird im Browser berechnet: Obertöne je Instrument, Gruppe aus mehreren leicht verstimmten Spielern, Vibrato, Saalhall. Keine Aufnahmen Dritter. */
(function(){
 const Gs=(x,c,w)=>Math.exp(-((x-c)/w)*((x-c)/w)),geige=x=>.3+Gs(x,290,90)+.8*Gs(x,470,150)+.55*Gs(x,1100,380)+.9*Gs(x,2700,900)+.3*Gs(x,4500,1300),celloK=x=>.4+Gs(x,200,80)+.8*Gs(x,450,180)+.5*Gs(x,1300,500)+.2*Gs(x,2600,900);
 const KL={1:{h:(f,k)=>geige(f*k)/k,a:.07,r:.18,v:.0055,e:4,d:9,max:30},
  2:{h:(f,k)=>geige(f*k)/k,a:.035,r:.07,v:.003,e:3,d:8,max:30},
  3:{h:(f,k)=>celloK(f*k)/k,a:.08,r:.2,v:.004,e:3,d:7,max:30},
  4:{h:(f,k)=>[1,.42,.13,.07,.03,.015][k-1]||0,a:.06,r:.12,v:.0045,e:1,d:0,n:.012,max:6},
  5:{h:(f,k)=>(k%2?1:.06)/Math.pow(k,.9)*(f*k<3500?1:.3),a:.05,r:.12,v:.001,e:1,d:0,n:.002,max:15},
  6:{h:(f,k)=>Math.pow(k,-.5)*(.5+Gs(f*k,1250,700)),a:.025,r:.1,v:.0025,e:1,d:0,max:18,blat:1}};
 function stimme(d,K,f,t0,du,lv,SR){const W=1024,tab=new Float32Array(W+1);let pk=0;
  for(let k=1;k<=K.max&&f*k<SR/2.3;k++){const a=K.h(f,k);for(let j=0;j<=W;j++)tab[j]+=a*Math.sin(2*Math.PI*k*j/W)}for(let j=0;j<=W;j++)pk=Math.max(pk,Math.abs(tab[j]));
  const N=d.length,ens=[];for(let j=0;j<K.e;j++)ens.push({r:Math.pow(2,(K.e>1?(j/(K.e-1)-.5)*K.d:0)/1200),ph:Math.random(),vp:Math.random()*6.28,vr:5.2+Math.random()*.8,o:Math.round((K.e>1?Math.random()*.018:0)*SR)});
  const vor=K.a*.35,a0=Math.round((t0-vor)*SR),n=Math.round((du+vor+K.r)*SR),dd=du+vor,g=lv/(pk||1)/Math.sqrt(K.e);let lp=0;
  for(const v of ens)for(let i=0;i<n;i++){const t=i/SR,ve=Math.min(1,Math.max(0,(t-.18)/.3)),fq=f*v.r*(1+K.v*ve*Math.sin(v.vp+6.283*v.vr*t));v.ph+=fq/SR;v.ph-=Math.floor(v.ph);
   let e=t<K.a?1-Math.pow(1-t/K.a,2):1;if(K.blat)e*=1+.25*Math.exp(-Math.max(0,t-K.a)*25);e*=t>dd?Math.max(0,1-(t-dd)/K.r):1;e*=1-.12*Math.min(1,t/2);
   if(e<=0)continue;const q=v.ph*W,j=q|0;let x=tab[j]+(tab[j+1]-tab[j])*(q-j);
   if(K.n){lp+=.25*((Math.random()*2-1)-lp);x+=K.n*lp*pk*4}
   const idx=a0+i+v.o;if(idx>=0)d[idx%N]+=g*e*x}}
 function hall(c){const sr=c.sampleRate,n=Math.round(sr*2.2),b=c.createBuffer(2,n,sr);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let lp=0;for(let i=0;i<n;i++){const t=i/sr;lp+=.35*((Math.random()*2-1)-lp);d[i]=t<.018?0:lp*Math.exp(-t*3.1)*(t<.06?(t-.018)/.042:1)}}return b}
 /* Bratsche und Kontrabass für das Streichorchester */
 KL.va={h:(f,k)=>(.35+Gs(f*k,240,90)+.8*Gs(f*k,420,160)+.5*Gs(f*k,1000,380)+.6*Gs(f*k,2400,900))/k,a:.05,r:.15,v:.004,e:3,d:8,max:30};
 KL.kb={h:(f,k)=>celloK(f*k*1.6)/k,a:.06,r:.18,v:.002,e:2,d:6,max:30};
 /* Solovioline, Holz- und Blechbläser */
 KL.solo={...KL[1],e:1,d:0,v:.007,a:.06,r:.16};
 KL.ob={h:(f,k)=>(.25+Gs(f*k,1150,350)+.7*Gs(f*k,2900,700))/Math.sqrt(k),a:.04,r:.1,v:.004,e:1,d:0,n:.004,max:20};
 KL.eh={h:(f,k)=>(.3+Gs(f*k,950,300)+.5*Gs(f*k,2300,600))/Math.sqrt(k),a:.07,r:.16,v:.0045,e:1,d:0,n:.005,max:20};
 KL.fg={h:(f,k)=>(.3+Gs(f*k,480,170)+.6*Gs(f*k,1200,400))/Math.pow(k,.7),a:.05,r:.12,v:.003,e:2,d:4,n:.003,max:24};
 KL.hr={h:(f,k)=>Math.pow(k,-1.5)*(.6+Gs(f*k,380,200)),a:.08,r:.2,v:.002,e:2,d:5,max:12};
 KL.pos={h:(f,k)=>Math.pow(k,-.6)*(.4+Gs(f*k,600,350)),a:.04,r:.12,v:.002,e:2,d:4,max:20,blat:1};
 /* Chor: Vokal „a“ über Formanten (F1, F2, Sängerformant), vier Stimmen je Register */
 const vok=(F1,F2,F3)=>(f,k)=>{const x=f*k;return(Gs(x,F1,F1*.2)+.6*Gs(x,F2,F2*.14)+.35*Gs(x,F3,380)+.04)/k};
 KL.sopran={h:vok(880,1250,2950),a:.09,r:.22,v:.006,e:4,d:14,n:.008,max:24};
 KL.alt={h:vok(800,1150,2800),a:.09,r:.22,v:.0055,e:4,d:14,n:.008,max:26};
 KL.tenor={h:vok(700,1100,2750),a:.08,r:.2,v:.005,e:4,d:12,n:.006,max:30};
 KL.bass={h:vok(620,1000,2600),a:.08,r:.2,v:.0045,e:4,d:12,n:.006,max:34};
 /* Orgel: Prinzipal-Plenum (8', 4', 2 2/3', 2', Mixtur), kein Vibrato, kurzer Anblaseton */
 KL.orgel={h:(f,k)=>({1:1,2:.75,3:.3,4:.55,5:.08,6:.22,8:.3,10:.05,12:.14,16:.12}[k]||0),a:.03,r:.12,v:0,e:2,d:2.5,n:.003,max:16};
 /* Klavier: Teiltöne mit leichter Inharmonizität, je höher, desto schneller verklingend; Hammeranschlag; Dämpfer beim Loslassen */
 function klavier(dL,dR,f,t0,du,lv,SR,pan){const N=dL.length,B=.00035*Math.pow(f/261.6,.5),tau=Math.min(7,Math.max(.5,3.2*Math.pow(261.6/f,.65))),
   vor=.003,a0=Math.round((t0-vor)*SR),hell=.6+.4*lv,lang=Math.min(du,tau*2.5),n=Math.round((lang+.3)*SR),P=[];
  for(let k=1;k<=24;k++){const fk=f*k*Math.sqrt(1+B*k*k);if(fk>SR/2.3)break;const a=Math.pow(k,-1.1)*Math.exp(-(k-1)*fk/(9000*hell))*(k===1?1:.9);if(a<.004)continue;
   const w=2*Math.PI*fk/SR,tk=tau/(1+.35*(k-1));P.push({a,c:2*Math.cos(w),y1:Math.sin(-w+k),y2:Math.sin(-2*w+k),d1:Math.exp(-1/(tk*.25*SR)),d2:Math.exp(-1/(tk*SR)),e1:.65,e2:.35})}
  const gL=Math.cos((pan+1)*Math.PI/4)*lv,gR=Math.sin((pan+1)*Math.PI/4)*lv,ende=Math.round(lang*SR),rel=Math.exp(-1/(.09*SR));let damp=1,lp=0;
  for(let i=0;i<n;i++){let x=0;for(const p of P){const y=p.c*p.y1-p.y2;p.y2=p.y1;p.y1=y;p.e1*=p.d1;p.e2*=p.d2;x+=p.a*y*(p.e1+p.e2)}
   if(i>ende)damp*=rel;if(i<SR*.012){lp+=.4*((Math.random()*2-1)-lp);x+=lp*.25*(1-i/(SR*.012))*hell}
   x*=damp*(i<24?i/24:1)*.35;const idx=a0+i;if(idx>=0){dL[idx%N]+=gL*x;dR[idx%N]+=gR*x}if(damp<1e-4)break}}
 /* Pauke: Membran-Teiltöne, Schlaggeräusch */
 function pauke(d,f,t0,lv,SR){const N=d.length,a0=Math.round(t0*SR),P=[[1,1,1.5],[1.5,.55,1.9],[1.98,.4,2.2],[2.44,.25,2.6],[2.9,.15,3]];let lp=0;
  for(let i=0;i<SR*2.4;i++){const t=i/SR;let x=0;for(const[r,a,dk]of P)x+=a*Math.sin(6.283*f*r*t*(1+.012*Math.exp(-t*15)))*Math.exp(-t*dk);
   lp+=.15*((Math.random()*2-1)-lp);x+=t<.03?lp*2.5*(1-t/.03):0;const idx=a0+i;if(idx>=0)d[idx%N]+=lv*.6*x}}
 /* Klassiker-Hörbeispiele (klassik.js): Noten entpacken und je Pultkanal einen Puffer erzeugen */
 const hz=m=>440*Math.pow(2,(m-69)/12),LV={vl:1,vl2:.85,va:.8,vc:.95,kb:.75,solo:1.15,tp:.75,pos:.7,hr:.75,eh:1,ob:1,kla:.8,fg:.8,fl:.9,pk:.9,sopran:1,alt:.9,tenor:.9,bass:.95,klavier:1,orgel:.8};
 const KLG={vl:KL[1],vl2:KL[2],vc:KL[3],fl:KL[4],kla:KL[5],tp:KL[6]};
 function entpacke(s){let t=0;return s.split(' ').map(x=>{const[a,b,c,v]=x.split('.');t+=parseInt(a,16);return[t/100,parseInt(b,16)/100,parseInt(c,16),Math.max(1,+v)/9]})}
 /* Liefert eine Liste von Arbeitsschritten (je Stimme einer), damit das Erzeugen in Häppchen laufen kann (iPad bleibt bedienbar) */
 function stueck(S,SR){const N=Math.round(S.len*SR),B={};for(const k in S.kan)B[k]=new Float32Array(N);
  const schritte=S.st.map(v=>()=>{const n=entpacke(v.n),lv=LV[v.i]||1;
   if(v.i==='klavier')n.forEach(([t,du,m,g])=>klavier(B[v.k[0]],B[v.k[1]],hz(m),t,du,g*lv,SR,Math.max(-.85,Math.min(.85,(m-60)/30))));
   else if(v.i==='orgel'){const K=KL.orgel;n.forEach(([t,du,m,g])=>{const p=Math.max(0,Math.min(1,(m-36)/48));stimme(B[v.k[0]],K,hz(m),t,du*.98,g*lv*Math.cos(p*Math.PI/2),SR);stimme(B[v.k[1]],K,hz(m),t,du*.98,g*lv*Math.sin(p*Math.PI/2),SR)})}
   else if(v.i==='pk')n.forEach(([t,du,m,g])=>pauke(B[v.k],hz(m),t,g*lv,SR));
   else{const K=KLG[v.i]||KL[v.i];n.forEach(([t,du,m,g])=>stimme(B[v.k],K,hz(m),t,du*.96,g*lv,SR))}});
  return{B,N,schritte}}
 window.KLANG={stimme,KL,hall,Gs,klavier,pauke,stueck,entpacke,hz};
})();
