// ===== Kit: chuva de meteoros Geminídeas =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',ORANGE='#FF8A3D',ROCK='#9C8F80',ICE='#9FD8FF';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function circ(r){return `M${r} 0 A${r} ${r} 0 1 1 ${-r} 0 A${r} ${r} 0 1 1 ${r} 0`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
// twinkling star field inside a box
function stars(t,w,y0,y1,n=40,a=1,seed=1){let h='';for(let i=0;i<n;i++){const x=((i*173.3*seed)%w)-w/2;const y=y0+((i*97.1+seed*31)%(y1-y0));const tw=.45+.55*Math.abs(Math.sin(t*1.3+i*2.1));h+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.4+(i%3)*.7).toFixed(1)}" fill="#fff" opacity="${(a*tw*.8).toFixed(2)}"/>`}return h}
// meteor streak: starts at (x,y), travels len along angle (deg) in dur seconds
function meteor(t,t0,x,y,ang=150,len=260,dur=.6,col=GOLD,w=4){const q=(t-t0)/dur;if(q<0||q>1.35)return '';const r=ang*Math.PI/180,dx=Math.cos(r),dy=Math.sin(r);
  const hd=len*ease(Math.min(q,1));const tl=len*.55*Math.min(q*1.6,1);const fade=q>.75?1-seg(q,.75,1.35):1;let h='';
  for(let k=0;k<4;k++){const a=hd-tl*k/4,b=hd-tl*(k+1)/4;h+=`<path d="M${(x+dx*b).toFixed(1)} ${(y+dy*b).toFixed(1)} L${(x+dx*a).toFixed(1)} ${(y+dy*a).toFixed(1)}" stroke="${col}" stroke-width="${(w*(1-k*.2)).toFixed(1)}" stroke-linecap="round" opacity="${(fade*(1-k*.22)).toFixed(2)}"/>`}
  h+=`<circle cx="${(x+dx*hd).toFixed(1)}" cy="${(y+dy*hd).toFixed(1)}" r="${(w*.9).toFixed(1)}" fill="#fff" opacity="${fade.toFixed(2)}"/>`;return h}
// sleeping mat (esteira) with stripes
function mat(p=1){let h=PC('M-150 -14 L150 -14 Q160 -14 160 -4 L160 0 L-160 0 L-160 -4 Q-160 -14 -150 -14 Z',p,4);for(let i=0;i<7;i++){const x=-120+i*40;h+=`<path d="M${x} -12 L${x} -2" stroke="${BLUE}" stroke-width="3" opacity="${p>.6?.8:0}"/>`}return h}
// clothesline (varal) with a shirt swinging = quintal
function varal(t,p=1){const sw=Math.sin(t*1.6)*4;let h=PC('M-170 0 L-170 -230 M170 0 L170 -230',p,5)+PC('M-170 -220 Q0 -196 170 -220',seg(p,.3,1),3);
  if(p>.7)h+=`<g transform="translate(-40 -210) rotate(${sw.toFixed(1)})"><path d="M-34 0 L-14 -2 Q0 8 14 -2 L34 0 L44 22 L30 28 L28 70 L-28 70 L-30 28 L-44 22 Z" fill="#050505" stroke="${W}" stroke-width="4" stroke-linejoin="round"/></g><g transform="translate(70 -206) rotate(${(-sw).toFixed(1)})"><path d="M-22 0 L22 0 L20 56 L4 56 L0 20 L-4 56 L-20 56 Z" fill="#050505" stroke="${BLUE}" stroke-width="4" stroke-linejoin="round"/></g>`;return h}
// tear-off calendar page flipping from a to b
function calPage(t,p=1,flip=0,a='13',b='14',mo='DEZ'){let h=PC('M-70 -80 L70 -80 L70 80 L-70 80 Z',p,5)+(p>.5?`<rect x="-70" y="-80" width="140" height="36" fill="${RED}" opacity=".85"/>`+T(0,-54,mo,20,{w:900,ls:5,filt:''}):'');
  if(p>.7){const num=flip<.5?a:b;const sc=Math.abs(Math.cos(flip*Math.PI));h+=`<g transform="translate(0 22) scale(1 ${Math.max(.05,sc).toFixed(3)})">`+T(0,26,num,74,{w:900,ls:0,filt:''})+'</g>'}
  [-40,40].forEach(x=>h+=PC(`M${x} -94 L${x} -66`,p,5));return h}
