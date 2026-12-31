const fa=document.documentElement.lang==='fa',BASE=new URL('.',document.currentScript.src).href;
const P=[
 {id:'sadaqat',name:'SADAQAT SPORTS',year:2026,url:'https://sadaqat-sport.ir',bar:'#eef7ff',colors:['#1767d8','#dfeefb','#e8380d'],type:'Vazirmatn'},
 {id:'mirshahpanah',name:'MIRSHAHPANAH ENDODONTICS',year:2026,url:'https://dr-mirshahpanah.com',bar:'#071219',colors:['#071a22','#0f8ea3','#67cbe8'],type:'Vazirmatn'},
 {id:'niklab',name:'EBRAHIMI-NIK LAB',year:2025,url:'https://www.niklab.org',bar:'#0b0c0c',colors:['#111312','#17986a','#98dcbc'],type:'Playfair + Poppins'},
 {id:'ebrahiminik',name:'DR. EBRAHIMINIK CLINIC',year:2026,url:'https://dr-ebrahiminik.com',bar:'#030418',colors:['#070720','#4a0f34','#a3123f'],type:'Vazirmatn + Poppins'},
 {id:'orthonik',name:'ORTHONIK',year:2025,url:'https://orthonik.com',bar:'#ffffff',colors:['#1f5fd0','#e5b800','#f59a0b'],type:'Vazirmatn'},
];
if(fa){                                                       // Persian names, solar years, a Persian picture where there is one
  const N=[['مجموعهٔ ورزشی صداقت','۱۴۰۵'],['دکتر میرشاه‌پناه','۱۴۰۵'],['آزمایشگاه ابراهیمی‌نیک','۱۴۰۴'],['دکتر حجت ابراهیمی‌نیک','۱۴۰۵'],['ارتونیک','۱۴۰۴']];
  P.forEach((p,i)=>{[p.name,p.year]=N[i];p.type=p.type.replace('Vazirmatn','وزیرمتن')});
  P[4].pic='orthonik-fa';
}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],
  two=n=>{const s=String(n).padStart(2,'0');return fa?s.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):s};
const MONO=fa?'Estedad,Tahoma,sans-serif':'"IBM Plex Mono",monospace';
const shape=(tab,h)=>`M0 ${h+10}V6Q0 .5 5.5 .5H${tab-14}Q${tab-9} .5 ${tab-7} 5L${tab-3} ${h-4}Q${tab-1} ${h} ${tab+4} ${h}H473Q479 ${h} 479 ${h+6}V${'%'}Q479 ${'%'}Z`;
// Folder outline: a tab on the left, square shoulders, rounded base.
const outline=(tab,h,b)=>shape(tab,h).replace(/V%Q479 %Z/,`V${b-7}Q479 ${b} 472 ${b}H7Q0 ${b} 0 ${b-7}Z`);
const dots=p=>p.colors.map(c=>`<i style="background:${c}"></i>`).join('');

P.forEach((p,i)=>{
  p.host=p.url.replace(/https:\/\/(www\.)?/,'');
  $('#list').insertAdjacentHTML('beforeend',`<li><button data-i="${i}"><b>${two(i+1)}</b>${p.name} — ${p.year}</button></li>`);
  $('#stack').insertAdjacentHTML('beforeend',`<button class="folder" data-i="${i}" aria-label="${p.name}">
    <span class="strip">${dots(p)}</span>
    <svg class="w" viewBox="0 0 479 252" aria-hidden="true"><path d="${outline(172,17,252)}"/></svg>
    <svg class="m" viewBox="0 0 479 252" aria-hidden="true"><path d="${outline(248,25,260)}"/></svg>
    <span class="tab"><i>${two(i+1)}</i><bdi dir="ltr">${p.host}</bdi></span>
    <img class="shot" src="${BASE}img/${p.pic||p.id}-d.webp" alt="" width="1440" height="686"></button>`);
  $('#phone').insertAdjacentHTML('beforeend',`<img src="${BASE}img/${p.pic||p.id}-m.webp" alt="" width="390" height="746">`);
});

