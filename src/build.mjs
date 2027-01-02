// Writes the HTML pages, the favicon and the log frame into site/. Run: node src/build.mjs
import { existsSync, writeFileSync } from 'node:fs';
const out = new URL('../site/', import.meta.url);
const save = (name, text) => writeFileSync(new URL(name, out), text);

/* ---------- logo: the bear from the home photo, walking over still water ---------- */
const bear = 'M94.7 49.8C93.5 49.9 92.3 50.2 91.2 49.8C90.7 49.6 91.1 48.7 90.7 48.3C90.5 48.0 90.1 48.2 89.8 48.0C86.8 46.0 84.0 43.8 81.0 41.8C80.0 41.1 78.9 40.5 77.8 39.9C77.6 39.8 77.4 39.7 77.1 39.8C76.8 39.9 76.5 40.1 76.2 40.4C75.6 41.1 75.1 42.0 74.6 42.8C74.3 43.4 74.1 44.0 73.8 44.5C73.5 45.5 73.1 46.4 72.9 47.4C72.7 48.2 73.6 49.5 72.9 49.8C70.2 50.5 67.3 50.0 64.5 49.8C64.2 49.8 64.0 49.4 63.7 49.3C63.2 49.1 62.7 49.0 62.3 48.8C62.1 48.7 61.9 48.5 61.9 48.3C61.9 47.3 62.3 46.3 62.3 45.3C62.2 43.1 62.0 40.8 61.7 38.6C61.6 37.9 61.4 37.2 61.0 36.6C60.9 36.3 60.5 36.2 60.2 36.1C57.4 35.5 54.5 34.9 51.7 34.5C51.4 34.4 51.0 34.5 50.8 34.6C50.5 34.8 50.3 35.0 50.2 35.3C50.0 36.3 49.9 37.3 49.8 38.3C49.6 39.4 49.7 40.5 49.5 41.6C49.4 42.6 48.9 43.4 48.7 44.4C48.6 45.1 48.8 45.9 48.5 46.6C48.2 47.8 48.1 49.5 46.9 49.8C44.3 50.6 41.1 51.0 38.6 49.7C37.3 49.0 38.6 46.7 38.5 45.3C38.4 44.2 38.2 43.2 38.0 42.1C37.8 41.2 37.6 40.2 37.2 39.3C37.1 39.1 37.0 38.9 36.8 38.7C36.7 38.7 36.5 38.6 36.4 38.6C36.0 38.7 35.7 38.8 35.4 39.1C34.9 39.8 34.6 40.8 34.0 41.4C33.5 42.0 32.8 42.4 32.1 42.8C30.7 43.5 29.2 44.2 27.7 44.7C25.7 45.4 23.6 45.8 21.6 46.4C21.3 46.5 20.9 46.7 20.6 46.9C20.2 47.2 19.8 47.5 19.6 47.9C19.2 48.5 19.3 49.6 18.6 49.8C16.7 50.3 14.7 50.0 12.8 49.7C12.5 49.7 12.4 49.4 12.3 49.1C12.2 48.8 12.2 48.4 12.4 48.2C13.1 47.3 14.2 46.8 14.8 45.8C15.3 45.1 15.4 44.2 15.7 43.4C16.0 42.7 16.3 42.0 16.8 41.4C18.4 39.7 20.3 38.2 22.0 36.5C22.5 36.0 22.9 35.4 23.3 34.8C23.5 34.5 23.8 34.1 23.8 33.7C23.9 31.5 23.8 29.3 23.7 27.1C23.6 26.1 23.5 25.0 23.1 24.1C22.9 23.6 22.5 23.2 22.1 23.0C21.1 22.4 20.1 22.0 19.0 21.7C17.4 21.2 15.8 20.8 14.2 20.7C10.6 20.4 7.0 20.7 3.5 20.3C2.6 20.3 1.9 19.7 1.2 19.3C0.9 19.1 0.6 18.8 0.4 18.6C0.3 18.3 0.1 18.1 0.0 17.8C-0.0 17.6 -0.0 17.3 0.0 17.1C0.0 16.9 0.1 16.6 0.2 16.5C1.0 15.6 2.1 15.0 2.8 14.1C3.7 12.8 4.3 11.2 5.2 9.9C5.9 9.0 6.7 8.1 7.5 7.3C8.6 6.4 10.0 5.8 11.0 4.7C11.5 4.1 11.5 3.1 11.9 2.4C12.0 2.2 12.2 2.0 12.4 1.9C12.7 1.8 12.9 1.8 13.2 1.8C13.6 2.0 14.0 2.4 14.5 2.6C14.8 2.7 15.0 2.6 15.3 2.6C15.5 2.5 15.7 2.3 15.9 2.2C16.5 1.6 16.8 0.9 17.5 0.4C17.9 0.1 18.4 0.0 18.9 0.0C19.4 -0.0 19.8 0.1 20.2 0.4C20.8 0.9 21.2 1.7 21.9 2.2C22.3 2.4 22.8 2.5 23.3 2.6C24.3 2.6 25.4 2.3 26.4 2.3C27.5 2.2 28.6 2.6 29.8 2.4C30.8 2.3 31.6 1.7 32.6 1.5C33.6 1.3 34.6 1.3 35.6 1.3C40.7 1.7 45.8 2.3 50.9 2.7C51.6 2.8 52.3 2.8 53.0 2.7C55.2 2.4 57.3 1.9 59.4 1.8C61.2 1.6 63.0 1.7 64.8 1.7C65.8 1.8 66.7 1.9 67.7 2.1C68.5 2.3 69.4 2.5 70.2 2.8C71.8 3.4 73.5 3.9 75.1 4.8C76.9 5.8 78.5 7.0 80.1 8.3C81.5 9.4 82.9 10.6 84.2 12.0C85.8 13.8 87.4 15.7 88.7 17.8C89.4 19.1 89.8 20.5 90.3 22.0C91.2 24.9 92.0 28.0 92.7 31.0C92.9 31.9 92.9 32.8 93.1 33.7C93.2 34.4 93.4 35.0 93.7 35.7C94.4 37.6 95.2 39.5 96.1 41.4C96.4 42.0 96.7 42.5 97.2 43.1C97.7 43.7 98.5 44.2 98.9 44.9C99.4 45.6 99.8 46.4 100.0 47.3C100.1 47.6 100.1 48.0 100.0 48.4C99.8 48.6 99.6 48.9 99.3 49.0C98.8 49.3 98.3 49.4 97.7 49.5C96.7 49.6 95.7 49.8 94.7 49.8Z';
const shape = `<path fill="currentColor" transform="translate(10 2)" d="${bear}"/><path d="M2 55.5h116M22 62h70M40 68.5h34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`;
const mark = `<svg viewBox="0 0 120 71" aria-hidden="true">${shape}</svg>`;
save('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b2229"/><g color="#fff" transform="translate(5 16) scale(.45)">${shape}</g></svg>`);

/* ---------- log frame around the trip board ---------- */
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
const grain = (x, w) => Array.from({ length: 9 }, () => { const a = x + rnd(8, w - 8), y = rnd(-60, 560), h = rnd(90, 320), k = rnd(-5, 5); return `<path d="M${a.toFixed(1)} ${y.toFixed(1)}q${k.toFixed(1)} ${(h / 2).toFixed(1)} 0 ${h.toFixed(1)}"/>`; }).join('');
const widths = [0, 138, 296, 430, 600];
save('img/planks.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700">${widths.slice(0, 4).map((x, i) => `<rect x="${x}" width="${widths[i + 1] - x}" height="700" fill="${['#f5e8ce', '#f3e4c8', '#f6ead2', '#f4e6cb'][i]}"/><g fill="none" stroke="#d9bd8e" stroke-opacity=".3" stroke-width="1.3" stroke-linecap="round">${grain(x, widths[i + 1] - x)}</g><path d="M${x + .8} 0v700" stroke="#c9a873" stroke-opacity=".5" stroke-width="1.4"/>`).join('')}</svg>`);
const rough = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter></svg>';
const knot = c => `<svg class="knot ${c}" viewBox="0 0 38 38" aria-hidden="true"><g fill="none" stroke-linecap="round"><path stroke="#2a1712" stroke-width="6" d="M7 7l24 24M31 7L7 31"/><path stroke="#e2d2bd" stroke-width="3.4" d="M7 7l24 24M31 7L7 31"/><path stroke="#e2d2bd" stroke-width="2.4" d="M19 19q9 1 15-3M19 19q-2 9 2 16"/></g></svg>`;
const poles = ['t', 'b', 'l', 'r'].map(p => `<i class="pole ${p}" aria-hidden="true"></i>`).join('') + ['a', 'b', 'c', 'd'].map(knot).join('');

// A slice of log with the price on it, hung from the frame by a rope
const wobble = (r, n, amt) => {
  const a = Array.from({ length: n }, (_, i) => [i / n * Math.PI * 2, r + rnd(-amt, amt)]).map(([k, q]) => [120 + Math.cos(k) * q, 120 + Math.sin(k) * q]);
  const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2].map(x => x.toFixed(1)).join(' ');
  return `M${mid(a[n - 1], a[0])}` + a.map((pt, i) => `Q${pt.map(x => x.toFixed(1)).join(' ')} ${mid(pt, a[(i + 1) % n])}`).join('') + 'z';
};
const rings = [88, 78, 69, 59, 48, 36, 23, 10].map((r, i) => `<path d="${wobble(r, 14, r * .022)}" stroke-width="${i % 3 ? 1.3 : 2.2}"/>`).join('');
const slice = `<svg class="cut" viewBox="0 0 240 240" aria-hidden="true"><path d="${wobble(114, 22, 3.4)}" fill="#40251c"/><path d="${wobble(108, 20, 2.4)}" fill="#7d4622"/><path d="${wobble(102, 18, 1.8)}" fill="#f0d5a4"/><path d="${wobble(94, 18, 1.8)}" fill="#f7e3bd"/><g fill="none" stroke="#dcb77c">${rings}</g><path d="M44 196l17-20-13 23z" fill="#7d4622"/></svg>`;
const rope = `<svg class="rope" viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-linecap="round"><path stroke="#2a1712" stroke-width="8" d="M60 4L14 116M60 4l46 112"/><path stroke="#e2d2bd" stroke-width="5" d="M60 4L14 116M60 4l46 112"/><path stroke="#a98d6a" stroke-width="5" stroke-dasharray="1.5 7" stroke-linecap="butt" d="M60 4L14 116M60 4l46 112"/></g></svg>`;
const walker = `<svg class="walker" viewBox="10 2 100 50" aria-hidden="true"><path fill="currentColor" transform="translate(10 2)" d="${bear}"/></svg>`;
const icon = d => `<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const icons = {
  leaf: icon('<path d="M24 44V28M24 5l4.5 7.5 5-2.5-1.4 9.6 7.4-5.1 1 4.5 4.5 1-7 6.6 2 3.4-11.5 1.5L24 32l-4.500-.5L8 30l2-3.400L3 20l4.500-1 1-4.500 7.400 5.100L14.500 10l5 2.500z"/>'),
  cap: icon('<path d="M8 31v-4c0-9 6.500-15 15-15 8 0 13.500 5.500 14.500 14M8 31c9-3.200 19-4.800 29.500-5 4.500.2 7.500 3 8.500 7-9-1.500-17-.5-24 1.500-5.500 1.500-12 .5-14-3.500zM23 12c-3.500 5-4.500 10.500-4 16M23 12V9.500"/>'),
  cabin: icon('<path d="M4 24L24 8l20 16M9 21v20h30V21M20 41V29h8v12M33 14V7h4v10"/>'),
  tag: icon('<path d="M6 15h26l11 10-11 10H6zM34 25h.1M12 22h13M12 28h9"/>'),
};

/* ---------- guides association: shows the official logo once its file is in img/ as nsga.svg, .png, .webp or .jpg ---------- */
const nsga = ['svg', 'png', 'webp', 'jpg'].map(x => `img/nsga.${x}`).find(f => existsSync(new URL(f, out)));
const assoc = `<div class="assoc">${nsga ? `<img src="${nsga}" alt="Nova Scotia Guides Association crest" width="117" height="123">` : '<span class="todo">Official logo to add</span>'}<p>Members of the <a href="https://www.nsguides.ca/">Nova Scotia Guides Association</a></p></div>`;

/* ---------- facts used on more than one page ---------- */
const hunt = { season: 'Mid-September to the end of October', each: 1695 };
// Canadian dollars, per person, for two days
const money = n => '$' + n.toLocaleString('en-CA');
const price = money(hunt.each);
const email = 'hello@bearvalleyguiding.ca', mail = `<a href="mailto:${email}">${email}</a>`;
// Google Calendar booking page. `link` is the one to share; `embed` is the same page in the form Google allows inside a site.
// Opens the visitor's email app with the questions Sam and Lee need answered
const write = `mailto:${email}?subject=${encodeURIComponent('Bear hunt booking')}&amp;body=${encodeURIComponent(['When we’d like to come:', 'How many of us (up to four):', 'Where we’re coming from:', 'Anything else:', ''].join('\r\n\r\n'))}`;
const call = {
  link: 'https://calendar.app.google/JCKXf59ruDWtdLY8A',
  embed: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2KMie5CKn84lSJAxMLuDfL8QFrytfyB7Gs1wIV6WRVL5l1VT5ct4NL5oaXVfTtiy-29LwQKz9L?gv=true',
};

/* ---------- search engines ---------- */
// Addresses on the site. Each page is a file with the same name plus .html, and Netlify serves it without the .html.
const site = 'https://bearvalleyguiding.ca', to = { hunt: '/nova-scotia-black-bear-hunt', prices: '/bear-hunt-prices', contact: '/contact' };
const area = { '@type': 'AdministrativeArea', name: 'Kings County, Nova Scotia, Canada' };
const business = {
  '@type': 'LocalBusiness', '@id': site + '/#business', name: 'Bear Valley Guiding', url: site + '/', email,
  description: 'Two-day guided black bear hunts in Kings County, Nova Scotia, with cabin lodging and meals included.',
  logo: site + '/img/logo.png', image: site + '/img/share.jpg', priceRange: `${price} CAD per person`, currenciesAccepted: 'CAD',
  address: { '@type': 'PostalAddress', addressRegion: 'NS', addressCountry: 'CA' }, areaServed: area,
  employee: ['Sam Bishop', 'Lee Veinotte'].map(name => ({ '@type': 'Person', name, jobTitle: 'Hunting guide' })),
  memberOf: { '@type': 'Organization', name: 'Nova Scotia Guides Association', url: 'https://www.nsguides.ca/' },
};
const website = { '@type': 'WebSite', '@id': site + '/#website', name: 'Bear Valley Guiding', url: site + '/', inLanguage: 'en-CA', publisher: { '@id': business['@id'] } };
const trail = (name, path) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], [name, path]].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: site + p })) });
const service = {
  '@type': 'Service', '@id': site + to.hunt + '#hunt', name: 'Two-day guided black bear hunt', serviceType: 'Guided black bear hunting', url: site + to.hunt,
  description: 'A two-day guided black bear hunt in Nova Scotia from a ground blind over bait, for up to four hunters, with a cabin bunk and cooked meals.',
  provider: { '@id': business['@id'] }, areaServed: area, image: site + '/img/share.jpg',
  offers: { '@type': 'Offer', url: site + to.prices, price: hunt.each, priceCurrency: 'CAD',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: hunt.each, priceCurrency: 'CAD', unitText: 'person', valueAddedTaxIncluded: false } },
};
const video = {
  '@type': 'VideoObject', name: 'How a guided bear hunt in Nova Scotia works', uploadDate: '2027-01-01T16:35:00-04:00', duration: 'PT1M37S', inLanguage: 'en-CA',
  description: 'Booking, waivers, packing, the cabin, the blind and what happens after the hunt, from Sam Bishop and Lee Veinotte of Bear Valley Guiding.',
  thumbnailUrl: site + '/img/bear-video.webp', contentUrl: site + '/video/bear-hunt.mp4', publisher: { '@id': business['@id'] },
};
const pages = []; // goes into sitemap.xml

/* ---------- page shell ---------- */
// A page with no `schema` is kept out of search engines, which suits thank-you pages.
const page = (file, { title, desc, schema }, body) => {
  const path = '/' + file.replace(/(index)?\.html$/, ''), cur = p => path === p ? ' aria-current="page"' : '';
  if (schema) pages.push(path);
  const found = !schema ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site + path}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Bear Valley Guiding">
<meta property="og:locale" content="en_CA">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${site + path}">
<meta property="og:image" content="${site}/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A black bear in misty water at sunrise, with the Bear Valley Guiding name">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema })}</script>`;
  save(file, `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="${desc}">
${found}
<meta name="theme-color" content="#f2f3f6">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/InstrumentSans-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="site.css">
</head>
<body${file === 'index.html' ? ' class="clear at-hero"' : ''}>
<a class="skip" href="#main">Skip to the page</a>
<header class="head"><div class="wrap">
  <a class="brand" href="/">${mark}<span><b>Bear Valley</b>Guiding</span></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav" aria-label="Main">
    <a href="/"${cur('/')}>Home</a>
    <a href="${to.hunt}"${cur(to.hunt)}>Bear hunt</a>
    <a href="${to.prices}"${cur(to.prices)}>Prices</a>
    <a href="/#guides">Guides</a>
    <a class="btn small" href="${to.contact}"${cur(to.contact)}>Book now</a>
  </nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="/">${mark}<span><b>Bear Valley</b>Guiding</span></a><p>Guided black bear hunts in Kings County, Nova Scotia.</p>${assoc}</div>
    <div><h3>The hunt</h3><ul><li><a href="/">Home</a></li><li><a href="${to.hunt}">How it works</a></li><li><a href="${to.prices}">Prices</a></li></ul></div>
    <div><h3>Contact</h3><ul><li>${mail}</li><li><a href="${to.contact}#call">Book a call</a></li></ul></div>
  </div>
</div></footer>
${path === to.contact ? '' : `<div class="bar-phone">${path === to.prices ? `<a class="btn ghost" href="${to.hunt}">The bear hunt</a>` : `<a class="btn ghost" href="${to.prices}">Prices</a>`}<a class="btn" href="${to.contact}">Book now</a></div>`}
<script src="site.js"></script>
</body>
</html>
`);
};

