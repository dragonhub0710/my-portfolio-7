{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),TAU=Math.PI*2;
$('#yr').textContent=new Date().getFullYear();

/* ---------- picture details drawn once ---------- */
$('#b1').innerHTML=[40,88,140,196,120,168,92,54].map((h,i)=>`<rect class="bar" style="animation-delay:-${(i*.37%1.1).toFixed(2)}s" x="${8+i*17}" y="${160-h/2}" width="9" height="${h}" rx="4.500"/>`).join('');
$('#b2').innerHTML=[34,60,96,132,84,150,116,72,104,58,30].map((h,i)=>`<rect class="bar" style="animation-delay:-${(i*.29%1.1).toFixed(2)}s" x="${92+i*14.6}" y="${160-h/2}" width="8" height="${h}" rx="4"/>`).join('');
$('#b4').innerHTML=[52,66,48,60,70].map((h,i)=>`<rect ${i>2?'class="fill" style="animation-delay:'+(i-3)*.25+'s"':''} x="${28+i*80}" y="${297-h}" width="60" height="${h}" rx="6" fill="${i>2?'#0463F9':'#04103F'}"/>`).join('');

/* ---------- menu, copy ---------- */
const menu=$('#menu'),burger=$('#burger');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);burger.focus()}});
const copy=$('#copy');let copyT;
copy.onclick=async()=>{let ok=true;
  try{await navigator.clipboard.writeText('coreyhall84840@outlook.com')}
  catch{ok=false}
  const cl=copy.querySelector('span');cl.textContent=ok?'Copied':'coreyhall84840@outlook.com';copy.classList.remove('did');void copy.offsetWidth;copy.classList.add('did');
  clearTimeout(copyT);copyT=setTimeout(()=>{cl.textContent='Copy email';copy.classList.remove('did')},2400)};

/* ---------- layout ---------- */
const sky=$('#sky'),fg=$('#fg'),S=sky.getContext('2d'),F=fg.getContext('2d');
const projects=$('#projects'),deckwrap=$('#deckwrap'),cards=$$('.card'),rail=$$('#rail i'),jobs=$$('.job'),line=$('#line'),prog=$('#prog');
const glyphBoxes=$$('#sk .g'),groups=$$('#sk li'),cap=$('#cap'),chx=$('#chx'),disc=$('#disc');
let W=0,H=0,D=1,pin=false,geo={},maxS=1;
const topOf=e=>e.getBoundingClientRect().top+scrollY;
function layout(){
  W=document.documentElement.clientWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);
  for(const c of[sky,fg]){c.width=W*D;c.height=H*D}
  pin=W>700&&H>=600&&!RM.matches;projects.classList.toggle('pin',pin);
  if(!pin)cards.forEach(c=>{c.style.transform=c.style.filter=c.style.visibility='';c.inert=false});
  const box=e=>{const r=e.getBoundingClientRect();return{a:r.top+scrollY,h:r.height,b:r.bottom+scrollY}};
  geo={hero:box($('#hero')),deck:box(deckwrap),proj:box(projects),exp:box($('#experience')),line:box(line),sk:box($('#skills')),edu:box($('#education')),con:box($('#contact'))};
  maxS=Math.max(1,document.documentElement.scrollHeight-H);buildStops();buildPath();dirty=true;
}
let dirty=true;

