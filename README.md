# Bear Valley Guiding website

- `site/` is the website. Netlify serves this folder and nothing else.
- `src/build.mjs` writes the HTML pages in `site/`. Change the words there, then run `node src/build.mjs`.
- `site/site.css` and `site/site.js` are edited directly.
- `src/photos.py` sizes the photos.

Before launch: remove `data-draft` and the `noindex` tag in `src/build.mjs`, and the draft note in the footer. Until then the contact form sends nothing and search engines are asked to skip the site.

The site covers bear hunts only for now. The waterfowl and salmon pages are switched off in `netlify.toml`, and their source is in commit `c61d1f8` if they come back.
