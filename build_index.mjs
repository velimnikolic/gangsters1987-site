// node build_index.mjs : data.mjs + guide_template.html + guide.html -> index.html (front page) and features.html (the whole list)
import {readFileSync,writeFileSync} from 'fs';
import {chapters,orders,prices,telex} from './data.mjs';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/'/g,'’');
const bare=t=>esc(t.replace(/^!/,''));
const total=chapters.reduce((a,c)=>a+c.groups.reduce((b,g)=>b+g[1].length,0),0);
const itch='https://mp3productions.itch.io/gangsters-1987',yt='https://www.youtube.com/@gangsters1987game';

/* ---------- front page ---------- */
const img=(f,alt,c='pic')=>`<img class="${c}" src="img/${f}" loading="lazy" alt="${alt}">`;
const words=t=>t.split(' ').map((w,i)=>`<span class="w"><span style="--n:${i}">${esc(w)}</span></span>`).join(' ');
const say=(id,h,p,a)=>`<div class="say"><h2 id="h-${id}">${words(h)}</h2><p>${esc(p)} <a href="guide.html#${a}">How it works</a></p></div>`;
const scene=(id,len,inner)=>`<section class="sc" id="${id}" style="--len:${len}" aria-labelledby="h-${id}"><div class="pin">${inner}</div></section>`;
const mods=['New paint','Fake plates','Tinted glass','A turbo','Nitrous','A quiet muffler','Armour plating','Bulletproof glass','Run-flat tyres','A ram bar','Firing ports','A hidden gun box','A finish that looks like a wreck'];
const scenes=[
scene('city',4,`<div class="zoom">${[['w-donut.jpg','Dot’s Donuts, with a giant pink donut on the roof.'],['w-city.jpg','The same city from high above.'],['map.jpg','The city drawn as a map.'],['w-map.jpg','The map lying on a desk beside a lamp and an ashtray.']].map(([f,a],i)=>`<div style="--i:${i}">${img(f,a)}</div>`).join('')}</div>${say('city','Zoom out until it’s a map','Up to 80,000 people live here, with homes, jobs and opinions. Pull back far enough and the whole city lies on your desk.','the-turf-map')}`),
scene('crew',3,`<div class="flip" aria-label="One man after another, all of them possible Bosses." role="img">${Array.from({length:22},(_,i)=>`<img class="pic" src="img/face-${String(i+1).padStart(2,'0')}.jpg" loading="lazy" alt="">`).join('')}</div>${say('crew','Pick a face','There are 44 of them, 44 haircuts and 32 tattoos. Choose carefully. Witnesses describe your clothes to the police.','clothes-and-tattoos')}`),
scene('racket',3.4,`${say('racket','Every shop has an owner','Name a weekly price at the door. The owner says yes, or you have 12 hours to do something about it.','protection-money')}<div class="track">${[['w-donut.jpg','Dot’s Donuts.'],['shop-laundry.jpg','Bright Wash, a laundry.'],['w-racket.jpg','Dregg’s, a corner bar.'],['shop-print.jpg','Quick Print and its neighbours.'],['shop-racing.jpg','A betting shop with horses in the window.']].map(([f,a])=>img(f,a,'')).join('')}</div>`),
scene('club',3,`${img('w-club.jpg','A full dance floor lit in squares of colour.')}<div class="roof">${img('club-roof.jpg','The Pink Flamingo nightclub from outside, with its neon sign.')}</div>${say('club','The roof comes off','Run a nightclub from ten at night to five in the morning. Judges come in to gamble, and they sign for what they lose.','the-nightclub')}`),
scene('drugs',2.8,`<div class="lamp">${img('w-corner.jpg','A street corner at night.')}</div>${say('drugs','Own the corner','Buy weight, cut it, set the price and put a man under the lamp. Some of the customers are police.','corners-and-dealers')}`),
scene('jobs',2.6,`${img('w-truck.jpg','A delivery lorry in the middle of a junction.')}${say('jobs','Stop the lorry','Or the armoured van, or the bank. You can crack the vault in a few hours or blow the wall and be quick.','vans-and-lorries')}`),
scene('fights',3,`<div class="slats" role="img" aria-label="A shootout at night along a row of shops.">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>${say('fights','Every bullet lands somewhere','Men take cover, flank, panic and drop the gun. A miss hits a window, or somebody who was only passing.','gunfights')}`),
scene('cars',3.4,`${say('cars','Tell the mechanic everything','He has seen worse. The patrol walks right past a car that looks like it doesn’t run.','the-mechanic')}<ul class="mods">${mods.map((m,i)=>`<li style="--i:${i}">${m}</li>`).join('')}</ul>${img('garage.jpg','The mechanic’s screen with a Monarch Brougham on it.','bench')}`),
scene('law',2.8,`${img('w-law.jpg','Police car 310 with its lights on.')}<i class="red"></i><i class="blue"></i>${say('law','Nobody saw it? It didn’t happen','The police only know what somebody saw, heard or reported. The witness is walking to a payphone. You have until he dials.','the-police')}`),
scene('papers',3,`${img('trumpet.jpg','The front page of The Evening Trumpet. The headline is Man paints own crosswalk.','sheet')}${say('papers','Read about yourself','Two papers print what really happened last night. If you don’t like the coverage, one of them costs $300,000.','the-newspapers-and-the-wire')}`),
];
const head=(title,desc,search,path)=>`<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="${search}">
<meta name="description" content="${desc}">
<link rel="canonical" href="https://gangsters1987.com/${path}">`;
const rows=5,per=Math.ceil(orders.length/rows);
writeFileSync('index.html',`<!DOCTYPE html>
<html lang="en">
<head>
${head('Gangsters 1987','A single-player simulation of a crime family and the border city that has to put up with it.','Website of Gangsters 1987, a single-player crime family simulation set in a border city, with some RTS and RPG. One long animated page with the ten main features, each a full-screen scene made from game footage. Links to the full feature list and the guide. Also: game landing page, mafia strategy game.','')}
<meta property="og:url" content="https://gangsters1987.com/">
<meta property="og:title" content="Gangsters 1987">
<meta property="og:description" content="A single-player simulation of a crime family and the border city that has to put up with it.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://gangsters1987.com/img/social.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#100d0c">
<link rel="icon" href="img/icon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;600&family=Oswald:wght@500;600;700&display=swap">
<link rel="stylesheet" href="site.css?5">
</head>
<body>
<header class="hud">
  <p class="telex" aria-hidden="true"><b>Telex</b> <span id="telex">${telex[0]}</span></p>
  <nav aria-label="Main"><a href="features.html">Features</a><a href="guide.html">Guide</a><a class="cta" href="${itch}">Follow</a></nav>
  <i id="bar"></i>
</header>
<main>
<section class="hero" id="top">
  <video class="pic" muted loop playsinline autoplay poster="img/hero-p.jpg" src="img/hero.mp4" aria-label="The Boss stands in front of a black sedan with two men. His clothes keep changing."></video>
  <div class="cap">
    <h1><img src="img/logo.png" width="1100" height="261" alt="Gangsters 1987"></h1>
    <div><p>A single-player simulation of a crime family and the border city that has to put up with it.</p>
    <p class="btns"><a class="btn" href="${itch}">Follow on itch.io</a><a class="btn line" href="features.html">All features</a></p></div>
  </div>
</section>
${scenes.join('\n')}
<section class="sc orders" id="all" style="--len:2.6" aria-labelledby="h-all"><div class="pin">
<div class="say"><h2 id="h-all">${words('That was ten. I counted '+total+'.')}</h2><p class="btns"><a class="btn" href="features.html">See all ${total}</a><a class="btn line" href="guide.html">Read the guide</a></p></div>
<div class="rows" aria-hidden="true">${Array.from({length:rows},(_,r)=>`<div class="row"><span>${orders.slice(r*per,(r+1)*per).map(esc).join('</span><span>')}</span></div>`).join('')}</div></div></section>
<section class="end" aria-labelledby="h-end">
  <video class="pic" muted loop playsinline preload="none" poster="img/sink-p.jpg" src="img/sink.mp4" aria-label="A man with his feet in concrete sinks through green water."></video>
  <div class="cap"><h2 id="h-end">In development. So is he.</h2>
  <div><p>I’m making this on my own, for Windows and macOS. There is nothing to download yet. Follow the page and you’ll hear when there is.</p>
  <p class="btns"><a class="btn" href="${itch}">Follow on itch.io</a><a class="btn line" href="${yt}">YouTube</a></p></div></div>
</section>
</main>
<footer><span>Gangsters 1987, by mp3productions</span><span>All pictures are from the game in development.</span></footer>
<script type="application/json" id="wire">${JSON.stringify(telex)}</script>
<script src="site.js?6"></script>
</body>
</html>
`);