/* ---------- constellation shapes ---------- */
const N=108,rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(4242);
const nodes=Array.from({length:N},(_,i)=>({x:0,y:0,ux:rnd(),uy:rnd(),p:rnd()*TAU,q:rnd()*TAU,r:.9+rnd()*1.7,hot:0}));
nodes.forEach((n,i)=>{n.ux=((i%12)+.15+rnd()*.7)/12;n.uy=(Math.floor(i/12)+.15+rnd()*.7)/9});
const arc=(x,y,r,a,b,n,ry=r)=>Array.from({length:n},(_,i)=>{const t=mix(a,b,i/(n-1));return[x+Math.cos(t)*r,y+Math.sin(t)*ry]});
const shape=polys=>{const P=[],E=[],k={};for(const pl of polys){let last=-1;for(const[x,y]of pl){const id=x.toFixed(2)+','+y.toFixed(2);if(!(id in k)){k[id]=P.length;P.push([x,y])}if(last>=0)E.push([last,k[id]]);last=k[id]}}return{P,E}};
/* each glyph lives in a box from -1 to 1 */
const glyphs=[
 (()=>{const o=[];for(let i=0;i<8;i++){const a=i*TAU/8-Math.PI/2;o.push([Math.cos(a)*(i%2?.34:.95),Math.sin(a)*(i%2?.34:.95)])}return shape([[...o,o[0]],[o[1],[0,0],o[5]],[o[3],[0,0],o[7]]])})(),
 (()=>{const h=arc(0,0,.92,-Math.PI/2,-Math.PI/2+TAU*5/6,6),q=arc(0,0,.42,Math.PI/2,Math.PI/2+TAU*2/3,3);return shape([[...h,h[0]],[...q,q[0]],[h[3],q[0]],[h[5],q[1]],[h[1],q[2]]])})(),
 shape([[[-.45,-.6],[-.75,-.3],[-1.05,0],[-.75,.3],[-.45,.6]],[[.45,-.6],[.75,-.3],[1.05,0],[.75,.3],[.45,.6]],[[.18,-.8],[0,0],[-.18,.8]]]),
 (()=>{const e=arc(0,-.62,.72,0,TAU*7/8,8,.24);return shape([[...e,e[0]],[e[4],[-.72,0],[-.4,.2],[0,.27],[.4,.2],[.72,0],e[0]],[[-.72,0],[-.72,.62],[-.4,.82],[0,.89],[.4,.82],[.72,.62],[.72,0]]])})(),
 shape([[[-1,-.72],[0,-.72],[1,-.72],[1,-.34],[1,.75],[0,.75],[-1,.75],[-1,-.34],[-1,-.72]],[[-1,-.34],[-.3,-.34],[1,-.34]],[[-.3,-.34],[-.3,.2],[-.3,.75]],[[-.3,.2],[1,.2]]]),
 shape([[[-.62,.5],[-.98,.26],[-.98,-.08],[-.7,-.3],[-.44,-.3],[-.3,-.62],[.02,-.78],[.36,-.66],[.52,-.34],[.84,-.26],[1.02,.04],[.92,.38],[.62,.5],[.2,.5],[-.2,.5],[-.62,.5]]])
];
glyphs.splice(0,6,glyphs[4],glyphs[3],glyphs[2],glyphs[5],glyphs[0],glyphs[1]);
const capG=shape([[[0,-.55],[.5,-.36],[1,-.16],[.5,.04],[0,.24],[-.5,.04],[-1,-.16],[-.5,-.36],[0,-.55]],[[-.5,.04],[-.5,.32],[-.5,.52],[-.26,.66],[0,.7],[.26,.66],[.5,.52],[.5,.32],[.5,.04]],[[0,-.16],[.42,-.08],[.8,.02],[.8,.3],[.8,.52]],[[.8,.52],[.7,.74]],[[.8,.52],[.8,.78]],[[.8,.52],[.9,.74]]]);
const ln=(x,y,X,Y,n)=>Array.from({length:n},(_,i)=>[mix(x,X,i/(n-1)),mix(y,Y,i/(n-1))]);
const A0=.911,chG=shape([arc(-.42,0,.62,-A0,-TAU+A0,22),ln(.26,-.62,.26,.62,11),ln(.86,-.62,.86,.62,11),ln(-.4,0,.86,0,15)]);
const netE=[],helE=[];for(let c=0;c<8;c++)for(let r=0;r<12;r++){netE.push([c*12+r,(c+1)*12+r]);if((r+c)%2===0)netE.push([c*12+r,(c+1)*12+(r+3)%12])}
for(let i=0;i<54;i++){helE.push([i*2,i*2+1]);if(i<53)helE.push([i*2,i*2+2],[i*2+1,i*2+3])}
const boxed=(g,el,s,off=0)=>{const r=el.getBoundingClientRect(),k=Math.min(r.width/2.2,r.height/2)*s;return{g,off,k,cx:r.left+(el.classList.contains('g')&&W>520?k*1.08:r.width/2),cy:r.top+r.height/2}};
/* each formation returns fn(i)->[x,y,mine], edges [offset,E], alpha */
const stray=n=>[n.ux*W,n.uy*H*1.04-H*.02,0];
const place=(bs)=>{const m=new Map();bs.forEach(b=>b.g.P.forEach(([x,y],j)=>m.set(b.off+j,[b.cx+x*b.k,b.cy+y*b.k,1])));return i=>m.get(i)||stray(nodes[i])};
let glyphOff=[],o=0;glyphs.forEach(g=>{glyphOff.push(o);o+=g.P.length});
const forms={
 scatter:t=>({at:i=>stray(nodes[i]),edges:[],a:.9,prox:1,d:16}),
 net:t=>({at:i=>[W*(.03+.94*Math.floor(i/12)/8),H*(.08+.88*(i%12)/11)+Math.sin(i*2.4)*16,1],edges:[[0,netE]],a:.17,prox:0,d:5,pulse:1}),
 helix:t=>{const x=W>1000?W*.88:W*.9,am=W>1000?70:26;return{at:i=>{const k=i>>1,ph=k*.3+scrollY*.0032+t*.00022+(i&1)*Math.PI;return[x+Math.cos(ph)*am,H*(-.04+1.08*k/53),1]},edges:[[0,helE]],a:W>1000?.42:.14,prox:0,d:2}},
 skills:t=>{const b=glyphs.map((g,i)=>boxed(g,glyphBoxes[i],.8,glyphOff[i]));return{at:place(b),edges:b.map((x,i)=>[x.off,x.g.E,i]),a:.85,prox:0,d:2.500}},
 cap:t=>{const b=boxed(capG,cap,.96);return{at:place([b]),edges:[[0,capG.E]],a:.9,prox:0,d:3}},
 ch:t=>{const b=boxed(chG,chx,.95);return{at:place([b]),edges:[[0,chG.E]],a:.9,prox:0,d:2}}
};
let stops=[];
function buildStops(){const g=geo,v=H;
  stops=[['scatter',-1e6,g.hero.b-v*.15],['net',g.proj.a-v*.35,g.deck.b-v*.9],['helix',g.exp.a-v*.4,g.exp.b-v*.75],['skills',g.sk.a-v*.45,g.sk.b-v*.55],['cap',g.edu.a-v*.4,g.edu.b-v*.62],['ch',Math.min(g.con.a-v*.3,maxS-30),1e9]];
  for(let i=1;i<stops.length;i++)if(stops[i][1]<stops[i-1][2]){const m=(stops[i][1]+stops[i-1][2])/2;stops[i-1][2]=m-30;stops[i][1]=m+30}
}
function mixNow(y){for(let i=0;i<stops.length;i++){const s=stops[i];if(y<=s[2])return[i,i,0];const n=stops[i+1];if(n&&y<n[1])return[i,i+1,ease((y-s[2])/(n[1]-s[2]))]}return[stops.length-1,stops.length-1,0]}

