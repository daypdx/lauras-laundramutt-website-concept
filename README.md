# Laura's Laundramutt Grooming — website concept

This public repository contains a customer-review website concept for Laura's Laundramutt Grooming LLC in Salem, Oregon. It is not the business's current official website. The repository is provided so the prototype can be reviewed and shared independently of ChatGPT Sites.

## Portable static source

The customer-delivery version is plain HTML, CSS, and JavaScript. It has no build step, external assets, analytics, forms, database, authentication, or secrets.

- `index.html` — Home
- `choose-a-visit/index.html` — Choose a Visit
- `prepare-your-pet/index.html` — Prepare Your Pet
- `current-booking-profile/index.html` — Current Booking Profile
- `contact/index.html` — Contact
- `styles.css` — shared visual system and responsive rules
- `script.js` — the visit chooser only; no data is stored or sent
- `.nojekyll` — GitHub Pages compatibility

Open `index.html` locally or serve the folder from any static host. All internal links and assets are relative, so the project works beneath the intended GitHub Pages project path:

`/lauras-laundramutt-website-concept/`

## Indexing notice

Every page includes `noindex, nofollow, noarchive` metadata. This asks compliant search engines not to index, follow, or cache the pages. It does **not** make this public repository private, and anyone with the repository URL can view its contents.

## Content and asset guardrails

The concept intentionally omits a street address because available records conflict. It also omits prices, hours, staff names, reviews, eligibility, policies, credentials, availability, guarantees, and medical or safety claims. The existing Pawfinity online-booking page is the only booking destination.

All visual artwork is original HTML/CSS/SVG created for this concept. No photography, incumbent logo, maps, stock assets, generated photography, or third-party icons are included. The storefront image exposed by the current profile was reviewed and intentionally rejected because it may depict a conflicting or outdated location and its reuse rights are unverified.

See `LICENSE-NOTICE.md` for review-use and business-identity terms.
