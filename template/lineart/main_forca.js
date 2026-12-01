const CAM=[
 [0,0,560,1.12,0],[0.3,0,560,1.0,4.0],
 [6.7,1500,560,1,.7],
 [20.0,3000,560,1,.7],[31.8,3000,560,1.04,1.0],
 [36.8,4500,560,1,.7],
 [47.8,6000,560,1,.7],
 [64.5,7500,560,1,.7],
 [75.3,9000,560,1,.7],[76.4,9000,580,1.04,2.0],
];
const PUNCH=[[3.04,.06],[4.4,.05],[8.08,.04],[12.52,.06],[16.72,.04],[18.6,.05],[20.27,.05],[28.4,.07],[35.52,.06],[38.8,.05],[41.52,.04],[45.44,.04],[50.08,.06],[56.48,.06],[61.84,.05],[65.0,.06],[67.56,.05],[81.68,.04],[83.04,.05]];
const SHAKE=[[28.4,.6,8],[35.52,.6,7],[56.48,.8,5],[12.52,.5,4],[50.08,.4,4]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.08,'PENSA COMIGO...'],[1.24,'E SE VOCÊ ACORDASSE','COM SUPER FORÇA?',3.04],[4.4,'10 VEZES','MAIS FORTE DO QUE HOJE',5.2],
 [7.0,'PRIMEIRO TESTE'],[8.08,'O CARRO','NA FRENTE DE CASA',8.64],[9.84,'UM CARRO POPULAR','PESA UNS 1.000 KG',10.76],[12.2,'VOCÊ LEVANTA','COM AS DUAS MÃOS',13.0],[14.36,'RECORDE MUNDIAL','DE LEVANTAMENTO DE PESO',15.44],[18.6,'VOCÊ FARIA','O DOBRO',19.04],
 [20.27,'MAS AÍ VEM O PROBLEMA'],[21.84,'SEUS MÚSCULOS','FICARAM MAIS FORTES',22.64],[24.12,'SÓ QUE OS OSSOS','CONTINUAM OS MESMOS',25.12],[26.8,'MÚSCULO FORTE DEMAIS','QUEBRA O PRÓPRIO OSSO',28.4],[30.2,'ISSO ACONTECE','DE VERDADE',30.8],[31.84,'NUM CHOQUE ELÉTRICO FORTE'],[33.44,'OS MÚSCULOS APERTAM','TANTO QUE QUEBRAM OSSOS',34.6],
 [37.0,'POR ISSO','SEU CÉREBRO TEM UM FREIO',37.68],[39.68,'NO DIA A DIA'],[40.52,'A GENTE USA SÓ','65% DA FORÇA',41.52],[44.68,'O RESTO','FICA TRANCADO',45.25],[46.36,'PRA PROTEGER','O SEU CORPO',47.0],
 [47.99,'NUMA EMERGÊNCIA...'],[49.8,'ESSE FREIO AFROUXA'],[51.52,'NOS ESTADOS UNIDOS'],[52.72,'UM HOMEM','CHAMADO TOM BOYLE',53.36],[54.16,'VIU UM MENINO','PRESO EMBAIXO DE UM CARRO',54.8],[56.48,'E LEVANTOU O CARRO'],[58.08,'O BASTANTE','PRA TIRAR O MENINO DE LÁ',58.2],[59.6,'DEPOIS...'],[60.48,'PERCEBEU QUE QUEBROU','8 DENTES',61.84],[62.8,'DE TANTO','APERTAR A BOCA',63.36],
 [64.7,''],[67.56,'VOCÊ JÁ TEM','UM PEDAÇO DESSA SUPER FORÇA',68.56],[70.64,'ELA SÓ FICA GUARDADA'],[72.08,'SEU CORPO NÃO AGUENTARIA','USAR TUDO O TEMPO TODO',72.88],
 [75.49,'ENTÃO ME DIZ...'],[76.48,'VOCÊ IA QUERER','A SUPER FORÇA',77.36],[78.52,'MESMO COM O RISCO','DE QUEBRAR OS PRÓPRIOS OSSOS?',79.68],[83.04,'ME SEGUE','PRA VER MAIS',83.52],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function qmark(x,y,t,o,s=1){return G(x,y+Math.sin(t*4)*6,s,o,T(0,16,'?',54,{w:900,ls:0,filt:''}))}