const whole = t => t.replace(/mid-\w+/i, w => `<span class="nb">${w}</span>`); // keeps "mid-September" on one line
const img = (name, alt, w, h, lazy = true) => `<img src="img/${name}" alt="${alt}" width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
const photo = (wide, tall, alt, w, h) => `<picture><source media="(max-width:860px)" srcset="img/${tall}"><img src="img/${wide}" alt="${alt}" width="${w}" height="${h}" fetchpriority="high"></picture>`;
const tripTop = (id, alt, name, where, lead, button, w = 2100, h = 900) => `<section class="trip-top"><div class="wrap">
  <h1>${name} <span>${where}</span></h1><div>${lead}<a class="btn" href="${to.contact}">${button}</a></div></div>
  ${photo(`${id}-wide.webp`, `${id}-tall.webp`, alt, w, h)}
</section>`;

/* ---------- home ---------- */
page('index.html', {
  title: 'Guided Black Bear Hunts in Nova Scotia | Bear Valley Guiding',
  desc: 'Two-day guided black bear hunts in Kings County, Nova Scotia with Sam Bishop and Lee Veinotte. Up to four hunters, with the cabin and meals included.',
  schema: [business, website],
}, `<section class="hero">
  ${photo('hero-wide.webp', 'hero-tall.webp', 'A black bear wading through still, misty water at sunrise, with spruce and red maples on the shore behind it', 2400, 1350)}
  <div class="wrap"><h1>Black bear hunts in Nova&nbsp;Scotia</h1>
    <p class="lead">Two-day guided hunts in the Kings County area with Sam Bishop and Lee Veinotte. You hunt in a small group, sleep in the cabin and eat at camp.</p>
    <div class="row"><a class="btn" href="${to.contact}">Book now</a><a class="btn glass" href="${to.hunt}">See the hunt</a></div></div>
