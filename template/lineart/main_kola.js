const CAM=[
 [0,0,560,1.12,0],[0.3,0,560,1.0,4.0],[4.4,0,600,1.0,.8],
 [8.5,1500,560,1.15,.7],[12.9,1500,560,1.0,.5],
 [13.0,3000,600,1,.7],
 [18.7,4500,540,1,.7],[22.6,4500,560,1.04,1.5],
 [25.7,6000,580,1,.75],
 [42.5,7500,580,1,.7],[49.6,7500,590,1.04,1.0],
 [55.8,9000,560,1,.75],[64.3,9000,600,1,.6],
 [68.5,10500,560,1,.7],[73.7,10500,580,1.04,2.0],
];
const PUNCH=[[5.6,.05],[10.16,.04],[13.92,.05],[17.8,.05],[20.12,.04],[28.32,.04],[33.52,.05],[36.72,.04],[42.77,.05],[48.52,.07],[53.48,.05],[56.0,.06],[61.96,.05],[66.32,.06],[71.76,.05],[77.92,.05]];
const SHAKE=[[48.52,.6,7],[53.48,.8,4],[20.12,.5,3],[42.77,.3,4]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.08,'NA RÚSSIA...'],[1.68,'UMA TAMPA DE METAL','ENFERRUJADA NO CHÃO',2.48],[4.4,'E EMBAIXO DELA...'],[5.6,'O BURACO MAIS FUNDO','QUE O SER HUMANO JÁ CAVOU',6.9],
 [9.0,'ELE É ESTREITO'],[10.16,'SÓ 23 CENTÍMETROS','A LARGURA DE UM PRATO',11.72],[13.12,'MAS DESCE...'],[13.92,'12 QUILÔMETROS'],[15.68,'MAIS FUNDO QUE','O PONTO MAIS FUNDO DO OCEANO',16.48],
 [18.96,'OS CIENTISTAS','COMEÇARAM A CAVAR EM 1970',20.72],[22.64,'QUASE 20 ANOS','PRA CHEGAR LÁ EMBAIXO',24.24],
 [25.92,'NO CAMINHO...'],[27.24,'VIERAM AS SURPRESAS'],[28.32,'A QUASE 7 KM'],[30.08,'A BROCA TROUXE','FÓSSEIS MINÚSCULOS',30.8],[33.28,'DE SERES VIVOS','COM 2 BILHÕES DE ANOS',33.92],[35.76,'LOGO DEPOIS...'],[36.72,'ÁGUA QUENTE','PRESA DENTRO DA PEDRA',38.0],[39.68,'ONDE NINGUÉM','ESPERAVA ÁGUA',40.48],
 [42.77,'AÍ VEIO O PROBLEMA'],[44.24,'ELES ESPERAVAM','UNS 100 GRAUS',45.2],[46.96,'O TERMÔMETRO MARCOU','180 GRAUS',48.08],[49.6,'COM ESSE CALOR...'],[50.64,'A ROCHA FICOU MOLE','QUASE COMO MASSINHA',51.8],[53.32,'E COMEÇOU A FECHAR','O BURACO DE NOVO',54.04],
 [55.9,''],[59.04,'DEPOIS DE 20 ANOS...'],[60.88,'SÓ UM TERÇO','DA CASCA DA TERRA',62.4],[64.4,'ATÉ O CENTRO','DO PLANETA',64.92],[66.32,'MENOS DE 1%','DO CAMINHO',67.6],
 [68.77,'HOJE...'],[69.36,'O BURACO ESTÁ FECHADO','COM AQUELA TAMPA',70.44],[71.76,'E O RECORDE','CONTINUA LÁ',72.48],[73.72,'ALGUÉM VAI CAVAR','MAIS FUNDO QUE ISSO?',75.04],[77.92,'ME SEGUE','PRA VER MAIS',78.48],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function qmark(x,y,t,o,s=1){return G(x,y+Math.sin(t*4)*6,s,o,T(0,16,'?',54,{w:900,ls:0,filt:''}))}
