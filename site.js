{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const items=$$('.run a'),total=items.length,now=$('#now'),bar=$('#bar'),giant=$('#giant');
const shots=$$('.shot,.hero,.end,.cut').map(el=>({el,pic:$('.pic',el)}));
const orders=$('.orders'),rows=$$('.row');
let ys=[],lit=0,vh=1,vw=1,oTop=0,oLen=1,shotTop=[],span=[],queued=false;

function layout(){
  vh=innerHeight;vw=document.documentElement.clientWidth;const s=scrollY;
  ys=items.map(a=>a.getClientRects()[0].top+s);
  shotTop=shots.map(({el})=>{const p=el.classList.contains('shot')?el.parentElement:el;return p.getBoundingClientRect().top+s});
  oTop=orders.getBoundingClientRect().top+s;oLen=Math.max(1,orders.offsetHeight-vh);
  span=rows.map(r=>Math.max(0,r.scrollWidth-vw));
  draw();
}
function draw(){
  queued=false;const s=scrollY,line=s+vh*.74;
  let n=0,hi=total;while(n<hi){const m=n+hi>>1;ys[m]<line?n=m+1:hi=m}
  if(n!==lit){
    for(let i=lit;i<n;i++)items[i].classList.add('on');
    for(let i=n;i<lit;i++)items[i].classList.remove('on');
    lit=n;now.textContent=n;bar.style.transform=`scaleX(${n/total})`;
  }
  if(still)return;
  shots.forEach(({pic},i)=>{const p=(s-shotTop[i])/vh;if(p>-1.05&&p<1.6)pic.style.setProperty('--z',(1.1+p*.09).toFixed(4))});
  const p=(s-oTop)/oLen;
  if(p>-.4&&p<1.3)rows.forEach((r,i)=>{const q=Math.min(1,Math.max(0,p));r.style.transform=`translate3d(${-(i%2?1-q:q)*span[i]}px,0,0)`});
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});
addEventListener('resize',layout);addEventListener('load',layout);
if(document.fonts)document.fonts.ready.then(layout);
layout();

/* clips play only while they are on screen */
const watch=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!still)v.play().catch(()=>{});else v.pause()}),{rootMargin:'15%'});
$$('video').forEach(v=>watch.observe(v));

/* the big number counts itself */
if(!still){
  giant.textContent=0;
  const io=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;io.disconnect();const t0=performance.now();
    (function step(t){const k=Math.min(1,Math.max(0,t-t0)/1700);giant.textContent=Math.round(total*(1-(1-k)**4));if(k<1)requestAnimationFrame(step)})(t0);
  },{threshold:.25});io.observe(giant);
}

/* telex, with lines from the game */
const wire=JSON.parse($('#wire').textContent),out=$('#telex');let w=0;
if(!still)setInterval(()=>{
  if(document.hidden)return;const t=wire[w=(w+1)%wire.length];let i=0;
  const k=setInterval(()=>{out.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(k)},28);
},9000);

/* search */
const q=$('#q'),found=$('#found'),hits=$('#hits');
const text=items.map(a=>a.firstChild.data);
const low=text.map(t=>t.toLowerCase().replace(/’/g,"'"));
q.addEventListener('input',()=>{
  const v=q.value.trim().toLowerCase().replace(/’/g,"'");hits.textContent='';
  if(v.length<2){found.textContent='';return}
  const m=low.map((t,i)=>t.includes(v)?i:-1).filter(i=>i>=0);
  found.textContent=m.length?`It has ${m.length===1?'that':m.length+' of those'}.`:'Fine. Not that one.';
  for(const i of m.slice(0,40)){const li=document.createElement('li'),a=document.createElement('a');a.href=items[i].getAttribute('href');a.textContent=text[i];li.append(a);hits.append(li)}
});
}