// constellation of Gemini: two little figures made of stars
function gemini(t,p=1){const A=[[-60,-120],[-60,-60],[-90,-10],[-30,-10],[-60,40],[-90,100],[-30,100]],B=A.map(([x,y])=>[x+120,y+10]);
  const L=[[0,1],[1,2],[1,3],[1,4],[4,5],[4,6]];let h='';[A,B].forEach((S,si)=>{L.forEach(([i,j],k)=>{const q=seg(p,.2+k*.08+si*.1,.5+k*.08+si*.1);if(q>0)h+=`<path d="M${S[i][0]} ${S[i][1]} L${lerp(S[i][0],S[j][0],q).toFixed(1)} ${lerp(S[i][1],S[j][1],q).toFixed(1)}" stroke="#bbb" stroke-width="2.5" stroke-dasharray="6 6"/>`});
    S.forEach(([x,y],k)=>{const q=seg(p,k*.06+si*.1,k*.06+si*.1+.2);if(q>0)h+=`<circle cx="${x}" cy="${y}" r="${(k==0?9:6)*back(q)}" fill="${k==0?GOLD:'#fff'}" opacity="${(.7+.3*Math.sin(t*3+k)).toFixed(2)}"/>`})});
  h+=`<path d="M-60 -120 L60 -110" stroke="${GOLD}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${seg(p,.8,1)}"/>`;return h}
// podium with "1"
function podium(p=1){return PC('M-150 0 L-150 -70 L-50 -70 L-50 -130 L50 -130 L50 -90 L150 -90 L150 0 Z',p,5)+(p>.6?T(0,-80,'1',46,{w:900,ls:0,col:GOLD,filt:''})+T(-100,-24,'2',28,{w:900,ls:0,col:'#999',filt:''})+T(100,-34,'3',28,{w:900,ls:0,col:'#999',filt:''}):'')}
// round sky window with meteors falling; n = meteors visible density
function skyWindow(t,p=1,rate=1,col=W,seed=1){let h=PC(circ(120),p,5,col);if(p<.6)return h;h+=`<clipPath id="cw${seed}"><circle r="115"/></clipPath><g clip-path="url(#cw${seed})">`+stars(t,230,-115,115,18,1,seed);
  const N=rate>.5?9:3;for(let i=0;i<N;i++){const cyc=rate>.5?1.4:2.4;const off=i*cyc/N;const k=Math.floor((t-off)/cyc);const t0=k*cyc+off;const sx=-60+((k*53+i*71)%140);h+=meteor(t,t0,sx,-110,125,200,.55,GOLD,3.5)}
  return h+'</g>'}
function flagBR(p=1){return `<g opacity="${p}"><rect x="-44" y="-30" width="88" height="60" rx="4" fill="${GREEN}" opacity=".85"/><path d="M0 -24 L38 0 L0 24 L-38 0 Z" fill="${GOLD}"/><circle r="13" fill="${BLUE}"/></g>`}
function keyhole(t,p=1){return PC(circ(70),p,5,GOLD)+(p>.6?`<path d="M0 -34 A18 18 0 1 1 -0.1 -34 Z M-10 -8 L-18 36 L18 36 L10 -8 Z" fill="${GOLD}" opacity="${(.75+.25*Math.sin(t*5)).toFixed(2)}"/>`:'')}
// comet: ice ball + blue tail
function comet(t,p=1){let h='';for(let i=0;i<5;i++){const yy=-30+i*15;const wv=Math.sin(t*4+i)*6;h+=PC(`M30 ${yy*.4} Q140 ${yy+wv} 260 ${yy*1.8+wv}`,seg(p,.3,1),3,ICE,`opacity="${(.9-i*.08).toFixed(2)}"`)}
  h+=PC(circ(46),p,5,ICE)+(p>.5?`<circle r="44" fill="${ICE}" opacity=".18"/><path d="M-20 -14 L0 -28 L18 -10 L8 14 L-16 10 Z" stroke="${ICE}" stroke-width="3" fill="none" opacity=".8"/>`:'');return h}
