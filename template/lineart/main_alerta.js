const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [5.84,1500,560,1,.7],
 [20.96,3000,560,1,.7],
 [37.84,4500,560,1,.7],
 [46.96,6000,560,1,.7],
 [58.56,7500,560,1,.7],
 [68.48,9000,560,1,.7],[69.3,9000,560,1.03,6.0],
];
const PUNCH=[[2.84,.05],[3.28,.04],[4.64,.05],[7.68,.04],[9.4,.04],[11.2,.07],[13.12,.05],[15.24,.05],[17.2,.08],[18.12,.04],[19.8,.04],[23.2,.05],[25.0,.06],[26.68,.04],[30.16,.05],[32.8,.05],[34.24,.05],[35.44,.05],[36.56,.06],[40.72,.05],[42.72,.08],[43.76,.05],[44.88,.05],[47.68,.05],[49.44,.05],[51.6,.07],[53.52,.06],[55.36,.04],[56.32,.04],[57.44,.04],[59.8,.05],[62.4,.04],[65.68,.06],[67.0,.05],[71.84,.06],[74.64,.05],[77.6,.05]];
const SHAKE=[[11.2,.45,6],[42.72,.5,3],[2.84,.4,2]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.2,'E SE O SEU CELULAR','COMEÇASSE A APITAR SOZINHO...',2.32],[4.36,'ÀS 6','DA MANHÃ?',4.88],
 [5.92,'FOI O QUE ACONTECEU','NESTA SEGUNDA EM SÃO PAULO',6.92],[8.88,'VENTOS DE 75 KM/H','DERRUBARAM ÁRVORES',11.2],[12.64,'MAIS DE 800 MIL IMÓVEIS','FICARAM SEM LUZ',14.64],[16.0,'E OS CELULARES DA CIDADE','ACENDERAM JUNTOS',17.2],[19.44,'COM O MESMO AVISO'],
 [20.96,''],[23.2,'NINGUÉM MANDOU ESSE AVISO','PRO SEU NÚMERO',24.64],[25.72,'A DEFESA CIVIL DESENHA','UM PEDAÇO DO MAPA...',26.68],[28.4,'E MANDA A MENSAGEM','DIRETO PRAS ANTENAS',29.52],[31.04,'CADA ANTENA REPETE','PRA TODO CELULAR PERTO',32.24],[34.24,'SEM APLICATIVO.'],[35.44,'SEM CADASTRO.'],[36.56,'SEM INTERNET.'],
 [38.1,'EXISTEM DOIS TIPOS'],[39.44,'O ALERTA SEVERO','DÁ UM BIPE',40.44],[41.44,'O EXTREMO TOCA','COMO SIRENE',42.16],[43.4,'ATÉ NO','MODO SILENCIOSO',43.64],[44.88,'E TRAVA A TELA','ATÉ VOCÊ LER',45.8],
 [47.04,'MUITA GENTE RECLAMOU'],[48.4,'O VENTO COMEÇOU ÀS 4...','E O AVISO SÓ CHEGOU ÀS 6',50.16],[52.32,'ESSE ALERTA É','O ÚLTIMO DEGRAU',53.52],[54.72,'ANTES VEM A PREVISÃO,','AS REDES SOCIAIS E O SMS',56.16],
 [58.64,'O DETALHE QUE','QUASE NINGUÉM USA',59.64],[61.33,'MANDE O SEU CEP POR SMS','PRO NÚMERO 40199',63.76],[65.68,'E RECEBA AVISOS','ATÉ 6 HORAS ANTES',66.56],
 [68.55,'DA PRÓXIMA VEZ QUE O CELULAR','APITAR SOZINHO...',69.52],[71.15,'NÃO É NINGUÉM','TE VIGIANDO',71.36],[72.8,'É A ANTENA DA SUA RUA','TENTANDO TE ACORDAR A TEMPO',74.2],[76.05,'ME SEGUE','PRA ENTENDER A PRÓXIMA NOTÍCIA',76.4],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function scr(t,{clock='06:05',tri=0,col=AMBER,sz=1}={}){let h=T(0,-70*sz,clock,26*sz,{w:900,ls:2,col:tri>0?col:'#BBBBBB',filt:''});if(tri>0)h+=`<g transform="translate(0 ${12*sz}) scale(${(back(tri)*sz).toFixed(3)})">${warnTri(1.1,col)}</g>`+T(0,74*sz,'ALERTA',16*sz,{w:900,ls:3,col,filt:''});return h}
