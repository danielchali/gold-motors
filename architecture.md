# Architecture & Design — Gold Motors

## Structure and runtime

Gold Motors is a static site with five root-relative routes: `/`, `/vehicles/`, `/about/`, `/deposit/`, and `/contact/`. Each route is a small HTML document that shares directory-relative links to `styles.css`, `script.js`, and the root assets, with a consistent header and footer. Directory-relative links allow the same pages to work in the Manus preview and beneath the `/gold-motors/` GitHub Pages project path. `manus-routes.json` lists all routes. The existing Python static Preview remains on port 3000. The production build copies the shared files, the used brand and hero images, and each page directory into `dist/`; no framework, package manager, backend, or database is needed.

## Selected design

### Design Movement

Apple-inspired product simplicity adapted to a local automotive dealer: quiet typography, precise spacing, familiar controls, and clear task paths. It should feel polished and trustworthy without resembling Apple's proprietary web design.

### Core Principles

1. Put navigation and useful vehicle information first.
2. Use a single native system sans-serif stack, a small typography scale, and short plain-language copy.
3. Keep the palette mostly white, soft gray, and near-black, with a restrained brand accent.
4. Remove decorative visuals and effects; every visible element should identify the business, show a vehicle, explain an offer, or help the visitor contact the team.

### Color Philosophy

Use white and very light neutral surfaces with near-black text and secondary gray. Retain only a subtle Gold Motors brass accent on selected actions or active navigation. Avoid bright gradients, neon colors, and multi-tone backgrounds.

### Layout Paradigm

Place the brand at the left, a centered rounded navigation card in the top header, and a compact contact action at the right. On phones, use a menu control that opens a full-height drawer covering half the viewport width, with a subdued backdrop. Keep the home page focused on a direct introduction and vehicle preview; move the full vehicle examples, about details, deposit offer, and contact information to their own pages.

### Signature Elements

A centered rounded navigation capsule and consistently rounded image/content cards. Use thin neutral borders only; no shadows, glows, decorative dots, rings, badges, gradients, or floating ornaments.

### Interaction Philosophy and Motion

Use direct page links, simple text buttons, visible keyboard focus, and a keyboard-dismissable mobile menu that closes on Escape, backdrop activation, or link selection. There are no carousels, hover lifts, animated transitions, or decorative effects. Keep motion off by default.

### Typography System

Use the platform system font stack (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif) throughout, with a compact hierarchy for page title, section title, body, and metadata. No remote display fonts or contrasting serif styles.

### Brand Essence and Voice

A straightforward Lusaka vehicle dealer. Voice: clear, factual, welcoming. Prefer useful lines such as “Browse vehicles” and “Ask about current availability”; avoid generic aspirational slogans.

### Wordmark and Brand Color

Keep the authentic low-resolution Gold Motors watermark image beside the readable text wordmark. The generated upscaled candidate distorts the letterforms and remains unsuitable as an exact logo. Use brand brass sparingly; the interface itself is predominantly neutral.

## Image and inventory disclosure

`assets/hero/gold-motors-suvs.jpg` comes from the Unsplash page [Black luxury SUVs in parking lot](https://unsplash.com/photos/black-luxury-suvs-in-parking-lot-bhMTOJsRg1w). Keep a small attribution link, and use plain copy to say that shown photography and vehicle examples may not match current Gold Motors stock. Do not call a sample image a confirmed listing.

## Page routes

- `/` — concise home page with the real photo and a short vehicle preview.
- `/vehicles/` — the supplied vehicle examples, prices, WhatsApp enquiries, and one concise stock/photo disclaimer.
- `/about/` — the existing Gold Motors service description and three assistance points.
- `/deposit/` — the existing 20% deposit offer and its terms.
- `/contact/` — WhatsApp, Olympia location/map, LinkedIn, and Facebook destinations.

## Static build

Use the configured copy-only build to produce `dist/index.html`, `dist/styles.css`, `dist/script.js`, `dist/manus-routes.json`, the referenced brand and hero images, and the four page directories. Keep route-manifest entries rooted at `/`; use directory-relative document links so all pages work from both the preview root and the GitHub Pages repository subpath.