// A: rusty lid in Russia; underneath, the deepest hole
function sA(t){const X=0,SY=600;let h=floor(X,SY);
  const reveal=ease(seg(t,4.4,5.3));
  // underground
  if(reveal>0){h+=N(X,0,1,reveal,soil(1000,SY,1150,1,1));h+=N(X+40,0,1,1,holeShaft(SY+6,lerp(SY+6,1150,ease(seg(t,4.6,6.6))),18));
    if(t>6.0){const q=((t-6.0)*.9)%1;h+=G(X+40,SY+80+q*260,1,(1-q)*seg(t,6,6.3),`<path d="M0 0 L0 40 M-14 26 L0 42 L14 26" ${LS} stroke-width="5"/>`)}}
  // lid slides away to reveal
  const lx=X+40+lerp(0,170,eio(seg(t,4.4,5.0)));const ly=SY-lerp(0,8,eio(seg(t,4.4,5.0)));
  if(t>4.4)h+=G(X+40,SY,1,1,holeTop(1,22));
  h+=G(lx,ly,1,ap(t,1.4)[0],lid(t,seg(t,1.6,2.6),{bolts:seg(t,2.2,2.9)}));
  if(t>2.48&&t<4.3){const [o,s]=ap(t,2.6,4.0);h+=G(X+40,SY-90,s,o,I.pill('ENFERRUJADA',{size:16}))}
  const walk=eio(seg(t,.3,1.6));const px=lerp(X-560,X-230,walk);const step=walk<1?Math.abs(Math.sin(t*10))*6:0;
  const lean=t>4.4&&t<8?-6*ease(seg(t,4.4,4.8)):0;
  h+=person(px,SY-step,t,{op:ap(t,.2)[0],s:.9,rot:lean});
  if(t>0.08&&t<1.6){const [o,s]=ap(t,.08,1.4);h+=G(X+40,SY-180,s,o,I.pill('RÚSSIA',{size:18}))}
  if(t>5.6){const [o,s]=ap(t,5.6,8.2);h+=G(X-180,SY+200,s,o,I.pill('O MAIS FUNDO',{fill:true,size:18}))}
  return h}
// B: 23 cm wide — the size of a plate
function sB(t){const X=1500,Y=640;let h='';
  h+=G(X,Y,2.4,ap(t,8.6)[0],holeTop(seg(t,8.6,9.2),46));
  // walls pinch in on "estreito"
  if(t>9.0&&t<10.2){const q=Math.sin(Math.PI*seg(t,9.0,9.9));h+=G(X-150+q*30,Y,1,q,`<path d="M0 -30 L20 0 L0 30" ${LS}/>`)+G(X+150-q*30,Y,1,q,`<path d="M0 -30 L-20 0 L0 30" ${LS}/>`)}
  if(t>10.16){const p=ease(seg(t,10.16,10.8));const n=Math.round(p*23);h+=G(X,Y-60,1,ap(t,10.16,12.9)[0],measure(220,p,n+' CM'))}
  if(t>11.6){const k=eio(seg(t,11.72,12.5));const px=lerp(X+460,X,k),py=lerp(Y-160,Y,k);const [o]=ap(t,11.6,12.95);h+=G(px,py,1.38,o*(1-.4*k),plate(seg(t,11.6,12.1)));
    if(k>=1){h+=G(X+170,Y+30,1,o,I.check(.8))}}
  return h}
