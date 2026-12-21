# FORM DISTRICT

A responsive, single-page streetwear label experience built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:5175. The development and preview servers use port 5175 by default.

```sh
npm run build
npm run preview
```

## Features

- Responsive navigation and section links
- Campaign hero and animated product reveals
- Product details, size selection and a local shopping bag
- Three browsable editorial studies
- Reduced-motion support and keyboard-accessible dialogs
- Locally hosted WebP photography and fonts

The bag is stored in browser local storage. A shared sign-in gate runs in the Vite development and preview servers. There is no checkout or database.

## Project structure

- `src/main.jsx` contains page sections and local interactions
- `src/styles.css` contains the visual system and responsive styles
- `public/assets/` contains optimized campaign and product imagery
- `vite.config.js` configures React and Tailwind

## Imagery

Campaign and product photographs were generated with the built-in image generation tool. See `ASSET_PROMPTS.md` for the prompts.


## Motion

Lenis handles wheel smoothing and animated section navigation. GSAP ScrollTrigger drives the collection image reveals and section heading entrances. Touch scrolling remains native, and reduced-motion preferences disable the extra motion. Opening the shopping dialog pauses page scrolling.

The motion setup lives in `src/pageMotion.js`. The Vite server listens on all interfaces at port 5175 for LAN access.


## Sign-in

Set SITE_PASSWORD and SITE_SESSION_SECRET in .env.local, then restart Vite. Any validly formatted email can sign in with the shared password. Email ownership is not verified and addresses are not stored. This file is excluded from Git. The server checks credentials and issues an HttpOnly session cookie lasting up to eight hours. Signing out invalidates the session.

The gate requires the Vite server. A static-only deployment will not enforce it. Plain HTTP on the LAN does not encrypt credentials, so use a trusted network. Use HTTPS and a production authentication service for public deployment.