// A: hook — phone beeping by itself at 6 a.m.
function sA(t){const X=0;let h=floor(X);
  const jump=t>3.28&&t<3.8?Math.sin(seg(t,3.28,3.8)*Math.PI)*24:0;
  h+=person(X-230,FY-jump,t,{op:ap(t,.2)[0]});
  if(t>3.28){const [o,s]=ap(t,3.28);h+=G(X-230,FY-250+Math.sin(t*5)*5,s,o,bang(1.1,AMBER))}
  if(t>1.76){const [o]=ap(t,1.76);h+=G(X+170,FY,1,o,nightstand(seg(t,1.76,2.3)));
    const lit=t>2.84?ease(seg(t,2.84,3.1)):0;const shk=t>2.84?Math.sin(t*55)*3:0;
    h+=G(X+170+shk,FY-120-100,.72,o,cel(seg(t,2.0,2.6),{lit,inner:scr(t,{tri:t>2.84?seg(t,2.84,3.2):0})})+vib(t,lit,72,100));
    if(t>2.84)h+=N(X+170,FY-220,1,1,rings(t,lit,60,230,AMBER,3,.9))}
  if(t>4.64){const [o,s]=ap(t,4.64);h+=G(X+170,FY-375,s,o,pillC('6 DA MANHÃ',GOLD,{size:20}))}
  return h}
// B: Monday in SP — 75 km/h wind, trees down, 800k without power, every phone lit at once
function sB(t){const X=1500;let h=floor(X);
  if(t>7.0&&t<8.85){const [o,s]=ap(t,7.0,8.6);h+=G(X,500,s,o,pillC('SEGUNDA, 7 DE DEZEMBRO',W,{size:20}))}
  if(t>7.68&&t<8.85){const [o,s]=ap(t,7.68,8.6);h+=G(X,600,s*1.2,o,pillC('SÃO PAULO',GOLD,{size:24}))}
  if(t>8.7&&t<12.7){const [o]=ap(t,8.7,12.4);
    const fall=t>11.2?eio(seg(t,11.2,11.9)):0;const bend=8+5*Math.sin(t*4)+fall*60;
    h+=G(X+170,FY,1,o,tree(t,seg(t,8.7,9.4),bend))+N(X,FY-170,1,o,windLines(t,1,5,700))+N(X+120,FY,1,o,leaves(t,1));
    h+=G(X-280,FY,1,o,anemo(t,seg(t,8.9,9.4),t*14));
    if(t>9.4){const [o2,s2]=ap(t,9.4,12.4);const v=Math.round(75*ease(seg(t,9.4,10.9)));h+=G(X-280,430,s2,o2,T(0,0,v+' KM/H',40,{w:900,ls:2,col:BLUE}))}
    if(t>11.9){const [o2,s2]=ap(t,11.9,12.4);h+=G(X+300,520,s2,o2,dpillC('ÁRVORES NO CHÃO',RED,20))}}
  if(t>12.6&&t<16.1){const [o]=ap(t,12.6,15.8);const off=t>14.64?Math.floor(seg(t,14.64,15.4)*6):0;h+=G(X,FY,1.1,o,houses(t,seg(t,12.6,13.3),5-off));
    if(t>13.12){const [o2,s2]=ap(t,13.12,15.8);const v=Math.round(800*ease(seg(t,13.12,14.0)));h+=G(X,430,s2,o2,T(0,0,'+ DE '+v+' MIL',46,{w:900,ls:2,col:GOLD}))}
    if(t>15.24){const [o2,s2]=ap(t,15.24,15.8);h+=G(X,530,s2,o2,pillC('SEM LUZ',RED,{size:22}))}}
  if(t>16.0){const [o]=ap(t,16.0);const lit=t>17.2?ease(seg(t,17.2,17.4)):0;
    for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;const x=X-360+c*180,y=470+r*210;const q=ap(t,16.24+i*.06)[0];
      const shk=lit>0?Math.sin(t*50+i)*2:0;h+=G(x+shk,y,.55,o*q,cel(1,{lit,inner:scr(t,{tri:lit,sz:1.1})}))}
    if(t>18.12&&t<19.4){const [o2,s2]=ap(t,18.12,19.2);h+=G(X,780,s2,o2,pillC('TODOS AO MESMO TEMPO',AMBER,{size:20}))}
    if(t>19.8){const [o2,s2]=ap(t,19.8);h+=G(X,780,s2,o2,pillC('O MESMO AVISO',AMBER,{size:22,fill:false}))}}
  return h}