let cur=-1;
function go(n){
  n=Math.max(0,Math.min(P.length-1,n)); if(n===cur)return;
  const first=cur<0; cur=n; const p=P[n];
  const back=P.map((_,i)=>i).filter(i=>i!==n);            // first project sits furthest back
  $$('.folder').forEach((f,i)=>{const d=i===n?0:back.length-back.indexOf(i);
    f.style.setProperty('--d',d);f.style.zIndex=10-d;f.classList.toggle('on',!d);f.classList.toggle('last',d===back.length)});
  $$('#list button').forEach((b,i)=>b.setAttribute('aria-current',i===n));
  $$('#phone img').forEach((m,i)=>m.classList.toggle('on',i===n));
  $('#phone').style.setProperty('--bar',p.bar);
  $('#chip').innerHTML=dots(p)+`<span>${p.type}</span>`;
  $('#visit').href=p.url;
  $('#count').textContent=fa?`${two(n+1)} از ${two(P.length)}`:`${two(n+1)} / ${two(P.length)}`;
  aim(first);
  if(!first)$('#live').textContent=fa?`${p.name}، ${two(n+1)} از ${two(P.length)}`:`${p.name}, ${n+1} of ${P.length}`;
}
function view(v){
  $$('.side section').forEach(s=>s.hidden=s.id!==v);
  $$('nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
}
function size(s){
  $('#tray').dataset.size=s;
  $$('.toggle button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===s));
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  if(b.dataset.i){ if(b.matches('.folder.on'))open(P[cur].url,'_blank','noopener'); else go(+b.dataset.i) }
  if(b.dataset.view)view(b.dataset.view);
  if(b.dataset.size)size(b.dataset.size);
});

// One wheel gesture flips one folder.
let quiet=0,sum=0,last=0;
addEventListener('wheel',e=>{
  if(innerWidth<900||e.ctrlKey)return;
  const now=performance.now(); if(now-last>180)sum=0; last=now;
  if(now<quiet)return;
  sum+=e.deltaY; if(Math.abs(sum)<40)return;
  go(cur+Math.sign(sum)); sum=0; quiet=now+420;
},{passive:true});
addEventListener('keydown',e=>{
  const d={ArrowDown:1,ArrowUp:-1,ArrowRight:fa?-1:1,ArrowLeft:fa?1:-1}[e.key];
  if(d&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&(innerWidth>=900||/Left|Right/.test(e.key))){e.preventDefault();go(cur+d)}
});
let x0=null;
$('#tray').addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
$('#tray').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(cur-Math.sign(d)*(fa?-1:1))},{passive:true});

/* The ruler: still ticks, a little taller around the needle and, much
   more faintly, under the mouse. The needle follows
   the hand exactly and glides to the nearest project when let go. */
