# Mulberry Saddle

Marketing site for **Mulberry Saddle**, a private equestrian estate in Knoppieslaagte,
Centurion — livery and stabling, riding and training, a six-bedroom country homestead
to rent, and venue hire.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger
and Lenis smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Structure

```
src/
  app/               route segments — one folder per page
    api/enquiry/     contact form endpoint
  components/
    layout/          header, footer, page hero, smooth scroll
    ui/              design-system primitives (buttons, headings, reveals, gallery…)
    home/            homepage hero
  lib/
    site.ts          single source of truth for contact details and navigation
    gsap.ts          GSAP + ScrollTrigger registration
public/images/       optimised photography and logo marks
scripts/             one-off asset pipeline and visual-QA tooling
```

## Design system

The palette is sampled directly from the logo artwork — the ink reads `#441c34`, which
became the `plum` ramp in `src/app/globals.css`. Around it sit warm neutrals
(`parchment`, `cream`, `sand`, `bark`) and a brass accent used sparingly for eyebrows
and primary actions. Type is Cormorant Garamond (display) over Jost (interface).

All design tokens live in the `@theme` block in `globals.css`; there is no
`tailwind.config` file — this is Tailwind v4.

### Motion

* Hero: masked word-by-word reveal, Ken Burns on the image, scrubbed parallax.
* Sections: `<Reveal>` wraps content in a GSAP ScrollTrigger fade-and-rise.
* Imagery: `<ParallaxImage>` drifts photography against the scroll.
* Everything is disabled under `prefers-reduced-motion`, and a `<noscript>` rule in
  the root layout makes hidden-until-revealed content visible without JavaScript.

## Contact form

`POST /api/enquiry` validates the submission, drops honeypot spam, and then:

* **If `RESEND_API_KEY` is set** — emails the enquiry to the address in `src/lib/site.ts`
  via [Resend](https://resend.com), with the sender's address as reply-to.
* **If it is not set** — returns a pre-filled `mailto:` link, and the form offers an
  "Open in your email app" button. Nothing is silently swallowed.

```bash
# .env.local
RESEND_API_KEY=re_...
ENQUIRY_FROM="Mulberry Saddle <enquiries@yourdomain.co.za>"
```

Verify a sending domain in Resend before going live, then set `ENQUIRY_FROM` to an
address on it.

## Before launch — content to confirm

The facts below came from the Facebook page (address, email, the homestead's room list
and the "equestrian passion meets countryside living" line). Everything else is
plausible copy written to fill the site and **should be checked by the owner**:

* `site.phone` / `site.whatsapp` in `src/lib/site.ts` are placeholders (`+27 00 000 0000`).
* `site.hours` — yard hours are assumed.
* Facility counts used throughout (twelve stables, two arenas, ~8 ha of grazing,
  floodlights, hacking tracks) and the livery/lesson/clinic descriptions.
* `site.url` is set to `https://mulberrysaddle.co.za` for canonical URLs and the sitemap.

## Photography

* Photographs of the estate itself — the arena, homestead, lapa, pool, orchard and
  interiors — are the farm's own, taken from its Facebook page (`farm-*.jpg`).
* Supporting equestrian imagery is free-licence stock from [Pexels](https://www.pexels.com),
  which permits commercial use without attribution. Replace these with photography of
  the actual yard as it becomes available; the filenames describe what each slot needs.

## Tooling scripts

```bash
node scripts/prepare-assets.mjs <raw-dir>   # re-run the image pipeline + logo knockouts
node scripts/shots.mjs /tmp/shots           # full-page screenshots, desktop + mobile
node scripts/interactions.mjs               # menu, lightbox and form smoke tests
node scripts/responsive-audit.mjs           # horizontal overflow + tap targets, 320px→1920px
```

The last two drive a local Chromium via `playwright-core` and expect `npm run dev`
to be running.
