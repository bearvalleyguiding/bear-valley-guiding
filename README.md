# Bear Valley Guiding website

- `site/` is the website. Netlify serves this folder and nothing else.
- `src/build.mjs` writes the HTML pages in `site/`. Change the words there, then run `node src/build.mjs`.
- `site/site.css` and `site/site.js` are edited directly.
- `src/photos.py` sizes the photos.

Every push to `main` goes live through Netlify. Keep this project public: on the free plan, Netlify blocks updates to a private project from anyone outside its team.

Search engines can list the site. Page titles, descriptions, addresses and the business details they read are in `src/build.mjs`, which also writes `sitemap.xml` and `robots.txt`. If a page's address changes, add a redirect in `netlify.toml`.

There is no message form. People book by emailing hello@bearvalleyguiding.ca, and the Book now buttons lead to a page that says so.

The site covers bear hunts only for now. The waterfowl and salmon pages are switched off in `netlify.toml`, and their source is in commit `c61d1f8` if they come back.
