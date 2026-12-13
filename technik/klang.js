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
 window.KLANG={stimme,KL,hall,Gs};
})();