</section>
<div class="strip"><div class="wrap">${assoc}</div></div>

<section><div class="wrap">
  <div class="opener"><h2>What you get for the two days</h2><p>Sam and Lee look after the bait, the beds and the cooking. You look after your licence and your gear.</p></div>
  <div class="three">
    <figure data-reveal>${img('blind-outside.webp', 'Our wooden ground blind with a metal roof, tucked into maples and spruce', 800, 1000)}<h3>A blind over bait</h3><p>You hunt from a ground blind set up on a baited barrel site.</p></figure>
    <figure data-reveal>${img('camp-front.webp', 'Our red board cabin in the woods, with a covered deck, a barbecue and a solar panel on the roof', 1000, 1250)}<h3>A bunk in the cabin</h3><p>Lodging is at camp with the rest of your group.</p></figure>
    <figure data-reveal>${img('camp-kitchen.webp', 'The camp kitchen, with blue cupboards, cast iron pans on the wall and a big pot on the wood stove', 1000, 1250)}<h3>Meals cooked at camp</h3><p>You come in from the blind, and supper gets made for you.</p></figure>
  </div>
</div></section>

<section class="ground" id="trip"><div class="wrap">
  <div class="board" data-reveal>${rough}${poles}${walker}
    <div class="poster">${img('trip.webp', 'Lee in an orange cap and vest, kneeling behind a black bear on the fallen leaves', 1300, 1525)}<h2><span class="sign">Two-day</span> <span class="big">Black <br>bear <br>hunt</span></h2>
      <div class="hang">${rope}${slice}<p><b>${price}</b>per person,<br>plus tax</p></div></div>
    <div class="pack"><h3>The whole package</h3><ul>
      <li>${icons.leaf}<div>${whole(hunt.season)}<small>We confirm the dates with you, because the province sets new ones every year.</small></div></li>
      <li>${icons.cap}<div>Up to four hunters<small>Come on your own or bring your friends.</small></div></li>
      <li>${icons.cabin}<div>Guides, bunks and meals<small>They’re all in the price.</small></div></li>
      <li>${icons.tag}<div>Your licence and your gear<small>Those are the two things you bring.</small></div></li></ul>
      <div class="row"><a class="btn" href="${to.contact}">Book now</a><a class="btn ghost" href="${to.hunt}">See the bear hunt</a></div></div>
  </div>
