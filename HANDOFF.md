# Handoff

Current state of the AK Prints site. Update this at the end of every working session: move finished items to "Done", add new decisions and open items.

_Last updated: 2026-11-24_

## Status

- Full SEO / AEO / GEO build is done: 46 statically generated pages, `pnpm build` passes.
- SEO work is committed on `main`.
- Live domain: `https://akprints.online` (canonical). The site also runs at `agency.theadroitdev.com` for testing; Google will treat `akprints.online` as the real site.

## Site map

| Section | Routes | Data |
| --- | --- | --- |
| Home | `/` (hero, services bento, service directory, comparison, projects, price calculator, FAQ, CTA) | `app/page.js`, `lib/home-faqs.js` |
| Services | `/services`, 16 × `/services/[slug]` (web 3, marketing 4, design 3, print 6) | `lib/services/*.js` |
| Locations | `/locations`, 7 × `/locations/[city]` (Ludhiana, Chandigarh, Mohali, Jalandhar, Amritsar, Patiala, India) | `lib/locations.js` |
| Pricing | `/pricing` (calculator + plan tables) | `lib/pricing.js` |
| Blog | `/blog`, 5 articles | `lib/posts.js` |
| Other | `/about`, `/contact`, `/privacy-policy`, `/terms`, custom 404 | |
| Technical | `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image`, `/manifest.webmanifest` | |

`/tree` is an internal component demo, set to noindex and blocked in robots.

## Confirmed business facts (from the owner)

- Address: #93-94, New BRS Nagar, Street No. 4, Near Crown Inn, Ludhiana, Punjab 141012
- Hours: every day, 10 AM to 7 PM, including Sunday
- Phone/WhatsApp: in `.env` (a 10-digit number gets `91` added automatically in `lib/site.js`)
- Prices: Basic website ₹20,000 · Standard website ₹30,000 (enhanced SEO, 100/100 Lighthouse SEO report, frontend only) · Online store ₹70,000 · + admin panel ₹1,10,000 · + email marketing & WhatsApp notifications ₹1,30,000 · max ₹1,50,000
- Ads, SEO, design and print are **quote only**: no prices given yet.

## Open to-dos

### Owner (outside the code)
- [ ] Create and verify a **Google Business Profile** with the exact same name/address/phone; paste its link into `site.googleBusinessUrl` and coordinates into `site.geo` in `lib/site.js`
- [ ] Add the site to **Google Search Console** and **Bing Webmaster Tools**, put tokens in `.env`, submit `/sitemap.xml`
- [ ] Ask Vastu Mentor, MuskySnax and Jai Builders for **Google reviews**
- [ ] List on Justdial, IndiaMART, Sulekha, Clutch, GoodFirms, DesignRush with an identical address
- [ ] Send the real **Instagram** URL (the footer icon stays hidden until `site.socials.instagram` is set)
- [ ] Set `NEXT_PUBLIC_SITE_URL` on the hosting provider

### Content to review before launch
- [ ] Plan feature bullets in `lib/pricing.js` that were inferred from the brief (e.g. "WhatsApp and call buttons", "Customer and inventory management")
- [ ] The food packaging service page (`food-packaging-printing`), which was added on Claude's suggestion
- [ ] Privacy policy and terms are generic drafts, not legal advice

### Next improvements (suggested)
- [ ] Real photos: studio, print samples, signboard installs (print pages have no images yet)
- [ ] Case-study pages per delivered project with real numbers
- [ ] Founder/team bio on `/about`
- [ ] Price lists for print and ads, so those pages can answer "price" searches
- [ ] More blog posts targeting specific searches (e.g. "LED sign board price in Ludhiana")
- [ ] At ~1024px width the CTA globe is mostly clipped off its card (existing layout; consider repositioning)

## Decisions and known issues

- 3D globe avatars use a DOM overlay instead of drei `<Html>` (fixed the "synchronously unmount a root" warning). Don't revert.
- Home FAQ answers that are collapsed stay in the HTML (`hidden`) so crawlers can read them.
- robots.txt explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.) for GEO.
- Remaining console notice: `THREE.Clock` deprecation from `@react-three/fiber` itself. Harmless; it goes away when the library is updated.
- Whole-repo `pnpm lint` fails on old errors in unused UI demo components (`components/ui/cover.jsx` etc.); all files touched in the SEO work lint clean.
- Navbar (2026-11-24): top-level desktop nav items only change text color on hover. A sliding background pill was tried and removed at the owner's request.
- Navbar desktop menu (2026-11-28; layout kept by owner 2026-12-02): the four Web / Marketing / Design / Print dropdowns were replaced with one "Services" mega menu (`ServicesMenu` in `navbar.jsx`), because the old one felt rushed. **Layout A, "category rail" (owner picked it 2026-12-02 from four mockups):** full navbar width. Left rail (16rem) lists Web / Marketing / Design / Print, each with a colored icon chip and accent from `categoryMeta` (blue / orange / pink / teal) and its `categories[].title`; hovering one (70ms delay, so diagonal mouse moves don't flip it) tints it in its color and shows that category's `desc` plus its services in three columns on the right (no switch animation, no chevrons: owner wanted less motion), each with the isometric `IconTile` and a sliding hover pill tinted with the service color (`layoutId="services-hover"`, critically damped spring). All four panels stay in the HTML (`hidden` when inactive) for crawlers. Below is a footer strip (All services / Pricing from `priceRange.low` / WhatsApp) with `+` marks where the grid lines cross. No arrows or item counts (owner removed them); the outer bezel has a visible `border-zinc-300/80`. It opens after 90ms and closes after 160ms of hover, and also opens on click or keyboard. Escape closes it. The panel stays in the DOM (`inert` while closed) for crawlers. The bar now reads Services · Results · Pricing. To revert: `git checkout 3a52c0c -- components/site/navbar.jsx`. Corporate Stationery is hidden from both menus via `hiddenInNav` (its page still exists). Outer bezel border `zinc-300`, inner border `zinc-200/40`; `+` marks are `zinc-700`, size-4. Icon tiles are 40px. The same `IconTile` is used in the mobile accordion (no counts or arrows there either).
- Navbar icons: each service has an isometric icon (`IconTile` in `components/site/navbar.jsx`): three stacked slabs in CSS 3D (rotateX 55° / rotateZ -45°, no perspective) with a Tabler glyph on top. Grey at rest; on hover the slabs lift apart and take the service color. Icon + color live in the `serviceIcons` map, keyed by slug as `[Icon, color]` (ad services use Google / YouTube / Meta marks and brand colors). **A new service needs an entry there**, otherwise it falls back to a dot and grey.
- Mobile menu (below `lg`) is an accordion: only Web / Marketing / Design / Print / Results / Pricing at first; tapping a group expands its services (one open at a time). Closes on link tap, Escape, or resizing to desktop. The menu ends with the same magnetic "Book a Call" button as the hero; it scrolls to `#contact` on the current page (after the menu closes) or goes to `/#contact`.

### Site rework in progress (started 2026-11-24)
Owner is going through the site piece by piece. Navbar is done. Next, as flagged by the owner:
- [ ] `/services/website-design-development` (and the other service pages): weak design, FAQs not relevant enough, feels laggy. Rework the content, FAQs and layout.
- [ ] Performance: the footer globe (three.js) is the likely cause of the lag; consider lazy-mounting it only near the viewport or a lighter fallback.
- Wording (2026-12-02): the owner doesn't want "hand-coded" anywhere ("nobody is coding in this AI era"). Removed from pricing, FAQs, locations, blog, service pages and the Web category description. Say "custom website" / "built on HTML, CSS and JavaScript" instead.
