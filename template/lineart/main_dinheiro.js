const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [7.4,1500,560,1,.7],
 [20.95,3000,560,1,.7],
 [37.25,4500,560,1,.7],
 [48.6,6000,560,1,.7],
 [61.2,7500,560,1,.7],
 [69.6,9000,560,1,.7],[70.4,9000,560,1.03,6.0],
];
const PUNCH=[[2.08,.05],[4.08,.05],[5.84,.05],[8.64,.05],[10.64,.04],[15.56,.05],[19.52,.08],[21.4,.05],[24.4,.04],[28.2,.05],[30.48,.06],[32.53,.05],[34.24,.05],[36.48,.05],[39.2,.05],[43.16,.08],[46.75,.06],[51.0,.07],[53.28,.05],[54.56,.05],[58.12,.07],[59.84,.06],[61.52,.07],[64.0,.05],[66.48,.05],[68.88,.1],[73.84,.04],[74.6,.04],[75.6,.05],[77.6,.05]];
const SHAKE=[[68.88,.45,6],[61.52,.3,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.32,'E SE TIVESSE UM DINHEIRO SEU','PARADO NUM BANCO AGORA',3.52],[5.76,'E VOCÊ','NEM SOUBESSE?',6.16],
 [7.7,'EM NOVEMBRO, A CAIXA','LANÇOU UM APLICATIVO NOVO',8.64],[10.6,'QUE JUNTA NUMA TELA SÓ','TODAS AS CONTAS DA PESSOA',12.0],[14.3,'E LOGO APARECEU GENTE','ACHANDO SALDO ESQUECIDO',16.3],[18.48,'TEVE RELATO','DE ATÉ R$ 7 MIL',19.4],
 [21.2,'MAS DE ONDE VEM','ESSE DINHEIRO?',21.8],[23.26,'MUITA GENTE RECEBEU','AUXÍLIO, ABONO OU SEGURO',24.4],[28.0,'NUMA POUPANÇA DIGITAL','QUE A CAIXA ABRIU SOZINHA',29.6],[32.0,'ÀS VEZES SOBROU','UM RESTO ALI...',32.8],[33.8,'E A PESSOA','ESQUECEU',34.2],[35.16,'E O DINHEIRO FICOU LÁ','RENDENDO',36.48],
 [37.5,'E NÃO É SÓ NA CAIXA'],[39.2,'O BANCO CENTRAL TEM','O SISTEMA VALORES A RECEBER',41.04],[42.6,'MAIS DE R$ 6 BILHÕES','ESPERANDO OS DONOS',44.72],[45.96,'DE MAIS DE','20 MILHÕES DE PESSOAS',46.75],
 [48.75,''],[51.5,'NA MAIORIA DAS VEZES','O VALOR É PEQUENO',52.76],[54.1,'QUASE 70% DAS PESSOAS','TÊM ATÉ R$ 10',56.48],[58.12,'MAIS DE R$ 1.000?','SÓ 2 EM CADA 100',59.56],
 [61.44,'CUIDADO!'],[62.56,'O BANCO CENTRAL NÃO MANDA LINK','NEM LIGA PRA NINGUÉM',64.4],[65.84,'SE PEDIREM TAXA PRA LIBERAR','DINHEIRO ESQUECIDO...',67.36],[68.72,'É GOLPE!'],
 [70.0,'ME DIZ NOS COMENTÁRIOS:','QUANTO VOCÊ TEM ESQUECIDO?',71.48],[76.64,'E ME SEGUE','PRA NÃO PERDER A PRÓXIMA',77.28],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function dust(X,y,t,a){if(a<=0)return '';let h='';for(let i=0;i<10;i++){const q=((t*.25+i/10)%1);h+=`<circle cx="${(X-90+i*22+Math.sin(t+i)*6).toFixed(1)}" cy="${(y-q*80).toFixed(1)}" r="2.2" fill="#BBB" opacity="${(a*(1-q)*.7).toFixed(2)}"/>`}return h}
// A: hook — money of yours stopped in a bank, and you didn't know
function sA(t){const X=0;let h=floor(X);
  h+=person(X-250,FY,t,{op:ap(t,.2)[0],headDY:Math.sin(t*2)*2});
  if(t>2.08){const [o,s]=ap(t,2.08);h+=G(X+190,FY-70,s*1.3,o,stack(t,seg(t,2.08,2.9),seg(t,3.52,4.6)))+N(X+190,0,1,o,dust(0,FY-120,t,seg(t,3.6,4.2)))}
  if(t>4.08){const [o,s]=ap(t,4.08);h+=G(X+200,FY-260,s,o,pillC('NUM BANCO',CXB,{size:22}))}
  if(t>5.84){const [o,s]=ap(t,5.84);h+=G(X-250,FY-260+Math.sin(t*4)*6,s,o,qMark(1.6))}
  return h}
// B: new Caixa app joins all accounts in one screen → people found forgotten balance → up to 7 thousand
function sB(t){const X=1500;let h=floor(X);
  h+=person(X-290,FY,t,{op:ap(t,7.6)[0],ring:t>16.72&&t<20.9?.8:0});
  if(t>7.76&&t<14.3){const [o,s]=ap(t,7.76,14.0);h+=G(X-290,520,s,o,pillC('NOVEMBRO',GOLD,{size:22}))}
  if(t>8.64){const po=ap(t,8.64)[0];let inner='';
    if(t<15.56){const labs=[['CONTA CORRENTE',W],['POUPANÇA',GREEN],['BENEFÍCIOS',GOLD]];
      labs.forEach(([l,c],i)=>{const st=10.64+i*.4;if(t>st){const q=back(seg(t,st,st+.5));const fx=i%2?260:-260;const x=lerp(fx,0,q),y=-90+i*66;const fo=1-seg(t,15.0,15.5);inner+=`<g transform="translate(${x.toFixed(1)} ${y})" opacity="${(clamp(q*2)*fo).toFixed(2)}">${accCard(l,c)}</g>`}});
      if(t>12.0){const [o2,s2]=ap(t,12.0,15.0);inner+=`<g transform="translate(0 150) scale(${s2.toFixed(3)})" opacity="${o2.toFixed(2)}">${checkG(1)}</g>`}}
    else{const v=Math.round(7000*ease(seg(t,16.72,20.2)));const vs=v.toLocaleString('pt-BR');inner+=T(0,-60,'SALDO',18,{w:800,ls:5,col:'#AAA',filt:''})+T(0,-10,'R$ '+vs,34,{w:900,ls:1,col:t>19.52?GOLD:W,filt:''});
      if(t>17.28){const [o2,s2]=ap(t,17.28);inner+=`<g transform="translate(0 70) scale(${s2.toFixed(3)})" opacity="${o2.toFixed(2)}">${pillC('ESQUECIDO',GOLD,{size:16})}</g>`}
      if(t>19.52)inner+=sparkle(t,1,110)}
    const tilt=t>15.4&&t<15.8?Math.sin((t-15.4)*30)*4:0;
    h+=G(X+150,545,1,po,`<g transform="rotate(${tilt.toFixed(2)})">${phone(t,seg(t,8.64,9.4),inner)}</g>`)}
  if(t>18.48){const [o,s]=ap(t,18.48);h+=G(X-250,455,s*.85,o,post(t,seg(t,18.5,19.0),'ACHEI R$ 7 MIL!',seg(t,19.6,20.0)))}
  return h}
// C: where it comes from → aid/bonus/insurance into digital savings opened by itself → leftover forgotten → yielding
const DRX=170,DRY=FY-110;
function sC(t){const X=3000;let h=floor(X);
  if(t<23.2){const [o,s]=ap(t,21.3,22.9);h+=G(X,560,s,o,note(1))+G(X,430+Math.sin(t*4)*5,s,o,qMark(1.5))}
  const envs=[['AUXÍLIO',GOLD,24.4],['ABONO PIS',GREEN,25.84],['SEGURO-DESEMP.',BLUE,26.96]];
  envs.forEach(([l,c,st],i)=>{if(t>st&&t<29.6){const [o,s]=ap(t,st);const fl=seg(t,28.6+i*.18,29.3+i*.18);const q=eio(fl);
      const x=lerp(X-280,X+DRX,q),y=lerp(430+i*120,DRY-70,q)-Math.sin(q*Math.PI)*120;h+=G(x,y,s*(1-.5*q),o*(1-seg(fl,.85,1)),`<g transform="rotate(${(q*20).toFixed(1)})">${envelope(l,c)}</g>`)}});
  if(t>23.26&&t<28.6){const [o]=ap(t,23.26,28.2);h+=person(X+180,FY,t,{op:o})}
  if(t>28.0){const [o]=ap(t,28.0);let open=0;if(t>30.48)open=back(seg(t,30.48,31.0));if(t>31.9)open=1;
    h+=G(X+DRX,DRY,1,o,drawer(t,seg(t,28.0,28.6),open));
    if(t>30.48&&t<32.0){const [o2,s2]=ap(t,30.48,31.7);h+=G(X+DRX,DRY-250,s2,o2,pillC('ABRIU SOZINHA',CXB,{size:18}))+G(X+DRX,DRY-20,1,o2,sparkle(t,1,140,CXB))}
    // coins in open drawer
    if(t>31.0){const cs=[-90,-54,-18,18,54,90];cs.forEach((cx,i)=>{const taken=i<4;let x=X+DRX+cx,y=DRY-30,op=ap(t,31.0+i*.08)[0];
        if(taken&&t>32.53){const q=eio(seg(t,32.53+i*.12,33.2+i*.12));x=lerp(x,X-200,q);y=lerp(y,FY-120,q)-Math.sin(q*Math.PI)*140;op*=1-seg(q,.85,1)}
        let sc=.9;if(!taken&&t>36.48)sc=.9+.12*Math.abs(Math.sin((t-36.48)*5));
        h+=G(x,y,1,op,coinG(sc))});
      if(t>34.24)h+=G(X+DRX,DRY,1,ap(t,34.24)[0],`<g transform="translate(80 -130) scale(-1 1)">${stack(t,0,seg(t,34.3,35.2),0)}</g>`)}}
  // person walks in, takes, walks away
  if(t>31.9&&t<35.6){const wi=ease(seg(t,31.9,32.5)),wo=eio(seg(t,34.3,35.3));const x=lerp(X-480,X-200,wi)-wo*320;h+=person(x,FY,t,{op:ap(t,31.9,35.1)[0]})}
  if(t>34.24){const [o,s]=ap(t,34.24,36.3);h+=G(X-200,520,s,o,dpillC('ESQUECIDO','#BBBBBB',24))}
  if(t>36.48){const [o,s]=ap(t,36.48);h+=G(X+DRX-80,DRY-120,1,o,plusUp(t,1))+G(X-190,560,s,o,pillC('RENDENDO',GREEN,{size:24}))}
  return h}
// D: not only Caixa → Central Bank "Valores a Receber": 6 billion waiting for owners, 20+ million people
function sD(t){const X=4500;let h=floor(X);
  if(t<39.3){const [o,s]=ap(t,37.6,39.0);h+=G(X-170,560,s,o,pillC('CAIXA',CXB,{size:24}));[['BANCO A',38.1],['BANCO B',38.4],['FINANCEIRA',38.7]].forEach(([l,st],i)=>{const [o2,s2]=ap(t,st,39.0);h+=G(X+170,470+i*80,s2,o2,I.pill(l,{size:20}))})}
  if(t>39.2&&t<46.2){const [o]=ap(t,39.2,45.9);h+=G(X-290,FY,.92,o,bcBuild(t,seg(t,39.2,40.1)))+G(X-290,FY+44,1,o,I.pill('BANCO CENTRAL',{size:18}))}
  if(t>41.04){const [o]=ap(t,41.04);h+=G(X+180,FY-120,1,o,lostBox(t,seg(t,41.04,41.7),seg(t,43.16,44.4)).replace('ACHADOS','VALORES').replace('E PERDIDOS','A RECEBER'))}
  if(t>43.16){const [o,s]=ap(t,43.16);const v=Math.round(6*ease(seg(t,43.16,44.0)));h+=G(X+180,420,s,o,T(0,0,'R$ '+v+' BILHÕES',40,{w:900,ls:2,col:GOLD}))}
  if(t>44.72){for(let i=0;i<3;i++){const [o,s]=ap(t,44.72+i*.15);h+=G(X+90+i*90,FY-260+Math.sin(t*4+i)*8,s*.7,o,qMark(1))}}
  if(t>46.2){const n=Math.min(6,Math.floor((t-46.2)*8)+1);for(let i=0;i<n;i++){const x=X-400+i*62,b=Math.abs(Math.sin(t*3+i))*6;h+=G(x,FY-b,1,ap(t,46.2+i*.12)[0],mini(0,0,.42,i%2?'#DDD':W))}
    if(t>46.75){const [o,s]=ap(t,46.75);const v=Math.round(20*ease(seg(t,46.75,47.5)));h+=G(X-245,520,s,o,pillC('+ DE '+v+' MILHÕES',W,{size:22}))}}
  return h}
// E: twist — usually small: ~70% up to R$10; over R$1000 only 2 in 100
function sE(t){const X=6000;let h='';
  if(t<51.4){const [o,s]=ap(t,48.86,51.1);h+=G(X,470,s,o,T(0,0,'AGORA',40,{w:900,ls:6,col:'#CCC'}))+G(X,540,s,o,T(0,0,'A PARTE QUE',52,{w:900,ls:6}))+G(X,610,s,o,T(0,0,'QUASE NINGUÉM CONTA',52,{w:900,ls:4,col:GOLD}))}
  if(t>51.3){h+=floor(X,FY,ap(t,51.3)[0]);h+=person(X-340,FY,t,{op:ap(t,51.3)[0],s:.9});
    if(t<54.2){const [o,s]=ap(t,52.92,54.0);const sh=1-.55*ease(seg(t,53.28,53.9));h+=G(X+120,560,s,o,coinG(2.6*sh))+G(X+120,690,s,o,I.pill('PEQUENO',{size:20}))}
    if(t>54.1){const [o]=ap(t,54.1);const lit=Math.round(70*ease(seg(t,54.56,56.2)));h+=G(X+150,560,1,o,coinGrid(t,seg(t,54.1,54.9),lit,t>59.84?1:0));
      if(t>55.0){const [o2,s2]=ap(t,55.0);h+=G(X-340,410,s2,o2,T(0,0,lit+'%',54,{w:900,ls:2}))+G(X-340,460,s2,o2,I.pill('ATÉ R$ 10',{size:20}))}
      if(t>58.12){const [o2,s2]=ap(t,58.12);h+=G(X+150,FY+50,s2,o2,pillC('+ DE R$ 1.000',GOLD,{size:20}))}
      if(t>59.84){const [o2,s2]=ap(t,59.84);h+=G(X+150+130,560+180,1,o2,sparkle(t,1,40))+G(X-340,530,s2,o2,pillC('2 EM 100',GOLD,{size:20}))}}}
  return h}
// F: scam warning — Central Bank sends no link and makes no calls; fee to release = scam
function sF(t){const X=7500;let h=floor(X);
  if(t<62.5){const [o,s]=ap(t,61.52,62.3);const tr=Math.sin(t*40)*3;h+=G(X+tr,540,s*1.3,o,dpillC('CUIDADO!',RED,30))}
  if(t>62.4&&t<65.7){const [o]=ap(t,62.4,65.4);h+=G(X-300,FY,.78,o,bcBuild(t,seg(t,62.4,63.1)))+G(X-300,FY+40,1,o,I.pill('BANCO CENTRAL',{size:16}));
    if(t>63.6){const [o2,s2]=ap(t,63.6,65.4);h+=G(X-40,470,s2,o2,linkIcon(BLUE))+G(X+20,430,s2*(t>64.0?1:0),o2,xRed(.9))}
    if(t>64.4){const [o2,s2]=ap(t,64.4,65.4);h+=G(X+120,600,s2,o2,callIcon(GREEN))+G(X+180,560,s2*(t>64.64?1:0),o2,xRed(.9))}}
  if(t>65.6){h+=person(X-330,FY,t,{op:ap(t,65.6)[0],dim:t>68.88?.35:0,rot:t>68.88?-6*ease(seg(t,68.88,69.3)):0});
    const [o]=ap(t,65.84);h+=G(X+130,560,1,o,sms(t,seg(t,65.84,66.4),t>68.88?seg(t,68.88,69.2):0));
    if(t>66.48){const q=ease(seg(t,66.48,67.2));const bob=Math.sin(t*3)*6;h+=G(X+260,380+q*166+bob,1,ap(t,66.48)[0],hook(t,40+q*166))}
    if(t>67.04&&t<68.88){const [o2,s2]=ap(t,67.04,68.6);h+=G(X-330,520,s2,o2,pillC('TAXA R$ 49',RED,{size:20}))}}
  return h}
// G: comments: how much do you have forgotten? R$0, R$10 or 1000+ ; follow
function sG(t){const X=9000;let h=floor(X);
  h+=person(X-300,FY,t,{op:ap(t,69.9)[0],s:.9});
  if(t>70.6&&t<76.7){const [o,s]=ap(t,70.6,76.4);h+=G(X-160,500,s,o,comment(seg(t,70.6,71.1)))}
  if(t>71.48&&t<73.8){const [o,s]=ap(t,71.48,73.6);h+=G(X+180,560+Math.sin(t*4)*6,s,o,qMark(2.2,GOLD))}
  const opts=[['R$ 0',W,73.84],['R$ 10',W,74.6],['+ DE R$ 1.000',GOLD,75.6]];
  opts.forEach(([l,c,st],i)=>{if(t>st&&t<77.0){const [o,s]=ap(t,st,76.7);h+=G(X+180,450+i*100,s,o,pillC(l,c,{size:26,fill:false}))}});
  if(t>76.64){const cl=t>77.6;const [o3,s3]=ap(t,76.64);const pul=cl?1+.06*Math.sin((t-77.6)*8)*Math.exp(-(t-77.6)*2):1;
    h+=G(X+170,560,s3*pul,o3,`<rect x="-160" y="-36" width="320" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><g transform="translate(-118 -2)">${bell(.9,cl?'#050505':W)}</g>`+T(18,9,cl?'SEGUINDO':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+170,560,1,1-seg(t,78.4,79.2),sparkle(t,1,190))}
  return h}
const SCENES=[[sA,0,8.4],[sB,6.9,22.0],[sC,20.4,38.3],[sD,36.7,49.7],[sE,48.0,62.3],[sF,60.5,70.6],[sG,69.0,99]];
const TOTAL=80.0;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,61.4,61.9))*(1-ease(seg(t,69.6,70.2)))*.5, ease(seg(t,48.8,49.2))*(1-ease(seg(t,51.3,51.8)))*.55);
  const flash=(t>19.52&&t<19.85?(1-seg(t,19.52,19.85))*.12:0)+(t>68.88&&t<69.15?(1-seg(t,68.88,69.15))*.14:0)+(t>43.16&&t<43.45?(1-seg(t,43.16,43.45))*.08:0);
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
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
 [0.1,'pop',.4],[2.08,'notefl',.7],[3.6,'creak',.4],[4.08,'pop',.5],[5.84,'pop',.5],
 [7.4,'whoosh',.4],[7.76,'pop',.5],[8.64,'neon',.5],[10.64,'swirl',.4],[10.7,'pop',.4],[11.1,'pop',.4],[11.5,'pop',.4],[12.0,'ding',.5],[15.56,'tap',.8],[15.6,'notif',.6],[16.72,'reels',.4],[17.28,'pop',.4],[18.48,'pop',.5],[19.52,'chaching',.9],[19.6,'sparkle',.5],[19.7,'bubble',.4],
 [20.95,'whoosh',.4],[21.3,'pop',.5],[24.4,'paper',.5],[25.84,'paper',.5],[26.96,'paper',.5],[28.0,'pop',.4],[28.6,'throwswoosh',.5],[29.4,'paperdrop',.4],[30.48,'creak',.5],[30.5,'sparkle',.5],[31.0,'coin',.5],[31.9,'steps',.4],[32.53,'coinstream',.5],[34.24,'sad',.4],[34.3,'steps',.4],[36.48,'grow',.5],[36.5,'coin',.4],
 [37.25,'whoosh',.4],[37.6,'pop',.4],[38.1,'pop',.3],[38.4,'pop',.3],[38.7,'pop',.3],[39.2,'riser',.3],[41.04,'pop',.5],[43.16,'coinbag',.7],[43.2,'riser2',.3],[44.0,'ding',.5],[44.72,'pop',.4],[46.2,'steps',.4],[46.75,'pop',.5],
 [48.6,'whoosh',.4],[48.86,'hit',.5],[51.3,'pop',.4],[52.92,'coin',.5],[53.28,'fall',.3],[54.1,'reels',.4],[54.56,'ticks',.5],[55.0,'pop',.5],[58.12,'pop',.5],[59.84,'smallwin',.7],
 [61.2,'whoosh',.4],[61.52,'alarm',.5],[62.4,'pop',.4],[63.6,'pop',.4],[64.0,'error',.5],[64.4,'ring',.4],[64.64,'error',.5],[65.84,'notif',.6],[66.48,'pulley',.4],[67.04,'pop',.4],[68.88,'stamp',.9],[68.88,'hit',.5],
 [69.6,'whoosh',.4],[70.6,'pop',.5],[71.48,'pop',.4],[73.84,'pop',.6],[74.6,'pop',.6],[75.6,'pop',.7],[75.62,'sparkle',.4],[76.64,'pop',.7],[77.6,'click',1.2],[77.66,'smallwin',.8],
].filter(x=>x[2]>0);