</div></section>

<section id="guides"><div class="wrap">
  <div class="opener"><h2>Over 20 years of combined experience</h2><p>Sam and Lee take out four people at most, so there’s a guide for every two of you.</p></div>
  <div class="guides">
    <article class="guide" data-reveal>${img('sam.webp', 'Sam Bishop in a camo cap and an orange hunting vest, with spruce trees behind', 900, 1125)}<div><h3>Sam Bishop</h3><p class="role">Guide, hunter and fly fisher</p><p>Born and raised in Nova Scotia, Sam has been going on fishing trips since he was five. He learned the woods and rivers here by growing up in them. He’s an avid hunter, and he fly fishes with flies he ties himself.</p><p>He’s trained in wilderness first aid and rescue, and he has 11 years at Parks Canada.</p></div></article>
    <article class="guide" data-reveal>${img('lee.webp', 'Lee Veinotte in glasses, an orange cap and an orange and brown hunting vest, in front of leafy trees', 825, 1031)}<div><h3>Lee Veinotte</h3><p class="role">Guide, hunter and trapper</p><p>Lee hunts for his own food all year, moving from one open season to the next. He’s an experienced trapper who tans his own hides and does his own taxidermy. If you want to know how to look after a hide, ask Lee.</p></div></article>
  </div>
