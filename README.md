# Temana Industri — web redesign prototype

A working prototype for [temana.no](https://www.temana.no/), built by Kilowott.

Open `index.html` in a browser. No build step, no server, no dependencies.

---

## The short version

Temana Industri AS is a B2B supplier of chemicals and cleaning products to the
professional market in Norway. They are not a consumer shop, and the current site
tries to be one without succeeding.

**This prototype is not a storefront redesign. It turns a brochure into a
self-service portal for professional buyers, with a quote and reorder flow instead
of a checkout.**

---

## What we found on the current site

Researched 8 December 2026. WordPress 7.1.5 with WooCommerce 11.3.1 on a Storefront
blank child theme. Design assets date from October 2015.

**1. There are no prices anywhere, but the webshop is still running.**
A cart icon, a "Min Konto" page and "sort by price" all exist. None of them do
anything. Temana carries the full weight and SEO liability of a webshop and gets
zero commerce out of it. Every product ends at "ta kontakt".

**2. No safety data sheets. This is the single biggest gap.**
Not one sikkerhetsdatablad is linked from any product page. Every Norwegian business
buying chemicals is required to hold current SDS for everything on site as part of
its internkontroll. So their customers phone and email Temana for datasheets
constantly: pure support cost, zero revenue. "sikkerhetsdatablad + [product]" is
also one of the highest-intent searches in this category, and they capture none of it.

**3. Roughly a third of the catalogue is invisible.**
37 products sit in "Ukategorisert", every one with a grey placeholder image and no
data. It is the entire aerosol and workshop line: Chain Lube Pro, CR-316 stålspray,
EMC-02 sveisespray, KC-32 skjæreolje, lekksøker, elektrorens. A product family a
mechanic or fabricator would actively search for, unfindable and unsellable as
published.

**4. Product pages carry almost no buying information.**
No pack sizes, article numbers, dosage, hazard pictograms or named ecolabel. The
Ecoforce range is described as covering "EU-Blomst, Svanemerking, FSC etc." without
saying which label a given product actually holds. For a buyer who needs Svanemerket
to win a public tender, that is a dealbreaker.

**5. Nothing for their best customer to do.**
A facilities manager who buys the same 20 L drum every six weeks has no reorder, no
order history, no saved list and no contract price. The most valuable user on the
site is the one it serves worst.

**6. No pages for the industries they sell to.**
Their own About page names ten-plus customer trades. There is a landing page for
none of them.

**7. Basic hygiene.**
Viewport locked with `user-scalable=no` (accessibility failure). Reddit and Pinterest
share buttons on industrial degreaser pages.

## Where the value comes from

| Lever | Mechanism | What it moves |
|---|---|---|
| **Capture demand** | SDS library, industry landing pages, the 37 orphaned products given categories and data | Organic traffic from buyers actively sourcing, not browsing |
| **Cut cost to serve** | Self-service datasheets, dosage, pack sizes, stock status | Fewer phone calls for things a page can answer |
| **Convert** | Quote basket and reorder instead of a dead cart | Turns "ta kontakt" into a list of SKUs and quantities in their inbox |

---

## What is in the prototype

| File | Template | What it demonstrates |
|---|---|---|
| `index.html` | Home | Industry-first navigation, stock and sourcing promise, most-ordered, reorder panel, SDS library block |
| `bransje.html` | Industry landing | The SEO and commercial play. "Vanlige oppgaver" task cards, segment range, stats. Try `?b=naeringsmiddel` |
| `katalog.html` | Catalogue | B2B filtering: industry, product group, pack size, pH band, ecolabel, GHS hazard class, stock. Live counts, URL-synced |
| `produkt.html` | Product | Spec table, pack selector with article numbers, GHS hazard box, dosage calculator, SDS and TDS downloads. Try `?id=ecoforce-kraft` |

**Commercial model.** Public catalogue with no public prices. Buyers build a
*forespørsel* (quote request) of SKUs and quantities. Account customers additionally
see their contract price against list price, order history and one-click reorder.
Use the person icon in the header to toggle the demo account on and off.

**Language.** Norwegian by default with an EN toggle in the top bar, as the
NyttSyn reference does.

**Other things to try**
- Add a product, then open the quote drawer from the header
- Dosage calculator on the product page: set a volume and dosage, then add the
  calculated number of packs straight to the quote
- Header search: try `sveise`, `avfetting` or an article number like `TI-1041`
- Catalogue filters stack and show live result counts per option
- Any product whose photo is missing falls back to a branded placeholder instead of
  the grey box used today

---

## Important: what is real and what is not

**Real, taken from temana.no:** company details, all product names, product groups,
category structure, the Temana logo, the brand colours, the warehouse photograph used
in the hero, 45 product photographs, and the product descriptions that exist on their
site.

**Illustrative demo data:** prices and contract prices, article numbers, pH values,
GHS hazard classifications, ecolabel assignments, stock status, pack sizes and all
safety data sheet metadata.

The pH values and hazard pictograms shown are **not** real chemical safety data and
must not be treated as such. A persistent notice says this at the top of every page.
SDS download buttons deliberately open an explanatory dialog rather than serving a
fabricated safety document.

Before this goes to the client as anything other than a design prototype, the real
product data has to come from Temana.

---

## Technical notes

- Static HTML, CSS and vanilla JavaScript. No framework, no build, no dependencies.
- `assets/js/data.js` — 74 products across 9 industry segments and 7 product groups.
- `assets/js/app.js` — i18n, header and footer, search, quote drawer, product card.
- `assets/css/temana.css` — design tokens and components. Instrument Sans with
  JetBrains Mono for article numbers and figures.
- `assets/img/brand/` — the Temana logo, background removed, in a dark and a white
  version. Brand colours are sampled from it: `#0068B3` blue and `#00BCE4` cyan.
- `assets/img/products/` — 45 product photographs downloaded from temana.no and
  optimised from 10.6 MB to 2.6 MB. Any product without one falls back to a branded
  placeholder.
- `assets/img/photo/` — the hero uses Temana's own warehouse photograph. The nine
  industry photographs are free stock from Pexels, standing in until Temana supplies
  their own. They are illustrative and would be replaced before launch.
- Quote contents, language and the demo login persist in `localStorage`.
- Icons are hand-drawn SVG, then optically normalised: each one was measured with
  `getBBox()` and is recentred on 12,12, with pictograms scaled to a common 18-unit
  size so they carry equal weight inside a chip. The transform table in `app.js` is
  generated from those measurements, not hand-tuned.
- Photographs carry a neutral scrim, not a blue one, and only where text sits, so the
  images keep their own colour.
- Tested in Chromium at 1440px and on iPhone 13: no JavaScript errors, no horizontal
  overflow, reduced-motion respected.
- Published to GitHub Pages from the working branch.

## Known gaps

- The graffiti/paint-removal category exists on temana.no but its three product names
  were not captured, so that group is omitted rather than invented.
- One heat transfer fluid entry uses a generic descriptive name, since the real
  product name was not published.
- Catalogue has no pagination; all 74 products render at once.
- "Om oss" and "Kontakt" are not built as separate templates in this pass.