// B2: goes down 12 km — deeper than the ocean
function sB2(t){const X=3000,SY=440,B=860;let h=floor(X,SY,1,560);
  const k=ease(seg(t,13.36,15.4));const hy=lerp(SY,B,k);
  h+=N(X+150,0,1,ap(t,13.0)[0],soil(260,SY,B+20,1,3));
  h+=G(X+150,0,1,ap(t,13.0)[0],holeShaft(SY,hy,16));
  const km=Math.round(k*12);if(t>13.4){const [o]=ap(t,13.4);h+=G(X+300,Math.max(hy,SY+40),1,o,I.pill(km+' KM',{fill:t>15.4,size:20}))}
  // ocean
  if(t>15.6){const [o]=ap(t,15.6);const q=ease(seg(t,15.7,16.8));const ob=lerp(SY,SY+(B-SY)*11/12,q);
    let wv=`M-170 ${SY}`;for(let i=0;i<6;i++){const x0=-170+i*60;wv+=` Q${x0+15} ${(SY-8*Math.sin(t*2.4+i)).toFixed(1)} ${x0+30} ${SY} T${x0+60} ${SY}`}
    h+=N(X-170,0,1,o,`<rect x="-170" y="${SY}" width="360" height="${(ob-SY).toFixed(1)}" fill="${BLUE}" opacity=".16"/><path d="${wv}" stroke="${BLUE}" stroke-width="5" fill="none"/>`+(q>0?`<path d="M-170 ${ob.toFixed(1)} Q-80 ${(ob+12).toFixed(1)} 0 ${ob.toFixed(1)} T190 ${ob.toFixed(1)}" stroke="${BLUE}" stroke-width="4" fill="none"/>`:''));
    if(q>.95){h+=G(X-170,ob-40,1,ap(t,16.8)[0],I.pill('OCEANO 11 KM',{size:16}))}}
  if(t>17.8){const q=ease(seg(t,17.8,18.3));const yo=SY+(B-SY)*11/12;h+=G(0,0,1,1,PC(`M${X+20} ${yo} L${X+140} ${yo}`,q,3,GOLD,'stroke-dasharray="1 1"')+`<path d="M${X+170} ${yo} L${X+170} ${B}" stroke="${GOLD}" stroke-width="4" opacity="${q}"/>`)+G(X+150,B+60,ap(t,17.8)[1],ap(t,17.8)[0],I.check(.8))}
  // tiny boat on ocean for scale
  if(t>16.2){const [o]=ap(t,16.2);h+=G(X-120,SY-6+Math.sin(t*2)*3,1,o,`<path d="M-30 0 L30 0 L20 14 L-20 14 Z" ${LS} stroke-width="4"/><path d="M0 0 L0 -34 L22 -6 Z" ${LS} stroke-width="3"/>`)}
  return h}
// C: scientists start in 1970 — almost 20 years
function sC(t){const X=4500,SY=700;let h=floor(X,SY,1,560);
  const run=t>20.2?1:0;
  h+=G(X-80,SY,1,ap(t,18.8)[0],rig(t,seg(t,18.9,19.9),run));
  // pipe below ground going deeper over the years
  const d=t<20.2?0:lerp(0,220,ease(seg(t,20.2,25.0)));
  if(t>19.4){h+=N(X-80,0,1,ap(t,19.4)[0],soil(300,SY,SY+260,1,5));h+=G(X-80,0,1,1,holeShaft(SY,SY+d+10,14)+(d>0?`<path d="M0 ${SY} L0 ${SY+d}" stroke="${W}" stroke-width="4"/>`:'')+`<g transform="translate(0 ${(SY+d+20).toFixed(1)})">${bit(t,.8,run)}</g>`)}
  // person pulls lever
  const lv=t>20.12?-40+80*eio(seg(t,20.12,20.5)):-40;
  h+=person(X+260,SY,t,{op:ap(t,19.0)[0],s:.85})+G(X+170,SY,1,ap(t,19.2)[0],lever(lv,seg(t,19.2,19.7)));
  if(run)h+=G(X-80,SY-330,1,1,`<g opacity=".6">${heat(t,0,0)}</g>`);
  // year plaque
  if(t>20.6){const [o,s]=ap(t,20.6);let yr=1970;if(t>22.64)yr=1970+Math.round(19*ease(seg(t,22.64,24.9)));h+=G(X+250,450,s*.9,o,yearBox(String(yr),seg(t,20.6,21.2)))}
  if(t>24.0){const [o,s]=ap(t,24.0,25.6);h+=G(X+250,560,s,o,I.pill('QUASE 20 ANOS',{fill:true,size:16}))}
  return h}