/* ---------- the star's path ---------- */
let path=[];
const ctr=(e,fx=.5,fy=.5)=>{const r=e.getBoundingClientRect();return[r.left+r.width*fx,r.top+r.height*fy]};
function orbit(a){const r=disc.getBoundingClientRect(),R=r.width/2,cx=r.left+R,cy=r.top+R*1.2,rx=Math.min(R*1.3,Math.max(cx,W-cx)>0?Math.min(cx,W-cx)*1.0+R*.0:1e9),ry=R*.36,t=-.36,x=Math.cos(a)*rx,y=Math.sin(a)*ry;return[cx+x*Math.cos(t)-y*Math.sin(t),cy+x*Math.sin(t)+y*Math.cos(t),Math.sin(a)<0]}
let orbA=2.2;
function buildPath(){const g=geo,v=H;path=[[-1e6,g.hero.a+g.hero.h*.22,()=>orbit(orbA)]];
  if(pin)path.push([g.deck.a-90,g.deck.b-v,u=>{const a=ctr(rail[0]),b=ctr(rail[3]),p=deckP();return[mix(a[0],b[0],p/3),a[1]]}]);
  else path.push([g.proj.a-v*.3,g.proj.b-v*.8,u=>[W-9,v*mix(.25,.75,u)]]);
  path.push([g.line.a-v*.55,g.line.b-v*.55,u=>{const r=line.getBoundingClientRect();return[r.left+7.5,clamp(v*.55,r.top,r.bottom)]}]);
  /* the star rests on a skill group and hops quickly to the next, so it never parks on text */
  const tops=glyphBoxes.map(topOf),rows=[...new Set(tops.map(Math.round))];
  glyphBoxes.forEach((b,i)=>{const ri=rows.indexOf(Math.round(tops[i])),per=glyphBoxes.length/rows.length,a0=rows[ri]-v*.62,a1=ri+1<rows.length?rows[ri+1]-v*.62:a0+v*.42,w=(a1-a0)/per,a=a0+w*(i%per);
    path.push([a,a+w-26,()=>{const q=boxed(glyphs[i],b,.8);return[q.cx,q.cy-q.k*(i===1?.62:0)]}])});
  path.push([Math.min(g.edu.a-v*.3,maxS-420),g.edu.b-v*.7,()=>{const q=boxed(capG,cap,.96);return[q.cx+.8*q.k,q.cy+.52*q.k]}]);
  path.push([Math.min(g.con.a-v*.22,maxS-20),1e9,()=>{const q=boxed(chG,chx,.95);return[q.cx-.42*q.k,q.cy]}]);
  for(let i=1;i<path.length;i++){if(path[i][0]<path[i-1][1]+24)path[i][0]=path[i-1][1]+24;if(path[i][1]<path[i][0])path[i][1]=path[i][0]+1}
  /* the last two stops must be reachable on tall screens */
  const L=path.length;if(path[L-1][0]>maxS-4){path[L-1][0]=maxS-4;for(let i=L-2;i>0&&path[i][1]>path[i+1][0]-10;i--){path[i][1]=path[i+1][0]-10;path[i][0]=Math.min(path[i][0],path[i][1]-8)}}
}
function starAt(y){for(let i=0;i<path.length;i++){const p=path[i];if(y<=p[1])return p[2](clamp((y-p[0])/(p[1]-p[0])));const n=path[i+1];if(n&&y<n[0]){const u=ease((y-p[1])/(n[0]-p[1])),a=p[2](1),b=n[2](0);return[mix(a[0],b[0],u)+Math.sin(u*Math.PI)*Math.min(60,W*.05),mix(a[1],b[1],u),i===0&&a[2]&&u<.25]}}return path.at(-1)[2](0)}

