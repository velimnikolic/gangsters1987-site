{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);

/* ---------- content ---------- */
const SHOPS=[ // [sign, line, picture, alt]
  ['Protection','Name a weekly price at the door. A shop that says no has to be punished within 12 hours.','protection','A corner shop in the game. The banner says: Demanded $34.'],
  ['Back rooms','Buy an honest shop and run a card game, a stash or a loan office in the back of it.','rooms','Dregg\'s, a brick corner bar with a neon open sign.'],
  ['The nightclub','Own the Pink Flamingo, book a singer and choose who gets past the door.','club','People dancing on the lit floor of the nightclub.'],
  ['Drugs','Fit out a laboratory, put men on corners and let the buyers judge the purity.','drugs','The laboratory card, with its floor plan and the bench.'],
  ['The port','Pay the dockers\' union and hear about a container. It could be guns. It could be televisions.','port','The port office building.'],
  ['Laundry','A bookkeeper washes your money through the shops. Some of them also wash trousers.','laundry','Bright Wash, a laundry. Its sign says: Drop your trousers here for best results.'],
];
const ALL=[ // [group, first guide chapter, [chapter, line]...]
  ['Your crew','recruiting',[
    ['recruiting','You start with two hoods and a car. Recruiters walk the blocks for the rest.'],
    ['ranks-crews-and-succession','Lieutenants run their own branches, and only a lieutenant on his feet can replace a dead boss.'],
    ['skills-and-character','Men get better at what they do and pick up nicknames for it.'],
    ['pay-loyalty-and-betrayal','Miss the wages and a lieutenant may leave and take his men along.'],
    ['informants','Turn a rival and he reports to you every night.'],
    ['wounds-hospital-and-death','A wound depends on where the round landed. The rest is up to the hospital.'],
    ['clothes-and-tattoos','Witnesses describe clothes and tattoos. Only the clothes come off.']]],
  ['Business','territory-and-blocks',[
    ['territory-and-blocks','A block is yours when your men, its fear and its paying shops agree.'],
    ['protection-money','A shop that says no has to be punished within 12 hours.'],
    ['buying-property','Buy shops and run them for their own money.'],
    ['back-rooms','Hide card games, a numbers racket, a brothel or a loan office behind a shop.'],
    ['the-nightclub','Own the Pink Flamingo, book singers and choose who gets in.'],
    ['dirty-and-clean-money','Wash money through fronts, a bookkeeper and a crooked banker.'],
    ['yards-lorries-and-the-docks','Pay the dockers\' union for containers, or take a lorry on the road.']]],
  ['Drugs and big jobs','the-drug-trade',[
    ['the-drug-trade','Five drugs, bought by weight and sold by the corner.'],
    ['stash-and-laboratory','Cut it, cook it and hope nobody reads the purity.'],
    ['the-drugs-ledger','Draw lines on one map between sellers, drivers, rooms and corners.'],
    ['the-border','See the odds of a search, then bribe, turn back or run.'],
    ['robbing-a-bank','Guards, a vault, hostages and a siege if you are slow.'],
    ['taking-people','Kidnap a man and keep him in a back room.'],
    ['work-for-others','Do paid jobs for gangs and other families.']]],
  ['Fights and cars','orders-in-the-street',[
    ['orders-in-the-street','Place each man behind cover, or let them lie in wait.'],
    ['gunfights','Men flank, reload, panic, surrender or fight to the last.'],
    ['wounds-explosives-and-what-is-left','Grenades, car bombs, and guns to pick up afterwards.'],
    ['drive-bys-and-chases','Kill from a car is a drive-by, and it often becomes a chase.'],
    ['taking-cars-that-are-not-yours','Steal cars and sell them to a yard, a newspaper reader or for parts.'],
    ['the-mechanic','Paint, fake plates, armor, nitrous and a hidden gun box.'],
    ['trains-buses-and-coaches','Send a crew by bus, coach or the El.']]],
  ['The law','the-police',[
    ['the-police','A crime nobody sees or reports does not exist.'],
    ['witnesses-and-evidence','A pistol remembers who it killed, and so does whoever is caught with it.'],
    ['detectives-warrants-and-raids','Detectives build a case and come with a warrant.'],
    ['arrest-bail-and-prison','Bail, prison and the men waiting for you to pay for both.'],
    ['lawyers-and-the-courtroom','Trials with a judge, a jury and a price for some of them.'],
    ['bribes-and-bent-police','Put patrolmen, captains, clerks and judges on the pad.'],
    ['the-newspapers-and-the-wire','Read about it in the paper, or pay the editor so nobody does.']]],
  ['Rivals and the city','the-other-families',[
    ['the-other-families','Rival families play by your rules and rob the same banks.'],
    ['phone-calls-and-sit-downs','Call a boss to draw a line, send a bill, make a pact or declare war.'],
    ['war-blood-and-the-end-of-a-family','Killings become debts, and families can be finished.'],
    ['street-gangs','Gangs give you three hours on their corner before they shoot.'],
    ['the-city-and-its-people','A dead man\'s brother may arm himself and come looking.'],
    ['work-and-hard-times','Burn the factory and the shops you collect from go broke too.'],
    ['city-services-and-getting-around','Ambulances, fire engines and bin men who find what you left in the dumpster.']]],
];
const crack='<svg class="crack" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2"><path d="M205 150 40 20M205 150 150 0M205 150 290 0M205 150 400 60M205 150 400 190M205 150 310 300M205 150 190 300M205 150 60 300M205 150 0 170"/><path d="m172 124 14-22 32-2 26 26 2 30-24 28-32 2-20-26zM130 92l40-46 62-2 60 44 10 72-44 62-70 6-56-52z" stroke-width="1.4"/></g><circle cx="205" cy="150" r="15" fill="#0b0807" stroke="#fff"/></svg>';
$('#track').innerHTML=SHOPS.map(([h,p,f,alt],i)=>`<article class="shop"${i===4?' id="hitshop"':''}><h3>${h}</h3><div class="glass"><img src="img/shop-${f}.jpg" width="900" height="800" alt="${alt}">${i===4?crack:''}</div><p>${p}</p></article>`).join('');
$('#list').innerHTML=ALL.map(([h,id,items])=>`<div class="grp"><h3><a href="guide.html#${id}">${h}</a></h3><ul>${items.map(([c,t])=>`<li><a href="guide.html#${c}">${t}</a></li>`).join('')}</ul></div>`).join('');

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.toggle('still',still);
if(still)$$('.shop').forEach(s=>s.classList.add('lit'));

