// ===== Kit: O buraco mais fundo do mundo (poço de Kola) =====
const GOLD='#F2B53A',BLUE='#4DA6E8',ORANGE='#FF8A3D',SOIL='#B07A45',RUST='#C8743A';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function ell(rx,ry){return `M${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0`}
// manhole-style lid in perspective (center at 0,0), rust patches, bolts
function lid(t,p=1,{bolts=1,glow=0}={}){let h=`<ellipse rx="130" ry="36" fill="#0c0c0c" opacity="${p>.3?1:0}"/>`+PC(ell(130,36),p,5)+PC(ell(96,26),seg(p,.3,1),3.5)+PC('M-130 0 L-130 14 A130 36 0 0 0 130 14 L130 0',seg(p,.2,.8),4);
  if(p>.6){h+=`<path d="M-60 -6 Q-40 -16 -20 -8 Q-30 4 -56 2 Z" fill="${RUST}" opacity=".55"/><path d="M30 8 Q56 0 70 10 Q50 20 34 16 Z" fill="${RUST}" opacity=".5"/><path d="M-10 -20 Q6 -24 14 -18" stroke="${RUST}" stroke-width="3" fill="none" opacity=".8"/>`;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;const k=clamp(bolts*8-i);if(k<=0)continue;h+=`<circle cx="${(Math.cos(a)*113).toFixed(1)}" cy="${(Math.sin(a)*31).toFixed(1)}" r="${(5*k).toFixed(1)}" fill="${W}"/>`}}
  if(glow>0)h+=`<ellipse rx="${150+6*Math.sin(t*4)}" ry="46" stroke="${GOLD}" stroke-width="3" fill="none" opacity="${(glow*.7).toFixed(2)}"/>`;
  return h}
