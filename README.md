# QuantumSalzman.com

Static site: one page (`index.html`) plus images in `img/`. No build step.

## Deploy on GitHub Pages
1. Upload everything in this folder to the root of the repository (keep `index.html` and the `img/` folder together).
2. In the repo: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Custom domain: enter `quantumsalzman.com`. A `CNAME` file containing the domain is already included.
4. At the domain registrar, point DNS to GitHub Pages:
   - A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME for `www`: `<github-username>.github.io`
5. After DNS resolves, tick "Enforce HTTPS".

## Collaboration form (Formspree)
Already connected: the form posts to `https://formspree.io/f/mqpqoypy`
(form "Quantum Salzman Collaboration").
If domain restriction is turned on in Formspree, add `quantumsalzman.com` to the allowed domains.

## Notes
- Fonts load from Google Fonts (Jost, Cormorant Garamond).
- Personas open with hash links: `#explorer`, `#interviewer`, `#meeting`, `#product`, `#longevity`, `#sacred`, and `#collaborate` for the form.

## Wellness pages
- `wellnesscasestudies/` — Wellness center collaborations case studies (EW Villa Medica, HOTSTONE, Nirvana Life).
- `wellnesspartnerships/` (English) and `wellnesspartnerships/th/` (Thai) — wellness center partnership pages based on the one-pager, with an inquiry form posting to the same Formspree form.
- `wellnesspartnerships/id/` — Indonesian (Bahasa Indonesia) wellness partnership page.
- `venuepartnerships/` (English), `venuepartnerships/th/` (Thai) and `venuepartnerships/id/` (Indonesian) — hotel, restaurant and venue partnership pages built on the Google reviews one-pager.
- Every partnership page ends with "Partnerships by country" (Thailand and Indonesia, with flags); the home page carries the same links under the intro.
- Shared styles and scripts: `wellness.css`, `wellness.js`. The two partnership pages are generated from one template so the languages stay in sync.

## Unlisted pages
- `danielteperman/` — placeholder portfolio site for Daniel (stories, drawings, Lego, music, videos). Intentionally not linked from the home page and marked `noindex`; reach it at quantumsalzman.com/danielteperman.

## Tip jar (Stripe)
- The "Pay it forward" tip section sits directly under the collaboration form, with no link to it from the intro or persona panels. Share it directly: https://quantumsalzman.com/#tip
- Live Stripe Payment Link: `https://buy.stripe.com/6oU8wHeCPbdq3rm1po0gw00` (in `index.html`, the `#tipbtn` link). `img/tip-qr.png` is the same link as a QR code, shown on desktop only.
- In the Stripe Payment Link, set "After payment" to redirect to `https://quantumsalzman.com/thank-you/`. That page is `thank-you/index.html` (noindex).

## Brand story
- `quantumbrand/` — "The birth of Quantum Salzman": the origin of the name (Quantum treatment at Regen Therapy, Q 1 Sukhumvit in Bangkok) and the Q-hand mark, with its own `img/` folder.
- `img/q-approved.png` — the Q-approved icon (sculpted black hand with violet pointer). On the home page it sits under the tagline as a "Q-approved" seal linking to `quantumbrand/`, and marks recommended items in Product & Service Reviews (Google review cards with stars and product/service photos).