function pillC(txt,col,size=18,fill=false){return I.pill(txt,{size,fill}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`)}
// A: wake up with super strength
function sA(t){const X=0;let h=floor(X);
  const pw=ease(seg(t,3.04,3.6));const sc=1+.12*pw;
  h+=N(X,FY-110,1,1,energyRings(t,pw*(t<6.6?1:0),70));
  h+=person(X,FY,t,{op:ap(t,.1)[0],s:sc,ring:pw*.8});
  if(t>1.3&&t<3.1)h+=qmark(X+150,FY-260,t,ap(t,1.3,2.9)[0],.9);
  if(t>3.04){for(let i=0;i<4;i++){const a=t*1.4+i*Math.PI/2;h+=G(X+Math.cos(a)*120,FY-120+Math.sin(a)*36,.7*pw,pw,boltG(1))}}
  if(t>4.4){const [o,s]=ap(t,4.4,6.6);const n=Math.max(1,Math.round(10*ease(seg(t,4.4,5.4))));h+=G(X+240,FY-240,s,o,T(0,20,n+'X',64,{w:900,ls:2,col:GOLD,filt:''}))}
  return h}
// B: lift a 1,000 kg car — world record 510 kg — you'd do double
function sB(t){const X=1500;let h=floor(X);
  const lift=t<12.52?0:eio(seg(t,12.52,13.4));const drop=t>14.2?eio(seg(t,14.2,14.7)):0;
  const lifted=lift*(1-drop);
  const cin=eio(seg(t,8.08,9.0));const cx=lerp(X+800,X+40,cin);
  const pX=X-40;
  // car moves left to above the person when lifted
  const carX=lerp(cx,pX,lifted),carY=FY-lerp(0,172,lifted);
  const carShake=lifted>0&&lifted<1?Math.sin(t*40)*2:0;
  const hideCar=t>14.6?1-seg(t,14.6,14.9):1;
  if(t>8.0)h+=G(carX,carY+carShake,lifted>0?.85:1,ap(t,8.0)[0]*hideCar,sedan(t,seg(t,8.0,8.7),{spin:-t*8*(1-cin)}));
  if(t>9.84&&t<14.6){const [o,s]=ap(t,9.84,14.3);h+=G(carX+30,carY-190,s,o,weightTag('1.000 KG',seg(t,9.84,10.3),Math.sin(t*3)*4))}
  const px=lerp(X-320,pX,eio(seg(t,11.8,12.5)));
  if(t<14.6)h+=person(px,FY,t,{op:ap(t,6.9)[0]*hideCar,s:.85,ring:lifted*.8});
  // record barbell vs you
  if(t>14.5){const [o]=ap(t,14.5);const bp=seg(t,14.6,15.3);
    h+=G(X-170,FY-30,1,o,N(0,0,1,1,bar2('RECORDE',510,1000,ease(seg(t,16.6,17.6)),W,300)));
    h+=G(X-380,FY-60,.45,o*bp,barbell(t,1,.2))
    if(t>18.6){h+=G(X+170,FY-30,1,ap(t,18.6)[0],bar2('VOCÊ',1000,1000,ease(seg(t,18.6,19.4)),GOLD,300))}
    if(t>19.24){const [o2,s2]=ap(t,19.24);h+=G(X+320,FY-260,s2,o2,T(0,20,'2X',54,{w:900,ls:2,col:GOLD,filt:''}))}}
  return h}
// C: muscle stronger, bone the same — muscle breaks bone; electric shock
function sC(t){const X=3000,Y=600;let h='';
  const k=t<21.84?1:1+ease(seg(t,21.84,23.2));
  const sq=t>27.36&&t<28.6?1:0;
  const crack=t<28.4?0:ease(seg(t,28.4,28.7));const sep=t<28.4?0:8*ease(seg(t,28.4,28.8))*(t<30.0?1:1-seg(t,30.0,30.6));
  const reset=t>30.6;
  const crk=reset?0:crack;const sp=reset?0:sep;
  // second break with electric shock
  const crack2=t<35.52?0:ease(seg(t,35.52,35.8));const sep2=t<35.52?0:8*ease(seg(t,35.52,35.9));
  const sq2=t>34.08&&t<35.6?1:0;
  const C=reset?crack2:crk,S=reset?sep2:sp;
  h+=G(X,Y,1.3,ap(t,20.2)[0],muscle(t,k,1,sq||sq2)+bone(t,seg(t,20.3,21.0),C,S));
  if(t>21.84&&t<26.7){const [o,s]=ap(t,21.84,26.5);h+=G(X-130,Y-150,s,o,pillC('MÚSCULO +',RED,16))}
  if(t>24.72&&t<26.7){const [o,s]=ap(t,24.72,26.5);h+=G(X+150,Y-150,s,o,I.pill('OSSO = IGUAL',{size:16}))}
  if(C>0){h+=N(X,Y,1.3,C,crackLines(t,C))}
  if(t>28.5&&t<30.6){const [o,s]=ap(t,28.5,30.4);h+=G(X+200,Y+130,s,o,I.x(.9))}
  if(t>30.2&&t<31.8){const [o,s]=ap(t,30.2,31.6);h+=G(X,Y+150,s,o,I.pill('REAL',{fill:true,size:18}))}
  if(t>31.84){const [o]=ap(t,31.84);const fl=(Math.sin(t*25)>0?1:.4);const by=lerp(380,Y-60,ease(seg(t,31.84,32.4)));h+=G(X-40,by,1.2,o*(t>33.4&&t<35.6?fl:1),boltG(1.4));
    if(t>32.4&&t<36.4){for(let i=0;i<5;i++){const q=((t*3+i*.2)%1);h+=`<circle cx="${(X-200+i*100).toFixed(1)}" cy="${(Y-60+Math.sin(i*2+t*20)*20).toFixed(1)}" r="${(4*(1-q)+1).toFixed(1)}" fill="${GOLD}" opacity="${(1-q).toFixed(2)}"/>`}}}
  if(t>35.6){const [o,s]=ap(t,35.6);h+=G(X+200,Y+130,s,o,I.x(.9))}
  return h}
// D: the brain's brake — 65%, rest locked
function sD(t){const X=4500;let h='';
  const glow=t>38.8?.5+.5*Math.sin(t*5):0;
  h+=G(X-220,540,1,ap(t,36.9,48)[0],brainI(t,seg(t,37.0,37.8)));
  if(t>38.8){const [o,s]=ap(t,38.8);const pr=t<39.3?Math.sin(Math.PI*seg(t,38.8,39.3)):0;h+=G(X+20,540,s,o,`<g transform="translate(0 ${(pr*10).toFixed(1)})">`+PC('M-40 -40 L40 -40 L40 -12 L-40 -12 Z',1,5,RED)+PC('M0 -12 L0 30',1,5)+'</g>'+PC('M-60 30 L60 30',1,4)+T(0,64,'FREIO',16,{w:800,ls:5,filt:'',col:RED}))}
  if(t>39.68){const [o]=ap(t,39.68);const fill=.65*ease(seg(t,41.0,42.8));h+=G(X,760,1,o,forceBar(fill,t>44.68?ease(seg(t,44.68,45.3)):0,0,seg(t,39.68,40.4)))}
  if(t>42.0&&t<44.6){const [o,s]=ap(t,42.0,44.3);h+=G(X-80,660,s,o,I.pill('65%',{fill:true,size:22}))}
  if(t>46.48){const [o,s]=ap(t,46.48);h+=person(X+250,600,t,{op:o,s:.6})+G(X+250,540,1,o,`<path d="M0 -150 L52 -128 L52 -70 Q52 -30 0 -8 Q-52 -30 -52 -70 L-52 -128 Z" stroke="${BLUE}" stroke-width="4" fill="${BLUE}" fill-opacity=".08"/>`)}
  return h}
// E: emergency — brake loosens; Tom Boyle lifts a car; 8 teeth
function sE(t){const X=6000;let h=floor(X);
  if(t<51.4){const [o]=ap(t,47.9,51.2);const fill=lerp(.65,.92,ease(seg(t,50.08,50.9)));h+=G(X,560,1,o,forceBar(fill,1-seg(t,50.6,51.0),ease(seg(t,50.08,50.5)),1));
    if(t>48.8){h+=G(X-200,420,ap(t,48.8,51.0)[1],ap(t,48.8,51.0)[0],pillC('EMERGÊNCIA',RED,16))}}
  if(t>51.4&&t<59.5){const pin=ap(t,51.5,59.2)[0];
    h+=G(X+260,420,ap(t,51.52,53.2)[1],ap(t,51.52,53.2)[0],I.pill('EUA',{size:18}));
    const lift=t<56.48?0:eio(seg(t,56.48,57.4));const ang=10*lift;
    // car with front lifting (pivot at rear wheel)
    h+=G(X+60,FY,1,pin,`<g transform="rotate(${ang.toFixed(2)} 150 0)"><g transform="scale(-1 1)">`+sedan(t,seg(t,51.6,52.4))+'</g></g>');
    // boy trapped under car front, slides out
    const out=eio(seg(t,58.2,59.0));const by=FY-8;const bx=lerp(X-60,X-360,out);
    if(t>54.4)h+=g(bx,by,1,ap(t,54.4)[0],`<g transform="rotate(${lerp(-90,0,out).toFixed(1)})">${person(0,0,t,{s:.45,still:true})}</g>`);
    if(t>54.8&&t<56.5){h+=G(X-60,FY-190,ap(t,54.8,56.3)[1],ap(t,54.8,56.3)[0],I.x(.7))}
    // Tom
    h+=person(X-200,FY,t,{op:ap(t,52.72)[0],s:.85,ring:lift*.8,dim:0});
    if(t>53.36&&t<56.4){h+=G(X-200,FY-260,ap(t,53.36,56.1)[1],ap(t,53.36,56.1)[0],I.pill('TOM BOYLE',{size:16}))}
    if(t>59.0)h+=G(X-360,FY-120,ap(t,59.0)[1],ap(t,59.0)[0],I.check(.7))}
  if(t>59.5){const [o]=ap(t,59.5);
    for(let i=0;i<8;i++){const c=t>61.84+i*.1?1:0;const dx=(i-3.5)*58;const jit=c&&t<62.9?Math.sin(t*40+i)*2:0;h+=G(X+dx+jit,560+(i%2)*6,1.4*ap(t,59.6+i*.05)[1],o*ap(t,59.6+i*.05)[0],tooth(c))}
    if(t>61.84){const n=Math.min(8,Math.max(0,Math.floor((t-61.84)/.1)+1));h+=G(X,700,1,ap(t,61.84)[0],T(0,0,n+' DENTES',36,{w:900,ls:3,col:GOLD,filt:''}))}
    if(t>63.36){const sq=Math.sin(t*30)*2;h+=G(X,430,ap(t,63.36)[1],ap(t,63.36)[0],`<path d="M-50 ${-6+sq} L50 ${-6+sq} M-50 ${6-sq} L50 ${6-sq}" ${LS} stroke-width="5"/>`)}}
  return h}
// F: twist — you already have part of it, kept locked
function sF(t){const X=7500;let h=floor(X);
  if(t<67.6){const [o]=ap(t,64.7,67.4);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[64.7,65.36,65.92];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],67.4)[1],o,T(0,0,typed(s,st[i],t,30),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>67.4){const [o]=ap(t,67.4);const core=ease(seg(t,68.0,68.8));
    h+=person(X-120,FY,t,{op:o,s:1});
    h+=N(X-120,FY-80,1,core,`<circle r="${(26+4*Math.sin(t*4)).toFixed(1)}" fill="${GOLD}" opacity=".9"/>`+energyRings(t,core*.7,30));
    if(t>70.64){const [o2,s2]=ap(t,70.64);h+=G(X-120,FY-80,1,o2,`<circle r="${lerp(140,62,ease(seg(t,70.64,71.3))).toFixed(1)}" stroke="${W}" stroke-width="4" stroke-dasharray="10 8" fill="none"/>`)+G(X+30,FY-170,s2,o2,padlock(0))}
    if(t>72.08){const [o3,s3]=ap(t,72.08);h+=G(X+230,520,s3,o3,I.pill('PROTEÇÃO',{fill:true,size:18}))}}
  return h}
// G: reflection — would you want it? yes/no
function sG(t){const X=9000;let h=floor(X);
  const sp=ease(seg(t,75.4,76.3));
  if(sp>0)h+=`<path d="M${X+60} 330 L${X+190} ${FY} L${X-70} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/><ellipse cx="${X+60}" cy="${FY}" rx="130" ry="14" fill="#fff" opacity="${(.12*sp).toFixed(2)}"/>`;
  h+=person(X+60,FY,t,{op:ap(t,75.4)[0],s:.9,ring:t>76.48?.6:0});
  const dg=ease(seg(t,76.48,78.0));h+=G(X-230,FY-34,1,ap(t,75.6)[0],dumbbell(t,seg(t,75.6,76.4))+(dg>0?`<circle r="${(110+8*Math.sin(t*3)).toFixed(1)}" stroke="${GOLD}" stroke-width="3" fill="none" opacity="${(dg*.5).toFixed(2)}"/>`:''));
  if(t>78.52&&t<81.6){const [o,s]=ap(t,78.52,81.4);h+=G(X+260,FY-120,s*.8,o,bone(t,1,ease(seg(t,79.68,80.0)),0))}
  if(t>81.68&&t<83.0){const [o,s]=ap(t,81.68,82.9);h+=G(X-40,440,s,o,I.pill('SIM',{size:20}))+G(X+160,440,ap(t,82.32,82.9)[1],ap(t,82.32,82.9)[0],I.pill('NÃO',{size:20}))}
  if(t>83.04){const cl=t>83.7;const [o3,s3]=ap(t,83.04);const pul=cl?1+.06*Math.sin((t-83.7)*8)*Math.exp(-(t-83.7)*2):1;
    h+=G(X+60,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,7.5],[sB,6.0,20.8],[sC,19.3,37.6],[sD,36.1,48.6],[sE,47.1,65.3],[sF,63.8,76.1],[sG,74.6,99]];
const TOTAL=85.6;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,20.1,20.6))*(1-ease(seg(t,36.6,37.0)))*.3, ease(seg(t,64.6,65.0))*(1-ease(seg(t,67.3,67.7)))*.6, ease(seg(t,75.4,76.2))*.5);
  const flash=(t>28.4&&t<28.75?(1-seg(t,28.4,28.75))*.15:0)+(t>32.0&&t<35.6&&Math.sin(t*25)>.7?.06:0)+(t>35.52&&t<35.9?(1-seg(t,35.52,35.9))*.15:0);
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
   <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset=".6" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
   <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 L0 14" stroke="#fff" stroke-width="3" opacity=".35"/></pattern>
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
 [0.1,'pop',.5],[1.3,'pop',.5],[3.04,'riser',.5],[3.5,'sparkle',.6],[3.6,'boom',.4],[4.4,'pop',.7],[5.0,'ding',.6],
 [6.7,'whoosh',.6],[8.08,'rumble',.5],[8.9,'thud',.4],[9.84,'pop',.6],[11.8,'steps',.5],[12.52,'thudbig',.8],[12.6,'creak',.6],[13.4,'smallwin',.6],[14.2,'thud',.6],[14.6,'pop',.5],[16.72,'stamp',.6],[18.6,'pop',.6],[19.24,'chaching',.6],
 [20.0,'whoosh',.6],[20.27,'heartbeat',.5],[21.84,'grow',.6],[24.72,'pop',.6],[27.36,'creak',.7],[28.4,'snap',1.0],[28.45,'thud',.6],[28.5,'error',.6],[30.2,'stamp',.7],[31.84,'buzz',.8],[32.4,'glitch',.6],[34.08,'creak',.7],[35.52,'snap',1.0],[35.6,'error',.6],
 [36.8,'whoosh',.6],[37.0,'pop',.5],[38.8,'click',.9],[38.85,'thud',.4],[39.68,'pop',.6],[41.0,'fan',.4],[42.0,'pop',.7],[44.68,'lock',.9],[46.48,'shield',.6],
 [47.8,'whoosh',.6],[48.8,'alarm',.35],[50.08,'riser2',.5],[50.5,'lock',.6],[50.9,'ding',.6],[51.4,'whoosh',.5],[51.52,'pop',.6],[52.72,'steps',.5],[54.4,'gasp',.6],[54.8,'pop',.5],[56.48,'creak',.8],[56.5,'thudbig',.7],[58.2,'throwswoosh',.5],[59.0,'smallwin',.7],
 [59.6,'pop',.5],[61.84,'crumble',.8],[61.9,'snap',.7],[62.2,'snap',.5],[63.36,'creak',.5],
 [64.5,'whoosh',.8],[64.7,'heartbeat',.7],[66.2,'riser',.4],[67.56,'sparkle',.7],[68.0,'grow',.5],[70.64,'lock',.9],[72.08,'shield',.6],
 [75.3,'whoosh',.5],[75.4,'spotlight',.8],[76.48,'sparkle',.4],[79.68,'snap',.6],[81.68,'pop',.7],[82.32,'pop',.7],[83.04,'pop',.9],[83.7,'click',1.2],[83.76,'smallwin',.8],
];
