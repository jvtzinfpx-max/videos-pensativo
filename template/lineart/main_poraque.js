const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [6.5,1500,560,1,.7],
 [17.0,3000,560,1,.7],
 [28.1,4500,560,1,.7],
 [36.7,6000,560,1,.7],
 [45.1,7500,560,1,.7],
 [56.6,9000,560,1,.7],
 [63.8,10500,560,1,.7],[64.8,10500,580,1.04,2.0],
];
const PUNCH=[[5.68,.07],[9.68,.06],[15.28,.05],[20.32,.04],[23.55,.05],[27.32,.06],[31.44,.04],[38.84,.05],[40.96,.08],[48.16,.04],[54.8,.08],[57.6,.03],[61.52,.04],[67.68,.04],[68.56,.05]];
const SHAKE=[[5.68,.6,8],[40.96,.6,8],[54.8,.6,7],[9.68,.3,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.16,'E SE VOCÊ ESTIVESSE','NUM RIO DA AMAZÔNIA',2.24],[3.88,'E ENCOSTASSE SEM QUERER','NUM POR AQUÊ?'.replace(' AQUÊ','AQUÊ'),5.44],
 [6.82,'VOCÊ IA LEVAR UM CHOQUE'],[8.0,'DE ATÉ','860 VOLTS',8.16],[10.6,'A TOMADA DA SUA CASA','127 OU 220 VOLTS',11.68],[14.48,'ELE DÁ','QUASE 4 VEZES MAIS',14.84],
 [17.19,'O JEITO DELE ENGANA'],[18.76,'PARECE UMA COBRA...','MAS É UM PEIXE',19.92],[21.08,'80% DO CORPO DELE','É UMA BATERIA',23.12],[24.44,'MILHARES DE CÉLULAS','EMPILHADAS',25.96],[26.61,'QUE DISPARAM','TODAS JUNTAS',27.32],
 [28.68,'A PARTE ESTRANHA'],[30.64,'ELE RESPIRA AR'],[32.32,'MAIS OU MENOS','A CADA 10 MINUTOS',32.88],[34.12,'ELE SOBE','PRA PEGAR FÔLEGO',34.64],
 [36.85,'QUANDO SE SENTE','ENCURRALADO',37.6],[38.48,'ELE PODE PULAR','PRA FORA DA ÁGUA',39.32],[40.24,'E ENCOSTAR','O QUEIXO EM VOCÊ',40.8],[42.16,'FORA DA ÁGUA','O CHOQUE VAI DIRETO PRO CORPO',43.04],
 [45.3,''],[48.0,'NO PARÁ...'],[48.72,'CIENTISTAS VIRAM','CERCA DE 100 POR AQUÊS'.replace(' AQUÊS','AQUÊS'),49.56],[50.88,'CAÇANDO JUNTOS'],[52.24,'ELES CERCAM','UM CARDUME DE PEIXINHOS',53.04],[54.36,'E DÃO O CHOQUE','AO MESMO TEMPO',55.2],
 [56.85,'MAS CALMA...'],[57.68,'ELE NÃO ATACA À TOA'],[58.88,'MORTE DE GENTE','É MUITO RARA',59.92],[61.12,'O MAIOR PERIGO','É DESMAIAR DENTRO DA ÁGUA',62.0],
 [64.05,'ENTÃO ME DIZ...'],[64.84,'VOCÊ TERIA CORAGEM','DE NADAR NUM RIO COM POR'+'AQUÊ?',65.84],[68.56,'ME SEGUE','PRA VER MAIS',69.04],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
const WY=620;
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function submerge(X,w=640){return `<rect x="${X-w}" y="${WY+4}" width="${2*w}" height="460" fill="#050a10" opacity=".72"/>`}
function riverBed(X,w=620){return `<path d="M${X-w} 900 Q${X-200} 880 ${X} 900 T${X+w} 900" stroke="${ROCK}" stroke-width="3" fill="none" opacity=".6"/>`}
// A: you in an Amazon river touch a poraquê by accident
function sA(t){const X=0;let h='';
  const shock=t>5.68?1-seg(t,5.68,6.8):0;const jit=shock>0?Math.sin(t*60)*4:0;
  h+=person(X+120+jit,710,t,{op:ap(t,.1)[0],s:.95,ring:shock*.9});
  h+=submerge(X)+N(0,0,1,ap(t,.05)[0],waterSurface(t,X-640,X+640,WY,seg(t,.05,.8)))+riverBed(X);
  const ex=lerp(X-700,X+60,eio(seg(t,1.2,5.6)));
  h+=G(ex,700,1,1,eel(t,{L:320,th:26,glow:shock}));
  if(shock>0)h+=G(X+90,690,1,1,spark(t,shock,60));
  if(t>2.4&&t<4.0){const [o,s]=ap(t,2.4,3.8);h+=G(X-300,520,s,o,I.pill('AMAZÔNIA',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GREEN}" stroke-width="4"`))}
  return h}
// B: 860 volts vs home outlet
function sB(t){const X=1500;let h=floor(X);
  if(t>6.6&&t<10.6){const [o,s]=ap(t,6.6,10.3);const v=Math.round(860*ease(seg(t,8.16,9.7)));h+=G(X,520,s,o,boltG(2.2))+G(X,720,1,o,T(0,0,v+' V',72,{w:900,ls:3,col:GOLD,filt:''}))}
  if(t>10.6){const [o,s]=ap(t,10.6);h+=G(X-330,520,s,o,outletBR(seg(t,10.7,11.3)))+G(X-330,620,1,o*seg(t,11.9,12.3),T(0,0,'127 V / 220 V',18,{w:800,ls:3,filt:''}))}
  if(t>13.0){const [o]=ap(t,13.0);h+=G(X+20,FY,1,o,vbar('TOMADA',220,860,ease(seg(t,13.2,13.9)),W,320));h+=G(X+220,FY,1,ap(t,14.4)[0],vbar('PORAQUÊ',860,860,ease(seg(t,14.48,15.4)),GOLD,320))}
  if(t>15.28){const [o,s]=ap(t,15.28);h+=G(X+400,420,s,o,T(0,20,'~4X',56,{w:900,ls:2,col:GOLD,filt:''}))}
  return h}
// C: looks like a snake but it's a fish; 80% battery; stacked cells firing together
function sC(t){const X=3000;let h='';
  if(t<21.0){if(t>18.7){const [o,s]=ap(t,18.7,20.9);h+=G(X-200,520,s,o,snake(t,seg(t,18.7,19.3)));if(t>19.92)h+=G(X-200,420,ap(t,19.92,20.9)[1],ap(t,19.92,20.9)[0],I.x(.8))}
    if(t>17.2){const [o]=ap(t,17.2,20.9);h+=G(X+260,560,1,o,eel(t,{L:300,th:26}));if(t>20.32)h+=G(X+150,440,ap(t,20.32,20.9)[1],ap(t,20.32,20.9)[0],I.pill('PEIXE',{fill:true,size:20}))}}
  if(t>20.9&&t<24.3){const [o]=ap(t,20.9,24.0);const ch=ease(seg(t,22.0,23.4));h+=G(X+240,600,1.3,o,eel(t,{L:360,th:30,charge:ch}));
    if(t>23.4){h+=G(X-60,460,ap(t,23.4,24.0)[1],ap(t,23.4,24.0)[0],T(0,20,'80%',60,{w:900,ls:2,col:GOLD,filt:''}))}}
  if(t>24.3){const [o,s]=ap(t,24.3);const fire=t>26.72?(Math.sin((t-26.72)*20)>0?1:.4)*(1-seg(t,27.8,28.2)*.6):0;h+=G(X,640,s,o,cells(t,seg(t,24.4,25.9),fire));
    if(fire>0){h+=G(X+160,520,1,1,spark(t,clamp(fire),50))+G(X-160,700,1,1,spark(t,clamp(fire),50))}}
  return h}
// D: it breathes air — surfaces every ~10 min
function sD(t){const X=4500;let h='';
  const up=t<34.32?0:eio(seg(t,34.32,35.4));const ey=lerp(840,WY+8,up);const tilt=-40*up*(1-seg(t,35.6,36.4));
  h+=submerge(X)+waterSurface(t,X-640,X+640,WY)+riverBed(X);
  h+=G(X-40,ey,1,ap(t,28.2)[0],`<g transform="rotate(${tilt.toFixed(1)})">${eel(t,{L:300,th:26})}</g>`);
  if(t>30.64&&t<34.3)h+=N(X-40,ey-20,1,1,bubbles(t,1,0,0));
  if(up>.9){const q=seg(t,35.4,36.4);h+=`<ellipse cx="${X-30}" cy="${WY}" rx="${30+q*70}" ry="${6+q*10}" stroke="${BLUE}" stroke-width="3" fill="none" opacity="${(1-q).toFixed(2)}"/>`;if(t>35.96)h+=G(X+40,WY-70,ap(t,35.96)[1],ap(t,35.96)[0],T(0,0,'AR',30,{w:900,ls:4,col:BLUE,filt:''}))}
  if(t>32.3){const [o,s]=ap(t,32.3);h+=G(X+300,420,s*.9,o,clock10(t,seg(t,32.3,32.9),t*2))}
  if(t>30.64&&t<32.3){const [o,s]=ap(t,30.64,32.1);h+=G(X+300,420,s,o,I.pill('RESPIRA AR',{fill:true,size:18}))}
  return h}
// E: cornered, it leaps out and touches you with its chin
function sE(t){const X=6000;let h='';
  // shore on right
  h+=`<path d="M${X+80} ${WY} L${X+640} ${WY}" stroke="#8A8A8A" stroke-width="3"/>`;
  h+=N(X+60,0,1,1,`<path d="M0 ${WY} L60 ${WY+40} L120 ${WY+120}" stroke="#8A8A8A" stroke-width="2" fill="none" opacity=".6"/>`);
  const shock=t>40.96?1-seg(t,40.96,42.6)*.3:0;const jit=t>40.96&&t<42.2?Math.sin(t*60)*4:0;
  h+=person(X+240+jit,WY,t,{op:ap(t,36.8)[0],s:.95,ring:t>40.96&&t<43?.9:0});
  h+=`<rect x="${X-640}" y="${WY+4}" width="720" height="460" fill="#050a10" opacity=".6"/>`+waterSurface(t,X-640,X+80,WY);
  h+=G(X-420,860,1,ap(t,36.8)[0],rock(160,90))+G(X-80,860,1,ap(t,36.9)[0],rock(140,80));
  // eel: cornered then leaps to touch the person's leg
  const leap=t<38.84?0:eio(seg(t,38.84,40.96));const nervous=t<38.84?Math.sin(t*8)*20:0;
  const hx=lerp(X-260+nervous,X+150,leap),hy=lerp(820,WY-80,Math.sin(Math.PI*.5*leap));const rot=lerp(0,-30,leap);
  h+=G(hx,hy,1,ap(t,36.8)[0],`<g transform="rotate(${rot.toFixed(1)})">${eel(t,{L:300,th:26,glow:t>40.96&&t<43?1:0})}</g>`);
  if(t>36.85&&t<38.8){h+=G(X-260,680,ap(t,37.6,38.6)[1],ap(t,37.6,38.6)[0],I.pill('ENCURRALADO',{size:16}))}
  if(t>40.96&&t<44.9){const q=ease(seg(t,42.16,43.0));h+=G(X+170,WY-80,1,1,spark(t,1-seg(t,43.5,44.8),50));
    h+=G(0,0,1,q*(1-seg(t,44.3,44.9)),`<path d="M${X+160} ${WY-80} L${X+230} ${WY-110} L${X+250} ${WY-40}" stroke="${GOLD}" stroke-width="5" fill="none" stroke-dasharray="12 10" stroke-dashoffset="${(-t*80).toFixed(1)}"/>`)}
  if(t>43.0){const [o,s]=ap(t,43.0);h+=G(X+400,430,s,o,I.x(.9))}
  return h}
// F: twist — ~100 poraquês hunting together in Pará
function sF(t){const X=7500;let h='';
  if(t<48.0){const [o]=ap(t,45.3,47.8);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[45.33,45.9,46.44];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],47.8)[1],o,T(0,0,typed(s,st[i],t,32),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>48.0){h+=`<rect x="${X-640}" y="${WY-156}" width="1280" height="900" fill="#050a10" opacity=".72"/>`+waterSurface(t,X-640,X+640,WY-160,1,5);
    if(t>48.0&&t<50.0){h+=G(X,420,ap(t,48.0,49.8)[1],ap(t,48.0,49.8)[0],I.pill('PARÁ',{fill:true,size:20}))}
    const cx=X,cy=720;const tight=ease(seg(t,52.44,54.3));const R=lerp(300,150,tight);
    // school of small fish in the middle
    if(t>52.9){for(let i=0;i<14;i++){const a=i*2.4+t*.8;const r=20+(i%4)*14;const fl=t>54.8&&t<55.8?1:0;h+=G(cx+Math.cos(a)*r*1.6+fl*Math.sin(t*50+i)*3,cy+Math.sin(a)*r,1,ap(t,52.9+i*.03)[0]*(t>55.8?1-seg(t,55.8,56.4)*.7:1),`<g transform="rotate(${(a*57+90).toFixed(0)})">${fishMini(t>54.8?GOLD:W)}</g>`)}}
    // eels circling
    const n=Math.round(lerp(4,12,ease(seg(t,48.72,50.4))));
    for(let i=0;i<12;i++){if(i>=n)continue;const a=i*Math.PI*2/12+t*.5;const ex=cx+Math.cos(a)*R*1.5,ey=cy+Math.sin(a)*R*.7;const ang=a*57.3+90;
      h+=G(ex,ey,.42,ap(t,48.6+i*.1)[0],`<g transform="rotate(${ang.toFixed(0)})">${eel(t,{L:300,th:28,ph:i,glow:t>54.8&&t<56?1:0})}</g>`)}
    if(t>50.24&&t<52.3){h+=G(X+380,440,ap(t,50.24,52.1)[1],ap(t,50.24,52.1)[0],T(0,20,'~100',48,{w:900,ls:2,col:GOLD,filt:''}))}
    if(t>54.8){const q=seg(t,54.8,55.8);h+=`<circle cx="${cx}" cy="${cy}" r="${(60+q*400).toFixed(0)}" stroke="${GOLD}" stroke-width="5" fill="none" opacity="${(1-q).toFixed(2)}" filter="url(#tg)"/>`}}
  return h}
// G: calm — rarely kills; biggest danger is fainting in the water
function sG(t){const X=9000;let h='';
  if(t>61.12){const [o]=ap(t,61.12);const tilt=lerp(0,-75,ease(seg(t,62.16,63.4)));h+=g(X+200,680,1,o,`<g transform="rotate(${tilt.toFixed(1)})">${person(0,0,t,{s:.8,dim:.5})}</g>`)}
  h+=submerge(X)+waterSurface(t,X-640,X+640,WY);
  const ex=lerp(X-560,X+520,seg(t,56.7,63.8));h+=G(ex,820,.9,ap(t,56.7)[0]*(1-seg(t,60.9,61.3)*.6),eel(t,{L:300,th:26,sp:2}));
  if(t>57.92&&t<61.0){const [o,s]=ap(t,57.92,60.8);h+=G(X-200,440,s,o,I.check(1))+G(X+60,440,s,o,I.pill('NÃO ATACA À TOA',{size:16}))}
  if(t>59.5&&t<61.0){const [o,s]=ap(t,59.5,60.8);h+=G(X+60,510,s,o,I.pill('MORTE: MUITO RARA',{fill:true,size:16}))}
  if(t>61.52){h+=G(X-180,450,ap(t,61.52)[1],ap(t,61.52)[0],warnTri(seg(t,61.52,62.1)))}
  return h}
// H: would you swim in a river with poraquê?
function sH(t){const X=10500;let h='';
  const sp=ease(seg(t,64.0,64.9));
  h+=`<path d="M${X-80} ${FY} L${X+640} ${FY}" stroke="#8A8A8A" stroke-width="2"/>`;
  h+=`<rect x="${X-640}" y="${FY+4}" width="560" height="300" fill="${BLUE}" opacity=".07"/>`+waterSurface(t,X-640,X-80,FY,1,5);
  h+=G(X-340,FY+120,.6,ap(t,64.0)[0],eel(t,{L:300,th:26,sp:2,glow:t>67.68&&t<68.4?.7:0}));
  if(sp>0)h+=`<path d="M${X+170} 330 L${X+290} ${FY} L${X+50} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/><ellipse cx="${X+170}" cy="${FY}" rx="120" ry="14" fill="#fff" opacity="${(.12*sp).toFixed(2)}"/>`;
  h+=person(X+170,FY,t,{op:ap(t,64.0)[0],s:.9,ring:t>64.84?.6:0});
  if(t>67.68&&t<68.6){const [o,s]=ap(t,67.68,68.5);h+=G(X-40,440,s,o,I.pill('SIM',{size:20}))+G(X+170,440,ap(t,67.9,68.5)[1],ap(t,67.9,68.5)[0],I.pill('NÃO',{size:20}))}
  if(t>68.56){const cl=t>69.2;const [o3,s3]=ap(t,68.56);const pul=cl?1+.06*Math.sin((t-69.2)*8)*Math.exp(-(t-69.2)*2):1;
    h+=G(X+100,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,7.3],[sB,5.8,17.8],[sC,16.3,28.9],[sD,27.4,37.5],[sE,36.0,45.9],[sF,44.4,57.4],[sG,55.9,64.6],[sH,63.1,99]];
const TOTAL=71.2;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,36.8,37.2))*(1-ease(seg(t,44.8,45.2)))*.3, ease(seg(t,45.2,45.6))*(1-ease(seg(t,47.8,48.2)))*.6, ease(seg(t,64.0,64.8))*.5);
  const flash=(t>5.68&&t<6.0?(1-seg(t,5.68,6.0))*.18:0)+(t>40.96&&t<41.3?(1-seg(t,40.96,41.3))*.18:0)+(t>54.8&&t<55.15?(1-seg(t,54.8,55.15))*.15:0)+(t>26.72&&t<27.9&&Math.sin(t*20)>.6?.05:0);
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
 [0.1,'bubble',.5],[1.2,'swirl',.4],[2.4,'pop',.5],[4.0,'bubble',.5],[5.68,'buzz',1.0],[5.7,'glitch',.8],[5.75,'gasp',.7],
 [6.5,'whoosh',.6],[6.6,'pop',.6],[8.16,'riser',.5],[9.68,'buzz',.7],[10.6,'pop',.6],[11.9,'click',.6],[13.2,'grow',.5],[14.48,'grow',.6],[15.28,'stamp',.8],
 [17.0,'whoosh',.6],[18.7,'pop',.5],[19.92,'error',.5],[20.32,'ding',.6],[22.0,'riser2',.5],[23.4,'stamp',.7],[24.3,'pop',.5],[24.6,'stackmerge',.4],[26.72,'buzz',.9],[26.75,'glitch',.7],
 [28.1,'whoosh',.6],[28.7,'heartbeat',.4],[30.64,'bubble',.7],[31.2,'bubble',.6],[32.3,'pop',.6],[32.5,'clock',.5],[34.32,'swirl',.4],[35.4,'drop',.8],[35.5,'gasp',.4],
 [36.7,'whoosh',.6],[37.0,'heartbeat',.6],[37.6,'pop',.5],[38.84,'fallwhistle',.4],[39.4,'drop',.6],[40.96,'buzz',1.0],[41.0,'glitch',.8],[41.0,'gasp',.6],[43.0,'error',.6],
 [45.1,'whoosh',.8],[45.3,'heartbeat',.7],[46.8,'riser',.4],[48.0,'pop',.7],[48.72,'swirl',.5],[50.24,'stamp',.7],[52.44,'swirl',.5],[52.9,'bubble',.5],[54.8,'buzz',1.0],[54.82,'boom',.6],[54.9,'glitch',.7],
 [56.6,'whoosh',.5],[57.92,'ding',.6],[59.5,'pop',.6],[61.52,'alarm',.3],[62.2,'drop',.5],
 [63.8,'whoosh',.5],[64.0,'spotlight',.7],[67.68,'pop',.7],[67.9,'pop',.7],[68.56,'pop',.9],[69.2,'click',1.2],[69.26,'smallwin',.8],
];