// hole opening seen from above
function holeTop(p=1,rx=46){return `<ellipse rx="${rx}" ry="${rx*.32}" fill="#000" opacity="${p>.3?1:0}"/>`+PC(ell(rx,rx*.32),p,4)}
// plate (prato) seen from above in perspective
function plate(p=1){return PC(ell(80,26),p,5)+PC(ell(52,16),seg(p,.4,1),3)}
function measure(w,p,txt){let h=PC(`M${-w/2} 0 L${w/2} 0`,p,4,GOLD)+PC(`M${-w/2} -12 L${-w/2} 12 M${w/2} -12 L${w/2} 12`,p,4,GOLD);if(p>.8)h+=T(0,-20,txt,22,{w:900,ls:3,col:GOLD,filt:''});return h}
// soil texture under the surface between y0..y1, width w
function soil(w,y0,y1,a=1,seed=0){if(a<=0)return '';let h='';const n=Math.floor(w*(y1-y0)/9000);for(let i=0;i<n;i++){const x=((i*97.3+seed*31)%w)-w/2,y=y0+20+((i*53.7+seed*17)%(y1-y0-30));h+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l14 0" stroke="${SOIL}" stroke-width="3" stroke-linecap="round" opacity="${(.45*a).toFixed(2)}"/>`}return h}
// deep hole: two walls from y0 to depth y, width ww
function holeShaft(y0,y,ww=14,col=W){if(y<=y0)return '';return `<rect x="${-ww/2}" y="${y0}" width="${ww}" height="${(y-y0).toFixed(1)}" fill="#000"/><path d="M${-ww/2} ${y0} L${-ww/2} ${y.toFixed(1)} M${ww/2} ${y0} L${ww/2} ${y.toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`}
// drill bit (spinning zigzag) at 0,0
function bit(t,s=1,on=1){const k=on?t*14:0;let d='M-10 -22';for(let i=0;i<4;i++){const y=-22+i*10;d+=` L${(10*Math.cos(k+i)).toFixed(1)} ${y+5} L${(-10*Math.cos(k+i)).toFixed(1)} ${y+10}`}d+=' L0 24';return `<g transform="scale(${s})"><path d="${d}" ${LS} stroke-width="4"/></g>`}
// drilling rig (torre de perfuração), base at 0,0
function rig(t,p=1,run=0){const sh=run?Math.sin(t*45)*1.5:0;let h=`<g transform="translate(${sh.toFixed(1)} 0)">`+PC('M-90 0 L-26 -300 L26 -300 L90 0',p,5)+PC('M-74 -76 L74 -76 M-58 -152 L58 -152 M-42 -228 L42 -228',seg(p,.3,.9),3.5)+PC('M-74 -76 L58 -152 M74 -76 L-58 -152 M-58 -152 L42 -228 M58 -152 L-42 -228',seg(p,.4,1),2.5);
  h+=PC('M-34 -300 L34 -300 L34 -318 L-34 -318 Z',seg(p,.6,1),4);
  if(p>.7){const yy=-40-((t*30)%60)*run;h+=`<path d="M0 -300 L0 0" stroke="${W}" stroke-width="5"/><circle cx="0" cy="-309" r="7" fill="${W}"/><rect x="-14" y="${(yy-60).toFixed(1)}" width="28" height="18" rx="3" fill="#050505" stroke="${W}" stroke-width="3"/>`}
  h+=PC('M110 0 L110 -62 L190 -62 L190 0 Z',seg(p,.5,1),4);
  if(p>.8){h+=`<circle cx="150" cy="-31" r="14" ${LS} stroke-width="3"/><path d="M150 -31 L${(150+12*Math.cos(t*20*run)).toFixed(1)} ${(-31+12*Math.sin(t*20*run)).toFixed(1)}" ${LS} stroke-width="3"/>`}
  return h+'</g>'}
function lever(ang,p=1){const r=ang*Math.PI/180;return PC('M-24 0 L24 0',p,5)+(p>.5?`<path d="M0 0 L${(Math.sin(r)*56).toFixed(1)} ${(-Math.cos(r)*56).toFixed(1)}" ${LS} stroke-width="5"/><circle cx="${(Math.sin(r)*56).toFixed(1)}" cy="${(-Math.cos(r)*56).toFixed(1)}" r="10" fill="${W}"/>`:'')}
// year plaque
function yearBox(txt,p=1,lbl='ANO'){return PC('M-110 -50 L110 -50 L110 50 L-110 50 Z',p,5)+PC('M-80 -50 L-80 -66 M80 -50 L80 -66',p,5)+(p>.6?T(0,-18,lbl,14,{w:800,ls:5,col:'#A8A8A8',filt:''})+T(0,30,txt,44,{w:900,ls:6,filt:''}):'')}
// core sample cylinder (testemunho)
function coreSample(p=1){let h=`<rect x="-46" y="-110" width="92" height="220" fill="${SOIL}" opacity="${(.18*p).toFixed(2)}"/>`+PC('M-46 -110 L-46 110 A46 14 0 0 0 46 110 L46 -110',p,5,SOIL)+PC('M46 -110 A46 14 0 1 1 -46 -110 A46 14 0 1 1 46 -110',p,5,SOIL);
  if(p>.7)[-60,-10,40,80].forEach((y,i)=>{h+=`<path d="M-46 ${y} Q0 ${y+12} 46 ${y}" stroke="${SOIL}" stroke-width="2.5" fill="none" opacity=".8"/>`});return h}
// magnifier bubble with tiny fossils (gold)
function fossilBubble(t,p=1){let h=`<circle r="96" fill="#070707"/>`+PC(ell(96,96),p,5)+PC('M-30 0 L-58 -12',0,4);
  if(p>.6){const k=seg(p,.6,1);const fs=[[-40,-30,0],[30,-40,1],[-10,20,2],[44,26,0],[-52,40,1],[10,-6,2]];
    fs.forEach(([x,y,ty],i)=>{const r=.85+.12*Math.sin(t*2+i);const o=k;let s='';
      if(ty==0)s=`<circle r="14" stroke="${GOLD}" stroke-width="3" fill="${GOLD}" fill-opacity=".15"/><circle r="4" fill="${GOLD}"/>`;
      else if(ty==1)s=`<path d="M0 0 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -10 0 a10 10 0 1 1 18 0 a14 14 0 1 1 -24 2" stroke="${GOLD}" stroke-width="3" fill="none"/>`;
      else s=`<rect x="-18" y="-6" width="36" height="12" rx="6" stroke="${GOLD}" stroke-width="3" fill="none"/><path d="M-8 -6 L-8 6 M4 -6 L4 6" stroke="${GOLD}" stroke-width="2"/>`;
      h+=`<g transform="translate(${x} ${y}) rotate(${(t*20+i*60).toFixed(0)}) scale(${r.toFixed(3)})" opacity="${o.toFixed(2)}">${s}</g>`})}
  return h}
// rock block with cracks, water drops and steam
function wetRock(t,p=1,crack=0,water=0){let h=PC('M-120 -80 L100 -96 L130 70 L-110 90 Z',p,5,SOIL)+`<path d="M-120 -80 L100 -96 L130 70 L-110 90 Z" fill="${SOIL}" opacity="${(.12*p).toFixed(2)}"/>`;
  h+=PC('M-90 -70 L-50 -20 L-70 20 L-30 70',crack,3.5)+PC('M60 -88 L30 -30 L66 10 L40 66',seg(crack,.2,1),3.5)+PC('M-50 -20 L10 -10 L30 -30',seg(crack,.4,1),3);
  if(water>0){[[-50,-20],[30,-30],[-70,20],[66,10]].forEach(([x,y],i)=>{const q=((t*.9+i*.27)%1);h+=`<path d="M${x} ${(y+q*60).toFixed(1)} q8 12 0 17 q-8 -5 0 -17 Z" fill="${BLUE}" opacity="${(water*(1-q*.8)).toFixed(2)}"/>`});
    for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);const x=-40+i*40;h+=`<path d="M${x} ${(-110-q*60).toFixed(1)} q10 -12 0 -24 q-10 -12 0 -24" stroke="${ORANGE}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(water*(1-q)).toFixed(2)}"/>`}}
  return h}