// rock asteroid (irregular) with heat (0..1) and cracks (0..1)
const RK='M-95 -20 Q-90 -70 -40 -82 Q10 -98 55 -72 Q100 -50 96 0 Q100 50 55 76 Q5 96 -45 80 Q-98 60 -95 -20 Z';
function rock(t,p=1,heat=0,cracks=0,spin=0){let h=`<g transform="rotate(${(spin).toFixed(1)})">`;
  if(heat>0)h+=`<path d="${RK}" fill="${ORANGE}" opacity="${(heat*.35*(.85+.15*Math.sin(t*9))).toFixed(2)}" filter="url(#fP)"/>`;
  h+=`<path d="${RK}" fill="#050505" opacity="${p>.3?1:0}"/>`+PC(RK,p,5,heat>.5?ORANGE:ROCK);
  if(heat>0)h+=`<path d="${RK}" fill="${ORANGE}" opacity="${(heat*.25).toFixed(2)}"/>`;
  if(p>.6)h+=`<circle cx="-36" cy="-24" r="16" ${LS} stroke="${ROCK}" stroke-width="3"/><circle cx="30" cy="30" r="22" ${LS} stroke="${ROCK}" stroke-width="3"/><circle cx="44" cy="-40" r="9" ${LS} stroke="${ROCK}" stroke-width="3"/>`;
  if(cracks>0){const C=['M-10 -88 L-4 -50 L-20 -20 L-6 10','M96 -4 L60 6 L40 -10','M-60 70 L-36 40 L-46 14','M30 86 L24 60 L46 50'];C.forEach((d,i)=>h+=PC(d,seg(cracks,i*.2,i*.2+.4),4,GOLD))}
  return h+'</g>'}
function scaleBar(p=1,txt='6 KM'){return PC('M-100 0 L100 0 M-100 -12 L-100 12 M100 -12 L100 12',p,4,GOLD)+(p>.6?T(0,-18,txt,20,{w:900,ls:3,col:GOLD,filt:''}):'')}
function sun(t,p=1,r=90){let h=`<circle r="${r}" fill="${GOLD}" opacity="${(.28*p).toFixed(2)}"/>`+PC(circ(r),p,6,GOLD);for(let i=0;i<14;i++){const a=i*Math.PI/7+t*.25;const l=r+16+8*Math.sin(t*4+i);h+=`<path d="M${(Math.cos(a)*(r+12)).toFixed(1)} ${(Math.sin(a)*(r+12)).toFixed(1)} L${(Math.cos(a)*l+Math.cos(a)*14).toFixed(1)} ${(Math.sin(a)*l+Math.sin(a)*14).toFixed(1)}" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" opacity="${seg(p,.4,1).toFixed(2)}"/>`}return h}
function heatWaves(t,a,col=ORANGE){if(a<=0)return '';let h='';for(let i=0;i<3;i++){const q=((t*.9+i/3)%1);h+=`<path d="M${-40+i*40} ${(-10-q*50).toFixed(1)} q8 -10 0 -20 q-8 -10 0 -20" stroke="${col}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${(a*(1-q)).toFixed(2)}"/>`}return h}
function dustTrail(t,a,x0,y0,x1,y1,n=40,col=GOLD,lit=null){if(a<=0)return '';let h='';for(let i=0;i<n;i++){const u=i/n;const jx=Math.sin(i*12.9)*22,jy=Math.cos(i*7.3)*22;const x=lerp(x0,x1,u)+jx,y=lerp(y0,y1,u)+jy;const tw=.5+.5*Math.abs(Math.sin(t*2+i));h+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2+(i%3)).toFixed(1)}" fill="${col}" opacity="${(a*tw).toFixed(2)}"/>`}return h}
function earthB(t,p=1,r=70){return PC(circ(r),p,5,BLUE)+(p>.5?`<circle r="${r-3}" fill="${BLUE}" opacity=".15"/><g opacity="${seg(p,.5,1)}" transform="rotate(${(t*20%360).toFixed(1)})"><path d="M${-r*.6} ${-r*.5} Q${-r*.2} ${-r*.7} 0 ${-r*.35} Q${r*.1} 0 ${-r*.3} ${r*.1} Q${-r*.6} 0 ${-r*.6} ${-r*.5} Z M${r*.2} ${r*.1} Q${r*.6} 0 ${r*.65} ${r*.3} Q${r*.5} ${r*.65} ${r*.25} ${r*.6} Z" fill="${GREEN}" fill-opacity=".35" stroke="${GREEN}" stroke-width="3"/></g>`:'')}
// small pile of sand with one grain highlighted
function sandPile(t,p=1,jump=0){let h=PC('M-110 0 Q-60 -60 0 -66 Q60 -60 110 0 Z',p,4,'#D9B77A');if(p>.6){for(let i=0;i<22;i++){const x=-80+((i*37)%160),y=-6-((i*23)%50)*(1-Math.abs(x)/120);h+=`<circle cx="${x}" cy="${y.toFixed(1)}" r="2.2" fill="#D9B77A" opacity=".8"/>`}}
  if(jump>0){const y=-66-90*Math.sin(Math.min(jump,1)*Math.PI/2);h+=`<circle cx="30" cy="${y.toFixed(1)}" r="7" fill="${GOLD}"/><circle cx="30" cy="${y.toFixed(1)}" r="20" stroke="${GOLD}" stroke-width="3" fill="none" stroke-dasharray="5 5" opacity="${jump>.8?1:0}"/>`}return h}