// C: nobody sent it to your number — map polygon → antennas → every phone nearby; no app/no signup/no internet
const POLY=[[-120,-90],[60,-130],[170,-30],[110,90],[-80,110],[-160,20]];
function polyPath(){return 'M'+POLY.map(p=>p.join(' ')).join(' L')+' Z'}
function polyPt(q){const n=POLY.length;const f=q*n;const i=Math.min(n-1,Math.floor(f));const a=POLY[i],b=POLY[(i+1)%n];const k=f-i;return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)]}
function sC(t){const X=3000;let h='';
  if(t<23.25){const [o,s]=ap(t,21.09,22.95);h+=G(X,470,s,o,T(0,0,'AGORA',40,{w:900,ls:6,col:'#CCC'}))+G(X,545,s,o,T(0,0,'A PARTE',56,{w:900,ls:6}))+G(X,625,s,o,T(0,0,'ESTRANHA',64,{w:900,ls:8,col:AMBER}))}
  if(t>23.1)h+=floor(X,FY,ap(t,23.1)[0]);
  if(t>23.2&&t<25.75){const [o,s]=ap(t,23.2,25.5);h+=person(X-330,FY,t,{op:o});h+=G(X+90,540,s*1.3,o,numberCard());
    if(t>25.0){const [o2,s2]=ap(t,25.0,25.5);h+=G(X+300,490,s2,o2,xRed(1.3))}}
  // map phase
  if(t>25.72&&t<34.3){const [o]=ap(t,25.72,34.0);const mv=eio(seg(t,28.4,29.0));const mx=lerp(X,X-250,mv),my=lerp(560,470,mv),ms=lerp(1,.5,mv);
    let inner=cityMap(seg(t,25.72,26.4));const dp=seg(t,26.68,28.3);
    if(dp>0){inner+=PC(polyPath(),dp,5,GOLD,'stroke-dasharray="1 1"')+(dp>=1?`<path d="${polyPath()}" fill="${GOLD}" fill-opacity="${(.18+.06*Math.sin(t*4)).toFixed(3)}" stroke="${GOLD}" stroke-width="5" stroke-dasharray="14 10"/>`:'');
      if(dp<1){const [px,py]=polyPt(dp);inner+=`<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})">${pencil(1)}</g>`}}
    h+=G(mx,my,ms,o,inner);
    if(t>28.0&&t<28.4){}
  }
  if(t>29.6&&t<34.3){const [o]=ap(t,29.6,34.0);
    [[X+20,30.16],[X+250,30.4]].forEach(([tx,st])=>{const [o2]=ap(t,st,34.0);h+=G(tx,FY,.9,o2*o,tower(t,seg(t,st,st+.6)));if(t>31.4)h+=N(tx,FY-252,1,o2*o,rings(t,ease(seg(t,31.4,31.9)),20,170,AMBER,3,.9))});
    // envelopes fly from map to the towers
    [[X+20,0],[X+250,.2]].forEach(([tx,dl])=>{const q=eio(seg(t,28.8+dl,30.2+dl));if(q>0&&q<1){const x=lerp(X-250,tx,q),y=lerp(470,FY-260,q)-Math.sin(q*Math.PI)*110;h+=G(x,y,.75,1,msg())}});
    // people with phones near the towers
    const PX=[X-120,X+135,X+365];PX.forEach((px,i)=>{const [o2]=ap(t,31.3+i*.12,34.0);h+=N(px,FY,1,o2*o,mini(0,0,.45,W));const lit=t>32.8?ease(seg(t,32.8+i*.12,33.0+i*.12)):0;
      h+=G(px+(i==2?-34:34),FY-58,.26,o2*o,cel(1,{lit,inner:lit>0?`<g transform="scale(1.4)">${warnTri(1.2)}</g>`:''}))});
  }
  const ics=[[appGrid,'APLICATIVO',34.24],[clipForm,'CADASTRO',35.44],[wifi,'INTERNET',36.56]];
  ics.forEach(([fn,l,st],i)=>{if(t>st){const [o,s]=ap(t,st);const x=X-290+i*290;h+=G(x,530,s*1.3,o,fn())+G(x+48,490,s*(t>st+.25?1:0),o,xRed(.9))+G(x,660,s,o,I.pill('SEM '+l,{size:18}))}});
  return h}