/* ---------- crowd ---------- */
const cv=$('#crowd'),cx=cv.getContext('2d');
let W=0,H=0,folk=[],shot=null,seen=false;
const G=96; // one block of the drawn street grid, px
function people(){
  const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
  W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const n=Math.min(1500,Math.round(W*H/900));
  folk=Array.from({length:n},()=>{const across=Math.random()<.5,lane=(Math.floor(Math.random()*((across?H:W)/G+1))+.5)*G+(Math.random()<.5?-15:15)+Math.random()*8-4;
    const a=Math.random()*(across?W:H);return{x:across?a:lane,y:across?lane:a,vx:across?1:0,vy:across?0:1,s:(.25+Math.random()*.5)*(Math.random()<.5?-1:1),fx:0,fy:0,fear:0}});
}
function fire(x,y){
  let best=null,bd=1e9;
  for(const p of folk){const dx=p.x-x,dy=p.y-y,q=Math.hypot(dx,dy)||1;p.saw=false;
    if(q<330){const k=(1-q/330)*6+1;p.fx=dx/q*k;p.fy=dy/q*k;p.fear=1}
    if(q>70&&q<bd){bd=q;best=p}}
  if(best){best.saw=true;best.fear=0;best.fx=best.fy=0}
  shot={x,y,t:1};
}
function crowd(){
  cx.clearRect(0,0,W,H);
  cx.fillStyle='#e3a900';for(let x=G/2;x<W+G;x+=G)cx.fillRect(x-20,0,40,H);for(let y=G/2;y<H+G;y+=G)cx.fillRect(0,y-20,W,40);
  cx.fillStyle='#17110e';let w=null;
  for(const p of folk){
    if(!p.saw){p.x+=p.vx*p.s+p.fx;p.y+=p.vy*p.s+p.fy;p.fx*=.955;p.fy*=.955;p.fear*=.99}
    if(p.x<-8)p.x=W+8;if(p.x>W+8)p.x=-8;if(p.y<-8)p.y=H+8;if(p.y>H+8)p.y=-8;
    if(p.saw){w=p;continue}
    cx.fillRect(p.x-1.6,p.y-1.6,3.4,3.4);
  }
  if(shot&&shot.t>0){cx.globalAlpha=shot.t;cx.strokeStyle='#17110e';cx.lineWidth=2;cx.beginPath();cx.arc(shot.x,shot.y,(1-shot.t)*330,0,7);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(shot.x,shot.y,26*shot.t,0,7);cx.fill();cx.globalAlpha=1;shot.t-=.022}
  if(w){cx.fillStyle='#b3201b';cx.beginPath();cx.arc(w.x,w.y,7,0,7);cx.fill();const l=w.x>W-140;cx.font='600 18px Oswald,sans-serif';const tw=cx.measureText('He saw you').width+20;const bx=l?w.x-tw-14:w.x+14;cx.fillRect(bx,w.y-16,tw,32);cx.fillStyle='#fff';cx.textBaseline='middle';cx.fillText('He saw you',bx+10,w.y+1)}
}
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();fire(e.clientX-r.left,e.clientY-r.top);if(still)crowd()});