// curved horizon with atmosphere glow
function horizon(p=1,w=600){return PC(`M${-w} 60 Q0 -40 ${w} 60`,p,5,BLUE)+(p>.5?`<path d="M${-w} 30 Q0 -70 ${w} 30" stroke="${BLUE}" stroke-width="16" fill="none" opacity=".15"/>`+T(-w+130,10,'ATMOSFERA',14,{w:800,ls:4,col:BLUE,filt:''}):'')}
function flame(t,k){if(k<=0)return '';const f=Math.sin(t*25)*4;return `<g transform="scale(${k.toFixed(2)})"><path d="M0 -40 Q${18+f} -16 16 6 Q12 26 0 26 Q-12 26 -16 6 Q${-18-f} -16 0 -40 Z" fill="${ORANGE}" opacity=".55"/><path d="M0 -40 Q${18+f} -16 16 6 Q12 26 0 26 Q-12 26 -16 6 Q${-18-f} -16 0 -40 Z" stroke="${ORANGE}" stroke-width="4" fill="none"/><path d="M0 -14 Q8 0 6 10 Q0 18 -6 10 Q-8 0 0 -14 Z" fill="${GOLD}"/></g>`}
function cityFar(t,p=1,lights=1){let h=PC('M-120 0 L-120 -110 L-60 -110 L-60 0 M-60 -70 L0 -70 L0 0 M0 -150 L60 -150 L60 0 M60 -90 L110 -90 L110 0',p,4,'#888');if(p>.6){for(let i=0;i<12;i++){const x=[-105,-80,-45,-25,15,35,15,35,75,90,-105,-80][i],y=[-90,-90,-50,-50,-130,-130,-90,-90,-70,-70,-50,-50][i];h+=`<rect x="${x}" y="${y}" width="10" height="12" fill="${GOLD}" opacity="${(lights*(.6+.4*Math.sin(t*3+i))).toFixed(2)}"/>`}}return h}
function compass(t,p=1,ang=45){const wob=Math.sin(t*3)*3*(1-seg(t,0,0));let h=PC(circ(80),p,5)+(p>.6?T(0,-50,'N',20,{w:900,ls:0,filt:''})+T(0,66,'S',18,{w:800,ls:0,col:'#999',filt:''})+T(-58,7,'O',18,{w:800,ls:0,col:'#999',filt:''})+T(58,7,'L',18,{w:800,ls:0,col:'#999',filt:''})+T(54,-46,'NE',16,{w:900,ls:0,col:GOLD,filt:''}):'');
  if(p>.7)h+=`<g transform="rotate(${(ang+wob).toFixed(1)})"><path d="M0 -58 L10 0 L-10 0 Z" fill="${GOLD}"/><path d="M0 50 L10 0 L-10 0 Z" fill="none" stroke="${W}" stroke-width="3"/></g><circle r="6" fill="${W}"/>`;return h}
function crescent(t,p=1){return `<path d="M20 -40 A44 44 0 1 0 20 40 A38 38 0 1 1 20 -40 Z" fill="${GOLD}" opacity="${(.85*p).toFixed(2)}"/>`}
function phoneDown(p=1){return PC('M-60 -110 L60 -110 Q72 -110 72 -98 L72 98 Q72 110 60 110 L-60 110 Q-72 110 -72 98 L-72 -98 Q-72 -110 -60 -110 Z',p,5)+(p>.6?`<rect x="-62" y="-100" width="124" height="200" rx="8" fill="#151515"/><circle cx="0" cy="-70" r="10" ${LS} stroke-width="3"/>`:'')}
function timerRing(t,p=1,k=0,txt='30 MIN'){return PC(circ(60),p,4,'#666')+(k>0?PC('M0 -60 A60 60 0 1 1 -0.1 -60',k,6,GOLD):'')+(p>.6?T(0,8,txt,18,{w:900,ls:2,filt:''}):'')}
function eyeI(t,open=1){const o=clamp(open);return `<path d="M-60 0 Q0 ${-46*o} 60 0 Q0 ${46*o} -60 0 Z" fill="#050505" stroke="${W}" stroke-width="5"/>`+(o>.2?`<circle r="${(14+10*o).toFixed(1)}" fill="none" stroke="${W}" stroke-width="4"/><circle r="${(6+8*o).toFixed(1)}" fill="${W}"/>`:'')}
