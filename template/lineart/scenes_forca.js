// ===== Kit: E se você tivesse super força? =====
const GOLD='#F2B53A',RED='#E8604C',BLUE='#4DA6E8';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function circ(r){return `M${r} 0 A${r} ${r} 0 1 1 ${-r} 0 A${r} ${r} 0 1 1 ${r} 0`}
// sedan side view, wheels on y=0
function sedan(t,p=1,{spin=0}={}){let h=PC('M-170 -30 L-170 -62 Q-168 -74 -150 -76 L-100 -82 L-60 -128 Q-54 -134 -44 -134 L60 -134 Q72 -134 80 -126 L118 -84 L160 -76 Q172 -72 172 -60 L172 -30',p,5)+PC('M-112 -30 L-70 -30 M48 -30 L98 -30 M172 -30 L-170 -30',0,5)+PC('M-112 -30 L-72 -30 M44 -30 L100 -30',p,5)+PC('M-48 -84 L-30 -120 L6 -120 L6 -84 Z M22 -84 L22 -120 L58 -120 L94 -84 Z',seg(p,.4,1),4);
  [-92,72].forEach(dx=>{h+=PC(`M${dx+26} -30 A26 26 0 1 1 ${dx-26} -30 A26 26 0 1 1 ${dx+26} -30`,p,5);if(p>.7){const a=spin;h+=`<path d="M${dx} -30 L${(dx+18*Math.cos(a)).toFixed(1)} ${(-30+18*Math.sin(a)).toFixed(1)}" ${LS} stroke-width="3"/>`}});
  if(p>.8)h+=`<circle cx="160" cy="-62" r="6" fill="${GOLD}"/>`;return h}
function weightTag(txt,p=1,sw=0){return `<g transform="rotate(${sw.toFixed(1)})">`+PC('M0 -60 L0 -24',p,3)+PC('M-60 -24 L60 -24 L60 24 L-60 24 Z',p,4)+(p>.6?T(0,9,txt,22,{w:900,ls:2,filt:''}):'')+'</g>'}
// barbell with plates; bend = 0..1
function barbell(t,p=1,bend=0,col=W){const b=bend*18;let h=PC(`M-170 0 Q0 ${b} 170 0`,p,6,col);[-1,1].forEach(s=>{const x=s*130;h+=PC(`M${x-10} ${-54+b*.3} L${x+10} ${-54+b*.3} L${x+10} ${54+b*.3} L${x-10} ${54+b*.3} Z`,seg(p,.3,1),4,col)+PC(`M${x+s*22-8} ${-40+b*.3} L${x+s*22+8} ${-40+b*.3} L${x+s*22+8} ${40+b*.3} L${x+s*22-8} ${40+b*.3} Z`,seg(p,.4,1),4,col)});return h}
function bar2(lbl,val,maxv,p,col,H=260){const hh=H*clamp(val/maxv)*p;return `<rect x="-40" y="${(-hh).toFixed(1)}" width="80" height="${hh.toFixed(1)}" rx="6" fill="${col}" opacity=".35"/><rect x="-40" y="${(-hh).toFixed(1)}" width="80" height="${hh.toFixed(1)}" rx="6" fill="none" stroke="${col}" stroke-width="4"/>`+T(0,36,lbl,16,{w:800,ls:3,filt:''})+(p>.9?T(0,-hh-16,Math.round(val*p)+' KG',22,{w:900,ls:2,col,filt:''}):'')}
// bone (horizontal), crack 0..1
function bone(t,p=1,crack=0,sep=0){const g1=-sep,g2=sep;let h='';
  const L=`M-150 -14 L-6 -14 M-150 14 L-6 14 M-150 -14 A22 22 0 1 0 -170 -4 M-150 14 A22 22 0 1 1 -170 4`;
  const R=`M6 -14 L150 -14 M6 14 L150 14 M150 -14 A22 22 0 1 1 170 -4 M150 14 A22 22 0 1 0 170 4`;
  h+=`<g transform="translate(${g1} 0) rotate(${-sep*.4})">`+PC(L,p,5)+(crack<.5?PC('M-6 -14 L-6 14',p,5):'')+'</g>';
  h+=`<g transform="translate(${g2} 0) rotate(${sep*.4})">`+PC(R,p,5)+(crack<.5?PC('M6 -14 L6 14',p,5):'')+'</g>';
  if(crack>0)h+=PC('M-4 -16 L6 -4 L-6 4 L4 16',crack,4,GOLD);return h}
