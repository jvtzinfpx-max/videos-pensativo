const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [6.6,1500,560,1,.7],[12.8,1500,540,1.04,1.0],[17.0,1500,560,1,.6],
 [18.3,3000,560,1,.7],
 [26.1,4500,560,1,.7],
 [33.4,6000,560,1,.7],
 [41.2,7500,560,1,.7],
 [53.9,9000,560,1,.7],[60.4,9000,580,1.04,2.0],
 [65.1,10500,560,1,.7],
];
const PUNCH=[[5.33,.06],[10.43,.04],[12.8,.06],[15.52,.05],[17.6,.04],[23.64,.06],[25.16,.05],[31.52,.05],[36.16,.05],[39.2,.05],[42.56,.05],[47.88,.06],[52.72,.04],[60.4,.06],[68.04,.04],[68.72,.04],[69.6,.05]];
const SHAKE=[[23.64,.5,5],[47.88,.5,5],[12.8,.4,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.24,'E SE VOCÊ ACORDASSE','NUM MUNDO ONDE...',2.32],[3.28,'TODA MENTIRA QUE VOCÊ CONTA','VIRA VERDADE?',5.33],
 [6.77,'VOCÊ COMEÇA PEQUENO'],[8.08,'PERGUNTAM','A SUA ALTURA',8.68],[9.6,'VOCÊ DIZ:','"1,80"',10.43],[11.6,'NA MESMA HORA...'],[12.44,'VOCÊ ESTICA'],[13.64,'DE 1,70','PRA 1,80',15.12],[16.52,'E A SUA CALÇA','FICA CURTA',17.32],
 [18.4,'AÍ VOCÊ SE EMPOLGA'],[19.84,'VOCÊ OLHA PRO CELULAR','"EU GANHEI NA LOTERIA"',21.49],[23.0,'O CELULAR APITA'],[24.27,'O SEU NÚMERO','FOI SORTEADO',24.92],
 [26.12,'NO TRABALHO, VOCÊ DIZ:','"VOU SER PROMOVIDO"',27.63],[30.04,'NO DIA SEGUINTE...'],[31.12,'UMA SALA','COM O SEU NOME NA PORTA',31.84],
 [33.52,'VOCÊ DIZ','QUE FALA INGLÊS',34.04],[35.08,'E DE REPENTE','ENTENDE TUDO',35.92],[37.56,'VOCÊ DIZ','QUE SABE DIRIGIR',38.0],[39.0,'E SAI DIRIGINDO','UM CARRO NOVO',39.52],
 [41.47,'MAS AÍ VOCÊ','COMETE UM ERRO',42.0],[43.28,'NO ALMOÇO, SEM PENSAR:','"TÔ MORRENDO DE FOME"',45.79],[47.4,'VEM UMA FOME','QUE NÃO PASSA COM NADA',48.92],[50.64,'AGORA, CUIDADO','COM CADA PALAVRA',51.68],
 [54.07,'A PARTE MAIS BONITA'],[56.04,'ALGUÉM PERGUNTA:','"TÁ TUDO BEM?"',57.12],[58.2,'VOCÊ RESPONDE:','"TÁ TUDO BEM"',59.36],[60.4,'PRONTO'],[61.08,'FICA TUDO BEM','DE VERDADE',62.0],[63.04,'A SUA VIDA INTEIRA','SE ARRUMA',64.24],
 [65.33,'ENTÃO ME DIZ...'],[66.24,'QUAL VOCÊ CONTARIA PRIMEIRO?'],[69.6,'ME SEGUE','PRA VER MAIS',70.04],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function bal(x,y,txt,t,a,b,opt={}){if(t<a||t>b+.3)return '';const [o,s]=ap(t,a,b);return G(x,y,s,o,balloon(txt,1,opt))}
// A: opener
function sA(t){const X=0;let h=floor(X);
  h+=person(X-150,FY,t,{op:ap(t,.1)[0],ring:t>5.33?ease(seg(t,5.33,5.8))*.8:0});
  if(t>3.52){const [o,s]=ap(t,3.52);const sc=1-Math.abs(Math.sin(Math.PI*seg(t,5.15,5.55)))*0.9;
    h+=G(X+110,470,s,o,`<g transform="scale(${sc.toFixed(3)} 1)">`+(t<5.35?balloon('MENTIRA',1,{size:26,dashed:true}):balloon('VERDADE',1,{size:26,col:'#050505',fill:GOLD}))+'</g>');
    if(t>5.35)h+=N(X+110,470,1,1,sparkle(t,1-seg(t,6.0,6.8)*.5,130))}
  if(t>1.68&&t<3.4){const [o,s]=ap(t,1.68,3.2);h+=G(X+200,520,s,o,earth(t,1))}
  return h}
// B: height 1,70 -> 1,80, pants too short
function sB(t){const X=1500;let h=floor(X);
  const grow=ease(seg(t,12.8,15.6));const sc=lerp(.88,1.0,grow);
  // ruler: base FY, 1,50 at FY ... mark spacing 100px per 10cm; person height px = 191*sc; map 1,70 -> FY-200, 1,80 -> FY-300 => scale ruler visually
  h+=G(X+40,FY,1,ap(t,6.8)[0],ruler(seg(t,6.8,7.6),t>15.52?1.8:(t>13.64?1.7:-1)));
  const ph=lerp(200,300,grow);const s=ph/191;
  h+=person(X-80,FY,t,{op:ap(t,6.9)[0],s,ring:t>12.8&&t<16?.6:0});
  // head marker line
  if(t>13.6){h+=G(0,0,1,ap(t,13.6)[0],`<path d="M${X-130} ${(FY-ph).toFixed(1)} L${X+40} ${(FY-ph).toFixed(1)}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 8"/>`)}
  // the asker
  h+=person(X+330,FY,t,{op:ap(t,7.4,11.2)[0],s:.85});
  h+=bal(X+300,FY-280,'QUAL SUA ALTURA?',t,8.08,9.8,{size:16,tail:-1});
  h+=bal(X-60,FY-ph-80,'1,80',t,10.43,12.6,{size:24,tail:-1});
  if(t>12.8&&t<15.6)h+=N(X-80,FY-ph-30,1,1,sparkle(t,.8,60));
  // pants short at the end
  if(t>16.52){const [o]=ap(t,16.52);const top=FY-ph*.38,bot=FY-ph*.12;h+=G(0,0,1,o,`<path d="M${X-80-ph*.21} ${top.toFixed(1)} L${X-80+ph*.21} ${top.toFixed(1)} L${X-80+ph*.21} ${bot.toFixed(1)} L${X-80+2} ${bot.toFixed(1)} M${X-80-2} ${bot.toFixed(1)} L${X-80-ph*.21} ${bot.toFixed(1)} Z" stroke="${BLUE}" stroke-width="5" fill="${BLUE}" fill-opacity=".35"/>`)+G(X-80+ph*.21+90,bot-10,ap(t,17.3)[1],ap(t,17.3)[0],I.pill('CURTA!',{size:16}))}
  return h}
// C: lottery
function sC(t){const X=3000;let h=floor(X);
  h+=person(X-280,FY,t,{op:ap(t,18.4)[0],ring:t>24.9?.8:0,dollars:t>25.2?ease(seg(t,25.2,25.8)):0});
  const ring=t>23.0&&t<24.3;const sh=ring?Math.sin(t*50)*4:0;
  if(t>19.84){const [o,s]=ap(t,19.84);const inner=(t>23.0?T(0,-80,'LOTERIA',16,{w:900,ls:4,col:GOLD,filt:''}):'')+(t>24.27?`<g transform="translate(0 -20) scale(.62)">${lotteryBalls(t,seg(t,24.27,25.2))}</g>`+T(0,40,'SORTEADO!',20,{w:900,ls:2,col:GOLD,filt:''}):'');
    h+=G(X+80+sh,560,s,o,phoneP(seg(t,19.84,20.4),inner));
    if(ring)h+=G(X+80,560,1,1,`<path d="M120 -80 Q140 -60 120 -40 M140 -100 Q170 -60 140 -20" ${LS} stroke-width="3"/>`)}
  h+=bal(X-150,FY-310,'GANHEI NA LOTERIA',t,21.49,23.4,{size:18});
  if(t>25.16)h+=N(X,560,1,1,confetti(t,1-seg(t,25.8,26.3)*.5,0,0,800));
  return h}
// D: promotion — office with your name
function sD(t){const X=4500;let h=floor(X);
  if(t<30.0){h+=person(X+250,FY,t,{op:ap(t,26.2,29.8)[0],s:.95})+tieOn(X+250,FY,.95,ap(t,26.2,29.8)[0]);h+=G(X+250,FY+40,1,ap(t,26.2,29.8)[0],T(0,0,'CHEFE',16,{w:800,ls:4,filt:''}));
    h+=person(X-200,FY,t,{op:ap(t,26.2,29.8)[0]});h+=bal(X-60,FY-310,'VOU SER PROMOVIDO',t,27.63,29.8,{size:18})}
  if(t>30.0){if(t<31.1){const [o,s]=ap(t,30.0,30.9);h+=G(X,520,s,o,`<rect x="-60" y="-60" width="120" height="120" rx="10" stroke="${W}" stroke-width="4" fill="none"/>`+T(0,-30,'DIA',14,{w:800,ls:4,col:'#A8A8A8',filt:''})+T(0,32,'+1',44,{w:900,ls:1,filt:''}))}
    if(t>31.0){const [o]=ap(t,31.0);h+=G(X+120,FY,1,o,officeDoor(seg(t,31.0,31.8),t>32.4?ease(seg(t,32.4,33.0)):0));const wx=lerp(X-300,X+100,eio(seg(t,32.4,33.3)));h+=person(wx,FY,t,{op:o,ring:.6});if(t>32.0)h+=N(X+120,FY-290,1,1,sparkle(t,.7,110))}}
  return h}
// E: speaks English, drives a new car
function sE(t){const X=6000;let h=floor(X);
  if(t<37.5){const o=ap(t,33.5,37.3)[0];h+=person(X-200,FY,t,{op:o,ring:t>36.16?.7:0});
    h+=bal(X-60,FY-310,'EU FALO INGLÊS',t,34.16,35.2,{size:18});
    const msgs=['HELLO!','HOW ARE YOU?','NICE TO MEET YOU'];msgs.forEach((m,i)=>{h+=bal(X+230,440+i*95,m,t,35.2+i*.35,37.2,{size:16,tail:-1})});
    if(t>36.16)h+=G(X-200,FY-260,ap(t,36.16,37.2)[1],ap(t,36.16,37.2)[0],I.check(.8))}
  if(t>37.5){const o=ap(t,37.5)[0];const drive=t<39.2?0:eio(seg(t,39.2,41.0));const cx=lerp(X-120,X+700,drive);
    h+=bal(X-60,FY-310,'EU SEI DIRIGIR',t,37.56,39.1,{size:18});
    h+=G(cx,FY,1,o,convertible(t,seg(t,37.8,38.6))+speedLines(t,drive>0?1:0))+person(cx-60,FY-40,t,{op:o,s:.55,ring:.5})}
  return h}
// F: the error — "tô morrendo de fome"
function sF(t){const X=7500;let h=floor(X);
  h+=person(X-220,FY,t,{op:ap(t,41.3)[0],dim:t>42.56&&t<44?.25:0});
  h+=G(X+60,FY-150,1,ap(t,43.3)[0],`<path d="M-140 0 L140 0 M-110 0 L-110 150 M110 0 L110 150" ${LS} stroke-width="5"/>`);
  const ate=t>47.88?Math.floor((t-47.88)*3):0;const n=Math.min(6,ate);
  for(let i=0;i<n;i++)h+=G(X+150,FY-158-i*10,.6,1,plate(t,1,0));
  if(t>43.3){const food=t<47.88?1:1-(((t-47.88)*3)%1);h+=G(X+20,FY-158,1,ap(t,43.3)[0],plate(t,seg(t,43.3,43.9),food))}
  h+=bal(X-110,FY-320,'TÔ MORRENDO DE FOME',t,45.79,47.6,{size:17});
  if(t>47.88&&t<50.6){const q=((t-47.88)*1.6)%1;h+=G(X-130,FY-160,1,1-q,T(0,0,'RONC!',22,{w:900,ls:3,col:GOLD,filt:''}))}
  if(t>48.9&&t<50.6){h+=G(X+330,FY-260,ap(t,48.9,50.4)[1],ap(t,48.9,50.4)[0],I.pill('NÃO PASSA',{size:16}))}
  if(t>50.64){const [o,s]=ap(t,50.64);h+=G(X-110,FY-320,s,o,balloon('            ',1,{size:17,col:GOLD}))+G(X-110,FY-320,1,o,zipper(seg(t,51.0,52.4)))}
  return h}
// G: "tá tudo bem" — everything becomes fine
function sG(t){const X=9000;let h=floor(X);
  const k=ease(seg(t,60.4,62.0));
  if(k>0)h+=G(X+330,450,1,1,sunRise(t,k));
  if(k>0){for(let i=0;i<7;i++){h+=G(X-480+i*160,FY,1,1,sprout(t,ease(seg(t,61.2+i*.15,62.2+i*.15))))}}
  h+=person(X-170,FY,t,{op:ap(t,54.1)[0],dim:k>0?0:.3,ring:.8*k});
  h+=person(X+220,FY,t,{op:ap(t,54.4)[0],s:.9});
  h+=bal(X+240,FY-290,'TÁ TUDO BEM?',t,57.12,58.6,{size:18,tail:-1});
  h+=bal(X-150,FY-300,'TÁ TUDO BEM',t,59.36,61.0,{size:20,col:'#050505',fill:GOLD});
  if(t>63.04){const [o,s]=ap(t,63.04);h+=G(X+30,450,s,o,I.check(1))}
  return h}
// H: question — height or lottery?
function sH(t){const X=10500;let h=floor(X);
  const sp=ease(seg(t,65.2,66.0));
  if(sp>0)h+=`<path d="M${X} 330 L${X+120} ${FY} L${X-120} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/>`;
  h+=person(X,FY,t,{op:ap(t,65.2)[0],ring:.6});
  if(t>68.04&&t<69.6){const [o,s]=ap(t,68.04,69.5);h+=G(X-250,590,s,o,`<g transform="scale(.5)">${ruler(1,1.8)}</g>`)+G(X-250,620,s,o,I.pill('ALTURA',{size:18}))}
  if(t>68.72&&t<69.6){const [o,s]=ap(t,68.72,69.5);h+=G(X+260,470,s*.8,o,lotteryBalls(t,1,[7,13,21]))+G(X+260,620,s,o,I.pill('LOTERIA',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GOLD}" stroke-width="4"`))}
  if(t>69.6){const cl=t>70.2;const [o3,s3]=ap(t,69.6);const pul=cl?1+.06*Math.sin((t-70.2)*8)*Math.exp(-(t-70.2)*2):1;
    h+=G(X,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,7.4],[sB,5.9,19.1],[sC,17.6,26.9],[sD,25.4,34.2],[sE,32.7,42.0],[sF,40.5,54.7],[sG,53.2,65.9],[sH,64.4,99]];
const TOTAL=72.2;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,41.2,41.6))*(1-ease(seg(t,53.6,54.0)))*.35, (t>54&&t<60.4?.3:0)*(1-ease(seg(t,60.4,61.2))), ease(seg(t,65.2,66.0))*.45);
  const flash=(t>5.33&&t<5.7?(1-seg(t,5.33,5.7))*.12:0)+(t>25.16&&t<25.5?(1-seg(t,25.16,25.5))*.1:0)+(t>60.4&&t<61.0?(1-seg(t,60.4,61.0))*.14:0);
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
 [0.1,'pop',.5],[1.68,'pop',.4],[3.52,'pop',.7],[5.15,'whoosh',.4],[5.33,'sparkle',.8],[5.36,'ding',.7],
 [6.6,'whoosh',.6],[8.08,'pop',.6],[10.43,'pop',.7],[12.8,'grow',.9],[13.0,'creak',.5],[15.52,'ding',.8],[16.52,'rip',.6],[17.3,'pop',.6],
 [18.3,'whoosh',.6],[19.84,'pop',.5],[21.49,'pop',.6],[23.0,'notif',1.0],[23.4,'notif',.8],[24.27,'reels',.6],[25.16,'chaching',1.0],[25.2,'firework',.6],
 [26.1,'whoosh',.6],[27.63,'pop',.6],[30.0,'flip',.6],[31.0,'pop',.5],[32.0,'sparkle',.6],[32.4,'door',.7],[33.0,'smallwin',.7],
 [33.4,'whoosh',.6],[34.16,'pop',.6],[35.2,'pop',.5],[35.55,'pop',.5],[35.9,'pop',.5],[36.16,'ding',.7],[37.56,'pop',.6],[37.8,'keyjingle',.6],[39.2,'planewhoosh',.8],
 [41.2,'whoosh',.6],[41.47,'heartbeat',.5],[43.3,'pop',.5],[45.79,'pop',.7],[47.88,'swallow',.6],[48.3,'paperdrop',.4],[48.6,'binlid',.4],[48.9,'pop',.5],[50.64,'pop',.6],[51.0,'belt',.6],
 [53.9,'whoosh',.6],[57.12,'pop',.6],[59.36,'pop',.7],[60.4,'riser',.5],[60.9,'sparkle',.8],[61.2,'grow',.6],[63.04,'smallwin',.7],
 [65.1,'whoosh',.5],[65.2,'spotlight',.7],[68.04,'pop',.7],[68.72,'pop',.7],[69.6,'pop',.9],[70.2,'click',1.2],[70.26,'smallwin',.8],
];
