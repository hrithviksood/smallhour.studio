# smallhour.studio

The website for small hour, a one-person software studio in Sydney.

Live at https://smallhour.studio/.

Plain HTML, CSS and a little JavaScript. No build step, no dependencies. Served by GitHub Pages from `main`.

- `index.html` is the page.
- `clock.js` draws the clock on Sydney time and turns the page dark between 9 pm and 6 am there.
- Fonts are Fraunces and Instrument Sans, self-hosted under the SIL Open Font License (see `assets/fonts/`).

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
