// ===== Kit: o caçula que ninguém leva a sério (ceia de Natal) =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',BROWN='#B9783E';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function dpillC(txt,col,size=24){return I.dpill(txt,size).replace(/stroke="#FFFFFF" stroke-width="4" stroke-dasharray/,`stroke="${col}" stroke-width="4" stroke-dasharray`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
// figure: feet at 0,0. opts: s, hx (head offset x), col, stache, medal, dim, glow
function fig(t,{s=1,hx=0,col=W,stache=false,medal=false,dim=0,ph=0,glow=true}={}){const br=Math.sin(t*2.2+ph);const sy=1+.012*br,hy=-2*br;
  let h=`<g filter="url(#${glow&&dim<.5?'fP':'fD'})" opacity="${(1-.55*dim).toFixed(2)}"><path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="${col}" transform="scale(1 ${sy.toFixed(4)})"/><circle cx="${hx.toFixed(1)}" cy="${(-160+hy).toFixed(1)}" r="31" fill="${col}"/></g>`;
  if(stache)h+=`<path d="M${hx-18} ${-150+hy} Q${hx-9} ${-160+hy} ${hx} ${-152+hy} Q${hx+9} ${-160+hy} ${hx+18} ${-150+hy} Q${hx+9} ${-144+hy} ${hx} ${-148+hy} Q${hx-9} ${-144+hy} ${hx-18} ${-150+hy} Z" fill="#050505"/>`;
  if(medal)h+=`<path d="M-14 -118 L0 -92 L14 -118" stroke="${RED}" stroke-width="5" fill="none"/><circle cy="-84" r="12" fill="${GOLD}" stroke="#050505" stroke-width="2"/>`;
  return `<g transform="scale(${s})">${h}</g>`}
// christmas tree with ornaments + star
function xtree(t,p=1,s=1){let h=PC('M0 -250 L-60 -170 L-35 -170 L-90 -95 L-60 -95 L-115 -10 L115 -10 L60 -95 L90 -95 L35 -170 L60 -170 Z',p,5,GREEN);
  h+=PC('M-18 -10 L-18 20 L18 20 L18 -10',p,5,BROWN);
  if(p>.6){const orn=[[-20,-180,RED],[22,-150,GOLD],[-40,-110,GOLD],[35,-80,RED],[-60,-40,RED],[10,-50,BLUE],[65,-30,GOLD],[-10,-120,BLUE]];
    orn.forEach(([x,y,c],i)=>{const tw=.6+.4*Math.sin(t*4+i*1.7);h+=`<circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity="${tw.toFixed(2)}"/>`});
    const ss=1+.08*Math.sin(t*3);h+=`<g transform="translate(0 -262) scale(${ss.toFixed(3)})"><path d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" fill="${GOLD}"/></g>`}
  return `<g transform="scale(${s})">${h}</g>`}
// dinner table (front view) with tablecloth + roast + plates; occludes what's behind
function table(t,p=1,w=520){const hw=w/2;let h='';
  if(p>.5)h+=`<rect x="${-hw}" y="-78" width="${w}" height="78" fill="#050505"/>`;
  h+=PC(`M${-hw} -78 L${hw} -78 M${-hw+30} -78 L${-hw+30} 0 M${hw-30} -78 L${hw-30} 0`,p,5);
  if(p>.5){let sc=`M${-hw} -78 L${-hw} -50`;for(let x=-hw;x<hw;x+=40)sc+=` Q${x+20} -34 ${x+40} -50`;sc+=` L${hw} -78`;h+=`<path d="${sc}" fill="${RED}" fill-opacity=".25" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/>`;
    h+=`<ellipse cx="0" cy="-96" rx="48" ry="22" fill="${BROWN}" fill-opacity=".55" stroke="${BROWN}" stroke-width="4"/><path d="M34 -108 L58 -126 M40 -98 L66 -108" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M-66 -80 L66 -80" stroke="${W}" stroke-width="4"/>`;
    [-170,-105,105,170].forEach(x=>{h+=`<ellipse cx="${x}" cy="-82" rx="24" ry="6" fill="none" stroke="#CFCFCF" stroke-width="3"/>`})}
  return h}