// D: surprises on the way — fossils at ~7 km, hot water
function sD(t){const X=6000,SY=420,B=880;let h=floor(X,SY,1,560);
  const HX=X-200;
  h+=N(HX,0,1,ap(t,25.7)[0],soil(300,SY,B,1,7));
  h+=G(HX,0,1,ap(t,25.7)[0],holeShaft(SY,lerp(SY,B,ease(seg(t,25.8,27.2))),14));
  h+=G(HX,SY,.2,ap(t,25.8)[0],rig(t,1,1));
  // depth ticks
  if(t>26.4){for(let k=0;k<=12;k+=3){const y=SY+(B-SY)*k/12;h+=G(HX-60,y,1,ap(t,26.4+k*.05)[0]*.8,`<path d="M0 0 L22 0" ${LS} stroke-width="3"/>`+T(-34,7,k+(k==12?' KM':''),18,{w:800,ls:1,filt:''}))}}
  const y7=SY+(B-SY)*7/12;
  if(t>28.32){const [o,s]=ap(t,28.32);h+=G(HX,y7,s,o,`<circle r="20" stroke="${GOLD}" stroke-width="4" fill="none"/><circle r="6" fill="${GOLD}"/>`)+G(HX-150,y7,s,o*(t<35.6?1:.5),I.pill('7 KM',{size:18}))}
  // core sample rises from the hole to the right
  if(t>30.08&&t<35.9){const k=eio(seg(t,30.08,30.8));const cx=lerp(HX,X+40,k),cy=lerp(y7,600,k);const [o]=ap(t,30.08,35.5);h+=G(cx,cy,lerp(.25,1,k),o,coreSample(seg(t,30.2,30.8)));
    if(t>30.8){const [o2,s2]=ap(t,30.8,35.5);h+=G(0,0,1,o2,`<path d="M${X+80} 560 L${X+190} 520" ${LS} stroke-width="3" stroke-dasharray="6 8"/>`)+N(X+270,500,s2,o2,fossilBubble(t,seg(t,30.8,31.6)))}
    if(t>33.52){const [o3,s3]=ap(t,33.52,35.5);h+=G(X+270,640,s3,o3,I.pill('2 BILHÕES DE ANOS',{fill:true,size:16}))}}
  // hot water in the rock
  const y9=SY+(B-SY)*8.5/12;
  if(t>35.76){const [o,s]=ap(t,35.9);const cr=seg(t,36.0,36.8),wa=ease(seg(t,37.2,37.8));h+=G(X+150,620,s,o,wetRock(t,seg(t,35.9,36.5),cr,wa));
    h+=G(HX,y9,1,o,PC('M-8 0 L-40 -16 L-60 6 M8 0 L44 14',cr,3)+`<g opacity="${wa}">`+[0,1,2].map(i=>{const q=((t*.9+i/3)%1);return `<path d="M${-34+i*30} ${(-6+q*30).toFixed(1)} q6 9 0 13 q-6 -4 0 -13 Z" fill="${BLUE}" opacity="${(1-q).toFixed(2)}"/>`}).join('')+'</g>');
    if(t>37.44){const [o2,s2]=ap(t,37.44,39.5);h+=G(X+150,470,s2,o2,I.pill('QUENTE',{size:16}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${ORANGE}" stroke-width="4"`))}
    if(t>39.68){h+=qmark(X+340,480,t,ap(t,39.68,42.2)[0],1)}}
  return h}
// E: the heat problem — thermometer 100 → 180, rock closes the hole
function sE(t){const X=7500;let h='';
  let deg=20;if(t>44.24)deg=lerp(20,100,ease(seg(t,44.24,45.8)));if(t>47.04)deg=lerp(100,180,ease(seg(t,47.04,48.6)));
  const shk=t>48.5&&t<49.3?Math.sin(t*50)*4:0;
  h+=G(X-210+shk,830,1,ap(t,42.7)[0],thermo(t,seg(t,42.8,43.6),deg,seg(t,44.6,45.0),seg(t,48.52,48.9)));
  if(t>47.0){const [o,s]=ap(t,47.0);const n=Math.round(deg);h+=G(X-210,390,s,o,T(0,0,n+'°C',40,{w:900,ls:2,col:deg>101?ORANGE:W,filt:''}))}
  if(t>45.4&&t<47.0){const [o]=ap(t,45.4,46.8);h+=G(X-40,620,1,o,I.pill('ESPERADO',{size:15}))}
  // soft rock hole
  const sq=t<53.48?0:ease(seg(t,53.48,55.6));const wob=t>50.64?ease(seg(t,50.64,51.4)):0;
  if(t>49.4){const [o]=ap(t,49.4);h+=G(X+190,0,1,o,softHole(t,440,880,sq,wob,ease(seg(t,49.6,50.2))))}
  if(t>51.9&&t<53.4){const [o,s]=ap(t,51.9,53.2);h+=G(X+190,640,s,o,I.pill('MASSINHA',{size:15}))}
  if(t>54.4){const [o,s]=ap(t,54.4);h+=G(X+330,520,s,o,I.x(.8))}
  return h}
// F: the twist — only 1/3 of the crust, less than 1% to the center
function sF(t){const X=9000;let h='';
  if(t<59.2){const [o]=ap(t,56.0,58.8);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[56.0,56.64,57.28];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],58.8)[1],o,T(0,0,typed(s,st[i],t,30),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>59.04&&t<64.6){const [o]=ap(t,59.04,64.3);const hole=ease(seg(t,60.88,62.2));h+=G(X-60,620,1,o,crustColumn(t,seg(t,59.1,60.0),hole));
    if(t>59.4){const [o2]=ap(t,59.4,64.3);h+=G(X-60,345,1,o2*.9,T(0,0,'CASCA DA TERRA',16,{w:800,ls:5,filt:''}))}
    if(t>59.3){const [o3,s3]=ap(t,59.3,64.2);h+=G(X+240,760,s3,o3,I.pill('20 ANOS',{size:16}))}}
  if(t>64.3){const [o]=ap(t,64.3);const p=seg(t,64.4,65.4);h+=G(X,640,1,o,earthCut(t,p,1));
    // tiny hole at the top, arrow to center
    if(t>64.92){const q=ease(seg(t,64.92,65.9));h+=G(X,420,1,1,`<circle r="${(7+2*Math.sin(t*6)).toFixed(1)}" fill="${GOLD}"/>`)+N(X,0,1,1,PC(`M0 432 L0 ${lerp(432,630,q).toFixed(1)}`,q,4,W,'stroke-dasharray="1 1"').replace('stroke-dasharray="1 1" stroke-dashoffset','stroke-dashoffset')+(q>.98?`<path d="M0 432 L0 630" stroke="${W}" stroke-width="3" stroke-dasharray="10 10" opacity=".8"/><circle cx="0" cy="640" r="8" fill="${W}"/>`:''))}
    if(t>66.32){const [o2,s2]=ap(t,66.32);h+=G(X+300,440,s2,o2,I.pill('MENOS DE 1%',{fill:true,size:18}))+G(0,0,1,o2,`<path d="M${X+180} 445 Q${X+60} 430 ${X+16} 422" ${LS} stroke-width="3" stroke-dasharray="6 8"/>`)}}
  return h}
// G: today the lid is closed; the record stays — will someone dig deeper?
function sG(t){const X=10500;let h=floor(X);
  const LX=X-150;
  const slide=eio(seg(t,69.36,70.0));const lx=lerp(LX+200,LX,slide);
  if(slide<1)h+=G(LX,FY,1,1,holeTop(1,22));
  h+=G(lx,FY-8*(1-slide),1,ap(t,68.6)[0],lid(t,1,{bolts:t<70.0?0:seg(t,70.0,70.8),glow:t>73.7?ease(seg(t,73.7,74.5)):0}));
  if(t>70.0&&t<71.4)h+=G(0,0,1,1,sparks(t,1-seg(t,71.0,71.4),LX+100,FY-10));
  if(t>71.76){const [o,s]=ap(t,71.76);const dy=-30*(1-ease(seg(t,71.76,72.4)));h+=G(LX,FY-190+dy,s,o,medal(t,seg(t,71.8,72.4)))}
  // spotlight on the person
  const sp=ease(seg(t,73.72,74.6));
  if(sp>0)h+=`<path d="M${X+170} 320 L${X+290} ${FY} L${X+50} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/><ellipse cx="${X+170}" cy="${FY}" rx="120" ry="14" fill="#fff" opacity="${(.12*sp).toFixed(2)}"/>`;
  h+=person(X+170,FY,t,{op:ap(t,68.8)[0],s:.9,ring:t>74.4?.7*sp:0});
  if(t>74.6&&t<77.0){h+=qmark(X+170,FY-280,t,ap(t,74.6,76.7)[0],.9)}
  if(t>76.96&&t<78.0){const [o,s]=ap(t,76.96,77.8);h+=G(X+60,440,s,o,I.pill('SIM',{size:20}))+G(X+260,440,ap(t,77.16,77.8)[1],ap(t,77.16,77.8)[0],I.pill('NÃO',{size:20}))}
  if(t>77.92){const cl=t>78.6;const [o3,s3]=ap(t,77.92);const pul=cl?1+.06*Math.sin((t-78.6)*8)*Math.exp(-(t-78.6)*2):1;
    h+=G(X+170,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,9.3],[sB,7.8,13.8],[sB2,12.3,19.5],[sC,18.0,26.5],[sD,25.0,43.3],[sE,41.8,56.6],[sF,55.1,69.3],[sG,67.8,99]];
const TOTAL=80.5;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,4.4,5.0))*(1-ease(seg(t,8.0,8.5)))*.4, ease(seg(t,42.7,43.2))*(1-ease(seg(t,55.6,56.0)))*.35, ease(seg(t,55.9,56.3))*(1-ease(seg(t,58.9,59.3)))*.6, ease(seg(t,73.7,74.5))*.5);
  const flash=t>48.52&&t<48.9?(1-seg(t,48.52,48.9))*.12:0;
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
   <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset=".6" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
   <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1" fill="#fff" opacity=".035"/></pattern>
  </defs>
  <rect width="1080" height="1080" fill="url(#spot)"/>
  <rect width="1080" height="1080" fill="url(#dots)"/>
  <g transform="translate(${(540+sx).toFixed(2)} ${(540+sy).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})">${world}</g>
  ${dust}
  <rect width="1080" height="1080" fill="url(#vig)" opacity="${vig.toFixed(3)}"/>
  ${titleLayer(t)}
  <rect width="1080" height="1080" fill="#fff" opacity="${flash.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#000" opacity="${(1-fade).toFixed(3)}"/>`;
}
window.render=render;window.TOTAL=TOTAL;
window.SFX=[
 [0.1,'whoosh',.4],[0.3,'steps',.6],[1.68,'thud',.6],[2.2,'pop',.5],[2.6,'pop',.5],[4.4,'creak',.8],[4.5,'binlid',.7],[4.7,'whoosh',.6],[5.6,'riser',.5],[6.6,'ding',.6],[6.0,'fallwhistle',.35],
 [8.6,'pop',.6],[9.0,'swirl',.4],[10.16,'marker',.6],[10.8,'pop',.5],[11.72,'throwswoosh',.5],[12.5,'ding',.7],
 [13.0,'whoosh',.7],[13.36,'drill',.6],[15.4,'stamp',.6],[15.7,'bubble',.6],[16.2,'pop',.4],[17.8,'riser',.4],[18.3,'smallwin',.7],
 [18.7,'whoosh',.5],[18.9,'grow',.5],[20.12,'lever',.9],[20.3,'drill',.8],[21.3,'rumble',.5],[20.6,'pop',.6],[22.64,'clockfast',.6],[24.0,'pop',.7],
 [25.7,'whoosh',.6],[26.4,'ticks',.5],[28.32,'beep',.7],[30.08,'pulley',.6],[30.8,'sparkle',.6],[31.0,'pop',.6],[33.52,'ding',.7],[35.9,'pop',.6],[36.0,'crumble',.6],[37.2,'bubble',.7],[37.5,'drop',.6],[39.68,'pop',.6],
 [42.6,'whoosh',.7],[42.77,'heartbeat',.6],[44.24,'riser2',.4],[45.4,'pop',.5],[47.04,'alarm',.35],[48.52,'buzz',.8],[48.6,'thudbig',.8],[49.6,'fan',.3],[50.64,'swirl',.5],[51.9,'pop',.6],[53.48,'crumble',.9],[54.4,'error',.7],
 [55.9,'whoosh',.8],[56.0,'heartbeat',.7],[57.4,'riser',.4],[59.1,'pop',.6],[60.88,'drill',.5],[62.2,'stamp',.8],[64.3,'whoosh',.5],[64.4,'grow',.5],[65.0,'fallwhistle',.4],[66.32,'pop',.9],[66.4,'sad',.4],
 [68.5,'whoosh',.5],[69.36,'creak',.7],[70.0,'binlid',.8],[70.1,'lock',.6],[70.4,'click',.6],[70.7,'click',.6],[71.76,'chaching',.6],[71.9,'sparkle',.5],[73.72,'spotlight',.8],[76.96,'pop',.7],[77.16,'pop',.7],[77.92,'pop',.9],[78.6,'click',1.2],[78.66,'smallwin',.8],
];
