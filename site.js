{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const scenes=$$('.sc'),bar=$('#bar'),faces=$$('.flip img');
let box=[],vh=1,room=1,queued=false,face=-1;

/* each scene gets --p, 0 to 1; the stylesheet does the moving */
function draw(){
  queued=false;const s=scrollY;bar.style.transform=`scaleX(${s/room})`;
  if(still)return;
  scenes.forEach((el,i)=>{
    const [top,len]=box[i],near=s>top-vh*1.1&&s<top+len+vh;
    if(!near)return;
    const p=Math.min(1,Math.max(0,(s-top)/len));
    el.style.setProperty('--p',p.toFixed(4));
    el.classList.toggle('in',s>top-vh*.45);
    if(el.id==='crew'){const f=Math.min(faces.length-1,Math.floor(p*faces.length));if(f!==face){faces[face]?.classList.remove('on');faces[f].classList.add('on');face=f}}
  });
}
function layout(){
  vh=innerHeight;room=Math.max(1,document.documentElement.scrollHeight-vh);
  box=scenes.map(el=>{const r=el.getBoundingClientRect();return [r.top+scrollY,Math.max(1,r.height-vh)]});
  draw();
}
if(!still)scenes.forEach(el=>el.style.setProperty('--p',0));
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});
addEventListener('resize',layout);addEventListener('load',layout);
layout();

/* the lamp leans towards the pointer */
const lamp=$('.lamp');
if(!still)$('#drugs').addEventListener('pointermove',e=>{lamp.style.setProperty('--mx',(e.clientX-innerWidth/2)*.35+'px');lamp.style.setProperty('--my',(e.clientY-innerHeight/2)*.35+'px')},{passive:true});

/* clips play only while they are on screen; scene pictures load right after the page */
const watch=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!still)v.play().catch(()=>{});else v.pause()}),{rootMargin:'15%'});
$$('video').forEach(v=>watch.observe(v));
addEventListener('load',()=>$$('img').forEach(i=>i.loading='eager'));

/* telex, with lines from the game */
const wire=JSON.parse($('#wire').textContent),out=$('#telex');let w=0;
if(!still)setInterval(()=>{
  if(document.hidden)return;const t=wire[w=(w+1)%wire.length];let i=0;
  const k=setInterval(()=>{out.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(k)},28);
},9000);
}