// D: two kinds — severe beeps; extreme = siren, even on silent, locks screen
function sD(t){const X=4500;let h=floor(X);
  const L=X-220,R=X+220;
  if(t>38.0){const [o]=ap(t,38.0);const lit=t>40.72?ease(seg(t,40.72,40.9)):0;const dim=t>44.9?.5:0;
    h+=G(L,560,.85,o*(1-dim),cel(seg(t,38.0,38.6),{lit,inner:scr(t,{tri:t>40.72?seg(t,40.72,41.0):0})}))+G(L,735,1,o,pillC('SEVERO',AMBER,{size:20}));
    if(t>40.72&&t<41.6){const [o2,s2]=ap(t,40.72,41.3);h+=G(L+105,420,s2,o2,T(0,0,'BIP!',30,{w:900,ls:2,col:AMBER}))}}
  if(t>38.3){const [o]=ap(t,38.3);const lit=t>42.72?ease(seg(t,42.72,42.9)):0;const shk=t>42.72&&t<44.6?Math.sin(t*60)*3:0;
    let inner='';if(t>42.16&&t<44.88)inner=`<g transform="translate(0 30) scale(.8)">${siren(t,lit)}</g>`+T(0,-70,'EXTREMO',18,{w:900,ls:2,col:RED,filt:''});
    else if(t>=44.88){const op=t>46.3?ease(seg(t,46.3,46.6)):0;inner=`<g transform="translate(0 0) scale(1.3)">${padlock(t>46.3?GREEN:RED,op)}</g>`+T(0,-70,'EXTREMO',18,{w:900,ls:2,col:RED,filt:''})}
    else inner=scr(t,{});
    h+=G(R+shk,560,.85,o,cel(seg(t,38.3,38.9),{lit:t>=44.88?1:lit,col:RED,inner}))+G(R,735,1,o,pillC('EXTREMO',RED,{size:20}));
    if(t>42.72&&t<44.9)h+=N(R,560,1,1,rings(t,lit,110,300,RED,3,1.1))}
  if(t>43.4&&t<44.9){const [o,s]=ap(t,43.4,44.7);h+=G(X+20,440,s*1.2,o,muteIcon('#BBBBBB',1));if(t>43.76){const [o2,s2]=ap(t,43.76,44.7);h+=G(X+20,560,s2,o2,T(0,0,'ALTO!',30,{w:900,ls:3,col:RED}))}}
  if(t>45.8&&t<46.95){const [o,s]=ap(t,45.8);h+=G(R+130,440,s,o,T(0,0,'OK',26,{w:900,ls:2,col:GREEN}))}
  return h}
