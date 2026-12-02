const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [7.9,1500,560,1,.7],[11.6,1500,560,1.08,2.5],[15.6,1500,560,1,.5],
 [16.4,3000,560,1,.7],
 [22.4,4500,560,1,.7],
 [27.8,6000,560,1,.7],[33.4,6700,560,1,.8],
 [37.4,8200,560,1,.7],
 [45.6,9700,560,1,.7],
 [59.5,11200,560,1,.7],
 [65.3,12700,560,1,.7],[66.3,12700,580,1.04,2.0],
];
const PUNCH=[[6.32,.07],[14.56,.06],[15.76,.06],[21.36,.05],[25.0,.05],[26.0,.04],[31.12,.06],[35.0,.04],[39.12,.05],[44.16,.04],[51.4,.05],[54.44,.05],[57.4,.04],[60.8,.05],[62.08,.04],[68.24,.04],[68.88,.04],[69.76,.05]];
const SHAKE=[[6.32,.5,5],[3.6,.4,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.28,'E SE VOCÊ ACORDASSE','DE MANHÃ...',2.36],[3.28,'COM UMA NOTIFICAÇÃO','DO BANCO',4.24],[5.2,'VOCÊ RECEBEU','R$ 1 BILHÃO',6.08],
 [8.08,'VOCÊ ESFREGA O OLHO'],[9.44,'ABRE O APLICATIVO'],[10.64,'CONTA OS ZEROS...'],[14.04,'9 ZEROS'],[15.48,'É REAL'],
 [16.61,'PRIMEIRA COISA:'],[17.4,'VOCÊ QUITA','A CASA DA SUA MÃE',18.08],[19.04,'AS DÍVIDAS DA FAMÍLIA'],[20.59,'TUDO','EM 5 MINUTOS',21.16],
 [22.54,'VOCÊ LIGA PRO CHEFE'],[23.92,'E FALA:','"NÃO VOU MAIS TRABALHAR"',24.46],[25.72,'E DESLIGA','ANTES DELE RESPONDER',26.4],
 [27.84,'DE TARDE...'],[28.72,'VOCÊ ENTRA NUMA LOJA','DE CHINELO',30.0],[30.8,'E SAI DIRIGINDO','O CARRO MAIS CARO',31.68],[33.52,'À NOITE...'],[34.36,'UMA MANSÃO COM PISCINA','DE FRENTE PRO MAR',35.44],
 [37.52,'NA SEMANA SEGUINTE'],[38.48,'VOCÊ COMPRA','UM JATINHO',39.0],[39.97,'CAFÉ DA MANHÃ','EM PARIS',40.587],[41.4,'NO OUTRO DIA','ALMOÇO EM DUBAI',42.28],[43.56,'SEM PEDIR PERMISSÃO','PRA NINGUÉM',44.16],
 [45.74,''],[48.76,'MESMO GASTANDO TUDO ISSO','O DINHEIRO NÃO ACABA',50.52],[52.4,'SÓ O RENDIMENTO','JÁ TE PAGA MILHÕES POR MÊS',53.8],[56.0,'VOCÊ GASTA...'],[57.08,'E ELE CRESCE DE NOVO','SOZINHO',58.6],
 [59.73,'VOCÊ PODIA','COMPRAR UMA ILHA',60.16],[61.44,'DAR 1 MILHÃO','PRA CADA AMIGO',62.08],[63.92,'E AINDA','IA SOBRAR',64.48],
 [65.56,'ENTÃO ME DIZ...'],[66.4,'QUAL SERIA','A SUA PRIMEIRA COMPRA?',66.84],[69.76,'ME SEGUE','PRA VER MAIS',70.24],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function bal(x,y,txt,t,a,b,opt={}){if(t<a||t>b+.3)return '';const [o,s]=ap(t,a,b);return G(x,y,s,o,balloon(txt,1,opt))}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
// A: wake up with bank notification
function sA(t){const X=0;let h=floor(X);
  h+=G(X-150,FY,1,ap(t,.05)[0],bedSide(seg(t,.05,.7)));
  const up=ease(seg(t,3.6,4.2));h+=`<g transform="translate(${X-190} ${FY-90}) rotate(${lerp(-80,0,up).toFixed(1)}) translate(${-(X-190)} ${-(FY-90)})">`+person(X-190,FY-90,t,{op:ap(t,.2)[0],s:.75,ring:t>6.32?.8:0})+'</g>';
  if(t<3.6)h+=N(X-280,FY-200,1,1,zzz(t,ap(t,.4,3.4)[0]));
  if(t>3.3){const dy=lerp(-90,0,back(seg(t,3.3,3.8)));const [o]=ap(t,3.3);h+=G(X+60,420+dy,1,o,notifBanner(1,'BANCO',t>5.2?'VOCÊ RECEBEU R$ 1.000.000.000':'NOVA NOTIFICAÇÃO'))}
  if(t>6.32)h+=N(X+60,420,1,1,sparkle(t,1-seg(t,7.0,7.8)*.5,200));
  return h}
// B: counts the zeros — it's real
function sB(t){const X=1500;let h='';
  const inner=T(0,-70,'SALDO',16,{w:800,ls:5,col:'#A8A8A8',filt:''})+(t>10.64?zerosTxt(t):T(0,-20,'R$ 1.000.000.000',19,{w:900,ls:1,col:GOLD,filt:''}))+(t>15.76?T(0,50,'✓ CONFIRMADO',16,{w:900,ls:2,col:GREEN,filt:''}):'');
  h+=G(X,580,1.5,ap(t,8.0)[0],phoneP(seg(t,8.0,8.6),inner));
  if(t>8.08&&t<9.6){const q=Math.sin(t*20);h+=G(X-260,460,1,ap(t,8.08,9.4)[0],`<path d="M-30 0 Q0 ${-20+q*6} 30 0 Q0 ${20-q*6} -30 0 Z" ${LS} stroke-width="4"/><circle r="8" fill="${W}"/>`)}
  if(t>15.76){h+=G(X+290,420,ap(t,15.76)[1],ap(t,15.76)[0],I.check(1.2))}
  return h}
function zerosTxt(t){const full='R$ 1.000.000.000';let lit=0;const marks=[11.76,12.4,13.12,13.5,13.8,14.04,14.2,14.36,14.56];marks.forEach(m=>{if(t>m)lit++});
  let s='';let zi=0;const chars=full.split('');let out='';chars.forEach(c=>{if(c==='0'){zi++;const on=(9-zi)<lit;out+=`<tspan fill="${on?GOLD:'#666'}">0</tspan>`}else out+=`<tspan fill="${GOLD}">${c}</tspan>`});
  return `<text x="0" y="-20" font-size="19" font-weight="900" letter-spacing="1" text-anchor="middle">${out}</text>`+(lit>0?T(0,14,lit+' ZEROS',15,{w:900,ls:3,col:W,filt:''}):'')}
// C: pays off mom's house, family debts — 5 minutes
function sC(t){const X=3000;let h=floor(X);
  h+=G(X+120,FY,1,ap(t,16.5)[0],house(seg(t,16.5,17.3),t>18.08?ease(seg(t,18.08,18.5)):0));
  h+=person(X-300,FY,t,{op:ap(t,16.6)[0],ring:.5});
  h+=person(X+330,FY,t,{op:ap(t,17.4)[0],s:.8});
  if(t>19.2){for(let i=0;i<6;i++){const q=seg(t,19.6+i*.12,20.8+i*.12);h+=G(X-80+(i%3)*90+q*260,520+Math.floor(i/3)*60-q*90,1,ap(t,19.2)[0]*(1-q),bill(t,i))}}
  if(t>21.2){const [o,s]=ap(t,21.2);h+=G(X-300,420,s,o,`<circle r="46" stroke="${W}" stroke-width="4" fill="none"/><path d="M0 0 L0 -32 M0 0 L22 10" ${LS} stroke-width="4"/>`)+G(X-300,500,1,o,T(0,0,'5 MIN',22,{w:900,ls:3,col:GREEN,filt:''}))}
  return h}
// D: calls the boss — quits — hangs up
function sD(t){const X=4500;let h=floor(X);
  h+=person(X-200,FY,t,{op:ap(t,22.5)[0],ring:t>25.72?.7:0});
  h+=G(X-130,FY-140,.45,ap(t,22.8)[0],phoneP(1,''));
  h+=person(X+280,FY,t,{op:ap(t,23.0)[0],s:.9})+tieOn(X+280,FY,.9,ap(t,23.0)[0])+G(X+280,FY+40,1,ap(t,23.0)[0],T(0,0,'CHEFE',16,{w:800,ls:4,filt:''}));
  h+=bal(X-40,FY-320,'NÃO VOU MAIS TRABALHAR',t,24.46,26.6,{size:16});
  if(t>25.84){h+=G(X-130,FY-260,ap(t,25.84)[1],ap(t,25.84)[0],hangup())}
  if(t>26.4&&t<27.8){h+=bal(X+300,FY-280,'MAS...',t,26.4,27.6,{size:18,tail:-1})}
  return h}
// E: car shop in flip-flops; mansion by the sea
function sE(t){const X=6000;let h=floor(X,FY,1,1400);
  if(t<33.6){const drive=t<31.12?0:eio(seg(t,31.12,33.2));const cx=lerp(X+40,X+800,drive);
    h+=G(X+100,FY,.6,ap(t,28.0,33.0)[0],`<path d="M-300 0 L-300 -320 L300 -320 L300 0" ${LS} stroke-width="4"/>`+T(0,-280,'CONCESSIONÁRIA',22,{w:900,ls:4,filt:''}));
    if(t<31.12){const wk=eio(seg(t,28.72,30.6));const px=lerp(X-500,X-160,wk);h+=person(px,FY,t,{op:ap(t,28.0)[0]})+chinelo(px,FY+6,ap(t,30.0)[0]);if(t>30.0)h+=G(px,FY+40,1,ap(t,30.0)[0],T(0,0,'CHINELO',14,{w:800,ls:4,col:BLUE,filt:''}))}
    h+=G(cx,FY,1,ap(t,28.5)[0],convertible(t,seg(t,28.6,29.4))+(drive>0?speedLines(t,1):''));if(t>31.12)h+=person(cx-60,FY-40,t,{op:1,s:.55,ring:.6});
    if(t>32.0&&t<33.4){h+=G(X+300,440,ap(t,32.0,33.2)[1],ap(t,32.0,33.2)[0],I.pill('O MAIS CARO',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GOLD}" stroke-width="4"`))}}
  if(t>33.4){const X2=X+700;const [o]=ap(t,33.5);h+=G(X2-80,FY-40,1,o,mansion(t,seg(t,34.36,35.4)))+G(X2+50,FY+60,1,o,seaWaves(t,1000,0));
    h+=G(X2+300,400,.6,o,moon(t,seg(t,33.6,34.2)));h+=person(X2+250,FY-40,t,{op:ap(t,35.4)[0],s:.7,ring:.6})}
  return h}
// F: private jet — Paris, Dubai — no permission
function sF(t){const X=8200;let h=floor(X);
  const fx=t<39.12?X+800:lerp(X-500,X+600,seg(t,39.12,45.4));const fy=430+Math.sin(t*1.5)*10;
  if(t>39.97){const [o,s]=ap(t,39.97,42.0);h+=G(X-260,FY,s,o,eiffel(seg(t,39.97,40.6)))+G(X-260,FY+40,1,o,T(0,0,'PARIS',16,{w:800,ls:5,filt:''}))}
  if(t>42.28){const [o,s]=ap(t,42.28);h+=G(X+260,FY,s,o,dubaiTower(seg(t,42.28,42.9)))+G(X+260,FY+40,1,o,T(0,0,'DUBAI',16,{w:800,ls:5,filt:''}))}
  if(t>38.48&&t<39.4){const [o,s]=ap(t,38.48,39.2);h+=G(X,560,s,o,jet(t,1))}
  if(t>39.12)h+=G(fx,fy,.75,1,jet(t,1))+G(fx,fy,1,1,`<path d="M-200 0 L-120 0" stroke="${W}" stroke-width="3" stroke-dasharray="10 10" opacity=".5"/>`);
  if(t>43.56){h+=G(X,560,ap(t,43.56)[1],ap(t,43.56)[0],I.pill('SEM PEDIR PERMISSÃO',{fill:true,size:18}))}
  return h}
// G: twist — money never ends, it grows back
function sG(t){const X=9700;let h='';
  if(t<48.7){const [o]=ap(t,45.75,48.5);const l=['E AÍ VEM A PARTE','QUE QUASE NINGUÉM','PENSA'];const st=[45.75,46.4,47.4];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],48.5)[1],o,T(0,0,typed(s,st[i],t,32),i==2?50:40,{w:900,ls:4,filt:''}))})}
  if(t>48.7){h+=floor(X);const o=ap(t,48.7)[0];
    // balance: drops when spending (49-51.4) then regrows at 52.4+ and again 56-58
    let v=1;if(t>49.0)v=1-.08*ease(seg(t,49.0,50.4));if(t>52.4)v=lerp(.92,1,ease(seg(t,52.4,54.4)));if(t>56.0)v=1-.06*ease(seg(t,56.0,56.9));if(t>57.08)v=lerp(.94,1,ease(seg(t,57.08,58.4)));
    h+=G(X,470,1,o,balanceBar(v,seg(t,48.8,49.4)));
    if(t>49.0&&t<51.0){for(let i=0;i<5;i++){const q=seg(t,49.0+i*.2,50.2+i*.2);h+=G(X+150+q*200,470-q*80,1,1-q,coinG(t,i))}}
    if(t>52.4){for(let i=0;i<6;i++){const q=((t-52.4)*.8+i/6)%1;h+=G(X-300+i*20,FY-q*260,1,(1-q)*(t>58.6?1-seg(t,58.6,59.3):1),coinG(t,i))}h+=G(X-300,FY+40,1,ap(t,52.4)[0],T(0,0,'RENDIMENTO',16,{w:800,ls:4,col:GREEN,filt:''}))}
    if(t>54.44){h+=G(X+260,620,ap(t,54.44)[1],ap(t,54.44)[0],T(0,0,'+ MILHÕES',40,{w:900,ls:2,col:GREEN,filt:''})+T(0,36,'TODO MÊS',16,{w:800,ls:5,filt:''}))}
    h+=person(X-40,FY,t,{op:ap(t,49.0)[0],s:.8,dollars:t>52.4?.8:0})}
  return h}