// muscle around the bone: thickness k (1 normal)
function muscle(t,k=1,a=1,sq=0){const ry=(34+30*(k-1))*(1-.12*sq*(1+Math.sin(t*30))/2);return `<ellipse rx="120" ry="${ry.toFixed(1)}" fill="${RED}" opacity="${(.18*a).toFixed(2)}"/><ellipse rx="120" ry="${ry.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="4" opacity="${a}"/>`+[-60,0,60].map(x=>`<path d="M${x-30} ${(-ry*.5).toFixed(1)} Q${x} ${(-ry*.75).toFixed(1)} ${x+30} ${(-ry*.5).toFixed(1)}" stroke="${RED}" stroke-width="2.5" fill="none" opacity="${(.7*a).toFixed(2)}"/>`).join('')}
function boltG(s=1){return `<g transform="scale(${s})"><path d="M8 -36 L-16 4 L0 4 L-8 36 L18 -6 L2 -6 Z" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/></g>`}
function crackLines(t,a){if(a<=0)return '';return [0,1,2,3].map(i=>{const an=i*Math.PI/2+.6;return `<path d="M${(Math.cos(an)*30).toFixed(1)} ${(Math.sin(an)*30).toFixed(1)} L${(Math.cos(an)*54).toFixed(1)} ${(Math.sin(an)*54).toFixed(1)}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" opacity="${a}"/>`}).join('')}
// strength meter with lock on the reserved part
function forceBar(fill,lockA=1,open=0,p=1){const w=520;let h=PC(`M${-w/2} -40 L${w/2} -40 L${w/2} 40 L${-w/2} 40 Z`,p,5);
  const fw=w*clamp(fill);if(p>.5)h+=`<rect x="${-w/2+6}" y="-34" width="${Math.max(0,fw-12).toFixed(1)}" height="68" rx="4" fill="${GOLD}" opacity=".55"/>`;
  const x65=-w/2+w*.65;if(p>.7){h+=`<path d="M${x65} -40 L${x65} 40" stroke="${W}" stroke-width="3" stroke-dasharray="6 6"/>`;
    if(fill<.66)h+=`<rect x="${x65+4}" y="-34" width="${(w*.35-10).toFixed(1)}" height="68" fill="url(#hatch)" opacity="${lockA}"/>`;
    for(let i=0;i<=4;i++){const x=-w/2+w*i/4;h+=T(x,72,(i*25)+'%',16,{w:800,ls:1,filt:'',col:'#A8A8A8'})}}
  if(lockA>0)h+=`<g transform="translate(${x65+w*.175} -80)" opacity="${lockA}">`+padlock(open)+'</g>';return h}
function padlock(open=0){const up=open*14;return `<path d="M-16 ${-4-up} L-16 ${-20-up} A16 16 0 0 1 16 ${-20-up} L16 ${-4-up*(1-open)}" ${LS} stroke-width="5" transform="${open?`rotate(${-25*open} -16 ${-4-up})`:''}"/><rect x="-24" y="-6" width="48" height="38" rx="6" fill="#050505" stroke="${W}" stroke-width="5"/><circle cy="10" r="5" fill="${W}"/>`}
function brainI(t,p=1){return PC('M-10 -56 Q-50 -62 -60 -30 Q-82 -14 -66 12 Q-70 44 -36 48 Q-20 64 0 50 Q20 64 36 48 Q70 44 66 12 Q82 -14 60 -30 Q50 -62 10 -56 Q0 -64 -10 -56 Z',p,5)+PC('M0 -56 L0 50 M-40 -20 Q-20 -10 -34 10 M40 -20 Q20 -10 34 10',seg(p,.4,1),3)}
function tooth(crack=0,col=W){return `<path d="M-14 -18 Q0 -24 14 -18 Q18 0 10 20 L6 8 L0 12 L-6 8 L-10 20 Q-18 0 -14 -18 Z" fill="#050505" stroke="${crack>0?GOLD:col}" stroke-width="3.5" stroke-linejoin="round"/>`+(crack>0?`<path d="M-4 -18 L4 -6 L-3 2 L3 10" stroke="${GOLD}" stroke-width="2.5" fill="none" opacity="${crack}"/>`:'')}
function energyRings(t,a,r0=80){if(a<=0)return '';let h='';for(let i=0;i<3;i++){const q=((t*.9+i/3)%1);h+=`<circle r="${(r0+q*90).toFixed(1)}" stroke="${GOLD}" stroke-width="3" fill="none" opacity="${(a*(1-q)).toFixed(2)}"/>`}return h}
function dumbbell(t,p=1,col=GOLD){return PC('M-60 0 L60 0',p,6,col)+[-1,1].map(s=>PC(`M${s*60-12} -30 L${s*60+12} -30 L${s*60+12} 30 L${s*60-12} 30 Z`,seg(p,.3,1),4,col)+PC(`M${s*84-8} -20 L${s*84+8} -20 L${s*84+8} 20 L${s*84-8} 20 Z`,seg(p,.4,1),4,col)).join('')}