/* ---------- project cards ride in on an orbit ---------- */
function deckP(){const s=geo.deck,u=clamp((scrollY-(s.a-72))/(s.h-H+72))*3,i=Math.min(2,Math.floor(u)),f=u-i;return i+ease(clamp((f-.28)/.62))}
let activeCard=-1;
function setCard(i){if(i===activeCard)return;activeCard=i;cards.forEach((c,j)=>c.classList.toggle('on',j===i));rail.forEach((r,j)=>r.classList.toggle('lit',j<=i))}
function moveCards(){if(!pin)return;const p=deckP();
  cards.forEach((c,i)=>{const d=i-p;let f='';
    if(d>0){const a=Math.min(d,1)*1.15,R=W*.95;c.style.transform=`translate3d(${Math.sin(a)*R*1.08}px,${(1-Math.cos(a))*R*.9}px,0) rotate(${a*16}deg)`}
    else{const b=-d;c.style.transform=`translate3d(0,${-Math.min(b,2.5)*13}px,0) scale(${1-Math.min(b,3)*.045}) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))`;if(b>.02)f=`brightness(${1-Math.min(b,1.4)*.42})`}
    c.style.filter=f;c.style.visibility=d>=1||d<-2.6?'hidden':'';c.inert=Math.abs(d)>.5;c.style.zIndex=i});
  setCard(Math.round(p))}