// speech balloon with up to 2 lines; tail direction dir (-1 left, 1 right)
function balloon(p,l1,l2='',{col=W,w=0,dir=-1,size=22}={}){const ww=w||Math.max(l1.length,l2.length)*size*.78+60;const hh=l2?96:64;const hw=ww/2;
  const tx=dir*hw*.45;let h=PC(`M${-hw+16} ${-hh/2} L${hw-16} ${-hh/2} Q${hw} ${-hh/2} ${hw} ${-hh/2+16} L${hw} ${hh/2-16} Q${hw} ${hh/2} ${hw-16} ${hh/2} L${tx+16} ${hh/2} L${tx+dir*-4} ${hh/2+26} L${tx-16} ${hh/2} L${-hw+16} ${hh/2} Q${-hw} ${hh/2} ${-hw} ${hh/2-16} L${-hw} ${-hh/2+16} Q${-hw} ${-hh/2} ${-hw+16} ${-hh/2} Z`,p,4.5,col);
  if(p>.55){if(l2)h+=T(0,-6,l1,size,{w:900,ls:2,col,filt:''})+T(0,26,l2,size,{w:900,ls:2,col,filt:''});else h+=T(0,size*.36,l1,size,{w:900,ls:2,col,filt:''})}
  return h}
// semicircle gauge (value 0..1)
function gauge(t,p=1,v=0,label='EXPECTATIVA'){let h=PC('M-130 0 A130 130 0 0 1 130 0',p,6);
  if(p>.55){for(let i=0;i<=10;i++){const a=Math.PI+i*Math.PI/10;h+=`<path d="M${(Math.cos(a)*112).toFixed(1)} ${(Math.sin(a)*112).toFixed(1)} L${(Math.cos(a)*124).toFixed(1)} ${(Math.sin(a)*124).toFixed(1)}" stroke="#999" stroke-width="3"/>`}
    const a=Math.PI+v*Math.PI;h+=`<path d="M0 0 L${(Math.cos(a)*100).toFixed(1)} ${(Math.sin(a)*100).toFixed(1)}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><circle r="10" fill="${W}"/>`+T(0,46,label,20,{w:900,ls:4,col:'#BBB',filt:''})+T(-118,24,'0',18,{w:900,ls:0,col:RED,filt:''})+T(118,24,'100',18,{w:900,ls:0,col:'#888',filt:''})}
  return h}
// phone (portrait) recording; rec dot blinking
function recPhone(t,p=1,rec=0){let h=PC('M-50 -90 L50 -90 Q62 -90 62 -78 L62 78 Q62 90 50 90 L-50 90 Q-62 90 -62 78 L-62 -78 Q-62 -90 -50 -90 Z',p,5);
  if(p>.6&&rec>0){const on=Math.sin(t*8)>0;h+=`<circle cx="-30" cy="-66" r="9" fill="${RED}" opacity="${on?1:.3}"/>`+T(4,-60,'REC',16,{w:900,ls:2,col:RED,filt:''})+`<path d="M-40 -30 L-40 -40 L-30 -40 M30 -40 L40 -40 L40 -30 M40 30 L40 40 L30 40 M-30 40 L-40 40 L-40 30" stroke="#BBB" stroke-width="3" fill="none"/>`}
  return h}
// little shop with striped awning
function shop(t,p=1,col=RED,label='',icon=''){let h=PC('M-80 0 L-80 -110 L80 -110 L80 0 M-30 0 L-30 -60 L30 -60 L30 0',p,5);
  if(p>.55){let aw='';for(let i=0;i<4;i++){aw+=`<path d="M${-90+i*45} -110 L${-45+i*45} -110 L${-45+i*45} -138 L${-90+i*45} -138 Z" fill="${i%2?'#050505':col}" fill-opacity="${i%2?1:.8}" stroke="${col}" stroke-width="3"/>`}
    h+=aw+`<path d="M-90 -138 L90 -138" stroke="${col}" stroke-width="4"/>`;if(label)h+=T(0,-158,label,18,{w:900,ls:3,col,filt:''});if(icon)h+=icon}
  return h}
function bread(){return `<path d="M-38 -80 Q-38 -100 0 -100 Q38 -100 38 -80 Q38 -72 0 -72 Q-38 -72 -38 -80 Z" fill="${GOLD}" fill-opacity=".5" stroke="${GOLD}" stroke-width="3.5"/><path d="M-16 -96 L-10 -78 M0 -98 L6 -78 M16 -96 L22 -78" stroke="${GOLD}" stroke-width="3"/>`}
function note(p=1,col=GREEN,txt='R$'){return PC('M-70 -36 L70 -36 L70 36 L-70 36 Z',p,4,col)+(p>.6?`<rect x="-70" y="-36" width="140" height="72" fill="${col}" opacity=".18"/>`+T(0,10,txt,txt.length>2?26:17,{w:900,ls:0,col,filt:''}):'')}
// ringing phone (shake + waves + badge)
function ringPhone(t,p=1,ring=0,badge=''){const sh=ring>0?Math.sin(t*50)*4*ring:0;let h=`<g transform="rotate(${sh.toFixed(2)})">${recPhone(t,p,0)}</g>`;
  if(ring>0){for(let i=0;i<2;i++){const r=70+i*22+((t*60)%22);h+=`<path d="M${r} -30 A${r} ${r} 0 0 1 ${r} 30 M${-r} -30 A${r} ${r} 0 0 0 ${-r} 30" stroke="${W}" stroke-width="4" fill="none" opacity="${(.7-i*.3).toFixed(2)}"/>`}}
  if(badge)h+=`<circle cx="56" cy="-86" r="24" fill="${RED}"/>`+T(56,-79,badge,18,{w:900,ls:0,filt:''});
  return h}