/* ---------- the bullet's route: one straight line from hit to hit ---------- */
const mark=$('.city .hit');mark.hidden=false;
let pts=[],max=1,vh=1,vw=1,sec={};
const box=el=>{const r=el.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}};
function layout(){
  vh=innerHeight;vw=document.documentElement.clientWidth;
  max=Math.max(1,document.documentElement.scrollHeight-vh);
  people();
  for(const k of ['#city','.shops','.zoom','.press'])sec[k]=box($(k));
  const L=box($('#muzzle')),C=box($('#card')),c=sec['#city'],s=sec['.shops'],z=sec['.zoom'],p=sec['.press'],f=box($('.fight .lead'));
  /* s = scroll position at the moment of the hit, x/y = where it lands on the page */
  const small=vw<700,cy=small?.14:.52,vy=f=>f*vh;
  const bs=s.y+.72*(s.h-vh),bank=$('#hitshop'),gl=bank.querySelector('.crack'),shift=.72*Math.max(0,track.scrollWidth-vw);
  const bx=bank.offsetLeft+gl.closest('.glass').offsetLeft+gl.closest('.glass').offsetWidth*.51-shift,by=bs+track.offsetTop+bank.offsetTop+gl.closest('.glass').offsetTop+gl.closest('.glass').offsetHeight*.5;
  const ps=p.y+.72*(p.h-vh),hx=.31,hy=.4;
  const all=box($('.all')).y,boss=box($('.boss')).y;
  const at=(s,fx,fy)=>({s,x:vw*fx,y:s+vy(fy)});
  pts=[
    {s:0,x:L.x+L.w*.955,y:L.y+L.h*.83},
    {s:c.y+c.h/2-vh/2,x:c.w*.74,y:c.y+c.h*cy,go:on=>{if(on&&!seen)fire(W*.74,H*cy);seen=on}},
    at(s.y,.05,.5),
    {s:bs,x:bx,y:by,go:on=>bank.classList.toggle('shot',on)},
    at(z.y-vh*.2,.95,.55),
    at(z.y+.75*(z.h-vh),.3,.6),
    {s:f.y+f.h*.34-vh*.5,x:f.x+f.w*.62,y:f.y+f.h*.34,go:on=>$('.fight .hole').classList.toggle('on',on)},
    at(p.y-vh*.35,.05,.5),
    {s:ps,x:sheet.offsetLeft+sheet.offsetWidth*hx,y:ps+sheet.offsetTop+sheet.offsetHeight*hy,go:on=>$('.sheet .hole').classList.toggle('on',on)},
    at(all,.97,.5),
    at(boss-vh*.5,.03,.5),
    {s:max,x:C.x+C.w*.5,y:C.y+C.h*.44,go:on=>$('.card').classList.toggle('hitn',on)},
  ];
  for(const h of $$('.hole')){h.style.left=h.dataset.x*100+'%';h.style.top=h.dataset.y*100+'%'}
}
const round=$('#round'),trail=$('#trail'),num=$('#num'),track=$('#track'),shops=$$('.shop'),map=$('#map'),film=$('#film'),sheet=$('#sheet');
const one=$('.zoom .one'),two=$('.zoom .two'),paperCap=$('.press .cap');
const prog=k=>clamp((scrollY-sec[k].y)/(sec[k].h-vh));

