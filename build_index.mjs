// node build_index.mjs : data.mjs -> index.html
import {writeFileSync} from 'fs';
import {chapters,orders,prices,telex} from './data.mjs';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/'/g,'’');
let n=0;
const media=(m,alt)=>m.endsWith('.mp4')?`<video class="pic" muted loop playsinline preload="none" poster="img/${m.replace('.mp4','-p.jpg')}" src="img/${m}" aria-label="${alt}"></video>`:`<img class="pic" src="img/${m}" loading="lazy" alt="${alt}">`;
const alts={city:'The Boss and two men walk past a shop.',crew:'Close-ups of different faces for the Boss.',racket:'Dregg’s, a brick corner bar with a neon open sign.',rooms:'A lit dance floor full of people, seen from above.',drugs:'A street corner at night under one lamp.',jobs:'A delivery lorry crossing a junction.',fights:'A night shootout in front of a row of shops.',cars:'A red sports car passing a white sedan.',law:'A police car with its lights on.',papers:'The Evening Trumpet, open on the desk.',families:'The city map on a desk beside a burning candle.'};
// full-width pictures between two groups: group slug -> [file, alt]
const cuts={'work-and-hard-times':['w-donut.jpg','Dot’s Donuts, with a giant pink donut on the roof.'],'city-services-and-getting-around':['w-fire.jpg','A fire engine and a police car outside a burning shop.'],'starting-a-new-game':['map.jpg','The turf map, close over Downtown and the port.'],'your-name-nicknames-and-blood':['w-dome.jpg','A stone church and its graveyard.'],'protection-money':['street.mp4','A car pulls up outside a bar.'],'gunfights':['corner.jpg','Men firing across a corner at night.'],'weapons-and-gear':['guns.jpg','The gun shop screen.',1],'the-mechanic':['garage.jpg','The mechanic’s work order for a Monarch Brougham.',1],'witnesses-and-evidence':['w-night.jpg','A sedan stopped by the kerb at night with a man at the wheel.'],'phone-calls-and-sit-downs':['w-city.jpg','The city from high above.']};
const cut=a=>cuts[a]?`<div class="cut${cuts[a][2]?' ui':''}">${media(cuts[a][0],cuts[a][1])}</div>`:'';
const total=chapters.reduce((a,c)=>a+c.groups.reduce((b,g)=>b+g[1].length,0),0);
const chapter=c=>{const k=c.groups.reduce((b,g)=>b+g[1].length,0);
return `<section class="ch" id="${c.id}" style="--bg:${c.bg};--fg:${c.fg}" aria-labelledby="h-${c.id}">
<div class="shot">${media(c.media,alts[c.id])}<div class="cap"><h2 id="h-${c.id}">${c.title}</h2><p>${esc(c.line)}</p></div></div>
<div class="wall">${('<p class="run">'+c.groups.map(([a,it])=>it.map(t=>{const big=t[0]==='!';return `<a tabindex="-1"${big?' class="big"':''} href="guide.html#${a}">${esc(big?t.slice(1):t)}<sup>${++n}</sup></a>`}).join(' ')+(cuts[a]?`</p>${cut(a)}<p class="run">`:'')).join(' ')+'</p>').replace(/<p class="run"><\/p>/g,'')}
<a class="more" href="guide.html#${c.groups[0][0]}">Read how it works in the guide</a></div>
</section>`};
const rows=8,per=Math.ceil(orders.length/rows);
const wallOrders=`<section class="orders" id="orders" aria-labelledby="h-orders"><div class="pin"><h2 id="h-orders">${orders.length} buttons, and each one does what it says</h2>
${Array.from({length:rows},(_,r)=>{const l=orders.slice(r*per,(r+1)*per);return `<div class="row"><span>${l.map(esc).join('</span><span>')}</span></div>`}).join('\n')}</div></section>`;
const lo=Math.log(12),hi=Math.log(300000);
const ladder=`<section class="prices" id="prices" aria-labelledby="h-prices"><h2 id="h-prices">Everybody has a price</h2><ul>
${prices.map(([p,t])=>{const last=p===300000;return `<li style="--k:${((Math.log(p)-lo)/(hi-lo)).toFixed(3)}"${last?' class="top"':''}><span>${esc(t)}</span><b>$${p.toLocaleString('en-US')}</b></li>`}).join('\n')}</ul></section>`;
const body=chapters.map(c=>chapter(c)+(c.id==='racket'?wallOrders:c.id==='jobs'?ladder:'')).join('\n');
writeFileSync('index.html',`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gangsters 1987</title>
<meta name="claude:search" content="Website of Gangsters 1987, a single-player crime family simulation set in a border city, with some RTS and RPG. One long page that counts everything in the game, ${total} things in huge type between full-screen scenes, with a wall of orders, a list of prices and a search box. Links to the full guide. Also: game landing page, mafia strategy game.">
<meta name="description" content="A single-player simulation of a crime family and the border city that has to put up with it. ${total} things in the game so far, all of them listed.">
<link rel="canonical" href="https://gangsters1987.com/">
<meta property="og:url" content="https://gangsters1987.com/">
<meta property="og:title" content="Gangsters 1987">
<meta property="og:description" content="A single-player simulation of a crime family and the border city that has to put up with it.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://gangsters1987.com/img/social.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#100d0c">
<link rel="icon" href="img/icon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;600&family=Oswald:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="site.css?4">
</head>
<body>
<header class="hud">
  <a class="count" href="#top" aria-label="Back to the top"><b id="now">0</b><span>of ${total}</span></a>
  <p class="telex" aria-hidden="true"><b>Telex</b> <span id="telex">${telex[0]}</span></p>
  <nav aria-label="Main"><a href="guide.html">Guide</a><a class="cta" href="https://mp3productions.itch.io/gangsters-1987">Follow</a></nav>
  <i id="bar"></i>
</header>
<main>
<section class="hero" id="top">
  <video class="pic" muted loop playsinline autoplay poster="img/hero-p.jpg" src="img/hero.mp4" aria-label="The Boss stands in front of a black sedan with two men. His clothes keep changing."></video>
  <div class="cap">
    <h1><img src="img/logo.png" width="1100" height="261" alt="Gangsters 1987"></h1>
    <div><p>A single-player simulation of a crime family and the border city that has to put up with it.</p>
    <p class="btns"><a class="btn" href="https://mp3productions.itch.io/gangsters-1987">Follow on itch.io</a><a class="btn line" href="guide.html">Read the guide</a></p></div>
  </div>
</section>
<section class="intro" aria-labelledby="h-intro">
  <p class="giant" id="giant" aria-hidden="true">${total}</p>
  <h2 id="h-intro">I counted ${total} things in this game so far. They are all on this page.</h2>
  <nav aria-label="Chapters">${chapters.map(c=>`<a href="#${c.id}">${c.title}</a>`).join('')}</nav>
</section>
${body}
<section class="find" aria-labelledby="h-find">
  <h2 id="h-find">Look for something it doesn’t have</h2>
  <label for="q">Search all ${total} things</label>
  <input id="q" type="search" autocomplete="off" placeholder="horoscope" enterkeyhint="search">
  <p id="found" role="status"></p><ul id="hits"></ul>
</section>
<section class="end" aria-labelledby="h-end">
  <video class="pic" muted loop playsinline preload="none" poster="img/sink-p.jpg" src="img/sink.mp4" aria-label="A man with his feet in concrete sinks through green water."></video>
  <div class="cap"><h2 id="h-end">In development. So is he.</h2>
  <div><p>I’m making this on my own, for Windows and macOS. There is nothing to download yet. Follow the page and you’ll hear when there is.</p>
  <p class="btns"><a class="btn" href="https://mp3productions.itch.io/gangsters-1987">Follow on itch.io</a><a class="btn line" href="https://www.youtube.com/@gangsters1987game">YouTube</a><a class="btn line" href="guide.html">Guide</a></p></div></div>
</section>
</main>
<footer><span>Gangsters 1987, by mp3productions</span><span>All pictures are from the game in development.</span></footer>
<script type="application/json" id="wire">${JSON.stringify(telex)}</script>
<script src="site.js?4"></script>
</body>
</html>
`);
console.log(total,'things');
