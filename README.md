# Watch Inc — Natural Stone Dial Watches

Launch website for Watch Inc: six limited-edition watches (300 pieces per stone), each with a natural stone dial.

Built with **Next.js 14 (App Router, JavaScript)**, **Tailwind CSS**, **GSAP + Lenis** for motion and smooth scroll, **Framer Motion**, **Zustand** for UI state and **three.js** for the hero sky.

The site is a **fully static export** — no server, no API routes.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site into /out
```

Upload the `out/` folder to any static host (Vercel, Netlify, Hostinger, S3…).

## Before going live

- Set the real domain in `src/data/site-config.js` → `PRODUCTION_URL`. Until it is set, the site tells search engines not to index it (noindex + robots.txt disallow). Once set, indexing, the sitemap, canonical links and social share previews all use the real domain.
- The waitlist form does not send data yet (static site). Connect a form service (Formspree, Web3Forms, Google Form) in `src/components/forms/PrelaunchWaitlistModal.jsx` → `handleSubmit`.

---

## The collection

| Watch | Stone | Worn for |
| :--- | :--- | :--- |
| Overflow | Citrine | Abundance |
| Cherish | Rose quartz | The love you give yourself |
| Hush | Amethyst | A quieter mind |
| Ascent | Tiger's eye | The next step up |
| Wildfire | Sunstone | To be seen |
| Cadence | Sodalite | Words that land |

Stone meanings are traditional and cultural; no outcome claims are made.

## Pages

| Route | What it is |
| :--- | :--- |
| `/` | Homepage: hero, pick your stone, ritual, dial variation, selenite plate, waitlist |
| `/watches/` | Six-stone showcase slider |
| `/watch/<id>/` | Product page for one watch (opens the showcase on that watch) |
| `/sitemap.xml`, `/robots.txt` | Generated at build time |

## Where things live

```
src/
  app/                    # routes, layout, metadata, sitemap.js, robots.js
  components/
    hero/                 # ArchitecturalHero, HeroSlider (showcase + product page), films, sky
    sections/             # homepage sections
    product/              # product modal and product-page story sections
    forms/                # waitlist modal
    cart/                 # cart drawer
    layout/ ui/ views/ providers/
  data/
    collection.js         # the six watches — names, stones, copy, image paths
    site-config.js        # SITE_URL, brand copy, shared image paths
    films.js              # which watches have films + product-page videos
    pdpImages.js          # product-page image strip
  store/useStore.js       # cart / waitlist / modal state

public/
  watches/<id>/           # front.webp, diagonal.webp, <id>.webp, spin/ (360° frames)
  images/                 # hero scenes, dial macros, editorial, pdp strips
  videos/                 # stone films (+ posters); videos/pdp/ = product-page loops
```

## Design

- Fonts: **Cormorant Garamond** (headings) and **Jost** (UI and body), loaded from Google Fonts.
- Stone accents: Citrine `#D9A441`, Rose quartz `#D9939E`, Amethyst `#9B84C4`, Tiger's eye `#B9813B`, Sunstone `#E07A4F`, Sodalite `#5B7FC4`.