// E: wind at 4, alert at 6 — the alert is the last step: forecast, social, SMS, alert
function sE(t){const X=6000;let h=floor(X);
  if(t<52.4){const [o]=ap(t,47.0,52.1);const ang=t>47.68?1:0;h+=person(X-360,FY,t,{op:o,dim:0});
    if(ang){const [o2,s2]=ap(t,47.68,52.1);h+=G(X-360,FY-245+Math.sin(t*6)*4,s2,o2,T(0,0,'?!',54,{w:900,ls:0,col:RED}))}
    if(t>48.6){const [o2,s2]=ap(t,48.6,52.1);h+=G(X-110,520,s2,o2,clockCard('04:00',BLUE))+N(X-110,680,1,o2,windLines(t,1,3,260))}
    if(t>50.24){const [o2,s2]=ap(t,50.24,52.1);h+=G(X+250,520,s2,o2,clockCard('06:05',AMBER))+G(X+250,630,s2*.9,o2,warnTri(1.1));
      h+=G(X+70,520,1,o2,PC('M-40 0 L30 0 M18 -12 L30 0 L18 12',seg(t,50.24,50.7),5,'#BBBBBB'))}
    if(t>51.6){const [o2,s2]=ap(t,51.6,52.1);h+=G(X+70,410,s2,o2,dpillC('2 HORAS DEPOIS',RED,20))}}
  if(t>52.3){const [o]=ap(t,52.3);const LT=[55.36,56.32,57.44,53.52];const lit=LT.map(a=>t>a?ease(seg(t,a,a+.3)):0);
    h+=G(X+40,FY,1,o,stairs(t,seg(t,52.3,53.2),lit));
    const ICN=[cloudSun(),likeCard(),chatB(),warnTri(1.2)];const LB=['PREVISÃO','REDES','SMS','ÚLTIMO'];
    for(let i=0;i<4;i++){if(lit[i]>0){const x=X+40-300+i*150+75,y=FY-(i+1)*70;h+=G(x,y-150,back(seg(t,LT[i],LT[i]+.4)),1,ICN[i])+G(x,y+34,1,lit[i],T(0,0,LB[i],15,{w:900,ls:2,col:i===3?AMBER:W,filt:''}))}}
    
    // mini climbing the steps
    let st=-1;for(let i=0;i<3;i++)if(t>LT[i])st=i;const tx=st<0?X-380:X+40-300+st*150+75,ty=st<0?FY:FY-(st+1)*70;
    h+=person(tx,ty,t,{op:ap(t,52.5)[0],s:.5})}
  return h}
