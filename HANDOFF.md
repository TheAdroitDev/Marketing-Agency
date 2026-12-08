# Handoff

Current state of the AK Prints site. Update this at the end of every working session: move finished items to "Done", add new decisions and open items.

_Last updated: 2026-12-09_

## Status

- Full SEO / AEO / GEO build is done: 46 statically generated pages, `pnpm build` passes.
- SEO work is committed on `main`. The Dec 2026 rework (navbar, hero, services grid, trusted-by on mobile, agent skills) is committed on branch `site-rework-dec-2026` as commits 152–200 (49 commits, one topic each), not yet merged or pushed. Merge with `git merge --ff-only site-rework-dec-2026` so `main` stays at 200 with no extra merge commit.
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
- Navbar desktop menu (2026-11-28; layout kept by owner 2026-12-02): the four Web / Marketing / Design / Print dropdowns were replaced with one "Services" mega menu (`ServicesMenu` in `navbar.jsx`), because the old one felt rushed. **Layout A, "category rail" (owner picked it 2026-12-02 from four mockups):** full navbar width. Left rail (16rem) lists Web / Marketing / Design / Print, text only (no icons, owner's choice), label + `categories[].title`; the active one is shown only by its label in the category color (no card, border or hover background: owner removed them) from `categoryColor` (blue / orange / pink / teal), inactive ones have no hover background (owner removed it), only the label darkens. Hovering one (70ms delay, so diagonal mouse moves don't flip it) switches the panel and shows that category's `desc` plus its services in three columns on the right (no switch animation, no chevrons: owner wanted less motion), each with the isometric `IconTile` and a sliding hover pill tinted with the service color (`layoutId="services-hover"`, critically damped spring). All four panels stay in the HTML (`hidden` when inactive) for crawlers. Below is a footer strip (All services / Pricing from `priceRange.low` / WhatsApp) with `+` marks where the grid lines cross. No arrows or item counts (owner removed them); the outer bezel has a visible `border-zinc-300/80`. It opens after 90ms and closes after 160ms of hover, and also opens on click or keyboard. Escape closes it. The panel stays in the DOM (`inert` while closed) for crawlers. The bar now reads Services · Results · Pricing. To revert: `git checkout 3a52c0c -- components/site/navbar.jsx`. Corporate Stationery is hidden from both menus via `hiddenInNav` (its page still exists). Bezel in the hero-badge style but **fully opaque** (owner rejected translucency): solid `bg-zinc-100` outer ring with a faint `ring-zinc-900/[0.07]`, solid white panel with a `border-white` hairline. The WhatsApp footer cell is green (`bg-emerald-50`, round green WhatsApp button); `+` marks are `zinc-700`, size-4. Icon tiles are 40px. The same `IconTile` is used in the mobile accordion (no counts or arrows there either).
- Navbar icons: each service has an isometric icon (`IconTile` in `components/site/navbar.jsx`): three stacked slabs in CSS 3D (rotateX 55° / rotateZ -45°, no perspective) with a Tabler glyph on top. Grey at rest; on hover the slabs lift apart and take the service color. Icon + color live in the `serviceIcons` map, keyed by slug as `[Icon, color]` (ad services use Google / YouTube / Meta marks and brand colors). **A new service needs an entry there**, otherwise it falls back to a dot and grey.
- Mobile menu (below `lg`, 2026-12-09, owner picked option C from four mockups): a **bottom sheet** (`MobileSheet` in `navbar.jsx`). The hamburger slides it up from the bottom over a dimmed page; page scroll is locked while it's open. Header row: drag handle, "Menu", Results / Pricing pills and an X. Body: every service as a tile in a 3-column grid, grouped under its category name in the category color; tiles use the same isometric `IconTile` as the desktop menu, with `lit` set so they show in full color and already lifted (touch has no hover), plus a short label from `shortNames` (falls back to the full name). Fixed action bar at the bottom: magnetic Book a Call + WhatsApp buttons. Closes by dragging the handle down, tapping the dim area, the X, Escape, a link, or resizing to desktop. Book a Call queues the scroll to `#contact` and runs it in `AnimatePresence onExitComplete`, because the browser ignores the scroll while the sheet is still on screen. Performance (prod build, 375px, 2026-12-09): tap handler 0.1–0.7ms, sheet in the DOM ~20ms after the tap, 273 DOM nodes, no long tasks on open or close. Frame rate during the slide was not measured (the preview pane was hidden); worth a check on a real low-end Android.
- Hero badge beam (2026-12-09, owner request): the "Digital marketing, web design & printing agency in Ludhiana" badge in `components/aurora-background-demo.jsx` (`HeroBadge`) is wrapped in `BorderBeam` from the `border-beam` package (Libraries.dev; `size="md"`, `colorVariant="colorful"`, `theme="light"`, `strength={0.7}`). The badge keeps its soft frosted background (`bg-white/60 backdrop-blur-md`) but has no blue dot or border (owner removed them), so the beam is its only edge. Raise `strength` toward 1 if it reads too faint on the light hero. The badge sits inside the `<h1>` and BorderBeam injects a `<style>` tag into its wrapper, so the beam is added only after hydration (`useSyncExternalStore`): the server HTML keeps a clean `<h1>` for crawlers that don't run JavaScript. The library respects `prefers-reduced-motion`.
- Hero subtitle brand logos (2026-12-09, owner request, modelled on an "Get found on Google, ChatGPT…" reference): in "run ads across Google, YouTube & Meta", each brand name has a glossy rounded-square logo tile before it (`Brand` + `brandLogos` in `components/aurora-background-demo.jsx`). The owner wanted the real brand logos: the four-color Google G, the red YouTube logo and the blue-gradient Meta logo (YouTube and Meta paths from Simple Icons, CC0), each on a light rounded tile, 1.45em (about 30px on desktop). Tiles are sized in `em` so they scale with the text, are `aria-hidden` (the names stay as real text for SEO), and `whitespace-nowrap` keeps each tile with its name.
- "Everything your business needs to Grow" grid (2026-12-09, owner request): rebuilt with the **Stageshow** skill (installed at `.claude/skills/stageshow` via `npx skills add benjitaylor/skills --skill stageshow`; `skills-lock.json` records it). File `components/everything-your-business-needs.jsx`, layout "hero and strip" (1 → 2 → 3 columns). Five tiles, each a different kind: Websites (hero, 2 cols, the only browser window: a store product page where Add to cart turns into Added and the cart badge pops), SEO (stat: Lighthouse gauge filling to 100, from the confirmed "100/100 Lighthouse SEO report, guaranteed" on the Standard plan), Ads (a Sponsored result sliding into the top search slot), Design (brand colour chips fanning out), Print (a paper visiting card sliding off a gold-foil card). Each tile: one linked `h3` + one sentence (links go to the main service page of that category), picture `aria-hidden`, one beat on scroll-in staggered 110ms, end state shown for reduced motion. The SEO number renders as 100 in the server HTML. The faux store, bakery ad and hex colours are illustration, not client claims. Old photo-card version: `git show HEAD:components/everything-your-business-needs.jsx`.
- Trusted-by logos on phones (2026-12-09): `components/social-proof-01.jsx` shows all six logos in a 2-column grid below `sm` (was 3 of 6 in 3 columns, overflowing and overlapping), each capped at 32px tall and its cell width. The services section top padding on phones dropped from `pt-24` to `pt-14` to close the gap. Desktop carousel unchanged. Open question for the owner: Razorpay, Shopify, Google Ads and Meta are platforms, not clients, so "Trusted by" may overstate it.
- Agent skills (2026-12-09): besides Stageshow, all 21 of Emil Kowalski's design-engineering skills are installed at `.claude/skills/` (`npx skills@latest add emilkowalski/skills`): animate, choreograph, review-animations, improve-animations, emil-design-eng, apple-design, fix-layout-shift, mobile-native and others (plus Expo/Swift ones this site doesn't need). `skills-lock.json` records every installed skill and its source.

### Site rework in progress (started 2026-11-24)
Owner is going through the site piece by piece. Done so far: navbar (desktop mega menu + mobile bottom sheet), hero (badge beam, brand logo tiles), the "Everything your business needs" grid (Stageshow), trusted-by logos on mobile. Next, as flagged by the owner:
- [ ] `/services/website-design-development` (and the other service pages): weak design, FAQs not relevant enough, feels laggy. Rework the content, FAQs and layout.
- [ ] Performance: the footer globe (three.js) is the likely cause of the lag; consider lazy-mounting it only near the viewport or a lighter fallback.
- Wording (2026-12-02): the owner doesn't want "hand-coded" anywhere ("nobody is coding in this AI era"). Removed from pricing, FAQs, locations, blog, service pages and the Web category description. Say "custom website" / "built on HTML, CSS and JavaScript" instead.