/* ---------- features.html: the guide's own page, filled with the list ---------- */
const guide=readFileSync('guide.html','utf8');
const name=a=>{const m=guide.match(new RegExp(`<article id="${a}"><h2>(.*?)</h2>`));if(!m)throw Error('no guide chapter '+a);return m[1]};
const pics={city:'w-city.jpg',crew:'hero-p.jpg',racket:'w-racket.jpg',rooms:'w-club.jpg',drugs:'w-corner.jpg',jobs:'w-truck.jpg',fights:'hero.jpg',cars:'w-cars.jpg',law:'w-law.jpg',papers:'paper.jpg',families:'w-map.jpg'};
let n=0;
const body=chapters.map(c=>`<article id="${c.id}"><img class="shot" src="img/${pics[c.id]}" loading="lazy" alt=""><h2>${c.title}</h2><p class="sum">${esc(c.line)}</p>
${c.groups.map(([a,it])=>{const s=n+1;n+=it.length;return `<section><h3><a href="guide.html#${a}">${name(a)}</a></h3><ol class="list" start="${s}">${it.map(t=>`<li${t[0]==='!'?' class="big"':''}>${bare(t)}</li>`).join('')}</ol></section>`}).join('\n')}
</article>`).join('\n')+`
<article id="orders"><h2>Orders</h2><p class="sum">The ${orders.length} buttons you will be pressing.</p><section><p class="ord">${orders.map(o=>`<span>${esc(o)}</span>`).join(' ')}</p></section></article>
<article id="prices"><h2>Prices</h2><p class="sum">Everybody has one, and so does everything else.</p><section><div class="scroll"><table><thead><tr><th>What</th><th>Price</th></tr></thead><tbody>${prices.map(([p,t])=>`<tr><td>${esc(t)}</td><td>$${p.toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table></div></section></article>`;
const nav=chapters.map(c=>`<li><a href="#${c.id}">${c.title}</a></li>`).join('\n')+'\n<li><a href="#orders">Orders</a></li>\n<li><a href="#prices">Prices</a></li>';
const swap=(s,a,b)=>{if(typeof a==='string'?!s.includes(a):!a.test(s))throw Error('template changed: '+a);return s.replace(a,()=>b)};
let f=readFileSync('guide_template.html','utf8');
f=swap(f,/<meta charset[\s\S]*?<meta name="description"[^>]*>/,head('Gangsters 1987 features',`All ${total} features in Gangsters 1987 so far, by chapter.`,`The complete feature list of Gangsters 1987: ${total} numbered features by chapter, every order button and a price table, searchable, each linked to the guide. Newsprint pages with a contents column. Also: feature index.`,'features.html'));
f=swap(f,/<h1>[\s\S]*?<\/header>/,`<h1>${total} things in the game</h1>
  <p>All of them so far, counted. The headings lead to the guide, where each one is explained.</p>
</header>`);
f=swap(f,'Search the guide','Search the list');f=swap(f,'witness, bail, lockup','horoscope, nitrous, juror');
f=swap(f,'<a href="features.html">Features</a>','<a href="guide.html">Guide</a>');
f=swap(f,'<!--NAV-->',nav);f=swap(f,'<!--BODY-->',body);
writeFileSync('features.html',f);
console.log(total,'things, ten scenes');