// F: the tip — SMS your CEP to 40199, warnings up to 6 hours earlier
function sF(t){const X=7500;let h=floor(X);
  h+=person(X-330,FY,t,{op:ap(t,58.7)[0],ring:t>67.0?.8:0});
  if(t>59.24&&t<61.3){const [o,s]=ap(t,59.24,61.1);h+=G(X-330,490+Math.sin(t*4)*5,s,o,T(0,0,'?',60,{w:900,ls:0,col:GOLD}))}
  if(t>59.8){const [o]=ap(t,59.8);let inner='';
    const dig=['','4','40','401','4019','40199'];const DT=[63.96,64.48,64.77,64.9,65.16];let n=0;DT.forEach(a=>{if(t>a)n++});
    inner+=T(-80,-110,'PARA:',16,{w:800,ls:2,col:'#AAA',anchor:'start',filt:''})+T(-12,-110,dig[n]+((t*2)%1<.5&&n<5&&t>63.0?'|':''),24,{w:900,ls:2,col:GOLD,anchor:'start',filt:''})+`<path d="M-85 -96 L85 -96" stroke="#666" stroke-width="2"/>`;
    if(t>62.4){const q=t>65.68?eio(seg(t,65.68,66.2)):0;const [o2,s2]=ap(t,62.4);inner+=`<g transform="translate(${(30-q*0).toFixed(1)} ${(40-q*120).toFixed(1)}) scale(${s2.toFixed(3)})" opacity="${(o2*(1-seg(q,.8,1))).toFixed(2)}"><rect x="-80" y="-26" width="150" height="52" rx="16" fill="${GREEN}" fill-opacity=".25" stroke="${GREEN}" stroke-width="3.5"/>${T(-5,8,'SEU CEP',20,{w:900,ls:2,col:W,filt:''})}</g>`}
    if(t>66.2){const [o2,s2]=ap(t,66.2);inner+=`<g transform="translate(0 30) scale(${s2.toFixed(3)})" opacity="${o2.toFixed(2)}">${checkG(1.3)}</g>`+T(0,90,'CADASTRADO',16,{w:900,ls:2,col:GREEN,filt:''})}
    h+=G(X+120,560,1,o,cel(seg(t,59.8,60.4),{w:220,h:340,lit:.4,col:BLUE,inner}))}
  if(t>66.56){const [o,s]=ap(t,66.56);h+=G(X-250,440,s,o,pillC('ATÉ 6 H ANTES',GREEN,{size:22}))}
  return h}