cards.forEach(c=>{c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||RM.matches)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--rx',(.5-y)*5+'deg');c.style.setProperty('--ry',(x-.5)*6+'deg')});
  c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
const cardIO=new IntersectionObserver(es=>{if(!pin)es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting))},{threshold:.25});cards.forEach(c=>cardIO.observe(c));

/* ---------- menu star, timeline ---------- */
const navL=$$('#menu a:not(.btn)'),dot=$('#dot');let navOn=null;
function track(y){
  let cur=null;for(const a of navL){const s=$(a.getAttribute('href'));if(topOf(s)<=y+H*.4)cur=a}
  if(y>=maxS-4)cur=navL.at(-1);
  if(cur!==navOn){navOn=cur;navL.forEach(a=>{a.classList.toggle('on',a===cur);a===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});if(cur){dot.style.transform=`translateX(${cur.offsetLeft+cur.offsetWidth/2}px)`;dot.style.opacity=1}else dot.style.opacity=0}
  const r=line.getBoundingClientRect(),h=RM.matches?r.height:clamp(H*.55-r.top,0,r.height);prog.style.transform=`scaleY(${h/r.height})`;
  jobs.forEach(j=>j.classList.toggle('lit',j.offsetTop+40<=h+1))}

/* ---------- pointer ---------- */
const ptr={x:-999,y:-999};let hot=-1;const waves=[];
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr.x=e.clientX;ptr.y=e.clientY}},{passive:true});
document.addEventListener('pointerleave',()=>{ptr.x=ptr.y=-999});
addEventListener('pointerdown',e=>{if(!RM.matches&&!e.target.closest('a,button,.card'))waves.push({x:e.clientX,y:e.clientY,t:performance.now()})},{passive:true});
groups.forEach((g,i)=>{g.onpointerenter=g.onfocus=()=>{hot=i;dirty=true};g.onpointerleave=g.onblur=()=>{hot=-1;dirty=true}});

/* ---------- drawing ---------- */
const glint=(c,x,y,r,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.1,-r*.1,r,0);c.quadraticCurveTo(r*.1,r*.1,0,r);c.quadraticCurveTo(-r*.1,r*.1,-r,0);c.quadraticCurveTo(-r*.1,-r*.1,0,-r);c.fill();c.restore()};
const glow=document.createElement('canvas');glow.width=glow.height=160;{const g=glow.getContext('2d'),r=g.createRadialGradient(80,80,0,80,80,80);r.addColorStop(0,'rgba(190,245,255,.95)');r.addColorStop(.16,'rgba(6,216,253,.5)');r.addColorStop(.5,'rgba(4,99,249,.16)');r.addColorStop(1,'rgba(4,99,249,0)');g.fillStyle=r;g.fillRect(0,0,160,160)}
const star={x:0,y:0,back:false,init:false},trail=[];
const tags=[['Full stack',0],['AI',TAU/3],['Cloud',TAU*2/3]];
function ring(c,back){const n=64,a0=back?Math.PI:0;c.lineCap='round';
  for(let i=0;i<n;i++){const a=a0+i/n*Math.PI,p=orbit(a),q=orbit(a+Math.PI/n*1.1),u=(Math.cos(a)+1)/2;
    c.lineWidth=back?1.8:2+3.2*Math.sin(a);
    const col=u>.5?[mix(4,6,u*2-1),mix(99,216,u*2-1),mix(249,253,u*2-1)]:[mix(150,4,u*2),mix(60,99,u*2),mix(255,249,u*2)];
    c.strokeStyle=`rgba(${col.map(Math.round)},${back?.5:1})`;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}}
