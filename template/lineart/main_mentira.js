const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [6.5,1500,560,1,.7],
 [17.2,3000,560,1,.7],
 [25.9,4500,560,1,.7],
 [31.8,6000,560,1,.7],
 [45.0,7500,560,1,.7],
 [57.7,9000,560,1,.7],
 [69.6,10500,560,1,.7],[70.6,10500,580,1.04,2.0],
];
const PUNCH=[[5.36,.06],[10.35,.04],[13.52,.05],[22.8,.06],[28.64,.04],[30.6,.07],[32.6,.05],[39.56,.06],[43.44,.08],[49.2,.04],[55.36,.05],[58.0,.05],[65.68,.05],[73.28,.04],[74.48,.05]];
const SHAKE=[[43.44,.6,7],[39.56,.4,4],[13.52,.3,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.32,'E SE VOCÊ ACORDASSE','NUM MUNDO ONDE...',2.36],[3.2,'TODA MENTIRA','VIRA VERDADE?',5.17],
 [6.69,'PRIMEIRO TESTE'],[7.56,'VOCÊ NÃO QUER','IR TRABALHAR',8.16],[9.2,'E MANDA:','"TÔ COM FEBRE"',10.35],[11.6,'NA MESMA HORA...'],[12.56,'O TERMÔMETRO','MARCA 39 GRAUS',13.2],[15.12,'AGORA VOCÊ TÁ','DOENTE DE VERDADE',15.84],
 [17.28,'AÍ VOCÊ','APRENDE A USAR',17.92],[18.96,'NA CAMA, ATRASADO'],[20.96,'VOCÊ DIZ:','"JÁ TÔ CHEGANDO"',21.47],[22.8,'E PRONTO:','VOCÊ APARECE NA PORTA',23.32],[24.6,'NA HORA CERTA'],
 [26.0,'VOCÊ ABRE','O APP DO BANCO',26.52],[27.48,'E FALA:','"TENHO UM MILHÃO NA CONTA"',28.13],[29.88,'O SALDO','PULA PRA UM MILHÃO',30.6],
 [31.84,'MAS AÍ VEM O PROBLEMA'],[33.52,'AS MENTIRAS DOS OUTROS','TAMBÉM VIRAM VERDADE',34.8],[36.56,'O VENDEDOR DIZ:','"É O ÚLTIMO QUE TEM"',37.6],[39.04,'E A LOJA ESVAZIA'],[40.72,'SEU AMIGO DIZ:','"EU VI UM FANTASMA"',41.68],[43.28,'E O FANTASMA APARECE'],
 [45.1,'ISSO IA ACONTECER','O TEMPO TODO',46.4],[47.72,'A GENTE MENTE','1 OU 2 VEZES POR DIA',50.28],[52.48,'COM 8 BILHÕES','DE PESSOAS',53.68],[54.44,'O MUNDO IA MUDAR','BILHÕES DE VEZES POR DIA',55.36],
 [57.76,''],[60.6,'A MAIORIA DAS MENTIRAS','VEM DE POUCA GENTE',61.88],[63.52,'NUMA PESQUISA NOS EUA'],[65.4,'SÓ 5% DAS PESSOAS','CONTARAM METADE DAS MENTIRAS',67.16],
 [69.8,'ENTÃO ME DIZ...'],[70.68,'SE ESSE PODER','FOSSE SEU, VOCÊ IA USAR?',71.36],[74.48,'ME SEGUE','PRA VER MAIS',74.88],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
// A: every lie you tell becomes true
function sA(t){const X=0;let h=floor(X);
  h+=person(X-150,FY,t,{op:ap(t,.1)[0],ring:t>5.36?ease(seg(t,5.36,5.8))*.8:0});
  if(t>3.44){const flip=ease(seg(t,5.36,5.8));const [o,s]=ap(t,3.44);const sc=1-Math.abs(Math.sin(Math.PI*seg(t,5.2,5.6)))*0.9;
    h+=G(X+110,470,s,o,`<g transform="scale(${sc.toFixed(3)} 1)">`+(t<5.4?balloon('MENTIRA',1,{size:26,dashed:true}):balloon('VERDADE',1,{size:26,col:'#050505',fill:GOLD}))+'</g>');
    if(t>5.4)h+=N(X+110,470,1,1,sparkle(t,1-seg(t,6.0,6.8)*.5,130))}
  if(t>1.76&&t<3.3){const [o,s]=ap(t,1.76,3.1);h+=G(X+200,520,s,o,earth(t,1).replace(/r="146"/,'r="146"'))}
  return h}
// B: "tô com febre" -> thermometer 39 -> really sick
function sB(t){const X=1500;let h=floor(X);
  const sick=ease(seg(t,15.12,15.8));
  h+=person(X-260,FY,t,{op:ap(t,6.6)[0],dim:.5*sick,headDY:6*sick});
  h+=N(X-260,FY,1,1,sweat(t,sick));
  if(t>9.0){const [o,s]=ap(t,9.0);const inner=(t>10.35?chatBubble('TÔ COM FEBRE',70,-40,true,ease(seg(t,10.35,10.7))):'')+(t>11.0?T(56,0,'enviado ✓',13,{w:700,ls:1,col:'#A8A8A8',filt:'',op:seg(t,11,11.3)}):'');h+=G(X+20,560,s,o,phoneP(seg(t,9.0,9.6),inner))}
  if(t>12.4){const [o,s]=ap(t,12.4);const deg=lerp(36.5,39,ease(seg(t,13.52,14.6)));h+=G(X+290,FY-30,s,o,thermoMini(t,seg(t,12.4,12.9),deg))}
  if(t>15.6){const [o,s]=ap(t,15.6);h+=G(X-260,FY-280,s,o,I.pill('DOENTE',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${RED}" stroke-width="4"`))}
  return h}
// C: late in bed — "já tô chegando" — appears at the door
function sC(t){const X=3000;let h=floor(X);
  const tp=t>22.8;const q=seg(t,22.8,23.4);
  h+=G(X-260,FY,1,ap(t,17.3)[0],bedSide(seg(t,17.3,18.0)));
  if(!tp||q<.5)h+=`<g opacity="${tp?1-q*2:1}">`+person(X-300,FY-90,t,{op:ap(t,17.4)[0],s:.7})+'</g>';
  if(tp)h+=G(X-300,FY-160,1,1,poof(t,q));
  if(t>18.9){const [o,s]=ap(t,18.9,23.6);h+=G(X-60,420,s*.8,o,alarmClock(t,seg(t,18.9,19.4),t<20.0?'08:00':'08:47',t>20.0&&t<22.8?1:0))}
  if(t>21.47&&t<23.0){const [o,s]=ap(t,21.47,22.8);h+=G(X-170,FY-310,s,o,balloon('JÁ TÔ CHEGANDO',1,{size:20}))}
  h+=G(X+260,FY,1,ap(t,18.0)[0],doorW(seg(t,18.0,18.8),t>23.0?ease(seg(t,23.0,23.6)):0));
  if(tp&&q>.3){h+=person(X+150,FY,t,{op:ease(seg(t,22.95,23.4)),ring:.6})+G(X+150,FY-150,1,1,poof(t,seg(t,22.8,23.6)))}
  if(t>24.6){const [o,s]=ap(t,24.6);h+=G(X+330,420,s,o,I.check(1))+G(X+260,350,1,o,T(0,0,'08:00',22,{w:900,ls:3,col:GREEN,filt:''}))}
  return h}
// D: bank app — "tenho um milhão" — balance jumps
function sD(t){const X=4500;let h=floor(X);
  h+=person(X-280,FY,t,{op:ap(t,25.9)[0],dollars:t>30.6?ease(seg(t,30.6,31.2)):0});
  const big=t>30.6;let val='R$ 12,37';if(t>30.0){const k=ease(seg(t,30.0,30.6));const n=Math.round(12.37+k*(1000000-12.37));val='R$ '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(k<1?'':',00')}
  if(t>26.0){const [o,s]=ap(t,26.0);h+=G(X+60,560,s,o,phoneP(seg(t,26.0,26.6),bankScreen(val,1,big?GOLD:W)))}
  if(t>28.13&&t<30.1){const [o,s]=ap(t,28.13,29.9);h+=G(X-200,FY-300,s,o,balloon('TENHO 1 MILHÃO',1,{size:20}))}
  if(big){for(let i=0;i<6;i++){const q=((t-30.6)*.7+i/6)%1;h+=G(X+60+(i-2.5)*60,lerp(380,FY-20,q*q),1,1-q*.3,coinG(t,i))}}
  return h}
// E: other people's lies too — seller "último", shop empties; friend "fantasma", ghost appears
function sE(t){const X=6000;let h=floor(X);
  if(t<36.4){[-300,0,300].forEach((dx,i)=>{const a=33.52+i*.25;if(t>a){const [o,s]=ap(t,a,36.2);h+=person(X+dx,FY,t,{op:o,s:.75,ph:i})+G(X+dx,FY-250,s,o,balloon(['TÔ BEM','JÁ PAGUEI','AMEI'][i],1,{size:16,dashed:true}))}})}
  if(t>36.4&&t<40.6){const o=ap(t,36.4,40.4)[0];const left=t<39.56?1:1-ease(seg(t,39.56,40.1));h+=G(X+80,FY,1,o,shop(t,seg(t,36.4,37.0),left));
    h+=person(X+80,FY-110+0,t,{op:o,s:.55});
    if(t>37.6){h+=G(X-170,FY-330,ap(t,37.6,40.3)[1],ap(t,37.6,40.3)[0],balloon('É O ÚLTIMO!',1,{size:20,tail:1}))}
    if(t>39.56)h+=G(X+80,FY-220,1,1,poof(t,seg(t,39.56,40.3)));
    h+=person(X-330,FY,t,{op:o,s:.85})}
  if(t>40.6){const o=ap(t,40.6)[0];h+=person(X-250,FY,t,{op:o,s:.9,rot:t>43.44?-6*ease(seg(t,43.44,43.8)):0});
    if(t>41.68){h+=G(X-110,FY-300,ap(t,41.68,43.3)[1],ap(t,41.68,43.3)[0],balloon('EU VI UM FANTASMA',1,{size:18}))}
    if(t>43.44){const [o2,s2]=ap(t,43.44);h+=G(X+200,560,s2*1.4,o2,ghost(t,1))+G(X+200,560,1,1,poof(t,seg(t,43.44,44.1)))}}
  return h}
// F: 1-2 lies per day x 8 billion people
function sF(t){const X=7500;let h='';
  if(t>45.1&&t<52.4){const [o]=ap(t,45.1,52.2);h+=floor(X,FY,o)+person(X-200,FY,t,{op:o});
    const n=t<49.0?0:(t<50.4?1:2);for(let i=0;i<n;i++){h+=G(X+40+i*230,470+i*40,ap(t,50.28+i*.76-.8)[1],o,balloon(i==0?'MENTIRA 1':'MENTIRA 2',1,{size:18,dashed:true}))}
    if(t>46.4){h+=G(X+260,FY-60,ap(t,46.4,52.2)[1],o,`<g>`+T(0,0,'POR DIA',18,{w:800,ls:5,filt:'',col:'#A8A8A8'})+'</g>')}}
  if(t>52.4){const [o,s]=ap(t,52.4);h+=G(X-160,600,s,o,earth(t,seg(t,52.4,53.2)));
    if(t>53.0){h+=G(X-160,800,1,ap(t,53.0)[0],T(0,0,'8 BILHÕES',28,{w:900,ls:3,filt:''}))}
    for(let i=0;i<10;i++){const q=((t*1.3+i*.37)%1);if(t<54.0)continue;const an=i*2.1;h+=G(X-160+Math.cos(an)*(160+q*80),600+Math.sin(an)*(140+q*60),.5,(1-q),balloon('...',1,{size:18}))}
    if(t>54.44){const k=ease(seg(t,54.44,57.4));const n=Math.round(k*12000000000);h+=G(X+260,520,1,ap(t,54.44)[0],T(0,0,'MENTIRAS HOJE',16,{w:800,ls:4,col:'#A8A8A8',filt:''})+T(0,46,String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),30,{w:900,ls:1,col:GOLD,filt:''}))}}
  return h}
// G: twist — 5% of people told half of all lies
function sG(t){const X=9000;let h='';
  if(t<60.6){const [o]=ap(t,57.76,60.4);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[57.76,58.4,58.96];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],60.4)[1],o,T(0,0,typed(s,st[i],t,32),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>60.6){h+=floor(X,FY);const hl=t>61.44;
    for(let i=0;i<20;i++){const r=Math.floor(i/10),c=i%10;const x=X-450+c*100,y=FY-200+r*200;const gold=hl&&i==13;const [o,s]=ap(t,60.7+i*.03);h+=G(x,y+(r?0:0),s,o,mini(0,0,.38,gold?GOLD:'#777'));
      if(gold&&t>61.44){for(let k=0;k<4;k++){const q=((t*.9+k*.25)%1);h+=G(x+Math.cos(k*1.6)*(40+q*50),y-90-q*70,.45,1-q,balloon('...',1,{size:18,col:GOLD}))}}}
    if(t>65.4){const [o,s]=ap(t,65.4);h+=G(X+330,420,s,o,`<circle r="70" stroke="${W}" stroke-width="4" fill="none"/><path d="M0 0 L0 -70 A70 70 0 0 1 0 70 Z" fill="${GOLD}" opacity=".8"/>`)+G(X+330,530,1,o,T(0,0,'METADE',18,{w:900,ls:4,col:GOLD,filt:''}))+G(X-300,420,s,o,I.pill('5% DAS PESSOAS',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GOLD}" stroke-width="4"`))}}
  return h}
// H: would you use this power?
function sH(t){const X=10500;let h=floor(X);
  const sp=ease(seg(t,69.8,70.6));
  if(sp>0)h+=`<path d="M${X} 330 L${X+120} ${FY} L${X-120} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/><ellipse cx="${X}" cy="${FY}" rx="120" ry="14" fill="#fff" opacity="${(.12*sp).toFixed(2)}"/>`;
  h+=person(X,FY,t,{op:ap(t,69.7)[0],s:.95,ring:t>70.68?.6:0});
  if(t>70.68&&t<73.2){const [o,s]=ap(t,70.68,73.0);h+=G(X+230,FY-290,s,o,balloon('...',1,{size:26,col:GOLD,tail:-1}))+G(X+230,FY-290,1,o,sparkle(t,.7,90))}
  if(t>73.28&&t<74.5){const [o,s]=ap(t,73.28,74.4);h+=G(X-110,440,s,o,I.pill('SIM',{size:20}))+G(X+110,440,ap(t,73.68,74.4)[1],ap(t,73.68,74.4)[0],I.pill('NÃO',{size:20}))}
  if(t>74.48){const cl=t>75.1;const [o3,s3]=ap(t,74.48);const pul=cl?1+.06*Math.sin((t-75.1)*8)*Math.exp(-(t-75.1)*2):1;
    h+=G(X,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,7.3],[sB,5.8,18.0],[sC,16.5,26.7],[sD,25.2,32.6],[sE,31.1,45.8],[sF,44.3,58.5],[sG,57.0,70.4],[sH,68.9,99]];
const TOTAL=77.0;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,31.8,32.2))*(1-ease(seg(t,44.8,45.2)))*.3, ease(seg(t,57.7,58.1))*(1-ease(seg(t,60.4,60.8)))*.6, ease(seg(t,69.8,70.6))*.5);
  const flash=(t>5.36&&t<5.7?(1-seg(t,5.36,5.7))*.12:0)+(t>22.8&&t<23.1?(1-seg(t,22.8,23.1))*.12:0)+(t>30.6&&t<30.9?(1-seg(t,30.6,30.9))*.1:0)+(t>43.44&&t<43.8?(1-seg(t,43.44,43.8))*.15:0);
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
 [0.1,'pop',.5],[1.76,'pop',.4],[3.44,'pop',.7],[5.2,'whoosh',.4],[5.36,'sparkle',.8],[5.4,'ding',.7],
 [6.5,'whoosh',.6],[9.0,'pop',.5],[10.35,'notif',.9],[11.0,'click',.4],[12.4,'pop',.5],[13.52,'riser2',.5],[14.6,'beep',.6],[15.12,'sad',.6],[15.6,'pop',.5],
 [17.2,'whoosh',.6],[18.9,'pop',.5],[20.0,'alarm',.4],[21.47,'pop',.6],[22.8,'poof',.9],[22.85,'whoosh',.6],[23.0,'door',.7],[23.4,'sparkle',.5],[24.6,'ding',.7],
 [25.9,'whoosh',.6],[26.0,'pop',.5],[28.13,'pop',.6],[30.0,'coinstream',.7],[30.6,'chaching',.9],
 [31.8,'whoosh',.7],[32.0,'heartbeat',.5],[33.52,'pop',.4],[33.77,'pop',.4],[34.02,'pop',.4],[36.4,'shopbell',.6],[37.6,'pop',.6],[39.56,'poof',.9],[39.6,'swirl',.5],[41.68,'pop',.6],[43.44,'poof',.9],[43.46,'gasp',.6],[43.6,'fallwhistle',.3],
 [45.0,'whoosh',.6],[49.0,'pop',.6],[50.28,'pop',.6],[52.4,'grow',.5],[54.0,'notif',.4],[54.44,'clockfast',.6],[55.36,'riser',.4],
 [57.6,'whoosh',.8],[57.76,'heartbeat',.7],[60.7,'pop',.4],[61.44,'ding',.6],[61.6,'notif',.4],[65.4,'stamp',.8],
 [69.6,'whoosh',.5],[69.8,'spotlight',.7],[70.68,'sparkle',.4],[73.28,'pop',.7],[73.68,'pop',.7],[74.48,'pop',.9],[75.1,'click',1.2],[75.16,'smallwin',.8],
];