// G: impact ending — not someone watching you; it's the antenna on your street trying to wake you in time
function sG(t){const X=9000;let h=floor(X);
  h+=person(X-270,FY,t,{op:ap(t,68.6)[0],ring:t>74.64&&t<76?.8:0});
  if(t>69.52&&t<76.0){const [o]=ap(t,69.52,75.7);const lit=ease(seg(t,69.92,70.2));h+=G(X-170+Math.sin(t*50)*2*lit,FY-260,.45,o,cel(1,{lit,inner:lit>0?`<g transform="scale(1.6)">${warnTri(1)}</g>`:''})+vib(t,lit*(t<72.6?1:0),80,100))}
  if(t>71.15&&t<72.85){const [o,s]=ap(t,71.15,72.6);h+=G(X+240,500,s*1.3,o,secCam(t));if(t>71.84){const [o2,s2]=ap(t,71.84,72.6);h+=G(X+240,580,s2,o2,xRed(1.2))}}
  if(t>72.8&&t<76.1){const [o]=ap(t,72.8,75.8);h+=G(X+60,FY,1,o,sunRise(t,ease(seg(t,74.64,75.6))));h+=G(X+260,FY,.95,o,tower(t,seg(t,72.9,73.5)));
    if(t>73.6)h+=N(X+260,FY-262,1,o,rings(t,ease(seg(t,73.6,74.0)),20,380,AMBER,4,.7));
    if(t>73.84){const [o2,s2]=ap(t,73.84,75.8);h+=G(X+260,FY+40,s2,o2,I.pill('SUA RUA',{size:16}))}}
  if(t>76.05){const cl=t>77.6;const [o3,s3]=ap(t,76.05);const pul=cl?1+.06*Math.sin((t-77.6)*8)*Math.exp(-(t-77.6)*2):1;
    h+=G(X+160,560,s3*pul,o3,`<rect x="-160" y="-36" width="320" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><g transform="translate(-118 2) scale(.5)">${rings(t,1,4,40,cl?'#050505':AMBER,2,1)}<circle r="6" fill="${cl?'#050505':AMBER}"/></g>`+T(18,9,cl?'SEGUINDO':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+160,560,1,1-seg(t,78.4,79.2),sparkle(t,1,190))}
  return h}
const SCENES=[[sA,0,6.7],[sB,5.0,21.9],[sC,20.1,38.8],[sD,37.0,47.9],[sE,46.1,59.5],[sF,57.7,69.4],[sG,67.6,99]];
const TOTAL=80.8;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,20.9,21.3))*(1-ease(seg(t,23.1,23.6)))*.55, ease(seg(t,42.6,42.9))*(1-ease(seg(t,44.6,45.0)))*.45);
  const flash=(t>17.2&&t<17.5?(1-seg(t,17.2,17.5))*.12:0)+(t>11.6&&t<11.9?(1-seg(t,11.6,11.9))*.08:0)+(t>2.84&&t<3.05?(1-seg(t,2.84,3.05))*.08:0);
  const redf=(t>42.72&&t<44.6)?(.06*Math.max(0,Math.sin((t-42.72)*9))):0;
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
  <rect width="1080" height="1080" fill="${RED}" opacity="${redf.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#fff" opacity="${flash.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#000" opacity="${(1-fade).toFixed(3)}"/>`;
}
window.render=render;window.TOTAL=TOTAL;
window.SFX=[
 [0.1,'pop',.4],[1.76,'pop',.4],[2.0,'neon',.4],[2.84,'alertone',.9],[3.28,'pop',.5],[4.64,'pop',.5],
 [5.84,'whoosh',.4],[7.0,'pop',.4],[7.68,'pop',.5],[8.7,'gust',.9],[9.4,'ticks',.4],[10.4,'gust',.7],[11.2,'treefall',.9],[11.9,'pop',.4],[12.6,'pop',.3],[13.12,'riser2',.3],[14.64,'switch',.5],[14.9,'switch',.4],[15.15,'switch',.4],[15.24,'buzz',.4],[16.24,'pop',.3],[16.6,'pop',.3],[17.2,'alertone',1.0],[18.12,'pop',.4],[19.8,'pop',.5],
 [20.96,'whoosh',.4],[21.09,'hit',.5],[23.2,'pop',.4],[25.0,'error',.6],[25.72,'paper',.4],[26.68,'marker',.6],[28.4,'whoosh',.3],[28.8,'throwswoosh',.4],[30.16,'pop',.4],[30.4,'pop',.4],[31.4,'scan',.4],[32.8,'notif',.5],[32.95,'notif',.4],[34.24,'error',.5],[35.44,'error',.5],[36.56,'error',.6],
 [37.84,'whoosh',.4],[38.0,'pop',.4],[38.3,'pop',.4],[40.72,'beep',.8],[42.72,'siren',.9],[43.4,'pop',.4],[43.76,'hit',.4],[44.88,'lock',.7],[46.3,'click',.9],[46.32,'ding',.4],
 [46.96,'whoosh',.4],[47.68,'pop',.4],[48.6,'clock',.4],[48.7,'gust',.5],[50.24,'notif',.6],[51.6,'buzz',.4],[52.3,'pop',.4],[53.52,'ding',.5],[55.36,'pop',.5],[55.4,'steps',.3],[56.32,'pop',.5],[56.36,'steps',.3],[57.44,'pop',.5],[57.48,'steps',.3],
 [58.56,'whoosh',.4],[59.24,'pop',.4],[59.8,'neon',.4],[62.4,'pop',.4],[63.96,'typing',.6],[65.68,'throwswoosh',.5],[66.2,'notif',.6],[66.56,'pop',.5],[67.0,'smallwin',.6],
 [68.48,'whoosh',.4],[69.92,'alertone',.5],[71.15,'pop',.4],[71.84,'error',.5],[72.8,'pop',.4],[73.6,'scan',.3],[74.64,'sparkle',.5],[74.7,'grow',.4],[76.05,'pop',.6],[77.6,'click',1.2],[77.66,'smallwin',.8],
].filter(x=>x[2]>0);