// thermometer: level 0..1 maps to 0..200°C, bulb at 0,0
function thermo(t,p=1,deg=20,mark100=1,strike=0){const H=360;const lv=clamp(deg/200)*H*.92;let h='';
  if(p>.5){h+=`<rect x="-11" y="${(-lv-20).toFixed(1)}" width="22" height="${(lv+20).toFixed(1)}" fill="${ORANGE}" opacity=".9"/><circle r="30" fill="${ORANGE}" opacity=".9"/>`}
  h+=PC(`M-20 -30 L-20 ${-H} A20 20 0 0 1 20 ${-H} L20 -30`,p,5)+PC(ell(40,40).replace(/M40 0/,'M40 0'),p,5);
  if(p>.7){for(let i=1;i<=9;i++){const y=-i*H*.92/9*(200/200);const yy=-(i*20/200)*H*.92-20;h+=`<path d="M22 ${yy.toFixed(1)} L${i%5==0?44:34} ${yy.toFixed(1)}" ${LS} stroke-width="3"/>`}
    const y100=-(100/200)*H*.92-20;if(mark100>0){h+=`<path d="M-70 ${y100.toFixed(1)} L70 ${y100.toFixed(1)}" stroke="${W}" stroke-width="3" stroke-dasharray="8 8" opacity="${mark100}"/>`+T(-120,y100+8,'100°',22,{w:900,ls:2,filt:'',op:mark100})}
    if(strike>0)h+=PC(`M-160 ${y100+8} L-80 ${y100-4}`,strike,5,ORANGE)}
  return h}
