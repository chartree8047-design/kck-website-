# KCK forest-shop development source

The customer storefront is `/index.html#coffee`; the story is `/index.html#story`. Both `/shop/` and `/shop.html` redirect to the current storefront.

The old public `/prototypes/forest-shop/index.html` URL now redirects to the current storefront, rather than trying to load raw JSX on GitHub Pages.

React source remains here. Run `npm ci` and `npm run dev` (or `npx vite` if there is no dev script), then open `/_dev.html` on the local Vite server. Build with `npx vite build`; the HTML build entry is now `_dev.html`, emitted as `_dev.html` inside the configured output directory. Use that file when previewing or explicitly packaging the prototype. Do not publish raw `src/main.jsx` or replace the live storefront with historical prototype pricing/payment behavior.

The underscore-prefixed development HTML is excluded by the repository's default Jekyll/GitHub Pages build, so it does not create another public raw-JSX page.