const R=$('#ruler'),cv=$('#wave'),g=cv.getContext('2d'),label=$('#count'),hint=$('.hint');
const rtl=document.documentElement.dir==='rtl',calm=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,U=1,held=false,pos=.5,to=.5,raf=0,then=0;
const spot=n=>{const f=(n+.5)/P.length;return rtl?1-f:f};
let hx=.5,hTo=.5,hUp=0,over=0;                                // the small swell under the mouse
function wake(){if(!raf){then=performance.now();raf=requestAnimationFrame(frame)}}
function aim(jump){
  turnTo(jump);
  if(held)return;
  to=spot(cur);
  if(jump||calm.matches){pos=to;draw()} else wake();
}
function frame(now){
  const dt=Math.min(.05,(now-then)/1000); then=now;
  if(!held)pos+=(to-pos)*(1-Math.exp(-dt*11));
  hx+=(hTo-hx)*(1-Math.exp(-dt*16)); hUp+=(over-hUp)*(1-Math.exp(-dt*9));
  const done=Math.abs(to-pos)<.0004&&Math.abs(over-hUp)<.004&&(Math.abs(hTo-hx)<.0004||!over);
  if(done){pos=to;hx=hTo;hUp=over}
  draw(); raf=done?0:requestAnimationFrame(frame);
}
function draw(){
  if(!W)return;
  const D=devicePixelRatio||1; g.setTransform(D,0,0,D,0,0); g.clearRect(0,0,W,42*U);
  const mid=21*U,per=W<500?12:24,N=P.length*per,x0=pos*W,near=Math.min(70*U,W*.16);
  for(let i=0;i<=N;i++){
    const x=i/N*W,d=(x-x0)/near,m=(x-hx*W)/(near*.6),bell=Math.max(Math.exp(-d*d*2.2),.36*hUp*Math.exp(-m*m*2.2));
    const h=((i%per?i%(per/2)?3:5.4:8.5)+6.2*bell)*U,c=170-95*bell|0;
    g.strokeStyle=`rgb(${c},${c-2},${c-14})`;g.lineWidth=1;
    g.beginPath();g.moveTo(x,mid-h);g.lineTo(x,mid+h);g.stroke();
  }
  g.strokeStyle='#d8452e';g.lineWidth=2;g.beginPath();g.moveTo(x0,mid-17*U);g.lineTo(x0,mid+17*U);g.stroke();
  const half=label.offsetWidth/2,hw=hint.offsetWidth+12*U;
  hint.style.opacity=(rtl?x0-half<hw:x0+half>W-hw)?0:1;      // the count needs that corner
  label.style.transform=`translateX(${Math.max(0,Math.min(W-2*half,x0-half)).toFixed(1)}px)`;
}
new ResizeObserver(()=>{
  W=R.clientWidth;U=R.clientHeight/42;const D=devicePixelRatio||1;
  cv.width=W*D;cv.height=42*U*D;cv.style.cssText=`width:${W}px;height:${42*U}px`;draw();
}).observe(R);
document.fonts.ready.then(draw);

const drag=e=>{
  const r=R.getBoundingClientRect(),f=Math.max(.01,Math.min(.99,(e.clientX-r.left)/r.width));
  pos=to=f; go(Math.floor((rtl?1-f:f)*P.length)); draw();
};
const drop=()=>{if(held){held=false;R.classList.remove('held');aim()}};
R.addEventListener('pointerleave',()=>{if(over){over=0;wake()}});
// A tap glides to the project; only real movement takes hold of the needle.
let x1=null;
R.addEventListener('pointerdown',e=>{x1=e.clientX;R.setPointerCapture(e.pointerId)});
R.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'&&!calm.matches){
    const r=R.getBoundingClientRect();hTo=(e.clientX-r.left)/r.width;if(hUp<.02)hx=hTo;over=1;wake();
  }
  if(x1===null)return;
  if(!held&&Math.abs(e.clientX-x1)>3){held=true;R.classList.add('held')}
  if(held)drag(e);
});
R.addEventListener('pointerup',e=>{
  if(!held&&x1!==null){const r=R.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;go(Math.floor((rtl?1-f:f)*P.length))}
  x1=null;drop();
});
for(const t of ['pointercancel','lostpointercapture'])R.addEventListener(t,()=>{x1=null;drop()});

/* The ruler on phones. At rest it is the same flat scale. Put a finger on it and the
   line bends, by a growing curvature, into the top half of a big wheel; the same
   finger turns it. Let go and it settles on a project, then straightens again. */
const dial=$('#dial'),fc=$('#face'),k=fc.getContext('2d'),foot=$('footer'),TAU=Math.PI*2,BAR=76,PADX=16;
const mod=x=>((x%1)+1)%1,half=x=>mod(x+.5)-.5,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=t=>t*t*t*(t*(6*t-15)+10);
const which=f=>Math.floor(mod(rtl?1-f:f)*P.length)%P.length;
let bw=0,bh=0,cy=0,rad=0,rot=.5,rotTo=.5,seat=.5;            // seat: where on the flat bar the needle stands
let curl=0,opening=false,hold=0,free=false,syncing=false,grab=null,dRaf=0,dThen=0;