// small room: back wall corner + door with plaque
function room(t,p=1,open=0){let h=PC('M-260 0 L-260 -300 L260 -300 L260 0',p,4,'#8A8A8A');
  h+=PC('M120 0 L120 -210 L220 -210 L220 0',p,5);if(p>.6){const dw=100*(1-open*.6);h+=`<path d="M120 0 L${120+dw} ${-6*open} L${120+dw} ${-210+6*open} L120 -210 Z" fill="#050505" stroke="${W}" stroke-width="4"/><circle cx="${120+dw-14}" cy="-100" r="5" fill="${GOLD}"/>`;
    h+=`<rect x="-200" y="-250" width="200" height="56" rx="8" fill="#050505" stroke="${GOLD}" stroke-width="4"/>`+T(-100,-214,'SUA EMPRESA',22,{w:900,ls:3,col:GOLD,filt:''})}
  return h}
// camera on tripod
function camTripod(t,p=1){let h=PC('M0 -110 L-50 0 M0 -110 L50 0 M0 -110 L0 0',p,5);
  h+=PC('M-60 -190 L40 -190 L40 -120 L-60 -120 Z M40 -170 L80 -190 L80 -120 L40 -140',p,5);
  if(p>.6)h+=`<circle cx="-10" cy="-155" r="22" fill="none" stroke="${BLUE}" stroke-width="5"/><circle cx="-10" cy="-155" r="9" fill="${BLUE}" opacity=".6"/><circle cx="-46" cy="-178" r="5" fill="${RED}" opacity="${Math.sin(t*6)>0?1:.3}"/>`;
  return h}
// incoming call screen from "MARCA GRANDE"
function callScreen(t,p=1){let h=PC('M-110 -200 L110 -200 Q128 -200 128 -182 L128 182 Q128 200 110 200 L-110 200 Q-128 200 -128 182 L-128 -182 Q-128 -200 -110 -200 Z',p,5);
  if(p>.6){h+=T(0,-140,'CHAMADA',16,{w:800,ls:5,col:'#AAA',filt:''});const ss=1+.06*Math.sin(t*5);
    h+=`<g transform="translate(0 -50) scale(${ss.toFixed(3)})"><circle r="52" fill="none" stroke="${GOLD}" stroke-width="5"/><path d="M0 -30 L9 -9 L31 -9 L13 4 L20 26 L0 13 L-20 26 L-13 4 L-31 -9 L-9 -9 Z" fill="${GOLD}"/></g>`+T(0,40,'MARCA',26,{w:900,ls:3,filt:''})+T(0,74,'GRANDE',26,{w:900,ls:3,filt:''});
    const pu=1+.12*Math.abs(Math.sin(t*5));h+=`<g transform="translate(-50 140) scale(${pu.toFixed(3)})"><circle r="26" fill="${GREEN}"/><path d="M-10 -8 Q-12 8 8 10" stroke="#050505" stroke-width="5" fill="none" stroke-linecap="round"/></g><g transform="translate(50 140)"><circle r="26" fill="${RED}" opacity=".5"/></g>`}
  return h}
// spotlight cone from above onto x=0,y=0 (floor)
function cone(a,w=170){return `<path d="M-40 -560 L40 -560 L${w} 0 L${-w} 0 Z" fill="url(#cone)" opacity="${a.toFixed(2)}"/><ellipse cx="0" cy="0" rx="${w}" ry="18" fill="#fff" opacity="${(a*.12).toFixed(2)}"/>`}
function comment(p=1){return PC('M-60 -40 L60 -40 Q74 -40 74 -26 L74 16 Q74 30 60 30 L-10 30 L-34 52 L-30 30 L-60 30 Q-74 30 -74 16 L-74 -26 Q-74 -40 -60 -40 Z',p,5)+(p>.6?`<circle cx="-30" cy="-6" r="5" fill="${W}"/><circle cx="0" cy="-6" r="5" fill="${W}"/><circle cx="30" cy="-6" r="5" fill="${W}"/>`:'')}