// heat waves
function heat(t,a,n=4,w=200,y=0){if(a<=0)return '';let h='';for(let i=0;i<n;i++){const q=((t*.8+i/n)%1);const x=-w/2+i*w/(n-1);h+=`<path d="M${x} ${(y-q*80).toFixed(1)} q12 -14 0 -28 q-12 -14 0 -28" stroke="${ORANGE}" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(a*(1-q)).toFixed(2)}"/>`}return h}
// closing hole: soft walls bulging inward (squeeze 0..1), pipe in middle bends
function softHole(t,y0,y1,squeeze=0,wob=0,heatA=0){const N=14;let L=`M-120 ${y0}`,R=`M120 ${y0}`;let ptsL=[],ptsR=[];
  for(let i=0;i<=N;i++){const y=y0+(y1-y0)*i/N;const deep=i/N;const b=squeeze*deep*(24+10*Math.sin(i*1.7))+wob*6*Math.sin(t*5+i*1.3)*deep;ptsL.push([-40+b*1.5,y]);ptsR.push([40-b*1.5,y])}
  let dL=`M${ptsL[0][0].toFixed(1)} ${ptsL[0][1]}`;ptsL.slice(1).forEach(([x,y])=>dL+=` L${x.toFixed(1)} ${y.toFixed(1)}`);
  let dR=`M${ptsR[0][0].toFixed(1)} ${ptsR[0][1]}`;ptsR.slice(1).forEach(([x,y])=>dR+=` L${x.toFixed(1)} ${y.toFixed(1)}`);
  let fillL=`M-130 ${y0} `+dL.replace('M','L')+` L-130 ${y1} Z`,fillR=`M130 ${y0} `+dR.replace('M','L')+` L130 ${y1} Z`;
  let h=`<path d="${fillL}" fill="${SOIL}" opacity=".22"/><path d="${fillR}" fill="${SOIL}" opacity=".22"/><path d="${dL}" stroke="${SOIL}" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="${dR}" stroke="${SOIL}" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
  // pipe
  const bend=squeeze*14;h+=`<path d="M0 ${y0-40} L0 ${y0+(y1-y0)*.5} Q${bend} ${y0+(y1-y0)*.75} ${(-bend*.6).toFixed(1)} ${y1-20}" ${LS} stroke-width="5"/>`;
  h+=heat(t,heatA,4,220,y1-10);
  return h}
// crust column (35 km), hole goes 1/3
function crustColumn(t,p=1,hole=0){const y0=-250,y1=250;let h=`<rect x="-90" y="${y0}" width="180" height="${y1-y0}" fill="${SOIL}" opacity="${(.15*p).toFixed(2)}"/>`+PC(`M-90 ${y0} L90 ${y0} L90 ${y1} L-90 ${y1} Z`,p,5,SOIL);
  if(p>.7)[-170,-90,-10,70,150].forEach((y,i)=>{h+=`<path d="M${-70+((i*37)%40)} ${y} l18 0 M${20-((i*23)%30)} ${y+40} l18 0" stroke="${SOIL}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`});
  const hy=y0+(y1-y0)/3*hole;h+=holeShaft(y0,hy,12);
  if(hole>.98){h+=`<path d="M110 ${y0} L130 ${y0} L130 ${y0+(y1-y0)/3} L110 ${y0+(y1-y0)/3}" stroke="${GOLD}" stroke-width="4" fill="none"/>`+T(175,y0+(y1-y0)/6+10,'1/3',30,{w:900,ls:2,col:GOLD,filt:''})}
  return h}
// earth cross-section
function earthCut(t,p=1,core=1){let h='';if(p>.3){const k=seg(p,.3,1);h+=`<circle r="210" fill="${ORANGE}" opacity="${(.10*k).toFixed(2)}"/><circle r="120" fill="${ORANGE}" opacity="${(.22*k).toFixed(2)}"/><circle r="58" fill="${GOLD}" opacity="${(.55*k*core).toFixed(2)}"/>`}
  h+=PC(ell(220,220),p,6)+PC(ell(120,120),seg(p,.3,.9),3,ORANGE)+PC(ell(58,58),seg(p,.5,1),3,GOLD);return h}
function medal(t,p=1){const sw=Math.sin(t*2)*4;return `<g transform="rotate(${sw.toFixed(1)})">`+PC('M-30 -110 L-10 -40 M30 -110 L10 -40',p,5)+PC(ell(46,46).replace('M46 0','M46 0'),p,5,GOLD)+(p>.6?`<circle r="40" fill="${GOLD}" opacity=".18"/>`+T(0,-2,'12.262',18,{w:900,ls:1,col:GOLD,filt:''})+T(0,20,'METROS',11,{w:800,ls:2,col:GOLD,filt:''}):'')+'</g>'}
function sparks(t,a,x=0,y=0){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const q=((t*2.2+i*.137)%1);const ang=-Math.PI/2+(i-3.5)*.35;const r=10+q*60;h+=`<circle cx="${(x+Math.cos(ang)*r).toFixed(1)}" cy="${(y+Math.sin(ang)*r+q*q*40).toFixed(1)}" r="${(3.5*(1-q)+1).toFixed(1)}" fill="${ORANGE}" opacity="${(a*(1-q)).toFixed(2)}"/>`}return h}