function turnTo(jump){
  $('#hubn').textContent=$('#count').textContent;$('#hubname').textContent=P[cur].name;
  if(syncing)return;                                          // the wheel itself asked for this project
  free=false;
  if(curl>0){opening=true;hold=0;rotTo=rot+half(spot(cur)-rot)} else rotTo=spot(cur);
  if(jump||calm.matches){rot=seat=mod(rotTo);drawDial()} else spin();
}
function spin(){if(!bw){rot=seat=rotTo;return}if(!dRaf){dThen=performance.now();dRaf=requestAnimationFrame(turn)}}
function turn(now){
  const dt=Math.min(.04,(now-dThen)/1000);dThen=now;dRaf=0;
  curl=clamp(curl+(opening?dt/.55:-dt/.7),0,1); if(calm.matches)curl=opening?1:0;
  if(!grab)rot+=(rotTo-rot)*(1-Math.exp(-dt*(curl?10:11)));
  const rest=!grab&&Math.abs(rotTo-rot)<.0004;
  if(free||grab)sync();
  if(rest){
    rot=rotTo=mod(rotTo);free=false;
    if(opening&&(hold+=dt)>.12){opening=false;seat=rot}      // settled: straighten out
  }
  if(!curl)seat=rot;
  dial.classList.toggle('open',curl>.3);
  drawDial(); if(!rest||curl>0)spin();
}
function sync(){
  const n=which(rot); if(n===cur)return;
  syncing=true;go(n);syncing=false; navigator.vibrate?.(6);
}
function drawDial(){
  if(!bw)return;
  const D=devicePixelRatio||1,e=ease(curl),lw=bw-2*PADX,ly=bh-BAR+29,L=lerp(lw,TAU*rad,e),bend=e/rad,N=P.length*24;
  const ax=lerp(PADX+seat*lw,bw/2,e),ay=lerp(ly,cy-rad,e),top=lerp(bh-BAR,0,e);
  dial.style.setProperty('--e',e.toFixed(4));
  k.setTransform(D,0,0,D,0,0);k.clearRect(0,0,bw,bh);
  k.fillStyle='#f4f2ee';k.fillRect(0,top,bw,bh-top);k.fillStyle='#dcdad1';k.fillRect(0,top,bw,1);
  if(e>.02){                                                  // the wheel's face has the same curve as the scale
    const r=rad/e,a=Math.min(1,e*1.6);
    k.save();k.beginPath();k.rect(0,top+1,bw,bh);k.clip();
    k.shadowColor=`rgba(74,70,54,${.22*a})`;k.shadowBlur=14*D;k.shadowOffsetY=2*D;k.fillStyle=`rgb(${lerp(244,250,a)},${lerp(242,249,a)},${lerp(238,246,a)})`;
    k.beginPath();k.arc(ax,ay+r,r+lerp(17,9,e),0,TAU);k.fill();k.shadowColor='transparent';
    k.lineWidth=1;k.globalAlpha=a;k.strokeStyle='#d0cdc0';k.stroke();
    k.globalAlpha=Math.max(0,e-.7)/.3;k.strokeStyle='#e4e1d7';k.beginPath();k.arc(ax,ay+r,r-54,0,TAU);k.stroke();k.restore();
  }
  for(let i=0;i<=N;i++){
    const alpha=i%2?e:i===N?1-e:1; if(alpha<.02)continue;
    // On the flat bar the scale has two ends; ticks that run off one come back at the other.
    const u=i===N?1-seat-(rot===seat?0:1e-6):mod(i/N-rot+seat+1e-9)-seat-1e-9;
    if(i===N&&rot!==seat)continue;
    const q=u*L*bend; const sn=Math.sin(q),cs=Math.cos(q);if(bend&&cs<-.18)continue;
    const x=ax+(bend?sn/bend:u*L),y=ay+(bend?(1-cs)/bend:0);
    if(e<1&&(x<lerp(PADX,-20,Math.min(1,e*3))-1||x>bw-lerp(PADX,-20,Math.min(1,e*3))+1))continue;
    const d=lerp(u*lw/(lw*.16),half(u)*TAU*rad/62,e),bell=Math.exp(-d*d*2.2),j=i%24;
    const hh=((j?j%12?3:5.4:8.5)+6.2*bell)*1.18,len=(j?j%12?j%2?6:9:14:19)+9*bell;
    const a=lerp(-hh,0,e),b=lerp(hh,len,e),c=lerp(170,156,e)-lerp(95,118,e)*bell|0;
    k.globalAlpha=alpha;k.strokeStyle=`rgb(${c},${c-2},${c-13})`;k.lineWidth=lerp(1,1.15,e);
    k.beginPath();k.moveTo(x-sn*a,y+cs*a);k.lineTo(x-sn*b,y+cs*b);k.stroke();
  }
  k.textAlign='center';k.textBaseline='middle';
  const flat=1-e*4,num=(e-.7)/.3;
  if(flat>0){
    k.globalAlpha=flat;k.fillStyle='#141412';k.font=`400 ${fa?13:12}px ${MONO}`;
    k.fillText($('#count').textContent,clamp(ax,PADX+26,bw-PADX-26),ly+34);
  }
  if(num>0)P.forEach((_,n)=>{
    const u=half(spot(n)-rot),on=Math.abs(u)<.1;
    k.save();k.globalAlpha=num;k.translate(bw/2,ay+rad/e);k.rotate(u*TAU*e);k.fillStyle=on?'#141412':'#8b897e';
    k.font=`${on?500:400} 13px ${MONO}`;k.fillText(two(n+1),0,-rad/e+40);k.restore();
  });
  k.globalAlpha=1;k.strokeStyle=k.fillStyle='#d8452e';k.lineWidth=2;
  k.beginPath();k.moveTo(ax,ay-lerp(20,9,e));k.lineTo(ax,ay+lerp(20,27,e));k.stroke();
  if(e>.5){const a=(e-.5)*2;k.globalAlpha=a;k.beginPath();k.moveTo(ax-5.5*a,ay-9);k.lineTo(ax+5.5*a,ay-9);k.lineTo(ax,ay-1);k.fill();k.globalAlpha=1}
}
new ResizeObserver(()=>{
  bw=dial.clientWidth;bh=dial.clientHeight; if(!bw)return;
  const D=devicePixelRatio||1;fc.width=bw*D;fc.height=bh*D;
  rad=Math.min(bw/2-14,bh-20);cy=rad+19;drawDial();
}).observe(dial);
document.fonts.ready.then(drawDial);