// H: island, 1 million for each friend, still left over
function sH(t){const X=11200;let h='';
  if(t<61.44){h+=G(X,700,1,ap(t,59.6,61.2)[0],island(t,seg(t,59.8,60.8)))+person(X+10,640,t,{op:ap(t,60.4,61.2)[0],s:.5,ring:.5})}
  if(t>61.44){h+=floor(X);for(let i=0;i<5;i++){const x=X-400+i*200;const a=61.6+i*.15;h+=person(x,FY,t,{op:ap(t,a)[0],s:.75,ph:i});if(t>62.08+i*.15){const q=seg(t,62.08+i*.15,62.7+i*.15);h+=G(x,lerp(380,FY-210,q),1,ap(t,62.08+i*.15)[0],moneyBag(1))}}
    if(t>63.92){h+=G(X,420,ap(t,63.92)[1],ap(t,63.92)[0],I.pill('E AINDA SOBRA',{fill:true,size:20}))}}
  return h}
// I: car or mansion?
function sI(t){const X=12700;let h=floor(X);
  const sp=ease(seg(t,65.4,66.2));
  if(sp>0)h+=`<path d="M${X} 330 L${X+120} ${FY} L${X-120} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/>`;
  h+=person(X,FY,t,{op:ap(t,65.4)[0],ring:.6,dollars:.6});
  if(t>68.24&&t<69.8){const [o,s]=ap(t,68.24,69.6);h+=G(X-300,FY-20,s*.7,o,convertible(t,1))+G(X-300,560,s,o,I.pill('CARRO',{size:18}))}
  if(t>68.88&&t<69.8){const [o,s]=ap(t,68.88,69.6);h+=G(X+300,FY-30,s*.45,o,mansion(t,1))+G(X+300,560,s,o,I.pill('MANSÃO',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GOLD}" stroke-width="4"`))}
  if(t>69.76){const cl=t>70.4;const [o3,s3]=ap(t,69.76);const pul=cl?1+.06*Math.sin((t-70.4)*8)*Math.exp(-(t-70.4)*2):1;
    h+=G(X,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,8.7],[sB,7.2,17.2],[sC,15.7,23.2],[sD,21.7,28.6],[sE,27.0,38.2],[sF,36.7,46.4],[sG,44.9,60.3],[sH,58.8,66.1],[sI,64.6,99]];
const TOTAL=72.3;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.35*(1-ease(seg(t,3.3,3.9))), ease(seg(t,45.6,46.0))*(1-ease(seg(t,48.5,48.9)))*.6, ease(seg(t,65.4,66.2))*.45);
  const flash=(t>6.32&&t<6.7?(1-seg(t,6.32,6.7))*.15:0)+(t>15.76&&t<16.1?(1-seg(t,15.76,16.1))*.1:0)+(t>31.12&&t<31.4?(1-seg(t,31.12,31.4))*.08:0);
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
 [0.1,'pop',.4],[3.3,'notif',1.0],[3.6,'gasp',.5],[5.2,'notif',.8],[6.32,'chaching',1.0],[6.4,'sparkle',.7],
 [7.9,'whoosh',.6],[8.08,'swirl',.3],[9.44,'click',.6],[11.76,'tap',.8],[12.4,'tap',.8],[13.12,'tap',.8],[13.5,'tap',.7],[13.8,'tap',.7],[14.04,'tap',.7],[14.2,'tap',.7],[14.36,'tap',.7],[14.56,'tap',.8],[15.76,'smallwin',.9],
 [16.4,'whoosh',.6],[16.6,'pop',.5],[18.08,'stamp',.9],[19.6,'paper',.6],[20.0,'paper',.5],[21.2,'ding',.7],
 [22.4,'whoosh',.6],[22.8,'ring',.6],[24.46,'pop',.6],[25.84,'click',1.0],[25.9,'beep',.6],
 [27.8,'whoosh',.6],[28.72,'steps',.6],[30.0,'pop',.5],[31.12,'planewhoosh',.8],[32.0,'chaching',.6],[33.4,'whoosh',.5],[34.36,'grow',.5],[35.4,'sparkle',.5],
 [37.4,'whoosh',.6],[38.48,'pop',.6],[39.12,'planewhoosh',.9],[39.97,'pop',.6],[42.28,'pop',.6],[43.56,'stamp',.7],
 [45.6,'whoosh',.8],[45.75,'heartbeat',.6],[47.4,'riser',.4],[48.8,'pop',.5],[49.0,'coinstream',.5],[52.4,'coinstream',.7],[54.44,'chaching',.8],[57.08,'coinstream',.5],
 [59.5,'whoosh',.6],[59.8,'grow',.6],[61.44,'pop',.5],[62.08,'coinbag',.6],[62.4,'coinbag',.6],[62.7,'coinbag',.6],[63.92,'smallwin',.8],
 [65.3,'whoosh',.5],[65.4,'spotlight',.7],[68.24,'pop',.7],[68.88,'pop',.7],[69.76,'pop',.9],[70.4,'click',1.2],[70.46,'smallwin',.8],
];