</div></section>

<section class="band lake"><div class="wrap"><h2>${price}</h2><p><b>Per person, for a two-day bear hunt</b>Guiding, the cabin and your meals are in the price. <a href="${to.prices}">Prices</a> are in Canadian dollars, and tax is on top. To book, email ${mail} or <a href="${to.contact}#call">set up a call</a>.</p><a class="btn" href="${to.contact}">Book now</a></div></section>`);

/* ---------- the hunt ---------- */
const facts = rows => `<dl class="facts"><div class="wrap">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</div></dl>`;
const rules = rows => `<ul class="rules">${rows.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`;

page('nova-scotia-black-bear-hunt.html', {
  title: 'Two-Day Nova Scotia Black Bear Hunt Over Bait | Bear Valley',
  desc: 'Hunt Nova Scotia black bear from a ground blind over bait. Two days with a guide, a cabin bunk and cooked meals. See the season and the rules.',
  schema: [service, video, business, trail('Nova Scotia black bear hunt', to.hunt)],
}, `${tripTop('blind-view', 'The view from our ground blind, over a wooden rail and ferns to a blue bait barrel in a small clearing', 'Black bear hunt', 'Nova Scotia',
  '<p class="lead">You sit in a ground blind over a baited barrel site, with a guide who set it up.</p>', 'Book now', 1500, 643)}
${facts([['Length', 'Two days'], ['Group', 'Up to four people'], ['Season', whole(hunt.season)], ['Price', price + ' per person, plus tax']])}
<section style="padding-bottom:0"><div class="wrap"><h2>Watch how a trip goes</h2><p class="under">A minute and a half on booking, camp and the hunt.</p>
  <div class="film"><video src="video/bear-hunt.mp4" poster="img/bear-video.webp" width="1280" height="720" controls playsinline preload="none" aria-label="How a bear hunt with us works"><track kind="captions" src="video/bear-hunt.vtt" srclang="en" label="English"></video><button type="button" hidden aria-label="Play the video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg></button></div></div></section>
<section><div class="wrap split">
  <div><h2>How the hunt works</h2><div class="steps">
    <div><h3>Before you come</h3><p>Sam and Lee place the barrels and keep them baited ahead of your hunt.</p></div>
    <div><h3>In the blind</h3><p>You hunt from a ground blind within sight of the barrel. Plan on long, quiet sits. Dress for cold and damp, because you won’t be moving much.</p></div>
    <div><h3>Back at camp</h3><p>Supper is cooked for you, and you sleep in the cabin with your group. Then you go out again.</p></div>
  </div></div>
  <div data-reveal>${img('camp-fall.webp', 'Seen from behind, a hunter in an orange vest and cap walks through fallen leaves toward the red cabin, carrying a gun', 1400, 1120)}</div>
</div></section>
<section style="padding-top:0" id="blind"><div class="wrap">
  <div class="opener"><h2>Where you’ll sit</h2><p>This is our blind. It’s built from wood, with a roof over your head and a rail to rest your gun on.</p></div>
  <div class="three pair">
    <figure data-reveal>${img('blind-front.webp', 'The wooden ground blind in the woods, with open sides, a board rail and a metal roof', 1200, 960)}<h3>From the outside</h3><p>It sits back in the trees, so it’s hard to spot.</p></figure>
    <figure data-reveal>${img('blind-rifle.webp', 'A bolt-action rifle resting on the rail of the blind, with the blue bait barrel in the clearing ahead', 1200, 960)}<h3>From your seat</h3><p>The blue barrel in the clearing is the bait.</p></figure>
  </div>
</div></section>
<section style="padding-top:0" id="camp"><div class="wrap">
  <div class="opener"><h2>Where you’ll stay</h2><p>This is our camp. It’s a small cabin in the woods with a kitchen, a wood stove and a covered deck.</p></div>
  <div class="three">
    <figure data-reveal>${img('camp-deck.webp', 'The side of the red cabin, with chairs, a cooler and a barbecue on the covered deck', 1000, 1250)}<h3>The deck</h3><p>It’s covered, so there’s a dry place to sit when it rains.</p></figure>
    <figure data-reveal>${img('camp-kitchen.webp', 'The camp kitchen, with blue cupboards, cast iron pans on the wall and a big pot on the wood stove', 1000, 1250)}<h3>The kitchen</h3><p>Your meals get cooked here.</p></figure>
    <figure data-reveal>${img('camp-table.webp', 'A wood stove with a pot on top, cast iron pans on the wall, and a red table with yellow chairs by the window', 1000, 1250)}<h3>The table</h3><p>You eat here with your group, a few steps from the wood stove.</p></figure>
  </div>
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
<section class="band lake"><div class="wrap"><h2>${price}</h2><p><b>Per person for two days, plus tax</b>To book, email ${mail} or <a href="${to.contact}#call">set up a call</a>. Tell us when you’d like to come and how many are in your group.</p><a class="btn" href="${to.contact}">Book now</a></div></section>`);

/* ---------- prices ---------- */
page('bear-hunt-prices.html', {
  title: `Nova Scotia Bear Hunt Prices: ${price} a Person | Bear Valley`,
  desc: `A two-day guided black bear hunt in Nova Scotia is ${price} CAD per person, plus tax. Guiding, the cabin and your meals are all in the price.`,
  schema: [service, business, trail('Bear hunt prices', to.prices)],
}, `<section class="plain"><div class="wrap opener"><h1>Bear hunt prices</h1><p>The price is per person, in Canadian dollars, for two days. Tax is added on top.</p></div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="figure"><div class="lake"><strong>${price}</strong><p>Two-day black bear hunt, per person, plus tax</p></div>
    <div class="calc"><h2>How many in your group?</h2><div class="step" data-each="${hunt.each}"><button type="button" aria-label="One fewer person">−</button><output aria-live="polite">2 people</output><button type="button" aria-label="One more person">+</button></div><p class="sum"><b id="total">${money(hunt.each * 2)}</b> for the group, plus tax</p><a class="btn" href="${to.contact}">Book now</a><p class="or">To book, email ${mail}</p></div></div>
</div></section>
<section class="ground"><div class="wrap lists">
  <div><h2>In the price</h2><ul><li>Two days of guided hunting</li><li>A ground blind on a baited barrel site</li><li>Your bunk in the cabin</li><li>Meals cooked at camp</li></ul></div>
  <div><h2>We’ll settle with you first</h2><ul><li>Dates and group size<small>Four people is the most we take at once.</small></li><li>Deposit</li><li>Your hunting licence<small>The province sells this to you. It isn’t ours to include.</small></li><li>Getting your meat and hide looked after</li></ul></div>
</div></section>`);

/* ---------- contact ---------- */
page('contact.html', {
  title: 'Book a Nova Scotia Bear Hunt | Bear Valley Guiding',
  schema: [business, trail('Book now', to.contact)],
  desc: `Book a guided black bear hunt in Nova Scotia. Email ${email} with your dates and group size, or book a 30 minute meeting on Google Meet.`,
}, `<section class="plain"><div class="wrap opener"><h1>Email us or book a call</h1><p>Both go to Sam and Lee. Use whichever is easier for you, and they’ll sort out your dates with you.</p></div></section>
<section style="padding-top:0"><div class="wrap ways">
  <div class="way lake" id="email"><h2>Send an email</h2><a class="address" href="${write}">${email}</a>
    <div class="row"><a class="btn" href="${write}">Write the email</a><button class="btn glass" type="button" id="copy" data-copy="${email}" hidden>Copy the address</button></div></div>
  <div class="way call" id="call"><h2>Book a discovery call</h2><p>It’s a 30 minute meeting with Sam or Lee on Google Meet. Pick a time below and the link comes with your booking.</p>
    <div class="booking" data-src="${call.embed}"><a class="btn" href="${call.link}">See open times</a></div>
    <p class="alt">Calendar not loading? <a href="${call.link}">Open the booking page</a></p></div>
  <div class="way tell"><h2>What we’ll ask you</h2><ul><li>When you’d like to come<small>We hunt from mid-September to the end of October.</small></li><li>How many of you there are<small>Four people is the most we take at once.</small></li><li>Where you’re coming from<small>You need a different licence if you live outside Nova Scotia.</small></li></ul><p>An email or a call doesn’t hold your dates. We hold them once your waivers are signed and your deposit is in.</p></div>
</div></section>`);

save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${site + p}</loc></url>`).join('\n')}
</urlset>
`);
save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log('built');
