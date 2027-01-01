// Writes the HTML pages, the favicon and the log frame into site/. Run: node src/build.mjs
import { existsSync, writeFileSync } from 'node:fs';
const out = new URL('../site/', import.meta.url);
const save = (name, text) => writeFileSync(new URL(name, out), text);

/* ---------- logo: the bear from the home photo, walking over still water ---------- */
const bear = 'M94.7 49.8C93.5 49.9 92.3 50.2 91.2 49.8C90.7 49.6 91.1 48.7 90.7 48.3C90.5 48.0 90.1 48.2 89.8 48.0C86.8 46.0 84.0 43.8 81.0 41.8C80.0 41.1 78.9 40.5 77.8 39.9C77.6 39.8 77.4 39.7 77.1 39.8C76.8 39.9 76.5 40.1 76.2 40.4C75.6 41.1 75.1 42.0 74.6 42.8C74.3 43.4 74.1 44.0 73.8 44.5C73.5 45.5 73.1 46.4 72.9 47.4C72.7 48.2 73.6 49.5 72.9 49.8C70.2 50.5 67.3 50.0 64.5 49.8C64.2 49.8 64.0 49.4 63.7 49.3C63.2 49.1 62.7 49.0 62.3 48.8C62.1 48.7 61.9 48.5 61.9 48.3C61.9 47.3 62.3 46.3 62.3 45.3C62.2 43.1 62.0 40.8 61.7 38.6C61.6 37.9 61.4 37.2 61.0 36.6C60.9 36.3 60.5 36.2 60.2 36.1C57.4 35.5 54.5 34.9 51.7 34.5C51.4 34.4 51.0 34.5 50.8 34.6C50.5 34.8 50.3 35.0 50.2 35.3C50.0 36.3 49.9 37.3 49.8 38.3C49.6 39.4 49.7 40.5 49.5 41.6C49.4 42.6 48.9 43.4 48.7 44.4C48.6 45.1 48.8 45.9 48.5 46.6C48.2 47.8 48.1 49.5 46.9 49.8C44.3 50.6 41.1 51.0 38.6 49.7C37.3 49.0 38.6 46.7 38.5 45.3C38.4 44.2 38.2 43.2 38.0 42.1C37.8 41.2 37.6 40.2 37.2 39.3C37.1 39.1 37.0 38.9 36.8 38.7C36.7 38.7 36.5 38.6 36.4 38.6C36.0 38.7 35.7 38.8 35.4 39.1C34.9 39.8 34.6 40.8 34.0 41.4C33.5 42.0 32.8 42.4 32.1 42.8C30.7 43.5 29.2 44.2 27.7 44.7C25.7 45.4 23.6 45.8 21.6 46.4C21.3 46.5 20.9 46.7 20.6 46.9C20.2 47.2 19.8 47.5 19.6 47.9C19.2 48.5 19.3 49.6 18.6 49.8C16.7 50.3 14.7 50.0 12.8 49.7C12.5 49.7 12.4 49.4 12.3 49.1C12.2 48.8 12.2 48.4 12.4 48.2C13.1 47.3 14.2 46.8 14.8 45.8C15.3 45.1 15.4 44.2 15.7 43.4C16.0 42.7 16.3 42.0 16.8 41.4C18.4 39.7 20.3 38.2 22.0 36.5C22.5 36.0 22.9 35.4 23.3 34.8C23.5 34.5 23.8 34.1 23.8 33.7C23.9 31.5 23.8 29.3 23.7 27.1C23.6 26.1 23.5 25.0 23.1 24.1C22.9 23.6 22.5 23.2 22.1 23.0C21.1 22.4 20.1 22.0 19.0 21.7C17.4 21.2 15.8 20.8 14.2 20.7C10.6 20.4 7.0 20.7 3.5 20.3C2.6 20.3 1.9 19.7 1.2 19.3C0.9 19.1 0.6 18.8 0.4 18.6C0.3 18.3 0.1 18.1 0.0 17.8C-0.0 17.6 -0.0 17.3 0.0 17.1C0.0 16.9 0.1 16.6 0.2 16.5C1.0 15.6 2.1 15.0 2.8 14.1C3.7 12.8 4.3 11.2 5.2 9.9C5.9 9.0 6.7 8.1 7.5 7.3C8.6 6.4 10.0 5.8 11.0 4.7C11.5 4.1 11.5 3.1 11.9 2.4C12.0 2.2 12.2 2.0 12.4 1.9C12.7 1.8 12.9 1.8 13.2 1.8C13.6 2.0 14.0 2.4 14.5 2.6C14.8 2.7 15.0 2.6 15.3 2.6C15.5 2.5 15.7 2.3 15.9 2.2C16.5 1.6 16.8 0.9 17.5 0.4C17.9 0.1 18.4 0.0 18.9 0.0C19.4 -0.0 19.8 0.1 20.2 0.4C20.8 0.9 21.2 1.7 21.9 2.2C22.3 2.4 22.8 2.5 23.3 2.6C24.3 2.6 25.4 2.3 26.4 2.3C27.5 2.2 28.6 2.6 29.8 2.4C30.8 2.3 31.6 1.7 32.6 1.5C33.6 1.3 34.6 1.3 35.6 1.3C40.7 1.7 45.8 2.3 50.9 2.7C51.6 2.8 52.3 2.8 53.0 2.7C55.2 2.4 57.3 1.9 59.4 1.8C61.2 1.6 63.0 1.7 64.8 1.7C65.8 1.8 66.7 1.9 67.7 2.1C68.5 2.3 69.4 2.5 70.2 2.8C71.8 3.4 73.5 3.9 75.1 4.8C76.9 5.8 78.5 7.0 80.1 8.3C81.5 9.4 82.9 10.6 84.2 12.0C85.8 13.8 87.4 15.7 88.7 17.8C89.4 19.1 89.8 20.5 90.3 22.0C91.2 24.9 92.0 28.0 92.7 31.0C92.9 31.9 92.9 32.8 93.1 33.7C93.2 34.4 93.4 35.0 93.7 35.7C94.4 37.6 95.2 39.5 96.1 41.4C96.4 42.0 96.7 42.5 97.2 43.1C97.7 43.7 98.5 44.2 98.9 44.9C99.4 45.6 99.8 46.4 100.0 47.3C100.1 47.6 100.1 48.0 100.0 48.4C99.8 48.6 99.6 48.9 99.3 49.0C98.8 49.3 98.3 49.4 97.7 49.5C96.7 49.6 95.7 49.8 94.7 49.8Z';
const shape = `<path fill="currentColor" transform="translate(10 2)" d="${bear}"/><path d="M2 55.5h116M22 62h70M40 68.5h34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`;
const mark = `<svg viewBox="0 0 120 71" aria-hidden="true">${shape}</svg>`;
save('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b2229"/><g color="#fff" transform="translate(5 16) scale(.45)">${shape}</g></svg>`);

/* ---------- log frame around the season board ---------- */
// Repeatable "random" so the bark looks the same on every build
let seed = 11; const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
const bark = (len, thick) => {
  let s = '';
  for (let x = 6; x < len - 50; x += rnd(13, 27)) {
    const y = rnd(3.5, thick - 3.5), w = rnd(20, 46), h = rnd(1, 2.3), dip = rnd(-1.6, 1.6);
    s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(w / 2).toFixed(1)} ${(-h + dip).toFixed(1)} ${w.toFixed(1)} ${dip.toFixed(1)}q${(-w / 2).toFixed(1)} ${(h * 1.9).toFixed(1)} ${(-w).toFixed(1)} ${(-dip).toFixed(1)}z" fill="${rnd(0, 1) > .35 ? '#a9662f' : '#7d4622'}"/>`;
  }
  return s;
};
const streaks = bark(600, 20), base = '<rect width="600" height="20" fill="#40251c"/><rect width="600" height="3" fill="#5b3424"/><rect y="17" width="600" height="3" fill="#2a1712"/>';
save('img/pole-h.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="20" viewBox="0 0 600 20">${base}${streaks}</svg>`);
save('img/pole-v.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="600" viewBox="0 0 20 600"><g transform="matrix(0 1 1 0 0 0)">${base}${streaks}</g></svg>`);
const knot = c => `<svg class="knot ${c}" viewBox="0 0 38 38" aria-hidden="true"><g fill="none" stroke-linecap="round"><path stroke="#2a1712" stroke-width="6" d="M7 7l24 24M31 7L7 31"/><path stroke="#e2d2bd" stroke-width="3.4" d="M7 7l24 24M31 7L7 31"/><path stroke="#e2d2bd" stroke-width="2.4" d="M19 19q9 1 15-3M19 19q-2 9 2 16"/></g></svg>`;
const poles = ['t', 'b', 'l', 'r'].map(p => `<i class="pole ${p}" aria-hidden="true"></i>`).join('') + ['a', 'b', 'c', 'd'].map(knot).join('');

/* ---------- guides association: shows the official logo once its file is in img/ as nsga.svg, .png, .webp or .jpg ---------- */
const nsga = ['svg', 'png', 'webp', 'jpg'].map(x => `img/nsga.${x}`).find(f => existsSync(new URL(f, out)));
const assoc = `<div class="assoc">${nsga ? `<img src="${nsga}" alt="Nova Scotia Guides Association crest" width="117" height="123">` : '<span class="todo">Official logo to add</span>'}<p>Members of the <a href="https://www.nsguides.ca/">Nova Scotia Guides Association</a></p></div>`;

/* ---------- facts used on more than one page ---------- */
const trips = [
  { id: 'bear', name: 'Black bear', where: 'Nova Scotia', season: 'Mid-September to the end of October', each: 1700, soon: false },
  { id: 'waterfowl', name: 'Waterfowl', where: 'Nova Scotia', season: 'November to mid-January', each: 1250, soon: true },
  { id: 'salmon', name: 'Atlantic salmon', where: 'New Brunswick', season: 'Mid-April to the end of August', each: 1800, soon: true },
];
// Canadian dollars, per person, for two days. The bear price shows on its own in a few places.
const money = n => '$' + n.toLocaleString('en-CA');
const [price, birdPrice, salmonPrice] = trips.map(t => money(t.each));
const email = 'hello@bearvalleyguiding.ca', mail = `<a href="mailto:${email}">${email}</a>`;
// Google Calendar booking page. `link` is the one to share; `embed` is the same page in the form Google allows inside a site.
const call = {
  link: 'https://calendar.app.google/JCKXf59ruDWtdLY8A',
  embed: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2KMie5CKn84lSJAxMLuDfL8QFrytfyB7Gs1wIV6WRVL5l1VT5ct4NL5oaXVfTtiy-29LwQKz9L?gv=true',
};

/* ---------- page shell ---------- */
const page = (file, { title, desc, search }, body) => {
  const cur = id => file === id + '.html' ? ' aria-current="page"' : '';
  const onTrip = trips.some(t => file === t.id + '.html');
  save(file, `<!DOCTYPE html>
<html lang="en-CA" data-draft>
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="claude:search" content="${search}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f2f3f6">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/InstrumentSans-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="site.css">
</head>
<body${file === 'index.html' ? ' class="clear at-hero"' : ''}>
<a class="skip" href="#main">Skip to the page</a>
<header class="head"><div class="wrap">
  <a class="brand" href="index.html">${mark}<span><b>Bear Valley</b>Guiding</span></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav" aria-label="Main">
    <div class="drop"><button type="button"${onTrip ? ' class="here"' : ''} aria-expanded="false" aria-controls="trips">Services <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      <ul id="trips">${trips.map(t => `<li><a href="${t.id}.html"${cur(t.id)}><b>${t.name}</b><small>${t.where}${t.soon ? ', coming later' : ', booking now'}</small></a></li>`).join('')}</ul></div>
    <a href="prices.html"${cur('prices')}>Prices</a>
    <a href="index.html#guides">Guides</a>
    <a class="btn small" href="contact.html"${cur('contact')}>Ask about dates</a>
  </nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="index.html">${mark}<span><b>Bear Valley</b>Guiding</span></a><p>Guided black bear hunts in Kings County, Nova Scotia.</p>${assoc}</div>
    <div><h3>Services</h3><ul>${trips.map(t => `<li><a href="${t.id}.html">${t.name}, ${t.where}</a></li>`).join('')}<li><a href="prices.html">Prices</a></li></ul></div>
    <div><h3>Contact</h3><ul><li><span class="todo">Phone to add</span></li><li style="margin-top:8px">${mail}</li></ul></div>
  </div>
  <p class="small">Website draft. The photos of Sam and Lee, the fish, the duck blind and the boat are real. The rest are generated stand-ins until the real ones come in.</p>
</div></footer>
<div class="bar-phone">${file === 'prices.html' ? '<a class="btn ghost" href="bear.html">The bear hunt</a>' : '<a class="btn ghost" href="prices.html">Prices</a>'}<a class="btn" href="${file === 'contact.html' ? '#form">Send a message' : 'contact.html">Ask about dates'}</a></div>
<script src="site.js"></script>
</body>
</html>
`);
};

const img = (name, alt, w, h, lazy = true) => `<img src="img/${name}" alt="${alt}" width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
const photo = (wide, tall, alt, w, h) => `<picture><source media="(max-width:860px)" srcset="img/${tall}"><img src="img/${wide}" alt="${alt}" width="${w}" height="${h}" fetchpriority="high"></picture>`;
const tripTop = (id, alt, name, where, lead, button, pic = id) => `<section class="trip-top"><div class="wrap">
  <h1>${name} <span>${where}</span></h1><div>${lead}<a class="btn" href="contact.html#${id}">${button}</a></div></div>
  ${photo(`${pic}-wide.webp`, `${pic}-tall.webp`, alt, 2100, 900)}
</section>`;

/* ---------- home ---------- */
const at = (m, d) => ((m - 1 + (d - 1) / 30.5) / 12 * 100).toFixed(1) + '%';
const lane = (t, c, ...open) => `<div class="lane"><b>${t.name.replace('Atlantic salmon', 'Salmon')}<small>${t.where}${t.soon ? ', planned' : ''}</small></b><div class="track">${open.map(([label, from, to, a, b]) => `<span class="bar${label ? '' : ' short'}" data-trip="${t.id}" data-a="${a}" data-b="${b}" style="--c:${c};--from:${from};--to:${to}">${label}</span>`).join('')}</div></div>`;
page('index.html', {
  title: 'Bear Valley Guiding',
  desc: 'Guided black bear hunts in Kings County, Nova Scotia with Sam Bishop and Lee Veinotte. Two days, small groups, cabin lodging and camp-cooked meals.',
  search: 'Website draft for a hunting guide service: two-day black bear hunts in Nova Scotia, with waterfowl and salmon trips planned. Shows what is included, a month by month season board, the two guides and prices. Clean, light look led by a photo of a bear in misty water.',
}, `<section class="hero">
  ${photo('hero-wide.webp', 'hero-tall.webp', 'A black bear wading through still, misty water at sunrise, with spruce and red maples on the shore behind it', 2400, 1350)}
  <div class="wrap"><h1>Black bear hunts in Nova&nbsp;Scotia</h1>
    <p class="lead">Two-day guided hunts in the Kings County area with Sam Bishop and Lee Veinotte. You hunt in a small group, sleep in the cabin and eat at camp.</p>
    <div class="row"><a class="btn" href="contact.html">Ask about dates</a><a class="btn glass" href="bear.html">See the hunt</a></div></div>
</section>
<div class="strip"><div class="wrap">${assoc}</div></div>

<section><div class="wrap">
  <div class="opener"><h2>What you get for the two days</h2><p>Sam and Lee look after the bait, the beds and the cooking. You look after your licence and your gear.</p></div>
  <div class="three">
    <figure data-reveal>${img('blind.webp', 'A camouflage ground blind tucked into spruce boughs, facing a steel barrel in a small clearing', 1000, 1250)}<h3>A blind over bait</h3><p>You hunt from a ground blind set up on a baited barrel site.</p></figure>
    <figure data-reveal>${img('cabin.webp', 'A weathered board cabin in the woods at dusk with lit windows and stacked firewood', 1000, 1250)}<h3>A bunk in the cabin</h3><p>Lodging is at camp with the rest of your group.</p></figure>
    <figure data-reveal>${img('supper.webp', 'Fried potatoes, stew and brown bread on a plank table by lamplight', 1000, 1250)}<h3>Supper on the table</h3><p>Meals are cooked at camp, so you come in from the blind and eat.</p></figure>
  </div>
</div></section>

<section class="ground" id="seasons"><div class="wrap">
  <div class="opener"><h2>What’s in season, month by month</h2><p>Pick a month. Each trip gets its own part of the year, so we only run one at a time. Bear is the one we book now.</p></div>
  <div class="board" data-reveal>${poles}
    <div class="cal">
      <div class="months" role="group" aria-label="Pick a month">${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => `<button type="button" aria-pressed="${i === 8}" aria-label="${m}"><span class="l">${m}</span></button>`).join('')}</div>
      <div class="scale" aria-hidden="true">${[...'JFMAMJJASOND'].map(l => `<span>${l}</span>`).join('')}</div>
      ${lane(trips[0], 'var(--bark)', ['Fall', at(9, 14), at(11, 1), 9, 10])}
      ${lane(trips[1], 'var(--moss)', ['Late fall', at(11, 1), '100%', 11, 12], ['', '0%', at(1, 16), 1, 1])}
      ${lane(trips[2], 'var(--rust)', ['Spring and summer', at(4, 15), at(9, 1), 4, 8])}
    </div>
    <div class="answer" aria-live="polite"><div><h3 id="m-title">September: bear opens mid-month</h3><p id="m-text">This is the trip we book now.</p></div><a class="btn" id="m-link" href="bear.html">See the bear hunt</a></div>
  </div>
  <p class="note">These are our trip dates, set inside the legal seasons for 2026. Governments set new dates every year, and we confirm them before you book.</p>
</div></section>

<section id="guides"><div class="wrap">
  <div class="opener"><h2>Over 20 years of combined experience</h2><p>Sam and Lee take out four people at most, so there’s a guide for every two of you.</p></div>
  <div class="guides">
    <article class="guide" data-reveal>${img('sam.webp', 'Sam Bishop in a camo cap and an orange hunting vest, with spruce trees behind', 900, 1125)}<div><h3>Sam Bishop</h3><p class="role">Guide, hunter and fly fisher</p><p>Born and raised in Nova Scotia, Sam has been going on fishing trips since he was five. He learned the woods and rivers here by growing up in them. He’s an avid hunter, and he fly fishes with flies he ties himself.</p><p>He’s trained in wilderness first aid and rescue, and he has eight years with Parks Canada.</p></div></article>
    <article class="guide" data-reveal>${img('lee.webp', 'Lee Veinotte in glasses, an orange cap and an orange and brown hunting vest, in front of leafy trees', 825, 1031)}<div><h3>Lee Veinotte</h3><p class="role">Guide, hunter and trapper</p><p>Lee hunts for his own food all year, moving from one open season to the next. He’s an experienced trapper who tans his own hides and does his own taxidermy. If you want to know how to look after a hide, ask Lee.</p></div></article>
  </div>
</div></section>

<section class="band lake"><div class="wrap"><h2>${price}</h2><p><b>Per person, for a two-day bear hunt</b>Guiding, the cabin and your meals are in the price. Prices are in Canadian dollars, and tax is on top.</p><a class="btn" href="prices.html">See prices</a></div></section>`);

/* ---------- trips ---------- */
const whole = t => t.replace(/mid-\w+/i, w => `<span class="nb">${w}</span>`); // keeps "mid-September" on one line
const facts = rows => `<dl class="facts"><div class="wrap">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</div></dl>`;
const rules = rows => `<ul class="rules">${rows.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`;

page('bear.html', {
  title: 'Black bear hunt, Nova Scotia',
  desc: 'A two-day guided black bear hunt in Nova Scotia. Ground blinds over baited barrel sites, cabin lodging and meals included.',
  search: 'Trip page in a hunting guide website draft: the two-day Nova Scotia black bear hunt, how it works, and the season and licence rules to know.',
}, `${tripTop('bear', 'A ground blind covered in spruce boughs, looking across a mossy clearing toward a steel barrel', 'Black bear', 'Nova Scotia',
  '<p class="lead">You sit in a ground blind over a baited barrel site, with a guide who set it up.</p>', 'Ask about dates')}
${facts([['Length', 'Two days'], ['Group', 'Up to four people'], ['Season', whole(trips[0].season)], ['Price', price + ' per person, plus tax']])}
<section><div class="wrap split">
  <div><h2>How the hunt works</h2><div class="steps">
    <div><h3>Before you come</h3><p>Sam and Lee place the barrels and keep them baited ahead of your hunt.</p></div>
    <div><h3>In the blind</h3><p>You hunt from a ground blind within sight of the barrel. Plan on long, quiet sits. Dress for cold and damp, because you won’t be moving much.</p></div>
    <div><h3>Back at camp</h3><p>Supper is cooked for you, and you sleep in the cabin with your group. Then you go out again.</p></div>
  </div></div>
  <div class="stack" data-reveal>${img('cabin-land.webp', 'The cabin at dusk with lit windows, seen from a wet gravel yard', 1200, 960)}</div>
</div></section>
<section class="ground"><div class="wrap">
  <div class="opener"><h2>Rules to know before you book</h2><p>These come from the province. Check the <a href="https://novascotia.ca/natr/hunt/pdf/hunting-and-furharvesting-summary-of-regulations.pdf">Nova Scotia hunting summary</a> for the current year.</p></div>
  ${rules([
    ['When it’s open', 'In 2026 the province’s season ran from September 14 to December 5. We run our hunts in the first part of it, up to the end of October. We’ll confirm the 2027 dates with you.'],
    ['One bear each', 'The limit is one bear per hunter for the season. A female with cubs can’t be hunted.'],
    ['Coming from outside Nova Scotia', 'You need a non-resident bear licence and proof of hunter training. In 2026 the licence was $124.52 plus HST.'],
    ['Hunting with a guide', 'Visiting hunters must be supervised by a registered guide, or by a resident with a special permit to guide.'],
  ])}
</div></section>
<section class="band lake"><div class="wrap"><h2>${price}</h2><p><b>Per person for two days, plus tax</b>Tell us when you’d like to come and how many are in your group.</p><a class="btn" href="contact.html#bear">Ask about dates</a></div></section>`);

page('waterfowl.html', {
  title: 'Waterfowl hunt, Nova Scotia',
  desc: 'A guided duck and goose hunt in Nova Scotia, planned by Bear Valley Guiding. Leave your name to hear when it opens.',
  search: 'Trip page in a hunting guide website draft: a planned two-day Nova Scotia duck and goose hunt that is not booking yet, with season, limit and licence rules.',
}, `${tripTop('waterfowl', 'A hunter in camouflage sitting in the bow of a small boat with a shotgun held upright, with red and orange maples along the far shore', 'Waterfowl', 'Nova Scotia',
  '<span class="soon">Not booking yet</span><p class="lead">A small-group hunt for ducks and geese. We’re planning it now.</p>', 'Tell me when it opens', 'boat')}
${facts([['Length', 'Two days'], ['Group', 'Up to four people'], ['Season', whole(trips[1].season)], ['Planned price', birdPrice + ' per person, plus tax']])}
<section><div class="wrap">
  <div class="opener"><h2>What we know so far</h2><p>The plan is the same as our bear camp: a small group, a guide with you and two days out. Check the <a href="https://www.canada.ca/en/environment-climate-change/services/migratory-game-bird-hunting/regulations-provincial-territorial-summaries/nova-scotia.html">federal bird hunting summary</a> and the <a href="https://novascotia.ca/natr/hunt/pdf/hunting-and-furharvesting-summary-of-regulations.pdf">Nova Scotia hunting summary</a> for current rules.</p></div>
  ${rules([
    ['When it’s open', 'In Kings County, the 2026 duck season runs from October 1 to January 15. The main goose season closes on December 31. We plan to hunt from November on, once bear season at camp is done.'],
    ['Daily limits', 'Up to six ducks and five geese a day in the main season. Some kinds of duck have their own lower limits.'],
    ['Licences', 'You need a Nova Scotia small game licence and a federal migratory bird permit, each with its habitat stamp.'],
    ['Hunting with a guide', 'Visiting hunters must be supervised by a registered guide, or by a resident with a special permit to guide.'],
    ['Leave the lead at home', 'Lead shot isn’t allowed for ducks and geese. Bring steel or another <span style="white-space:nowrap">non-toxic</span> shot.'],
    ['Want in?', 'Leave your name. You’ll hear from us before we open the first dates.'],
  ])}
</div></section>
<section class="ground"><div class="wrap split blind">
  <div><h2>Inside the blind</h2><p class="lead">This one is from a past hunt. You sit low behind boards and brush, stay still and watch the sky.</p></div>
  <div data-reveal>${img('duck-blind.webp', 'Hunters in camouflage sitting in a wooden blind covered with brush, looking up and out over the rail with shotguns in hand', 1100, 1375)}</div>
</div></section>`);

page('salmon.html', {
  title: 'Salmon fishing, New Brunswick',
  desc: 'A guided Atlantic salmon fly fishing trip in New Brunswick, planned by Bear Valley Guiding. Leave your name to hear when it opens.',
  search: 'Trip page in a hunting guide website draft: a planned two-day New Brunswick salmon fishing trip that is not booking yet, with season and release rules.',
}, `${tripTop('salmon', 'A fly fisher casting in a wide, misty river at sunrise, with a green canoe pulled up on the gravel', 'Salmon', 'New Brunswick',
  '<span class="soon">Not booking yet</span><p class="lead">A small-group fly fishing trip for Atlantic salmon. We’re planning it now.</p>', 'Tell me when it opens')}
${facts([['Length', 'Two days'], ['Group', 'Up to four people'], ['Season', whole(trips[2].season)], ['Planned price', salmonPrice + ' per person, plus tax']])}
<section><div class="wrap">
  <div class="opener"><h2>What we know so far</h2><p>Dates and rules change by river. The <a href="https://www.glf.dfo-mpo.gc.ca/en/atlantic-salmon-recreational-fishing-gulf-region-2026">federal fisheries notice</a> has the current ones.</p></div>
  ${rules([
    ['When it’s open', 'In 2026 the spring fishery ran from April 15 to May 15, followed by the summer and fall season. We plan to fish until the end of August, then get ready for bear.'],
    ['Every salmon goes back', 'All Atlantic salmon must be released. You fish with a barbless artificial fly.'],
    ['Fishing with a guide', 'Visitors to New Brunswick need a licensed guide or a qualified resident with them to fish for salmon.'],
    ['Warm water', 'Some rivers close for part of the summer when the water gets too warm for the fish. We’ll plan dates around that.'],
  ])}
</div></section>
<section class="ground"><div class="wrap">
  <div class="opener"><h2>Past days on the water</h2><p>Two catches from other fishing trips.</p></div>
  <div class="catches">
    <figure data-reveal>${img('trout.webp', 'A smiling angler in a pink cap and camo waders, kneeling in a clear river and holding a brook trout with an orange belly over a net', 1200, 1200)}<figcaption>Brook trout</figcaption></figure>
    <figure data-reveal>${img('bass.webp', 'A smiling angler in grey waders, kneeling at the edge of a wide river with a fly rod over one shoulder and a large striped bass in both hands', 1200, 1200)}<figcaption>Striped bass</figcaption></figure>
  </div>
</div></section>`);

/* ---------- prices ---------- */
const thumb = { bear: ['hero-thumb.webp', 'A black bear in misty water'], waterfowl: ['waterfowl-thumb.webp', 'Ducks coming in over misty water'], salmon: ['salmon-thumb.webp', 'A fly fisher in a wide river'] };
page('prices.html', {
  title: 'Prices',
  desc: `The two-day black bear hunt is ${price} per person in Canadian dollars, with guiding, cabin lodging and meals included.`,
  search: `Prices page in a hunting guide website draft: ${price} per person for the two-day bear hunt, planned prices for waterfowl and salmon, a group total counter, and what the price covers.`,
}, `<section class="plain"><div class="wrap opener"><h1>Prices</h1><p>Every price is per person, in Canadian dollars, for two days. Tax is added on top.</p></div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="figure"><div class="lake"><strong>${price}</strong><p>Two-day black bear hunt, per person, plus tax</p></div>
    <div class="calc"><h2>How many in your group?</h2><div class="step" data-each="${trips[0].each}"><button type="button" aria-label="One fewer person">−</button><output aria-live="polite">2 people</output><button type="button" aria-label="One more person">+</button></div><p class="sum"><b id="total">${money(trips[0].each * 2)}</b> for the group, plus tax</p></div></div>
</div></section>
<section style="padding-top:0"><div class="wrap"><ul class="trips">${trips.map(t => `<li>${img(thumb[t.id][0], thumb[t.id][1], 380, 253)}<div><h3><a href="${t.id}.html">${t.name}, ${t.where}</a></h3><p>${t.season}</p></div><p class="money">${money(t.each)}<small>${t.soon ? 'planned, per person plus tax' : 'per person plus tax'}</small></p>${t.soon ? `<a class="btn small ghost" href="contact.html#${t.id}">Tell me when it opens</a>` : `<a class="btn small" href="contact.html#${t.id}">Ask about dates</a>`}</li>`).join('')}</ul></div></section>
<section class="ground"><div class="wrap lists">
  <div><h2>In the bear hunt price</h2><ul><li>Two days of guided hunting</li><li>A ground blind on a baited barrel site</li><li>Your bunk in the cabin</li><li>Meals cooked at camp</li></ul></div>
  <div><h2>We’ll settle with you first</h2><ul><li>Dates and group size<small>Four people is the most we take at once.</small></li><li>Deposit</li><li>Your hunting licence<small>The province sells this to you. It isn’t ours to include.</small></li><li>Getting your meat and hide looked after</li></ul></div>
</div></section>`);

/* ---------- contact ---------- */
const keep = String.raw`<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>`;
page('contact.html', {
  title: 'Ask about dates',
  desc: 'Book a 30 minute call with Sam or Lee about a guided black bear hunt in Nova Scotia, or send a message about the waterfowl and salmon trips.',
  search: 'Contact page in a hunting guide website draft: a calendar for booking a 30 minute call, then an inquiry form for trip, month and group size. The draft form sends nothing.',
}, `<section class="plain"><div class="wrap opener"><h1>Ask about dates</h1><p>Book a 30 minute call with Sam or Lee, or send a message and one of them will get back to you.</p></div></section>
<section style="padding-top:0" id="call"><div class="wrap"><h2>Book a call</h2><p class="under">A call doesn’t hold your dates. We hold them once your waivers are signed and your deposit is in.</p>
  <div class="booking" data-src="${call.embed}"><p>Pick a time on our booking page.</p><a class="btn" href="${call.link}">See open times</a></div>
  <p class="alt">Calendar not loading? <a href="${call.link}">Open the booking page</a></p></div></section>
<section style="padding-top:0" id="form"><div class="wrap"><h2>Send a message</h2><p class="under">Tell us which trip, roughly when, and how many of you there are.</p></div><div class="wrap split">
  <form name="inquiry" method="POST" action="thanks.html" data-netlify="true" netlify-honeypot="company">
    <input type="hidden" name="form-name" value="inquiry">
    <p class="hp" aria-hidden="true"><label>Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label></p>
    <div><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div>
    <div><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
    <div><label for="phone">Phone <small>(optional)</small></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
    <div><label for="trip">Trip</label><select id="trip" name="trip"><option value="bear">Black bear, Nova Scotia</option><option value="waterfowl">Waterfowl, Nova Scotia (planned)</option><option value="salmon">Salmon, New Brunswick (planned)</option></select></div>
    <div><label for="month">When <small>(roughly)</small></label><input id="month" name="month" placeholder="Late September"></div>
    <div><label for="people">How many people <small>(up to four)</small></label><input id="people" name="people" type="number" inputmode="numeric" min="1" max="4" value="2"></div>
    <div class="full"><label for="note">Anything we should know <small>(optional)</small></label><textarea id="note" name="note" placeholder="Hunted bear before? Coming from out of province?"></textarea></div>
    <p class="sent full" tabindex="-1" role="status" hidden>This is a draft, so nothing was sent. On the live site this goes to Sam and Lee.</p>
    <div class="full"><button class="btn" type="submit">Send to Sam and Lee</button></div>
  </form>
  <div class="side">${img('cabin-land.webp', 'The cabin at dusk with lit windows', 1200, 800)}
    <dl><dt>Phone</dt><dd><span class="todo">Number to add</span></dd><dt>Email</dt><dd>${mail}</dd><dt>Where</dt><dd>Kings County, Nova Scotia</dd></dl></div>
</div></section>${keep}`);

page('thanks.html', {
  title: 'Thanks', desc: 'Your message is on its way to Sam and Lee.',
  search: 'Thank-you page in a hunting guide website draft, shown after the inquiry form is sent.',
}, `<section class="plain"><div class="wrap"><h1>Thanks</h1><p style="margin:24px 0 28px;font-size:21px">Your message is with Sam and Lee. They’ll get back to you about dates.</p><a class="btn" href="index.html">Back to the home page</a></div></section>`);
console.log('built');