const spotAt=e=>{const b=dial.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
const bearing=e=>{const [x,y]=spotAt(e);return Math.atan2(x-bw/2,cy-y)/TAU};
foot.addEventListener('pointerdown',e=>{
  if(!bw||grab)return;
  const [x,y]=spotAt(e),wheel=curl>.85&&Math.hypot(x-bw/2,y-cy)>rad*.5&&y<cy-rad*.2;    // took hold of the rim itself
  foot.setPointerCapture(e.pointerId);foot.classList.add('held');
  if(!curl)seat=rot=mod(rot);
  grab={id:e.pointerId,wheel,a:bearing(e),x:e.clientX,px:e.clientX,moved:false,v:0,t:performance.now(),
    tap:curl<.3?rot+(x-PADX-seat*(bw-2*PADX))/(bw-2*PADX):wheel?rot+bearing(e):rot};
  rotTo=rot;opening=true;hold=0;spin();
});
foot.addEventListener('pointermove',e=>{
  if(!grab||e.pointerId!==grab.id)return;
  if(!grab.moved&&Math.abs(e.clientX-grab.x)<4&&!grab.wheel)return;
  const a=bearing(e),da=grab.wheel?half(a-grab.a):(e.clientX-grab.px)/lerp(bw,TAU*rad*.55,ease(curl));
  const now=performance.now(),dt=Math.max(.008,(now-grab.t)/1000);
  if(Math.hypot(e.clientX-grab.x)>=4)grab.moved=true;
  grab.a=a;grab.px=e.clientX;grab.t=now;rot-=da;grab.v=grab.v*.6-da/dt*.4;spin();
});
const letGo=e=>{
  if(!grab||e.pointerId!==grab.id)return;
  const g0=grab,throwBy=g0.moved&&performance.now()-g0.t<90?clamp(g0.v*.12,-.2,.2):0;
  const f=g0.moved||e.type!=='pointerup'?rot+throwBy:g0.tap;
  grab=null;free=true;hold=0;rotTo=(Math.floor(f*P.length+1e-6)+.5)/P.length;foot.classList.remove('held');spin();
};
for(const t of ['pointerup','pointercancel'])foot.addEventListener(t,letGo);

go(2);