function label(c,txt,p,fade){c.globalAlpha=fade;c.font='600 14px Geist,sans-serif';const w=c.measureText(txt).width+38,x=clamp(p[0]-w/2,4,W-w-4),y=p[1]-15;
  c.fillStyle='rgba(6,12,46,.88)';c.beginPath();c.roundRect(x,y,w,30,15);c.fill();c.strokeStyle='rgba(120,150,255,.45)';c.lineWidth=1;c.stroke();
  c.fillStyle='#06D8FD';c.beginPath();c.arc(x+14,p[1],3.5,0,TAU);c.fill();c.fillStyle='#F2F6FF';c.textBaseline='middle';c.fillText(txt,x+26,p[1]+1);c.globalAlpha=1}
const poly=[[13,14,26,25],[40,53,64,52],[68,81,80],[31,32,44],[88,101,100,87]];

function frame(t,still){
  const y=scrollY,[ia,ib,u]=mixNow(y),A=forms[stops[ia][0]](t),B=ia===ib?A:forms[stops[ib][0]](t);
  S.setTransform(D,0,0,D,0,0);S.clearRect(0,0,W,H);F.setTransform(D,0,0,D,0,0);F.clearRect(0,0,W,H);
  while(waves.length&&t-waves[0].t>1400)waves.shift();
  const al=mix(A.a,B.a,u),dr=still?0:mix(A.d,B.d,u);
  for(let i=0;i<N;i++){const n=nodes[i],a=A.at(i),b=B===A?a:B.at(i),v=clamp(u*1.35-(i%9)*.035);
    let x=mix(a[0],b[0],v)+Math.sin(t*.00031+n.p)*dr,yy=mix(a[1],b[1],v)+Math.cos(t*.00027+n.q)*dr;n.mine=mix(a[2],b[2],v);n.hot=0;
    const dx=x-ptr.x,dy=yy-ptr.y,d=Math.hypot(dx,dy);if(d<150&&!still){const k=1-d/150;x+=dx/(d||1)*k*22;yy+=dy/(d||1)*k*22;n.hot=k}
    for(const w of waves){const q=(t-w.t)/1400,r=q*420,e=Math.hypot(x-w.x,yy-w.y),k=Math.max(0,1-Math.abs(e-r)/70)*(1-q);if(k){x+=(x-w.x)/(e||1)*k*26;yy+=(yy-w.y)/(e||1)*k*26;n.hot=Math.max(n.hot,k)}}
    if(still||!star.init){n.x=x;n.y=yy}else{const f=n.mine>.5&&(ia>2)?.34:.14;n.x+=(x-n.x)*f;n.y+=(yy-n.y)*f}}
  const pr=mix(A.prox,B.prox,u);
  if(pr>.02){S.fillStyle=`rgba(8,120,252,${.10*pr})`;for(const q of poly){S.beginPath();q.forEach((k,j)=>S[j?'lineTo':'moveTo'](nodes[k].x,nodes[k].y));S.fill()}
    const R=Math.min(150,W*.13+40);S.lineWidth=1;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=nodes[i],b=nodes[j],dx=a.x-b.x;if(dx>R||dx<-R)continue;const d=Math.hypot(dx,a.y-b.y);if(d<R){S.strokeStyle=`rgba(8,163,252,${(1-d/R)*pr*(.42+Math.max(a.hot,b.hot)*.6)})`;S.beginPath();S.moveTo(a.x,a.y);S.lineTo(b.x,b.y);S.stroke()}}}
  const edges=(f,w)=>{if(w<.02)return;for(const[off,E,gi]of f.edges){const em=gi===undefined||hot<0?1:gi===hot?1.25:.35;S.lineWidth=gi===undefined?1.3:gi===hot?2.6:1.7;S.strokeStyle=`rgba(6,200,253,${clamp(f.a*w*em*.8)})`;S.beginPath();for(const[p,q]of E){const a=nodes[off+p],b=nodes[off+q];S.moveTo(a.x,a.y);S.lineTo(b.x,b.y)}S.stroke()}
    if(f.pulse&&!still){S.fillStyle=`rgba(156,240,255,${w*.75})`;for(let k=0;k<9;k++){const g=t*.00042+k*.77,row=(k*5+Math.floor(g/8)*7)%12,c=g%8,ci=Math.floor(c),a=nodes[ci*12+row],b=nodes[(ci+1)*12+row],m=c-ci;S.beginPath();S.arc(mix(a.x,b.x,m),mix(a.y,b.y,m),2.6,0,TAU);S.fill()}}};
  if(A===B)edges(A,1);else{edges(A,clamp(1-u*2.6));edges(B,clamp(u*2.6-1.6))}
  for(const n of nodes){const q=n.mine;S.fillStyle=n.hot>.3||n.r>2.3?'#FAFAFA':'#8FDDFF';S.globalAlpha=clamp((q>.5?al*1.1+.04:.34)+n.hot*.6);S.beginPath();S.arc(n.x,n.y,n.r*(q>.5&&al>.6?1.35:1)+n.hot*1.6,0,TAU);S.fill()}S.globalAlpha=1;
  /* orbit ring round the portrait */
  const inHero=y<geo.hero.b;
  if(inHero){ring(S,true);ring(F,false);const spin=still?.5:t*.00013+.5;for(const[n,o]of tags){const a=(spin+o)%TAU,p=orbit(a);label(p[2]?S:F,n,p,p[2]?.55:1)}}
  /* the travelling star */
  if(!still)orbA=(2.2+t*.00062)%TAU;
  let T;if(still){T=orbit(-.25);if(!inHero)return}else T=starAt(y);
  if(!star.init){star.init=true;if(!still&&y<200){const m=$('#mark').getBoundingClientRect();star.x=m.left+m.width*.36;star.y=m.top+m.height/2;star.t0=t+850}else{star.x=T[0];star.y=T[1]}}
  if(still){star.x=T[0];star.y=T[1]}else if(!(star.t0>t)){const f=star.t0&&t-star.t0<900?.05+.1*(t-star.t0)/900:.17;star.x+=(T[0]-star.x)*f;star.y+=(T[1]-star.y)*f}else return;
  const c=T[2]?S:F;trail.unshift([star.x,star.y]);if(trail.length>30)trail.pop();
  if(!still){c.lineCap='round';for(let i=1;i<trail.length;i++){const k=1-i/trail.length;c.strokeStyle=`rgba(120,232,255,${k*k*.75})`;c.lineWidth=k*5;c.beginPath();c.moveTo(trail[i-1][0],trail[i-1][1]);c.lineTo(trail[i][0],trail[i][1]);c.stroke()}}
  const s=1+Math.sin(t*.004)*.08;c.globalAlpha=T[2]?.8:1;c.drawImage(glow,star.x-46,star.y-46,92,92);c.fillStyle='#fff';glint(c,star.x,star.y,17*s);c.globalAlpha=1;
}
let lastY=-1;
function tick(t){
  if(document.hidden)return void(run=false);
  if(scrollY!==lastY||dirty){lastY=scrollY;moveCards();track(lastY);if(RM.matches)frame(0,true);dirty=false}
  if(!RM.matches)frame(t,false);
  requestAnimationFrame(tick)}
let run=true;document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!run){run=true;requestAnimationFrame(tick)}});
layout();
if(!RM.matches)$('#stage').parentElement.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')$('#hmark').style.transform=`translate(${(e.clientX/W-.5)*-16}px,${(e.clientY/H-.5)*-10}px)`});
let rz;const ro=new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(layout,60)});ro.observe(document.body);
addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(layout,60)});RM.addEventListener('change',layout);document.fonts?.ready.then(layout);
requestAnimationFrame(tick);
}