function frame(){
  requestAnimationFrame(frame);
  const y=scrollY;
  let i=1;while(i<pts.length-1&&pts[i].s<=y)i++;
  const p=pts[i-1],q=pts[i],t=clamp((y-p.s)/(q.s-p.s||1)),x=mix(p.x,q.x,t),by=mix(p.y,q.y,t);
  round.style.transform=`translate(${x}px,${by}px) rotate(${Math.atan2(q.y-p.y,q.x-p.x)}rad)`;
  trail.setAttribute('d','M'+pts.slice(0,i).map(o=>o.x+' '+o.y).join('L')+`L${x} ${by}`);
  for(const o of pts)if(o.go){const on=y>=o.s-2;if(on!==o.on){o.on=on;o.go(on)}}

  const c=sec['#city'];
  if(y+vh>c.y&&y<c.y+c.h){crowd();num.textContent=(Math.round(80000*ease(clamp((y+vh-c.y)/(vh*.8)))/100)*100).toLocaleString('en-US')}

  const s=prog('.shops');
  if(y+vh>sec['.shops'].y&&y<sec['.shops'].y+sec['.shops'].h){
    track.style.transform=`translateX(${-s*Math.max(0,track.scrollWidth-vw)}px)`;
    for(const e of shops){const r=e.getBoundingClientRect();e.classList.toggle('lit',r.left<vw*.86&&r.right>vw*.08)}
  }
  const z=sec['.zoom'];
  if(y+vh>z.y&&y<z.y+z.h){
    const k=prog('.zoom'),e=ease(clamp((k-.12)/.5));
    map.style.transform=`scale(${1+e*9}) rotate(${e*-7}deg)`;map.style.opacity=1-ease(clamp((k-.42)/.2));
    one.style.opacity=1-clamp((k-.2)/.12);two.style.opacity=clamp((k-.6)/.12);
    if(film.paused)film.play().catch(()=>{});
  }else if(!film.paused)film.pause();
  const n=sec['.press'];
  if(y+vh>n.y&&y<n.y+n.h){const e=clamp((y+vh*.35-n.y)/(n.h-vh)/.62),o=1-(1-e)**2;paperCap.style.opacity=clamp((o-.9)/.09);sheet.style.transform=`rotate(${(1-o)*-900}deg) scale(${.06+.94*o})`}
}
layout();
if(still){fire(W*.74,H*.52);shot=null;crowd()}
else{addEventListener('load',layout);document.fonts?.ready.then(layout);frame();
  let lh=0;new ResizeObserver(()=>{const h=document.documentElement.scrollHeight;if(vw!==document.documentElement.clientWidth||Math.abs(h-lh)>4){lh=h;layout()}}).observe(document.body)}
}
